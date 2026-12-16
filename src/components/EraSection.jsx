import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import TitleCard from './TitleCard';

export default function EraSection({
  era,
  items,
  statuses,
  queueSet,
  sortMode,
  onStatusChange,
  onToggleQueue,
  onSelectTitle,
  onPosterLoaded,
}) {
  const [collapsed, setCollapsed] = useState(false);

  if (items.length === 0) return null;

  const watchedInGroup = items.filter((item) => statuses[item.id] === 'watched').length;

  return (
    <section className="mt-8">
      <button
        type="button"
        onClick={() => setCollapsed((prev) => !prev)}
        className="flex w-full items-center justify-between border-2 border-[#0D0D0D] bg-white px-4 py-3 text-left shadow-[4px_4px_0px_#0D0D0D] transition hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_#0D0D0D]"
      >
        <div className="flex items-center gap-3">
          <span className="border-2 border-[#0D0D0D] bg-[#E23636] p-1 text-white">
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-black uppercase tracking-tight text-[#0D0D0D] sm:text-2xl">
                {era.label}
              </h2>
              <span className="border border-[#0D0D0D] bg-[#FAF9F6] px-2 py-0.5 font-mono text-xs font-bold text-[#0D0D0D]">
                {era.range}
              </span>
            </div>
            <p className="font-mono text-xs text-[#0D0D0D]/70">{era.subtitle}</p>
          </div>
        </div>

        <span className="border-2 border-[#0D0D0D] bg-[#0D0D0D] px-3 py-1 font-mono text-xs font-bold uppercase text-white">
          {watchedInGroup} / {items.length} WATCHED
        </span>
      </button>

      {!collapsed && (
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {items.map((item) => (
            <TitleCard
              key={item.id}
              item={item}
              status={statuses[item.id] || 'unwatched'}
              inQueue={queueSet.has(item.id)}
              sortMode={sortMode}
              onStatusChange={onStatusChange}
              onToggleQueue={onToggleQueue}
              onSelect={onSelectTitle}
              onPosterLoaded={onPosterLoaded}
            />
          ))}
        </div>
      )}
    </section>
  );
}
