import React, { useState } from 'react';
import { hasValidPosterUrl } from '../services/catalogService';
import { getCachedPoster } from '../utils/posterService';
import { formatIndexBadge } from '../utils/styles';

export default function FilmstripScrubber({ items, statuses }) {
  const [hovered, setHovered] = useState(null);

  const handleScrollTo = (id) => {
    const el = document.getElementById(`title-card-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <>
      <aside
        aria-label="Filmstrip Scrubber"
        className="fixed bottom-6 right-3 top-36 z-30 hidden w-12 flex-col gap-1 overflow-y-auto border-2 border-[#0D0D0D] bg-white p-1 shadow-[3px_3px_0px_#0D0D0D] xl:flex"
      >
        {items.map((item) => {
          const directPoster = hasValidPosterUrl(item.posterUrl) ? item.posterUrl.trim() : null;
          const cached = getCachedPoster(item.id);
          const thumbUrl = directPoster || cached?.posterUrl;
          const isWatched = statuses[item.id] === 'watched';

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleScrollTo(item.id)}
              onMouseEnter={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setHovered({ item, top: rect.top + rect.height / 2 });
              }}
              onMouseLeave={() => setHovered(null)}
              aria-label={`Jump to ${item.title}`}
              className={`group relative block aspect-[2/3] w-full shrink-0 overflow-hidden border transition ${
                isWatched
                  ? 'border-[#E23636] ring-1 ring-[#E23636]'
                  : 'border-[#0D0D0D] hover:border-[#E23636]'
              }`}
            >
              {thumbUrl ? (
                <img
                  src={thumbUrl}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div
                  className={`flex h-full w-full items-center justify-center font-mono text-[8px] font-bold ${
                    isWatched ? 'bg-[#E23636] text-white' : 'bg-[#FAF9F6] text-[#0D0D0D]'
                  }`}
                >
                  {String(item.id).padStart(3, '0')}
                </div>
              )}
            </button>
          );
        })}
      </aside>

      {hovered && (
        <div
          style={{ top: hovered.top }}
          className="pointer-events-none fixed right-16 z-40 hidden -translate-y-1/2 border-2 border-[#0D0D0D] bg-[#0D0D0D] px-2.5 py-1.5 font-mono text-[11px] font-bold text-white shadow-[3px_3px_0px_#E23636] xl:block"
        >
          <span className="text-[#E23636]">{formatIndexBadge(hovered.item.id)}</span>{' '}
          {hovered.item.title}
        </div>
      )}
    </>
  );
}
