import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Download,
  ListVideo,
  Share2,
  Trash2,
  X,
} from 'lucide-react';
import { formatIndexBadge } from '../utils/styles';

export default function BingeQueueDrawer({
  isOpen,
  onClose,
  queueItems,
  onMoveItem,
  onRemoveItem,
  onClearQueue,
  onSelectTitle,
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      source: 'Marvel Archive',
      count: queueItems.length,
      items: queueItems.map(({ id, title, format, releaseDate, era, continuity }) => ({
        id,
        title,
        format,
        releaseDate,
        era,
        continuity,
      })),
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `marvel-binge-queue-${queueItems.length}-titles.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyShareUrl = async () => {
    const ids = queueItems.map((i) => i.id).join(',');
    const shareUrl = `${window.location.origin}${window.location.pathname}?queue=${ids}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.history.replaceState(null, '', `?queue=${ids}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#0D0D0D]/70" onClick={onClose}>
      <aside
        className="flex h-full w-full max-w-md flex-col border-l-2 border-[#0D0D0D] bg-[#FAF9F6] shadow-[-8px_0px_0px_#0D0D0D]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-[#0D0D0D] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center border-2 border-[#0D0D0D] bg-[#E23636] text-white">
              <ListVideo className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase tracking-tight text-[#0D0D0D]">
                BINGE QUEUE
              </h2>
              <p className="font-mono text-xs font-bold uppercase text-[#0D0D0D]/65">
                {queueItems.length} {queueItems.length === 1 ? 'TITLE' : 'TITLES'} QUEUED
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Queue Drawer"
            className="border-2 border-[#0D0D0D] bg-white p-2 text-[#0D0D0D] shadow-[2px_2px_0px_#0D0D0D] transition hover:bg-[#E23636] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Queue List */}
        <div className="flex-1 overflow-y-auto p-4">
          {queueItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center border-2 border-dashed border-[#0D0D0D] bg-white p-8 text-center">
              <ListVideo className="h-10 w-10 text-[#0D0D0D]/40" />
              <p className="mt-3 font-mono text-sm font-extrabold uppercase text-[#0D0D0D]">
                QUEUE IS EMPTY
              </p>
              <p className="mt-1 font-mono text-xs text-[#0D0D0D]/65">
                Click <span className="font-bold text-[#E23636]">+ QUEUE</span> on any card to build
                a custom marathon, export JSON, or generate a shareable link.
              </p>
            </div>
          ) : (
            <ol className="space-y-2.5">
              {queueItems.map((item, idx) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-2 border-2 border-[#0D0D0D] bg-white p-3 shadow-[3px_3px_0px_#0D0D0D]"
                >
                  <button
                    type="button"
                    onClick={() => onSelectTitle(item)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <div className="flex items-center gap-2 font-mono">
                      <span className="text-xs font-extrabold text-[#E23636]">{idx + 1}.</span>
                      <span className="bg-[#0D0D0D] px-1.5 py-0.5 text-[10px] font-bold text-white">
                        {formatIndexBadge(item.id)}
                      </span>
                      <span className="truncate text-[11px] font-bold uppercase text-[#0D0D0D]/65">
                        {item.format}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-sm font-black uppercase text-[#0D0D0D] hover:text-[#E23636]">
                      {item.title}
                    </p>
                    <p className="font-mono text-[11px] text-[#0D0D0D]/60">
                      {item.releaseDate} · {item.continuity}
                    </p>
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => onMoveItem(idx, idx - 1)}
                      aria-label="Move up"
                      className="border-2 border-[#0D0D0D] bg-[#FAF9F6] p-1.5 text-[#0D0D0D] transition hover:bg-[#0D0D0D] hover:text-white disabled:opacity-30"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === queueItems.length - 1}
                      onClick={() => onMoveItem(idx, idx + 1)}
                      aria-label="Move down"
                      className="border-2 border-[#0D0D0D] bg-[#FAF9F6] p-1.5 text-[#0D0D0D] transition hover:bg-[#0D0D0D] hover:text-white disabled:opacity-30"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      aria-label="Remove from queue"
                      className="border-2 border-[#0D0D0D] bg-white p-1.5 text-[#0D0D0D] transition hover:bg-[#E23636] hover:text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>

        {/* Footer Actions */}
        {queueItems.length > 0 && (
          <div className="space-y-2 border-t-2 border-[#0D0D0D] bg-white p-4">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleCopyShareUrl}
                className="inline-flex items-center justify-center gap-1.5 border-2 border-[#0D0D0D] bg-[#E23636] px-3 py-2.5 font-mono text-xs font-bold uppercase text-white shadow-[3px_3px_0px_#0D0D0D] transition hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#0D0D0D]"
              >
                {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
                {copied ? 'LINK COPIED!' : 'SHARE URL'}
              </button>

              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center justify-center gap-1.5 border-2 border-[#0D0D0D] bg-white px-3 py-2.5 font-mono text-xs font-bold uppercase text-[#0D0D0D] shadow-[3px_3px_0px_#0D0D0D] transition hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#0D0D0D]"
              >
                <Download className="h-4 w-4" />
                EXPORT .JSON
              </button>
            </div>

            <button
              type="button"
              onClick={onClearQueue}
              className="w-full border-2 border-[#0D0D0D] bg-[#FAF9F6] py-2 font-mono text-xs font-bold uppercase text-[#0D0D0D] transition hover:bg-[#0D0D0D] hover:text-white"
            >
              CLEAR QUEUE
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
