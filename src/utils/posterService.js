const CACHE_STORAGE_KEY = 'marvel_poster_cache_v2';
const memoryCache = new Map();
let cacheHydrated = false;

function hydrateMemoryCache() {
  if (cacheHydrated) return;
  cacheHydrated = true;
  try {
    const raw = localStorage.getItem(CACHE_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      Object.entries(parsed).forEach(([key, val]) => {
        memoryCache.set(Number(key), val);
      });
    }
  } catch {
    // Ignore localStorage parse/access errors
  }
}

function persistCacheEntry(id, value) {
  memoryCache.set(id, value);
  try {
    const obj = {};
    memoryCache.forEach((v, k) => {
      obj[k] = v;
    });
    localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(obj));
  } catch {
    // Ignore storage quota errors
  }
}

function hasOmdbKey() {
  const key = import.meta.env.VITE_OMDB_API_KEY;
  return Boolean(key && key !== 'your_omdb_key_here' && key.trim().length > 0);
}

function isSeriesFormat(format) {
  return format === 'MCU TV' || format === 'TV Series' || format === 'Animated Series';
}

function stripHtml(html) {
  if (!html) return null;
  return html.replace(/<[^>]*>/g, '').trim() || null;
}

function cleanSearchTitle(title) {
  return title
    .replace(/\*$/, '')
    .replace(/\s*\([^)]*\)\s*/g, ' ')
    .trim();
}

async function fetchFromOmdb(title, year) {
  if (!hasOmdbKey()) return null;
  const apiKey = import.meta.env.VITE_OMDB_API_KEY.trim();
  const url = `https://www.omdbapi.com/?apikey=${encodeURIComponent(
    apiKey
  )}&t=${encodeURIComponent(title)}&y=${encodeURIComponent(year)}`;

  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    if (data?.Response !== 'True') return null;

    return {
      posterUrl: data.Poster && data.Poster !== 'N/A' ? data.Poster : null,
      rating: data.imdbRating && data.imdbRating !== 'N/A' ? data.imdbRating : null,
      runtime: data.Runtime && data.Runtime !== 'N/A' ? data.Runtime : null,
      overview: data.Plot && data.Plot !== 'N/A' ? data.Plot : null,
    };
  } catch {
    return null;
  }
}

async function fetchFromTvMaze(title) {
  const url = `https://api.tvmaze.com/singlesearch/shows?q=${encodeURIComponent(title)}`;
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    if (!data) return null;

    const posterUrl = data.image?.original || data.image?.medium || null;
    const rating =
      typeof data.rating?.average === 'number' ? data.rating.average.toFixed(1) : null;
    const mins = data.runtime || data.averageRuntime;
    const runtime = mins ? `${mins} min/ep` : null;
    const overview = stripHtml(data.summary);

    return { posterUrl, rating, runtime, overview };
  } catch {
    return null;
  }
}

async function fetchFromItunes(title, year) {
  const url = `https://itunes.apple.com/search?term=${encodeURIComponent(
    title
  )}&media=movie&limit=3`;
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    const results = data?.results;
    if (!Array.isArray(results) || results.length === 0) return null;

    const exactYearMatch = results.find((r) => {
      if (!r.releaseDate) return false;
      const rYear = new Date(r.releaseDate).getUTCFullYear();
      return rYear === year;
    });

    const nearYearMatch =
      exactYearMatch ||
      results.find((r) => {
        if (!r.releaseDate) return false;
        const rYear = new Date(r.releaseDate).getUTCFullYear();
        return Math.abs(rYear - year) <= 1;
      });

    const match = nearYearMatch;
    if (!match) return null;

    const posterUrl = match.artworkUrl100
      ? match.artworkUrl100.replace('100x100bb', '600x900bb')
      : null;
    const runtime = match.trackTimeMillis
      ? `${Math.round(match.trackTimeMillis / 60000)} min`
      : null;
    const overview = match.longDescription || match.shortDescription || null;

    return {
      posterUrl,
      rating: null,
      runtime,
      overview,
    };
  } catch {
    return null;
  }
}

export function getCachedPoster(id) {
  hydrateMemoryCache();
  return memoryCache.get(id) || null;
}

export async function fetchPosterAndMetadata(item) {
  hydrateMemoryCache();

  if (memoryCache.has(item.id)) {
    return memoryCache.get(item.id);
  }

  const queryTitle = cleanSearchTitle(item.title);
  const omdb = await fetchFromOmdb(queryTitle, item.year);

  let fallback = null;
  if (!omdb || !omdb.posterUrl) {
    fallback = isSeriesFormat(item.format)
      ? await fetchFromTvMaze(queryTitle)
      : await fetchFromItunes(queryTitle, item.year);
  }

  const resolved = {
    posterUrl: omdb?.posterUrl || fallback?.posterUrl || null,
    rating: omdb?.rating || fallback?.rating || null,
    runtime: omdb?.runtime || fallback?.runtime || null,
    overview: omdb?.overview || fallback?.overview || null,
  };

  persistCacheEntry(item.id, resolved);
  return resolved;
}
