import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Database,
  Edit3,
  Loader2,
  LogOut,
  Plus,
  RefreshCw,
  Save,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { CONTINUITIES, ERAS, FORMATS } from '../../data/marvelCatalog';
import {
  deleteCatalogEntry,
  fetchFirestoreItemsOnly,
  hasValidPosterUrl,
  padDocId,
  saveCatalogEntry,
  seedCatalogToFirestore,
} from '../../services/catalogService';
import { formatIndexBadge } from '../../utils/styles';

function createEmptyForm(nextId = 225) {
  return {
    id: nextId,
    title: '',
    year: 2026,
    releaseDate: '2026',
    era: ERAS[3].id,
    phase: 'Phase 6',
    format: FORMATS[0],
    continuity: CONTINUITIES[0],
    chronologicalOrder: nextId,
    rating: '',
    runtime: '',
    posterUrl: '',
    description: '',
  };
}

export default function AdminDashboard({ user, onSignOut }) {
  const [items, setItems] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  const [form, setForm] = useState(() => createEmptyForm(225));
  const [editingMode, setEditingMode] = useState(false);

  const [seeding, setSeeding] = useState(false);
  const [saving, setSaving] = useState(false);
  const [omdbLoading, setOmdbLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [banner, setBanner] = useState(null);
  const [previewImgError, setPreviewImgError] = useState(false);

  const showBanner = (type, text) => {
    setBanner({ type, text });
    setTimeout(() => {
      setBanner((prev) => (prev?.text === text ? null : prev));
    }, 3500);
  };

  const loadItems = useCallback(async () => {
    setLoadingList(true);
    try {
      const data = await fetchFirestoreItemsOnly();
      setItems(data);
      const maxId = data.reduce((max, i) => Math.max(max, Number(i.id) || 0), 224);
      if (!editingMode) {
        setForm((prev) => ({
          ...prev,
          id: maxId + 1,
          chronologicalOrder: maxId + 1,
        }));
      }
    } catch (err) {
      showBanner('error', err?.message || 'Failed to load Firestore catalog.');
    } finally {
      setLoadingList(false);
    }
  }, [editingMode]);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  const handleSeedAll = async () => {
    const confirmed = window.confirm(
      'This will overwrite items 001–224 in Firestore with the local file defaults (items 225+ will not be affected). Continue?'
    );
    if (!confirmed) return;

    setSeeding(true);
    try {
      const count = await seedCatalogToFirestore();
      showBanner('success', `Synced ${count} local catalog entries to Firestore (001–${count}).`);
      await loadItems();
    } catch (err) {
      showBanner('error', err?.message || 'Batch sync failed. Check Firestore rules.');
    } finally {
      setSeeding(false);
    }
  };

  const handleAutoFillOmdb = async () => {
    const apiKey = import.meta.env.VITE_OMDB_API_KEY;
    if (!apiKey || apiKey === 'your_omdb_key_here') {
      showBanner('error', 'VITE_OMDB_API_KEY is not configured in .env.');
      return;
    }
    if (!form.title.trim()) {
      showBanner('error', 'Enter a Title first to query OMDb.');
      return;
    }

    setOmdbLoading(true);
    setPreviewImgError(false);
    try {
      const url = `https://www.omdbapi.com/?apikey=${encodeURIComponent(
        apiKey.trim()
      )}&t=${encodeURIComponent(form.title.trim())}`;
      const res = await fetch(url);
      const data = await res.json();
      if (data?.Response !== 'True') {
        showBanner('error', data?.Error || 'Title not found on OMDb.');
        return;
      }

      const parsedYear = parseInt(data.Year, 10);
      setForm((prev) => ({
        ...prev,
        posterUrl: data.Poster && data.Poster !== 'N/A' ? data.Poster : prev.posterUrl,
        rating: data.imdbRating && data.imdbRating !== 'N/A' ? data.imdbRating : prev.rating,
        runtime: data.Runtime && data.Runtime !== 'N/A' ? data.Runtime : prev.runtime,
        year: Number.isFinite(parsedYear) ? parsedYear : prev.year,
        releaseDate: data.Released && data.Released !== 'N/A' ? data.Released : prev.releaseDate,
        description: data.Plot && data.Plot !== 'N/A' ? data.Plot : prev.description,
      }));
      showBanner('success', `Auto-filled metadata for "${data.Title}" from OMDb.`);
    } catch {
      showBanner('error', 'Failed to reach OMDb API.');
    } finally {
      setOmdbLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.id) {
      showBanner('error', 'ID and Title are required.');
      return;
    }

    setSaving(true);
    try {
      const saved = await saveCatalogEntry(form);
      showBanner(
        'success',
        `Saved #${padDocId(saved.id)} — ${saved.title} to marvel_catalog.`
      );
      setEditingMode(false);
      await loadItems();
      const nextId = Math.max(224, ...items.map((x) => x.id), saved.id) + 1;
      setForm(createEmptyForm(nextId));
    } catch (err) {
      showBanner('error', err?.message || 'Failed to save entry.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item) => {
    setEditingMode(true);
    setPreviewImgError(false);
    setForm({
      id: item.id,
      title: item.title || '',
      year: item.year || 2026,
      releaseDate: item.releaseDate || '',
      era: item.era || ERAS[3].id,
      phase: item.phase || '',
      format: item.format || FORMATS[0],
      continuity: item.continuity || CONTINUITIES[0],
      chronologicalOrder: item.chronologicalOrder || item.id,
      rating: item.rating || '',
      runtime: item.runtime || '',
      posterUrl: item.posterUrl || '',
      description: item.description || '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (item) => {
    const confirmed = window.confirm(
      `Delete #${padDocId(item.id)} "${item.title}" from Firestore?`
    );
    if (!confirmed) return;

    try {
      await deleteCatalogEntry(item.id);
      showBanner('success', `Deleted #${padDocId(item.id)} — ${item.title}.`);
      await loadItems();
    } catch (err) {
      showBanner('error', err?.message || 'Delete failed.');
    }
  };

  const filteredList = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        padDocId(i.id).includes(q) ||
        String(i.year).includes(q) ||
        i.format.toLowerCase().includes(q)
    );
  }, [items, searchQuery]);

  const showPreviewPoster = hasValidPosterUrl(form.posterUrl) && !previewImgError;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0D0D0D]">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 border-b-2 border-[#0D0D0D] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 border-2 border-[#0D0D0D] bg-[#FAF9F6] px-3 py-1.5 font-mono text-xs font-bold uppercase text-[#0D0D0D] shadow-[3px_3px_0px_#0D0D0D] transition hover:bg-[#0D0D0D] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              ARCHIVE
            </Link>
            <div>
              <h1 className="text-xl font-black uppercase tracking-tight sm:text-2xl">
                MARVEL <span className="text-[#E23636]">ADMIN</span>
              </h1>
              <p className="font-mono text-[10px] font-bold uppercase text-[#0D0D0D]/60">
                CLOUD FIRESTORE CATALOG MANAGER
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="border-2 border-[#0D0D0D] bg-[#FAF9F6] px-3 py-1.5 font-mono text-xs font-bold text-[#0D0D0D]">
              {user.email || user.uid}
            </span>
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-1.5 border-2 border-[#0D0D0D] bg-[#0D0D0D] px-3.5 py-1.5 font-mono text-xs font-bold uppercase text-white shadow-[3px_3px_0px_#E23636] transition hover:bg-[#E23636]"
            >
              <LogOut className="h-3.5 w-3.5" />
              SIGN OUT
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
        {banner && (
          <div
            className={`border-2 border-[#0D0D0D] px-4 py-3 font-mono text-xs font-bold uppercase shadow-[4px_4px_0px_#0D0D0D] ${
              banner.type === 'error'
                ? 'bg-[#E23636] text-white'
                : 'bg-[#0D0D0D] text-white'
            }`}
          >
            {banner.text}
          </div>
        )}

        {/* Seed & Stats Bar */}
        <section className="flex flex-wrap items-center justify-between gap-4 border-2 border-[#0D0D0D] bg-white p-4 shadow-[4px_4px_0px_#0D0D0D]">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center border-2 border-[#0D0D0D] bg-[#E23636] text-white">
              <Database className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-mono text-sm font-extrabold uppercase text-[#0D0D0D]">
                FIRESTORE COLLECTION: <span className="text-[#E23636]">marvel_catalog</span>
              </h2>
              <p className="font-mono text-xs text-[#0D0D0D]/70">
                {loadingList ? 'Loading...' : `${items.length} documents currently in Firestore`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="border-2 border-[#0D0D0D] bg-[#FAF9F6] px-3 py-2 font-mono text-xs font-bold uppercase text-[#0D0D0D]">
              Firestore Catalog: {loadingList ? '...' : `${items.length} entries`}
            </span>

            <button
              type="button"
              onClick={loadItems}
              disabled={loadingList}
              className="inline-flex items-center gap-1.5 border-2 border-[#0D0D0D] bg-white px-3.5 py-2 font-mono text-xs font-bold uppercase text-[#0D0D0D] shadow-[3px_3px_0px_#0D0D0D] transition hover:bg-[#FAF9F6]"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loadingList ? 'animate-spin' : ''}`} />
              REFRESH
            </button>

            <button
              type="button"
              onClick={handleSeedAll}
              disabled={seeding}
              className="inline-flex items-center gap-2 border-2 border-[#0D0D0D] bg-[#E23636] px-4 py-2 font-mono text-xs font-bold uppercase text-white shadow-[4px_4px_0px_#0D0D0D] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#0D0D0D] disabled:opacity-50"
            >
              {seeding ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Database className="h-4 w-4" />
              )}
              {seeding ? 'SYNCING 224 ITEMS...' : 'Sync Local 224 Items to Firestore'}
            </button>
          </div>
        </section>

        {/* Add / Edit Form + Live 2:3 Poster Preview */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleSave}
            className="border-2 border-[#0D0D0D] bg-white p-5 shadow-[4px_4px_0px_#0D0D0D] lg:col-span-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#0D0D0D] pb-3">
              <h2 className="text-lg font-black uppercase tracking-tight text-[#0D0D0D]">
                {editingMode ? `EDIT ENTRY #${padDocId(form.id)}` : 'ADD / UPDATE CATALOG ENTRY'}
              </h2>
              {editingMode && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingMode(false);
                    const maxId = items.reduce((m, x) => Math.max(m, x.id), 224);
                    setForm(createEmptyForm(maxId + 1));
                  }}
                  className="inline-flex items-center gap-1 border-2 border-[#0D0D0D] bg-[#FAF9F6] px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  NEW ENTRY
                </button>
              )}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-6">
              <label className="sm:col-span-1">
                <span className="font-mono text-[11px] font-bold uppercase">ID</span>
                <input
                  type="number"
                  required
                  min={1}
                  value={form.id}
                  onChange={(e) => setForm({ ...form, id: Number(e.target.value) })}
                  className="mt-1 w-full border-2 border-[#0D0D0D] bg-[#FAF9F6] px-2.5 py-2 font-mono text-xs font-bold focus:bg-white focus:outline-none"
                />
              </label>

              <div className="sm:col-span-5">
                <span className="font-mono text-[11px] font-bold uppercase">TITLE</span>
                <div className="mt-1 flex gap-2">
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="e.g. Avengers: Doomsday"
                    className="w-full border-2 border-[#0D0D0D] bg-[#FAF9F6] px-3 py-2 font-mono text-xs font-bold focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAutoFillOmdb}
                    disabled={omdbLoading}
                    className="inline-flex shrink-0 items-center gap-1.5 border-2 border-[#0D0D0D] bg-[#0D0D0D] px-3 py-2 font-mono text-[11px] font-bold uppercase text-white transition hover:bg-[#E23636] disabled:opacity-50"
                  >
                    {omdbLoading ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Sparkles className="h-3.5 w-3.5 text-[#E23636]" />
                    )}
                    Auto-Fill from OMDb
                  </button>
                </div>
              </div>

              <label className="sm:col-span-1">
                <span className="font-mono text-[11px] font-bold uppercase">YEAR</span>
                <input
                  type="number"
                  required
                  value={form.year}
                  onChange={(e) => setForm({ ...form, year: Number(e.target.value) })}
                  className="mt-1 w-full border-2 border-[#0D0D0D] bg-[#FAF9F6] px-2.5 py-2 font-mono text-xs font-bold focus:bg-white focus:outline-none"
                />
              </label>

              <label className="sm:col-span-2">
                <span className="font-mono text-[11px] font-bold uppercase">RELEASE DATE</span>
                <input
                  type="text"
                  value={form.releaseDate}
                  onChange={(e) => setForm({ ...form, releaseDate: e.target.value })}
                  placeholder="December 2026"
                  className="mt-1 w-full border-2 border-[#0D0D0D] bg-[#FAF9F6] px-2.5 py-2 font-mono text-xs font-bold focus:bg-white focus:outline-none"
                />
              </label>

              <label className="sm:col-span-2">
                <span className="font-mono text-[11px] font-bold uppercase">ERA</span>
                <select
                  value={form.era}
                  onChange={(e) => setForm({ ...form, era: e.target.value })}
                  className="mt-1 w-full border-2 border-[#0D0D0D] bg-[#FAF9F6] px-2.5 py-2 font-mono text-xs font-bold focus:bg-white focus:outline-none"
                >
                  {ERAS.map((era) => (
                    <option key={era.id} value={era.id}>
                      {era.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="sm:col-span-1">
                <span className="font-mono text-[11px] font-bold uppercase">PHASE</span>
                <input
                  type="text"
                  value={form.phase}
                  onChange={(e) => setForm({ ...form, phase: e.target.value })}
                  placeholder="Phase 6"
                  className="mt-1 w-full border-2 border-[#0D0D0D] bg-[#FAF9F6] px-2.5 py-2 font-mono text-xs font-bold focus:bg-white focus:outline-none"
                />
              </label>

              <label className="sm:col-span-2">
                <span className="font-mono text-[11px] font-bold uppercase">FORMAT</span>
                <select
                  value={form.format}
                  onChange={(e) => setForm({ ...form, format: e.target.value })}
                  className="mt-1 w-full border-2 border-[#0D0D0D] bg-[#FAF9F6] px-2.5 py-2 font-mono text-xs font-bold focus:bg-white focus:outline-none"
                >
                  {FORMATS.map((fmt) => (
                    <option key={fmt} value={fmt}>
                      {fmt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="sm:col-span-3">
                <span className="font-mono text-[11px] font-bold uppercase">CONTINUITY</span>
                <select
                  value={form.continuity}
                  onChange={(e) => setForm({ ...form, continuity: e.target.value })}
                  className="mt-1 w-full border-2 border-[#0D0D0D] bg-[#FAF9F6] px-2.5 py-2 font-mono text-xs font-bold focus:bg-white focus:outline-none"
                >
                  {CONTINUITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>

              <label className="sm:col-span-1">
                <span className="font-mono text-[11px] font-bold uppercase">CHRONO #</span>
                <input
                  type="number"
                  value={form.chronologicalOrder}
                  onChange={(e) =>
                    setForm({ ...form, chronologicalOrder: Number(e.target.value) })
                  }
                  className="mt-1 w-full border-2 border-[#0D0D0D] bg-[#FAF9F6] px-2.5 py-2 font-mono text-xs font-bold focus:bg-white focus:outline-none"
                />
              </label>

              <label className="sm:col-span-1">
                <span className="font-mono text-[11px] font-bold uppercase">RATING</span>
                <input
                  type="text"
                  value={form.rating}
                  onChange={(e) => setForm({ ...form, rating: e.target.value })}
                  placeholder="8.2"
                  className="mt-1 w-full border-2 border-[#0D0D0D] bg-[#FAF9F6] px-2.5 py-2 font-mono text-xs font-bold focus:bg-white focus:outline-none"
                />
              </label>

              <label className="sm:col-span-2">
                <span className="font-mono text-[11px] font-bold uppercase">RUNTIME</span>
                <input
                  type="text"
                  value={form.runtime}
                  onChange={(e) => setForm({ ...form, runtime: e.target.value })}
                  placeholder="145 min"
                  className="mt-1 w-full border-2 border-[#0D0D0D] bg-[#FAF9F6] px-2.5 py-2 font-mono text-xs font-bold focus:bg-white focus:outline-none"
                />
              </label>

              <label className="sm:col-span-3">
                <span className="font-mono text-[11px] font-bold uppercase">POSTER URL</span>
                <input
                  type="url"
                  value={form.posterUrl}
                  onChange={(e) => {
                    setPreviewImgError(false);
                    setForm({ ...form, posterUrl: e.target.value });
                  }}
                  placeholder="https://..."
                  className="mt-1 w-full border-2 border-[#0D0D0D] bg-[#FAF9F6] px-2.5 py-2 font-mono text-xs font-bold focus:bg-white focus:outline-none"
                />
              </label>

              <label className="sm:col-span-6">
                <span className="font-mono text-[11px] font-bold uppercase">DESCRIPTION</span>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Short editorial synopsis or catalog note..."
                  className="mt-1 w-full border-2 border-[#0D0D0D] bg-[#FAF9F6] px-3 py-2 font-mono text-xs font-medium focus:bg-white focus:outline-none"
                />
              </label>
            </div>

            <div className="mt-5 flex justify-end border-t-2 border-[#0D0D0D] pt-4">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 border-2 border-[#0D0D0D] bg-[#E23636] px-5 py-2.5 font-mono text-xs font-bold uppercase text-white shadow-[4px_4px_0px_#0D0D0D] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#0D0D0D] disabled:opacity-50"
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                {saving ? 'SAVING TO FIRESTORE...' : `SAVE ENTRY #${padDocId(form.id)}`}
              </button>
            </div>
          </form>

          {/* Live 2:3 Brutalist Poster Preview */}
          <div className="border-2 border-[#0D0D0D] bg-white p-5 shadow-[4px_4px_0px_#0D0D0D] lg:col-span-4">
            <h3 className="border-b-2 border-[#0D0D0D] pb-2 font-mono text-xs font-extrabold uppercase tracking-wider text-[#0D0D0D]">
              LIVE 2:3 CARD PREVIEW
            </h3>

            <div className="mx-auto mt-4 max-w-[240px] border-2 border-[#0D0D0D] bg-white shadow-[4px_4px_0px_#0D0D0D]">
              <div className="relative aspect-[2/3] w-full overflow-hidden border-b-2 border-[#0D0D0D] bg-[#FAF9F6]">
                {showPreviewPoster ? (
                  <img
                    src={form.posterUrl}
                    alt={form.title || 'Preview'}
                    onError={() => setPreviewImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between bg-[#FAF9F6] p-4">
                    <div className="mt-8 border-t-2 border-[#0D0D0D] pt-3">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#E23636]">
                        {form.format}
                      </span>
                      <h4 className="mt-1 line-clamp-3 font-display text-2xl leading-none tracking-wide text-[#0D0D0D]">
                        {form.title || 'UNTITLED ENTRY'}
                      </h4>
                    </div>
                    <div className="border-t border-[#0D0D0D]/20 pt-2 font-mono text-[10px] font-bold uppercase text-[#0D0D0D]/60">
                      {form.releaseDate || form.year}
                    </div>
                  </div>
                )}

                <span className="absolute left-2 top-2 border-2 border-[#0D0D0D] bg-[#0D0D0D] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                  {formatIndexBadge(form.id || 0)}
                </span>

                <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center border-2 border-[#0D0D0D] bg-[#E23636] text-white">
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                </span>
              </div>

              <div className="p-3">
                <h4 className="line-clamp-2 text-sm font-black uppercase leading-snug text-[#0D0D0D]">
                  {form.title || 'UNTITLED ENTRY'}
                </h4>
                <p className="mt-1 font-mono text-[11px] font-bold uppercase text-[#0D0D0D]/65">
                  {form.year} · {form.format}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Catalog Manager Table */}
        <section className="border-2 border-[#0D0D0D] bg-white p-5 shadow-[4px_4px_0px_#0D0D0D]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#0D0D0D] pb-3">
            <h2 className="text-lg font-black uppercase tracking-tight text-[#0D0D0D]">
              FIRESTORE CATALOG MANAGER ({filteredList.length})
            </h2>

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0D0D0D]/60" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by ID, title, year..."
                className="w-full border-2 border-[#0D0D0D] bg-[#FAF9F6] py-1.5 pl-8 pr-3 font-mono text-xs font-bold text-[#0D0D0D] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {loadingList ? (
            <div className="flex items-center justify-center py-12 font-mono text-xs font-bold uppercase">
              <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#E23636]" />
              LOADING FIRESTORE DOCUMENTS...
            </div>
          ) : items.length === 0 ? (
            <div className="py-10 text-center font-mono text-xs text-[#0D0D0D]/70">
              No items in Firestore yet. Click{' '}
              <span className="font-bold text-[#E23636]">Sync Local 224 Items to Firestore</span>{' '}
              above to seed the collection.
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left font-mono text-xs">
                <thead>
                  <tr className="border-b-2 border-[#0D0D0D] bg-[#FAF9F6] uppercase">
                    <th className="px-3 py-2 font-extrabold">ID</th>
                    <th className="px-3 py-2 font-extrabold">TITLE</th>
                    <th className="px-3 py-2 font-extrabold">YEAR</th>
                    <th className="px-3 py-2 font-extrabold">FORMAT</th>
                    <th className="px-3 py-2 font-extrabold">ERA</th>
                    <th className="px-3 py-2 text-right font-extrabold">ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredList.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b border-[#0D0D0D]/15 hover:bg-[#FAF9F6]"
                    >
                      <td className="px-3 py-2 font-bold text-[#E23636]">
                        #{padDocId(item.id)}
                      </td>
                      <td className="px-3 py-2 font-sans text-xs font-bold uppercase text-[#0D0D0D]">
                        {item.title}
                      </td>
                      <td className="px-3 py-2">{item.year}</td>
                      <td className="px-3 py-2">{item.format}</td>
                      <td className="px-3 py-2">{item.era}</td>
                      <td className="px-3 py-2 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleEdit(item)}
                            className="inline-flex items-center gap-1 border-2 border-[#0D0D0D] bg-white px-2 py-1 text-[10px] font-bold uppercase text-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-white"
                          >
                            <Edit3 className="h-3 w-3" />
                            EDIT
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(item)}
                            className="inline-flex items-center gap-1 border-2 border-[#0D0D0D] bg-white px-2 py-1 text-[10px] font-bold uppercase text-[#E23636] hover:bg-[#E23636] hover:text-white"
                          >
                            <Trash2 className="h-3 w-3" />
                            DEL
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
