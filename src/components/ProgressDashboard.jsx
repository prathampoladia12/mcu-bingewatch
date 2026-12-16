import React from 'react';
import { BarChart3, ChevronDown, ChevronUp } from 'lucide-react';
import { ERAS } from '../data/marvelCatalog';

export default function ProgressDashboard({ catalog, statuses, expanded, onToggleExpanded }) {
  const totalCount = catalog.length;
  const watchedCount = catalog.filter((item) => statuses[item.id] === 'watched').length;
  const watchingCount = catalog.filter((item) => statuses[item.id] === 'watching').length;
  const overallPct = totalCount > 0 ? Math.round((watchedCount / totalCount) * 100) : 0;

  return (
    <section id="era-progress" className="mx-auto mt-6 max-w-7xl px-4 sm:px-6">
      <div className="border-2 border-[#0D0D0D] bg-white p-4 shadow-[4px_4px_0px_#0D0D0D]">
        <button
          type="button"
          onClick={onToggleExpanded}
          className="flex w-full items-center justify-between text-left"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center border-2 border-[#0D0D0D] bg-[#E23636] text-white">
              <BarChart3 className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-mono text-sm font-extrabold uppercase tracking-wider text-[#0D0D0D]">
                ERA PROGRESS TRACKER
              </h2>
              <p className="font-mono text-xs text-[#0D0D0D]/70">
                <span className="font-bold text-[#E23636]">{overallPct}%</span> COMPLETE ({watchedCount}{' '}
                WATCHED{watchingCount > 0 ? `, ${watchingCount} WATCHING` : ''} OF {totalCount})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden h-3 w-40 border-2 border-[#0D0D0D] bg-[#FAF9F6] sm:block">
              <div
                className="h-full bg-[#E23636] transition-all duration-500"
                style={{ width: `${overallPct}%` }}
              />
            </div>
            <span className="border-2 border-[#0D0D0D] bg-[#FAF9F6] p-1 text-[#0D0D0D]">
              {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </span>
          </div>
        </button>

        {expanded && (
          <div className="mt-4 grid grid-cols-1 gap-3 border-t-2 border-[#0D0D0D] pt-4 sm:grid-cols-2 lg:grid-cols-4">
            {ERAS.map((era) => {
              const items = catalog.filter((item) => item.era === era.id);
              const done = items.filter((item) => statuses[item.id] === 'watched').length;
              const pct = items.length > 0 ? Math.round((done / items.length) * 100) : 0;

              return (
                <div
                  key={era.id}
                  className="border-2 border-[#0D0D0D] bg-[#FAF9F6] p-3"
                >
                  <div className="flex items-center justify-between font-mono">
                    <span className="text-xs font-extrabold uppercase text-[#0D0D0D]">
                      {era.label}
                    </span>
                    <span className="bg-[#0D0D0D] px-1.5 py-0.5 text-[11px] font-bold text-white">
                      {done}/{items.length}
                    </span>
                  </div>
                  <p className="mt-1 truncate font-mono text-[11px] text-[#0D0D0D]/70">
                    {era.subtitle}
                  </p>
                  <div className="mt-2.5 h-3 w-full border-2 border-[#0D0D0D] bg-white">
                    <div
                      className="h-full bg-[#E23636] transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-1.5 flex justify-between font-mono text-[10px] font-bold uppercase text-[#0D0D0D]/60">
                    <span>{era.range}</span>
                    <span>{pct}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
