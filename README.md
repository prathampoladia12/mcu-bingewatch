# Marvel Multiverse Archive

A dark-mode cinematic comic web application built with **React**, **Vite**, **Tailwind CSS**, and **Lucide Icons** that catalogs and tracks all **224 Marvel titles** (`#001` *Captain America*, 1944 through `#224` *VisionQuest*, October 2026) across four eras.

## Features

- **Complete 224-Title Catalog (`src/data/marvelCatalog.js`)**: Covers all four eras (`1940s–1990s`, `2000–2007`, `2008–2019`, `2020–2026`), mediums, continuities (`Sacred Timeline / Earth-616`, `Fox X-Men`, `Sony Spider-Verse`, `Marvel Television`, `Standalone / Animated`), and chronological timeline rankings.
- **Watchlist & Era Progress Dashboard**: Persists `Unwatched`, `Watching`, and `Watched` states in `localStorage` with overall and per-era progress bars.
- **Multi-Faceted Filtering & Timeline Toggle**: Filter simultaneously by Era, Format, Continuity, Status, and live search (`useMemo`), and switch between **Release Order** and **Chronological Timeline Order**.
- **Multiverse Passport & Random Pick**: Unlock 12 achievement badges as you watch milestones, or use **Random Pick** to select an unwatched title matching your active filters.
- **OMDb + Zero-Key Poster & Metadata Pipeline (`src/utils/posterService.js`)**:
  - Uses `VITE_OMDB_API_KEY` as the primary source when configured.
  - Automatically falls back with **zero API keys required** to **TVMaze** (for TV / Animated Series) and **iTunes Search** (for Films / Specials, upgrading artwork to `600x900bb.jpg`).
  - Caches all resolved metadata in `localStorage` (`marvel_poster_cache_v2`) and renders a clean typographic Criterion-style cover fallback when no poster is available.
- **Custom Binge Queue Builder & Exporter**: Queue, reorder, export as `.json`, or generate a shareable `?queue=64,88,146,158` URL that auto-loads on open.

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Optional — Enable OMDb metadata (works out-of-the-box without it via TVMaze & iTunes):**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your OMDb API key:
   ```env
   VITE_OMDB_API_KEY=your_omdb_key_here
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Vercel automatically detects **Vite** (`npm run build` / output directory `dist`).
4. *(Optional)* Add `VITE_OMDB_API_KEY` under **Project Settings → Environment Variables**.
5. Click **Deploy**.
