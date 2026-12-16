import React, { useState } from 'react';
import { Check, Dices } from 'lucide-react';

export default function Header({
  watchedCount,
  totalCount,
  currentEraLabel,
  queueCount,
  unlockedBadgesCount,
  totalBadgesCount,
  sortMode,
  filtersOpen,
  onToggleTimeline,
  onToggleFilters,
  onOpenPassport,
  onOpenQueue,
  onRandomPick,
  onShareUrl,
}) {
  const [shareCopied, setShareCopied] = useState(false);

  const handleShareClick = async () => {
    await onShareUrl();
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  };

  return (
    <>
      {/* 1. Crimson Stats & Randomizer Strip */}
      <div className="border-b-2 border-[#0D0D0D] bg-[#E23636] px-4 py-1.5 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 font-mono text-xs font-bold uppercase tracking-wider">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>
              WATCHED: {watchedCount} / {totalCount}
            </span>
            <span className="hidden text-white/60 sm:inline">|</span>
            <span className="hidden sm:inline">MILESTONE: {currentEraLabel}</span>
          </div>

          <button
            type="button"
            onClick={onRandomPick}
            className="inline-flex items-center gap-1.5 border-2 border-[#0D0D0D] bg-[#0D0D0D] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#0D0D0D]"
          >
            <Dices className="h-3.5 w-3.5 text-[#E23636]" />
            RANDOM UNWATCHED PICK
          </button>
        </div>
      </div>

      {/* 2. Main Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 border-b-2 border-[#0D0D0D] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          {/* Wordmark */}
          <a
            href="#top"
            className="flex items-baseline gap-1.5 text-2xl font-black uppercase tracking-tight sm:text-3xl"
          >
            <span className="text-[#0D0D0D]">MARVEL</span>
            <span className="text-[#E23636]">ARCHIVE</span>
          </a>

          {/* Rectangular Brutalist Nav Buttons */}
          <nav className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleTimeline}
              className={`border-2 border-[#0D0D0D] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider transition ${
                sortMode === 'chronological'
                  ? 'bg-[#0D0D0D] text-white shadow-[3px_3px_0px_#E23636]'
                  : 'bg-white text-[#0D0D0D] shadow-[3px_3px_0px_#0D0D0D] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#0D0D0D]'
              }`}
            >
              TIMELINE
            </button>

            <button
              type="button"
              onClick={onToggleFilters}
              className={`border-2 border-[#0D0D0D] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider transition ${
                filtersOpen
                  ? 'bg-[#0D0D0D] text-white shadow-[3px_3px_0px_#E23636]'
                  : 'bg-white text-[#0D0D0D] shadow-[3px_3px_0px_#0D0D0D] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#0D0D0D]'
              }`}
            >
              FILTERS
            </button>

            <button
              type="button"
              onClick={onOpenPassport}
              className="border-2 border-[#0D0D0D] bg-white px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#0D0D0D] shadow-[3px_3px_0px_#0D0D0D] transition hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#0D0D0D]"
            >
              BADGES ({unlockedBadgesCount}/{totalBadgesCount})
            </button>

            <button
              type="button"
              onClick={onOpenQueue}
              className="border-2 border-[#0D0D0D] bg-white px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#0D0D0D] shadow-[3px_3px_0px_#0D0D0D] transition hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#0D0D0D]"
            >
              QUEUE ({queueCount})
            </button>

            <button
              type="button"
              onClick={handleShareClick}
              className="inline-flex items-center gap-1.5 border-2 border-[#0D0D0D] bg-[#E23636] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-[3px_3px_0px_#0D0D0D] transition hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#0D0D0D]"
            >
              {shareCopied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  COPIED
                </>
              ) : (
                'SHARE'
              )}
            </button>
          </nav>
        </div>
      </header>
    </>
  );
}
