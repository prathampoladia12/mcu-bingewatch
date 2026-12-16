import React, { useEffect, useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Eye,
  Layers,
  Loader2,
  Plus,
  Star,
  X,
} from 'lucide-react';
import { hasValidPosterUrl } from '../services/catalogService';
import { fetchPosterAndMetadata } from '../utils/posterService';
import {
  CONTINUITY_BADGE_STYLES,
  FORMAT_BADGE_STYLES,
  formatIndexBadge,
} from '../utils/styles';

function CriterionCoverFallback({ item }) {
  return (
    <div className="flex aspect-[2/3] w-full flex-col justify-between border-2 border-[#0D0D0D] bg-[#FAF9F6] p-5 shadow-[4px_4px_0px_#0D0D0D]">
      <div className="flex items-center justify-between border-b-2 border-[#0D0D0D] pb-2.5 font-mono">
        <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0D0D0D]">
          ARCHIVE EDITION
        </span>
        <span className="bg-[#0D0D0D] px-2 py-0.5 text-xs font-bold text-white">
          {formatIndexBadge(item.id)}
        </span>
      </div>

      <div className="my-auto py-4">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#E23636]">
          {item.format}
        </p>
        <h3 className="mt-2 font-display text-3xl leading-[1.02] tracking-wide text-[#0D0D0D]">
          {item.title}
        </h3>
        <div className="mt-4 h-1 w-12 bg-[#E23636]" />
        <p className="mt-3 font-mono text-xs text-[#0D0D0D]/75">{item.continuity}</p>
      </div>

      <div className="flex items-center justify-between border-t-2 border-[#0D0D0D] pt-2.5 font-mono text-[11px] font-bold uppercase text-[#0D0D0D]">
        <span>{item.releaseDate}</span>
        <span>{item.era}</span>
      </div>
    </div>
  );
}

export default function DetailModal({
  item,
  status,
  inQueue,
  onClose,
  onStatusChange,
  onToggleQueue,
}) {
  const [metadata, setMetadata] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!item) return;
    let active = true;
    setMetadata(null);
    setImgError(false);
    setLoading(true);

    fetchPosterAndMetadata(item)
      .then((data) => {
        if (active) setMetadata(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      active = false;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const formatStyle = FORMAT_BADGE_STYLES[item.format] || 'bg-white text-[#0D0D0D] border-[#0D0D0D]';
  const continuityStyle =
    CONTINUITY_BADGE_STYLES[item.continuity] || 'bg-white text-[#0D0D0D] border-[#0D0D0D]';

  const directPoster = item && hasValidPosterUrl(item.posterUrl) ? item.posterUrl.trim() : null;
  const resolvedPoster = directPoster || metadata?.posterUrl;
  const resolvedRuntime = item?.runtime || metadata?.runtime;
  const resolvedRating = item?.rating || metadata?.rating;
  const showPoster = Boolean(resolvedPoster && !imgError);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0D0D]/75 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border-2 border-[#0D0D0D] bg-white shadow-[8px_8px_0px_#E23636]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-20 border-2 border-[#0D0D0D] bg-white p-2 text-[#0D0D0D] shadow-[2px_2px_0px_#0D0D0D] transition hover:bg-[#E23636] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-12">
          {/* Poster / Criterion Fallback */}
          <div className="sm:col-span-5">
            {loading ? (
              <div className="flex aspect-[2/3] w-full flex-col items-center justify-center border-2 border-[#0D0D0D] bg-[#FAF9F6]">
                <Loader2 className="h-8 w-8 animate-spin text-[#E23636]" />
                <span className="mt-2 font-mono text-xs font-bold uppercase text-[#0D0D0D]">
                  LOADING...
                </span>
              </div>
            ) : showPoster ? (
              <img
                src={resolvedPoster}
                alt={`${item.title} poster`}
                onError={() => setImgError(true)}
                className="aspect-[2/3] w-full border-2 border-[#0D0D0D] object-cover shadow-[4px_4px_0px_#0D0D0D]"
              />
            ) : (
              <CriterionCoverFallback item={item} />
            )}
          </div>

          {/* Metadata & Controls */}
          <div className="flex flex-col justify-between sm:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 pr-10 font-mono">
                <span className="border-2 border-[#0D0D0D] bg-[#0D0D0D] px-2.5 py-0.5 text-xs font-bold text-white">
                  {formatIndexBadge(item.id)}
                </span>
                <span className={`border-2 px-2.5 py-0.5 text-xs font-bold uppercase ${formatStyle}`}>
                  {item.format}
                </span>
                <span className={`border-2 px-2 py-0.5 text-xs font-bold ${continuityStyle}`}>
                  {item.continuity}
                </span>
              </div>

              <h2 className="mt-3 text-3xl font-black uppercase leading-none tracking-tight text-[#0D0D0D] sm:text-4xl">
                {item.title}
              </h2>

              <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs font-bold text-[#0D0D0D]">
                <span className="inline-flex items-center gap-1.5 border-2 border-[#0D0D0D] bg-[#FAF9F6] px-2.5 py-1">
                  <Calendar className="h-3.5 w-3.5 text-[#E23636]" />
                  {item.releaseDate}
                </span>
                <span className="inline-flex items-center gap-1.5 border-2 border-[#0D0D0D] bg-[#FAF9F6] px-2.5 py-1">
                  <Layers className="h-3.5 w-3.5 text-[#0D0D0D]" />
                  {item.era}
                </span>
                <span className="inline-flex items-center gap-1.5 border-2 border-[#0D0D0D] bg-[#FAF9F6] px-2.5 py-1">
                  TL #{item.chronologicalOrder}
                </span>
                {resolvedRuntime && (
                  <span className="inline-flex items-center gap-1.5 border-2 border-[#0D0D0D] bg-[#FAF9F6] px-2.5 py-1">
                    <Clock className="h-3.5 w-3.5 text-[#E23636]" />
                    {resolvedRuntime}
                  </span>
                )}
                {resolvedRating && (
                  <span className="inline-flex items-center gap-1 border-2 border-[#0D0D0D] bg-[#E23636] px-2.5 py-1 text-white">
                    <Star className="h-3.5 w-3.5 fill-white" />
                    {resolvedRating}
                  </span>
                )}
              </div>

              <div className="mt-4 border-2 border-[#0D0D0D] bg-[#FAF9F6] p-3.5">
                <h3 className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#E23636]">
                  ARCHIVE SYNOPSIS
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#0D0D0D]">
                  {metadata?.overview || item.description}
                </p>
                {metadata?.overview && (
                  <p className="mt-2 border-t-2 border-[#0D0D0D]/15 pt-2 font-mono text-xs text-[#0D0D0D]/70">
                    CATALOG NOTE: {item.description}
                  </p>
                )}
              </div>
            </div>

            {/* Action Footer */}
            <div className="mt-6 flex flex-col gap-3 border-t-2 border-[#0D0D0D] pt-4">
              <div className="grid grid-cols-3 gap-1.5 border-2 border-[#0D0D0D] bg-[#FAF9F6] p-1">
                {[
                  { value: 'unwatched', label: 'UNWATCHED', icon: Eye },
                  { value: 'watching', label: 'WATCHING', icon: Clock },
                  { value: 'watched', label: 'WATCHED', icon: CheckCircle2 },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = status === opt.value;
                  let cls = 'text-[#0D0D0D] hover:bg-white';
                  if (active && opt.value === 'unwatched') {
                    cls = 'bg-[#0D0D0D] text-white';
                  } else if (active && opt.value === 'watching') {
                    cls = 'bg-[#0D0D0D] text-white border-b-2 border-[#E23636]';
                  } else if (active && opt.value === 'watched') {
                    cls = 'bg-[#E23636] text-white';
                  }
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => onStatusChange(item.id, opt.value)}
                      className={`flex items-center justify-center gap-1.5 py-2 font-mono text-[11px] font-bold uppercase transition ${cls}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onToggleQueue(item.id)}
                className={`inline-flex w-full items-center justify-center gap-1.5 border-2 border-[#0D0D0D] px-4 py-2.5 font-mono text-xs font-bold uppercase shadow-[4px_4px_0px_#0D0D0D] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#0D0D0D] ${
                  inQueue
                    ? 'bg-[#0D0D0D] text-white'
                    : 'bg-[#E23636] text-white'
                }`}
              >
                {inQueue ? (
                  <>
                    <Check className="h-4 w-4" />
                    IN BINGE QUEUE (CLICK TO REMOVE)
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" />
                    ADD TO BINGE QUEUE
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
