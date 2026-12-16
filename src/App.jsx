import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { BADGE_DEFINITIONS } from './data/badges';
import { ERAS, MARVEL_CATALOG } from './data/marvelCatalog';
import { fetchCatalogFromFirestore } from './services/catalogService';
import AdminGuard from './components/admin/AdminGuard';
import BingeQueueDrawer from './components/BingeQueueDrawer';
import DetailModal from './components/DetailModal';
import EraSection from './components/EraSection';
import FilmstripScrubber from './components/FilmstripScrubber';
import FilterBar from './components/FilterBar';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import PassportModal from './components/PassportModal';
import ProgressDashboard from './components/ProgressDashboard';
import TitleCard from './components/TitleCard';

const STATUS_STORAGE_KEY = 'mma_watch_statuses_v1';
const QUEUE_STORAGE_KEY = 'mma_binge_queue_v1';

function loadStatuses() {
  try {
    const raw = localStorage.getItem(STATUS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function loadInitialQueue() {
  try {
    const params = new URLSearchParams(window.location.search);
    const queueParam = params.get('queue');
    if (queueParam) {
      const parsed = queueParam
        .split(',')
        .map((s) => Number(s.trim()))
        .filter((id) => Number.isInteger(id) && id > 0);
      if (parsed.length > 0) {
        return [...new Set(parsed)];
      }
    }
    const raw = localStorage.getItem(QUEUE_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function PublicArchive() {
  const [catalog, setCatalog] = useState(MARVEL_CATALOG);
  const [statuses, setStatuses] = useState(loadStatuses);
  const [queueIds, setQueueIds] = useState(loadInitialQueue);

  const [searchQuery, setSearchQuery] = useState('');
  const [eraFilter, setEraFilter] = useState('All');
  const [formatFilter, setFormatFilter] = useState('All');
  const [continuityFilter, setContinuityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortMode, setSortMode] = useState('release'); // 'release' | 'chronological'

  const [filtersOpen, setFiltersOpen] = useState(true);
  const [progressExpanded, setProgressExpanded] = useState(false);
  const [selectedTitle, setSelectedTitle] = useState(null);
  const [passportOpen, setPassportOpen] = useState(false);
  const [queueOpen, setQueueOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [, setPosterRevision] = useState(0);

  // Sync catalog from Cloud Firestore (falls back seamlessly to MARVEL_CATALOG)
  useEffect(() => {
    let active = true;
    fetchCatalogFromFirestore().then(({ items }) => {
      if (active && Array.isArray(items) && items.length > 0) {
        setCatalog(items);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Auto-open queue drawer if loaded from ?queue= URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('queue')) {
      setQueueOpen(true);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STATUS_STORAGE_KEY, JSON.stringify(statuses));
    } catch {
      // Ignore storage quota issues
    }
  }, [statuses]);

  useEffect(() => {
    try {
      localStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(queueIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [queueIds]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2600);
  };

  const handlePosterLoaded = useCallback(() => {
    setPosterRevision((r) => r + 1);
  }, []);

  const handleStatusChange = (id, nextStatus) => {
    setStatuses((prev) => {
      const updated = { ...prev };
      if (nextStatus === 'unwatched') {
        delete updated[id];
      } else {
        updated[id] = nextStatus;
      }
      return updated;
    });
  };

  const handleToggleQueue = (id) => {
    setQueueIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleMoveQueueItem = (fromIdx, toIdx) => {
    setQueueIds((prev) => {
      if (toIdx < 0 || toIdx >= prev.length) return prev;
      const copy = [...prev];
      const [moved] = copy.splice(fromIdx, 1);
      copy.splice(toIdx, 0, moved);
      return copy;
    });
  };

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = catalog.filter((item) => {
      if (eraFilter !== 'All' && item.era !== eraFilter) return false;
      if (formatFilter !== 'All' && item.format !== formatFilter) return false;
      if (continuityFilter !== 'All' && item.continuity !== continuityFilter) return false;

      const currentStatus = statuses[item.id] || 'unwatched';
      if (statusFilter !== 'All' && currentStatus !== statusFilter) return false;

      if (query) {
        const matches =
          item.title.toLowerCase().includes(query) ||
          String(item.year).includes(query) ||
          item.releaseDate.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query);
        if (!matches) return false;
      }
      return true;
    });

    if (sortMode === 'chronological') {
      return [...list].sort((a, b) => a.chronologicalOrder - b.chronologicalOrder);
    }
    return [...list].sort((a, b) => a.id - b.id);
  }, [
    catalog,
    searchQuery,
    eraFilter,
    formatFilter,
    continuityFilter,
    statusFilter,
    statuses,
    sortMode,
  ]);

  const queueSet = useMemo(() => new Set(queueIds), [queueIds]);

  const queueItems = useMemo(() => {
    const byId = new Map(catalog.map((item) => [item.id, item]));
    return queueIds.map((id) => byId.get(id)).filter(Boolean);
  }, [catalog, queueIds]);

  const evaluatedBadges = useMemo(
    () =>
      BADGE_DEFINITIONS.map((badge) => ({
        ...badge,
        ...badge.evaluate(statuses),
      })),
    [statuses]
  );

  const unlockedBadgesCount = evaluatedBadges.filter((b) => b.unlocked).length;
  const watchedCount = useMemo(
    () => catalog.filter((item) => statuses[item.id] === 'watched').length,
    [catalog, statuses]
  );

  const currentEraLabel = useMemo(() => {
    for (const era of ERAS) {
      const eraItems = catalog.filter((i) => i.era === era.id);
      const done = eraItems.filter((i) => statuses[i.id] === 'watched').length;
      if (done < eraItems.length) {
        return `${era.label} (${done}/${eraItems.length})`;
      }
    }
    return 'ALL 4 ERAS COMPLETE';
  }, [catalog, statuses]);

  const handleRandomPick = () => {
    const unwatchedPool = filteredItems.filter(
      (item) => (statuses[item.id] || 'unwatched') !== 'watched'
    );
    if (unwatchedPool.length === 0) {
      showToast('NO UNWATCHED TITLES MATCH YOUR ACTIVE FILTERS');
      return;
    }
    const pick = unwatchedPool[Math.floor(Math.random() * unwatchedPool.length)];
    setSelectedTitle(pick);
  };

  const handleStartWatching = () => {
    const firstUnwatched = filteredItems.find(
      (item) => (statuses[item.id] || 'unwatched') !== 'watched'
    );
    if (!firstUnwatched) {
      showToast('ALL VISIBLE TITLES ARE ALREADY WATCHED!');
      return;
    }
    const el = document.getElementById(`title-card-${firstUnwatched.id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleToggleEraProgress = () => {
    setProgressExpanded(true);
    const el = document.getElementById('era-progress');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleShareUrl = async () => {
    const ids = queueIds.length > 0 ? queueIds.join(',') : '64,88,146,158';
    const shareUrl = `${window.location.origin}${window.location.pathname}?queue=${ids}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('SHAREABLE ARCHIVE URL COPIED!');
    } catch {
      window.history.replaceState(null, '', `?queue=${ids}`);
      showToast('URL UPDATED IN ADDRESS BAR');
    }
  };

  const handleResetFilters = () => {
    setEraFilter('All');
    setFormatFilter('All');
    setContinuityFilter('All');
    setStatusFilter('All');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0D0D0D]">
      <Header
        watchedCount={watchedCount}
        totalCount={catalog.length}
        currentEraLabel={currentEraLabel}
        queueCount={queueIds.length}
        unlockedBadgesCount={unlockedBadgesCount}
        totalBadgesCount={evaluatedBadges.length}
        sortMode={sortMode}
        filtersOpen={filtersOpen}
        onToggleTimeline={() =>
          setSortMode((prev) => (prev === 'release' ? 'chronological' : 'release'))
        }
        onToggleFilters={() => setFiltersOpen((prev) => !prev)}
        onOpenPassport={() => setPassportOpen(true)}
        onOpenQueue={() => setQueueOpen(true)}
        onRandomPick={handleRandomPick}
        onShareUrl={handleShareUrl}
      />

      <HeroSection
        totalCount={catalog.length}
        watchedCount={watchedCount}
        sortMode={sortMode}
        onToggleSortMode={() =>
          setSortMode((prev) => (prev === 'release' ? 'chronological' : 'release'))
        }
        onStartWatching={handleStartWatching}
        onSpinRandom={handleRandomPick}
        onToggleEraProgress={handleToggleEraProgress}
      />

      <FilmstripScrubber items={filteredItems} statuses={statuses} />

      <main className="pb-16 xl:pr-14">
        <ProgressDashboard
          catalog={catalog}
          statuses={statuses}
          expanded={progressExpanded}
          onToggleExpanded={() => setProgressExpanded((prev) => !prev)}
        />

        {filtersOpen && (
          <FilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            eraFilter={eraFilter}
            onEraChange={setEraFilter}
            formatFilter={formatFilter}
            onFormatChange={setFormatFilter}
            continuityFilter={continuityFilter}
            onContinuityChange={setContinuityFilter}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            sortMode={sortMode}
            onSortModeChange={setSortMode}
            filteredCount={filteredItems.length}
            totalCount={catalog.length}
            onResetFilters={handleResetFilters}
          />
        )}

        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {filteredItems.length === 0 ? (
            <div className="mt-10 border-2 border-dashed border-[#0D0D0D] bg-white p-12 text-center shadow-[4px_4px_0px_#0D0D0D]">
              <p className="text-2xl font-black uppercase tracking-tight text-[#0D0D0D]">
                NO ARCHIVE MATCHES FOUND
              </p>
              <p className="mt-2 font-mono text-xs text-[#0D0D0D]/70">
                Try clearing your search query or adjusting the active Era, Format, or Continuity
                filters.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 border-2 border-[#0D0D0D] bg-[#E23636] px-5 py-2.5 font-mono text-xs font-bold uppercase text-white shadow-[4px_4px_0px_#0D0D0D] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#0D0D0D]"
              >
                RESET ALL FILTERS
              </button>
            </div>
          ) : sortMode === 'chronological' ? (
            <section className="mt-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-2 border-[#0D0D0D] bg-[#0D0D0D] px-4 py-3 text-white shadow-[4px_4px_0px_#E23636]">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-5 w-5 text-[#E23636]" />
                  <div>
                    <h2 className="text-xl font-black uppercase tracking-tight">
                      CHRONOLOGICAL TIMELINE ORDER
                    </h2>
                    <p className="font-mono text-xs text-neutral-300">
                      Sorted by in-universe continuity chronology across all eras
                    </p>
                  </div>
                </div>
                <span className="border-2 border-white bg-[#E23636] px-3 py-1 font-mono text-xs font-bold uppercase text-white">
                  {filteredItems.length} TITLES
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {filteredItems.map((item) => (
                  <TitleCard
                    key={item.id}
                    item={item}
                    status={statuses[item.id] || 'unwatched'}
                    inQueue={queueSet.has(item.id)}
                    sortMode={sortMode}
                    onStatusChange={handleStatusChange}
                    onToggleQueue={handleToggleQueue}
                    onSelect={setSelectedTitle}
                    onPosterLoaded={handlePosterLoaded}
                  />
                ))}
              </div>
            </section>
          ) : (
            ERAS.map((era) => (
              <EraSection
                key={era.id}
                era={era}
                items={filteredItems.filter((item) => item.era === era.id)}
                statuses={statuses}
                queueSet={queueSet}
                sortMode={sortMode}
                onStatusChange={handleStatusChange}
                onToggleQueue={handleToggleQueue}
                onSelectTitle={setSelectedTitle}
                onPosterLoaded={handlePosterLoaded}
              />
            ))
          )}
        </div>
      </main>

      <footer className="border-t-2 border-[#0D0D0D] bg-white px-4 py-5 sm:px-6 xl:pr-14">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 font-mono text-xs font-bold uppercase text-[#0D0D0D]/70">
          <span>MARVEL MULTIVERSE ARCHIVE · {catalog.length} TITLES</span>
          <Link
            to="/admin"
            className="text-[#0D0D0D]/60 underline decoration-2 underline-offset-4 transition hover:text-[#E23636]"
          >
            ADMIN
          </Link>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <DetailModal
        item={selectedTitle}
        status={selectedTitle ? statuses[selectedTitle.id] || 'unwatched' : 'unwatched'}
        inQueue={selectedTitle ? queueSet.has(selectedTitle.id) : false}
        onClose={() => setSelectedTitle(null)}
        onStatusChange={handleStatusChange}
        onToggleQueue={handleToggleQueue}
      />

      <PassportModal
        isOpen={passportOpen}
        onClose={() => setPassportOpen(false)}
        badges={evaluatedBadges}
        watchedCount={watchedCount}
        totalCount={catalog.length}
      />

      <BingeQueueDrawer
        isOpen={queueOpen}
        onClose={() => setQueueOpen(false)}
        queueItems={queueItems}
        onMoveItem={handleMoveQueueItem}
        onRemoveItem={(id) => setQueueIds((prev) => prev.filter((item) => item !== id))}
        onClearQueue={() => setQueueIds([])}
        onSelectTitle={(item) => {
          setSelectedTitle(item);
        }}
      />

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 border-2 border-[#0D0D0D] bg-[#0D0D0D] px-4 py-2.5 font-mono text-xs font-bold uppercase text-white shadow-[4px_4px_0px_#E23636]">
          {toast}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicArchive />} />
      <Route path="/admin" element={<AdminGuard />} />
    </Routes>
  );
}
