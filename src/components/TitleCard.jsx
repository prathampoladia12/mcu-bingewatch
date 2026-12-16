import React, { useEffect, useRef, useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { hasValidPosterUrl } from '../services/catalogService';
import { fetchPosterAndMetadata, getCachedPoster } from '../utils/posterService';
import { formatIndexBadge } from '../utils/styles';

export default function TitleCard({
  item,
  status,
  inQueue,
  sortMode,
  onStatusChange,
  onToggleQueue,
  onSelect,
  onPosterLoaded,
}) {
  const cardRef = useRef(null);
  const directPoster = hasValidPosterUrl(item.posterUrl) ? item.posterUrl.trim() : null;
  const [posterUrl, setPosterUrl] = useState(
    () => directPoster || getCachedPoster(item.id)?.posterUrl || null
  );
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (directPoster) {
      setPosterUrl(directPoster);
      return;
    }

    const cached = getCachedPoster(item.id);
    if (cached) {
      setPosterUrl(cached.posterUrl || null);
      return;
    }

    const node = cardRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    let cancelled = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          fetchPosterAndMetadata(item).then((data) => {
            if (!cancelled && data?.posterUrl) {
              setPosterUrl(data.posterUrl);
              if (onPosterLoaded) onPosterLoaded();
            }
          });
        }
      },
      { rootMargin: '250px 0px' }
    );

    observer.observe(node);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [item, directPoster, onPosterLoaded]);

  const isWatched = status === 'watched';
  const isWatching = status === 'watching';

  const handleQuickToggleWatch = (e) => {
    e.stopPropagation();
    onStatusChange(item.id, isWatched ? 'unwatched' : 'watched');
  };

  return (
    <article
      id={`title-card-${item.id}`}
      ref={cardRef}
      className="group flex flex-col justify-between border-2 border-[#0D0D0D] bg-white shadow-[4px_4px_0px_#0D0D0D] transition-all hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[6px_6px_0px_#E23636]"
    >
      {/* Poster Frame */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(item)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(item);
          }
        }}
        className="relative aspect-[2/3] w-full cursor-pointer overflow-hidden border-b-2 border-[#0D0D0D] bg-[#FAF9F6] focus:outline-none"
      >
        {posterUrl && !imgError ? (
          <img
            src={posterUrl}
            alt={item.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between bg-[#FAF9F6] p-4">
            <div className="mt-8 border-t-2 border-[#0D0D0D] pt-3">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#E23636]">
                {item.format}
              </span>
              <h4 className="mt-1 line-clamp-3 font-display text-2xl leading-none tracking-wide text-[#0D0D0D]">
                {item.title}
              </h4>
            </div>
            <div className="border-t border-[#0D0D0D]/20 pt-2 font-mono text-[10px] font-bold uppercase text-[#0D0D0D]/60">
              {item.releaseDate}
            </div>
          </div>
        )}

        {/* Top-Left Monospace Index Badge */}
        <div className="absolute left-2 top-2 flex items-center gap-1">
          <span className="border-2 border-[#0D0D0D] bg-[#0D0D0D] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
            {formatIndexBadge(item.id)}
          </span>
          {sortMode === 'chronological' && (
            <span className="border-2 border-[#0D0D0D] bg-white px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#0D0D0D]">
              TL#{item.chronologicalOrder}
            </span>
          )}
        </div>

        {/* Top-Right Square Watch-Status Button */}
        <button
          type="button"
          onClick={handleQuickToggleWatch}
          aria-label={isWatched ? `Mark ${item.title} unwatched` : `Mark ${item.title} watched`}
          title={isWatched ? 'Watched (click to unwatch)' : 'Mark as Watched'}
          className={`absolute right-2 top-2 flex h-8 w-8 items-center justify-center border-2 border-[#0D0D0D] transition ${
            isWatched
              ? 'bg-[#E23636] text-white'
              : isWatching
              ? 'bg-[#0D0D0D] text-white'
              : 'bg-white text-[#0D0D0D] hover:bg-[#E23636] hover:text-white'
          }`}
        >
          {isWatched ? (
            <Check className="h-4 w-4 stroke-[3]" />
          ) : isWatching ? (
            <span className="h-2 w-2 bg-[#E23636]" />
          ) : null}
        </button>
      </div>

      {/* Card Footer */}
      <div className="flex flex-1 flex-col justify-between p-3">
        <div>
          <button
            type="button"
            onClick={() => onSelect(item)}
            className="text-left focus:outline-none"
          >
            <h3 className="line-clamp-2 text-sm font-black uppercase leading-snug tracking-tight text-[#0D0D0D] transition group-hover:text-[#E23636]">
              {item.title}
            </h3>
          </button>

          <p className="mt-1 font-mono text-[11px] font-bold uppercase text-[#0D0D0D]/65">
            {item.year} · {item.format}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 border-t-2 border-[#0D0D0D]/10 pt-2.5">
          <button
            type="button"
            onClick={() => onSelect(item)}
            className="font-mono text-[11px] font-bold uppercase text-[#0D0D0D] underline decoration-2 underline-offset-2 hover:text-[#E23636]"
          >
            DETAILS
          </button>

          <button
            type="button"
            onClick={() => onToggleQueue(item.id)}
            className={`inline-flex items-center gap-1 border-2 border-[#0D0D0D] px-2 py-1 font-mono text-[10px] font-bold uppercase transition ${
              inQueue
                ? 'bg-[#0D0D0D] text-white'
                : 'bg-white text-[#0D0D0D] hover:bg-[#E23636] hover:text-white'
            }`}
          >
            {inQueue ? (
              <>
                <Check className="h-3 w-3" />
                QUEUED
              </>
            ) : (
              <>
                <Plus className="h-3 w-3" />
                Queue
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
