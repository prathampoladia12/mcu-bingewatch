import React from 'react';
import { BarChart3, Dices } from 'lucide-react';

export default function HeroSection({
  totalCount,
  watchedCount,
  sortMode,
  onToggleSortMode,
  onStartWatching,
  onSpinRandom,
  onToggleEraProgress,
}) {
  const pct = totalCount > 0 ? Math.round((watchedCount / totalCount) * 100) : 0;

  return (
    <section
      id="top"
      className="comic-paper-halftone border-b-2 border-[#0D0D0D] px-4 py-12 sm:px-6"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
        {/* Left Column */}
        <div className="max-w-2xl">
          <h1 className="text-5xl font-black uppercase leading-none tracking-tight sm:text-7xl">
            <span className="text-[#0D0D0D]">MARVEL</span>{' '}
            <span className="text-[#E23636]">ARCHIVE</span>
          </h1>

          <p className="mt-4 font-mono text-sm leading-relaxed text-[#0D0D0D]/80 sm:text-base">
            Complete chronological &amp; release archive: {totalCount} films, series, animations,
            and specials. Tick what you&apos;ve seen—progress saves automatically on this device.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStartWatching}
              className="border-2 border-[#0D0D0D] bg-[#E23636] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-[4px_4px_0px_#0D0D0D] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#0D0D0D]"
            >
              START WATCHING →
            </button>

            <span className="border-2 border-[#0D0D0D] bg-white px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#0D0D0D] shadow-[4px_4px_0px_#0D0D0D]">
              {totalCount} TITLES
            </span>

            <button
              type="button"
              onClick={onToggleSortMode}
              className="border-2 border-[#0D0D0D] bg-white px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#0D0D0D] shadow-[4px_4px_0px_#0D0D0D] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#0D0D0D]"
            >
              {sortMode === 'release' ? 'RELEASE ORDER' : 'CHRONOLOGICAL'}
            </button>
          </div>
        </div>

        {/* Right Column — Featured Challenge / Randomizer Card */}
        <div className="w-full max-w-xs border-2 border-[#0D0D0D] bg-[#0D0D0D] p-5 text-white shadow-[6px_6px_0px_#E23636]">
          <div className="flex items-center justify-between border-b border-white/20 pb-2.5 font-mono text-[11px] font-bold uppercase tracking-widest">
            <span className="text-[#E23636]">MYSTERY DECK</span>
            <span>{pct}% COMPLETE</span>
          </div>

          <h2 className="mt-3 text-xl font-black uppercase tracking-tight text-white">
            MULTIVERSE ROULETTE
          </h2>
          <p className="mt-1.5 font-mono text-xs leading-relaxed text-neutral-300">
            Can&apos;t decide what to watch next? Pull a random unwatched issue matching your active
            filters.
          </p>

          <div className="mt-5 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={onSpinRandom}
              className="inline-flex w-full items-center justify-center gap-2 border-2 border-white bg-[#E23636] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#0D0D0D]"
            >
              <Dices className="h-4 w-4" />
              Spin Random Title
            </button>

            <button
              type="button"
              onClick={onToggleEraProgress}
              className="inline-flex w-full items-center justify-center gap-2 border-2 border-white/40 bg-transparent px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white transition hover:border-white hover:bg-white hover:text-[#0D0D0D]"
            >
              <BarChart3 className="h-4 w-4" />
              View Era Progress
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
