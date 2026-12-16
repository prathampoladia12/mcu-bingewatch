import React from 'react';
import { Filter, RotateCcw, Search, X } from 'lucide-react';
import { CONTINUITIES, ERAS, FORMATS } from '../data/marvelCatalog';

export default function FilterBar({
  searchQuery,
  onSearchChange,
  eraFilter,
  onEraChange,
  formatFilter,
  onFormatChange,
  continuityFilter,
  onContinuityChange,
  statusFilter,
  onStatusChange,
  sortMode,
  onSortModeChange,
  filteredCount,
  totalCount,
  onResetFilters,
}) {
  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    eraFilter !== 'All' ||
    formatFilter !== 'All' ||
    continuityFilter !== 'All' ||
    statusFilter !== 'All';

  return (
    <section className="mx-auto mt-5 max-w-7xl px-4 sm:px-6">
      <div className="border-2 border-[#0D0D0D] bg-white p-4 shadow-[4px_4px_0px_#0D0D0D]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#0D0D0D] pb-3">
          <div className="flex items-center gap-2 font-mono text-xs font-extrabold uppercase tracking-wider text-[#0D0D0D]">
            <Filter className="h-4 w-4 text-[#E23636]" />
            <span>ARCHIVE FILTERS</span>
            <span className="border border-[#0D0D0D] bg-[#FAF9F6] px-2 py-0.5 text-[11px]">
              {filteredCount} / {totalCount}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1 border-2 border-[#0D0D0D] bg-[#FAF9F6] px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-[#0D0D0D] transition hover:bg-[#E23636] hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                RESET
              </button>
            )}

            <div className="inline-flex border-2 border-[#0D0D0D] bg-[#FAF9F6] p-0.5">
              <button
                type="button"
                onClick={() => onSortModeChange('release')}
                className={`px-3 py-1 font-mono text-[11px] font-bold uppercase transition ${
                  sortMode === 'release'
                    ? 'bg-[#0D0D0D] text-white'
                    : 'text-[#0D0D0D] hover:text-[#E23636]'
                }`}
              >
                RELEASE ORDER
              </button>
              <button
                type="button"
                onClick={() => onSortModeChange('chronological')}
                className={`px-3 py-1 font-mono text-[11px] font-bold uppercase transition ${
                  sortMode === 'chronological'
                    ? 'bg-[#E23636] text-white'
                    : 'text-[#0D0D0D] hover:text-[#E23636]'
                }`}
              >
                CHRONOLOGICAL
              </button>
            </div>
          </div>
        </div>

        {/* Search + 4 Select Facets */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <label className="flex flex-col gap-1">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0D0D0D]">
              SEARCH
            </span>
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0D0D0D]/60" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Title, year..."
                className="w-full border-2 border-[#0D0D0D] bg-[#FAF9F6] py-2 pl-8 pr-8 font-mono text-xs font-medium text-[#0D0D0D] placeholder-[#0D0D0D]/45 focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[#0D0D0D] hover:text-[#E23636]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0D0D0D]">
              ERA
            </span>
            <select
              value={eraFilter}
              onChange={(e) => onEraChange(e.target.value)}
              className="border-2 border-[#0D0D0D] bg-[#FAF9F6] px-2.5 py-2 font-mono text-xs font-bold text-[#0D0D0D] focus:bg-white focus:outline-none"
            >
              <option value="All">All Eras (1944–2026)</option>
              {ERAS.map((era) => (
                <option key={era.id} value={era.id}>
                  {era.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0D0D0D]">
              FORMAT
            </span>
            <select
              value={formatFilter}
              onChange={(e) => onFormatChange(e.target.value)}
              className="border-2 border-[#0D0D0D] bg-[#FAF9F6] px-2.5 py-2 font-mono text-xs font-bold text-[#0D0D0D] focus:bg-white focus:outline-none"
            >
              <option value="All">All Formats</option>
              {FORMATS.map((fmt) => (
                <option key={fmt} value={fmt}>
                  {fmt}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0D0D0D]">
              CONTINUITY
            </span>
            <select
              value={continuityFilter}
              onChange={(e) => onContinuityChange(e.target.value)}
              className="border-2 border-[#0D0D0D] bg-[#FAF9F6] px-2.5 py-2 font-mono text-xs font-bold text-[#0D0D0D] focus:bg-white focus:outline-none"
            >
              <option value="All">All Continuities</option>
              {CONTINUITIES.map((cont) => (
                <option key={cont} value={cont}>
                  {cont}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0D0D0D]">
              STATUS
            </span>
            <select
              value={statusFilter}
              onChange={(e) => onStatusChange(e.target.value)}
              className="border-2 border-[#0D0D0D] bg-[#FAF9F6] px-2.5 py-2 font-mono text-xs font-bold text-[#0D0D0D] focus:bg-white focus:outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="unwatched">Unwatched</option>
              <option value="watching">Watching</option>
              <option value="watched">Watched</option>
            </select>
          </label>
        </div>
      </div>
    </section>
  );
}
