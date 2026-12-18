import React, { useEffect } from 'react';
import {
  Award,
  Clapperboard,
  Compass,
  Crown,
  Eye,
  Film,
  Globe,
  Lock,
  Orbit,
  Palette,
  Shield,
  Sparkles,
  Tv,
  X,
  Zap,
} from 'lucide-react';

const ICON_MAP = {
  Sparkles,
  Tv,
  Film,
  Shield,
  Orbit,
  Palette,
  Zap,
  Compass,
  Clapperboard,
  Globe,
  Eye,
  Crown,
};

function getAgentRank(watchedCount, totalCount) {
  if (totalCount > 0 && watchedCount >= totalCount) return 'ABSOLUTE WATCHER';
  if (watchedCount >= 150) return 'SORCERER SUPREME';
  if (watchedCount >= 75) return 'EARTH-616 AVENGER';
  if (watchedCount >= 25) return 'S.H.I.E.L.D. FIELD AGENT';
  if (watchedCount >= 1) return 'MULTIVERSE RECRUIT';
  return 'UNINITIATED OBSERVER';
}

export default function PassportModal({
  isOpen,
  onClose,
  badges,
  watchedCount,
  totalCount,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const unlockedCount = badges.filter((b) => b.unlocked).length;
  const rank = getAgentRank(watchedCount, totalCount);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0D0D]/75 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-4xl overflow-y-auto border-2 border-[#0D0D0D] bg-[#FAF9F6] p-6 shadow-[8px_8px_0px_#E23636]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b-2 border-[#0D0D0D] pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center border-2 border-[#0D0D0D] bg-[#E23636] text-white shadow-[3px_3px_0px_#0D0D0D]">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-2xl font-black uppercase tracking-tight text-[#0D0D0D] sm:text-3xl">
                MULTIVERSE PASSPORT
              </h2>
              <p className="font-mono text-xs font-bold uppercase text-[#0D0D0D]/75">
                RANK: <span className="text-[#E23636]">{rank}</span> · {unlockedCount}/
                {badges.length} BADGES ({watchedCount}/{totalCount} WATCHED)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Passport"
            className="border-2 border-[#0D0D0D] bg-white p-2 text-[#0D0D0D] shadow-[2px_2px_0px_#0D0D0D] transition hover:bg-[#E23636] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {badges.map((badge) => {
            const Icon = ICON_MAP[badge.icon] || Award;
            const pct = badge.target > 0 ? Math.round((badge.current / badge.target) * 100) : 0;

            return (
              <div
                key={badge.id}
                className={`flex flex-col justify-between border-2 border-[#0D0D0D] p-4 ${
                  badge.unlocked
                    ? 'bg-white shadow-[4px_4px_0px_#E23636]'
                    : 'bg-white/70 opacity-85 shadow-[3px_3px_0px_#0D0D0D]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`flex h-10 w-10 items-center justify-center border-2 border-[#0D0D0D] ${
                        badge.unlocked ? 'bg-[#E23636] text-white' : 'bg-[#FAF9F6] text-[#0D0D0D]'
                      }`}
                    >
                      {badge.unlocked ? <Icon className="h-5 w-5" /> : <Lock className="h-4 w-4" />}
                    </div>

                    <span
                      className={`border-2 border-[#0D0D0D] px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                        badge.unlocked ? 'bg-[#0D0D0D] text-white' : 'bg-[#FAF9F6] text-[#0D0D0D]'
                      }`}
                    >
                      {badge.tier}
                    </span>
                  </div>

                  <h3 className="mt-3 text-sm font-black uppercase tracking-tight text-[#0D0D0D]">
                    {badge.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs leading-relaxed text-[#0D0D0D]/70">
                    {badge.description}
                  </p>
                </div>

                <div className="mt-4">
                  <div className="flex justify-between font-mono text-[11px] font-bold uppercase">
                    <span className={badge.unlocked ? 'text-[#E23636]' : 'text-[#0D0D0D]/60'}>
                      {badge.unlocked ? 'UNLOCKED' : 'LOCKED'}
                    </span>
                    <span className="text-[#0D0D0D]">
                      {badge.current}/{badge.target}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full border-2 border-[#0D0D0D] bg-[#FAF9F6]">
                    <div
                      className={`h-full transition-all duration-500 ${
                        badge.unlocked ? 'bg-[#E23636]' : 'bg-[#0D0D0D]'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
