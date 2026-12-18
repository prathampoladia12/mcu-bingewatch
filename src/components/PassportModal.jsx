import React, { useEffect } from 'react';
import { Award, Check, Lock, X } from 'lucide-react';
import BadgeArt from './BadgeArt';

const TIER_CONFIG = {
  Bronze: {
    ribbonLabel: '[★ BRONZE]',
    ribbonBg: 'bg-[#B87333] text-white',
    emblemBg: 'bg-[#FEF3C7]',
    cardAccentShadow: 'shadow-[6px_6px_0px_#B87333]',
    meterGradient: 'bg-gradient-to-r from-[#B87333] to-[#D97706]',
    starburstFill: '#D97706',
  },
  Silver: {
    ribbonLabel: '[◆ SILVER]',
    ribbonBg: 'bg-[#64748B] text-white',
    emblemBg: 'bg-[#E2E8F0]',
    cardAccentShadow: 'shadow-[6px_6px_0px_#64748B]',
    meterGradient: 'bg-gradient-to-r from-[#64748B] to-[#94A3B8]',
    starburstFill: '#94A3B8',
  },
  Gold: {
    ribbonLabel: '[☀ GOLD]',
    ribbonBg: 'bg-[#F59E0B] text-[#0D0D0D]',
    emblemBg: 'bg-[#FEF3C7]',
    cardAccentShadow: 'shadow-[6px_6px_0px_#D97706]',
    meterGradient: 'bg-gradient-to-r from-[#D97706] to-[#F59E0B]',
    starburstFill: '#F59E0B',
  },
  Platinum: {
    ribbonLabel: '[✦ PLATINUM]',
    ribbonBg: 'bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] text-white',
    emblemBg: 'bg-[#EDE9FE]',
    cardAccentShadow: 'shadow-[6px_6px_0px_#8B5CF6]',
    meterGradient: 'bg-gradient-to-r from-[#8B5CF6] via-[#38BDF8] to-[#E23636]',
    starburstFill: '#8B5CF6',
  },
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0D0D]/80 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto border-[3px] border-[#0D0D0D] bg-[#FAF9F6] p-6 shadow-[8px_8px_0px_#E23636]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b-[3px] border-[#0D0D0D] pb-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center border-[3px] border-[#0D0D0D] bg-[#E23636] text-white shadow-[4px_4px_0px_#0D0D0D]">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-2xl font-black uppercase tracking-tight text-[#0D0D0D] sm:text-3xl">
                MULTIVERSE PASSPORT
              </h2>
              <p className="font-mono text-xs font-bold uppercase text-[#0D0D0D]/80">
                RANK: <span className="text-[#E23636]">{rank}</span> · {unlockedCount}/
                {badges.length} TROPHIES · {watchedCount}/{totalCount} TITLES
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Passport"
            className="border-2 border-[#0D0D0D] bg-white p-2 text-[#0D0D0D] shadow-[3px_3px_0px_#0D0D0D] transition hover:bg-[#E23636] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Trophy Cards Grid */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {badges.map((badge) => {
            const tier = TIER_CONFIG[badge.tier] || TIER_CONFIG.Bronze;
            const pct = badge.target > 0 ? Math.min(100, Math.round((badge.current / badge.target) * 100)) : 0;

            return (
              <div
                key={badge.id}
                className={`comic-badge-halftone relative flex flex-col justify-between overflow-hidden border-[3px] border-[#0D0D0D] bg-[#FAF9F6] p-4 transition-all duration-200 ${
                  badge.unlocked
                    ? `${tier.cardAccentShadow} hover:-translate-y-1 hover:-rotate-1`
                    : 'shadow-[6px_6px_0px_#0D0D0D] hover:-translate-y-0.5'
                }`}
              >
                {/* Angled Jagged Rank Ribbon in Top Right */}
                <div
                  className={`absolute -right-1 top-3 z-20 -rotate-2 border-2 border-[#0D0D0D] px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider shadow-[2px_2px_0px_#0D0D0D] ${tier.ribbonBg}`}
                >
                  {tier.ribbonLabel}
                </div>

                {/* Locked Sepia / Halftone Wash Overlay */}
                {!badge.unlocked && (
                  <div className="pointer-events-none absolute inset-0 z-10 bg-[#B87333]/10 backdrop-saturate-50" />
                )}

                {/* Top Emblem + Title */}
                <div className="relative z-10">
                  <div className="flex items-center gap-3 pr-20">
                    {/* Comic Emblem Medallion */}
                    <div
                      className={`relative flex h-16 w-16 shrink-0 items-center justify-center border-[3px] border-[#0D0D0D] shadow-[3px_3px_0px_#0D0D0D] ${
                        badge.unlocked ? tier.emblemBg : 'bg-[#E5E0D5] grayscale-[60%] sepia-[25%]'
                      }`}
                    >
                      {badge.unlocked && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -inset-1.5 -z-10 opacity-35 blur-sm"
                          style={{ backgroundColor: tier.starburstFill }}
                        />
                      )}
                      <BadgeArt badgeId={badge.id} />
                    </div>

                    {/* Status Seal */}
                    <div>
                      {badge.unlocked ? (
                        <span className="inline-flex items-center gap-1 border-2 border-[#0D0D0D] bg-[#E23636] px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase text-white shadow-[2px_2px_0px_#0D0D0D]">
                          <Check className="h-3 w-3 stroke-[3]" />
                          UNLOCKED!
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 border-2 border-[#0D0D0D] bg-[#FAF9F6] px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase text-[#0D0D0D]/80 shadow-[2px_2px_0px_#0D0D0D]">
                          <Lock className="h-3 w-3" />
                          LOCKED
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-3.5 text-base font-black uppercase leading-tight tracking-tight text-[#0D0D0D]">
                    {badge.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs leading-relaxed text-[#0D0D0D]/75">
                    {badge.description}
                  </p>
                </div>

                {/* Chunky Segmented Comic Progress Meter */}
                <div className="relative z-10 mt-4 pt-2">
                  <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] font-extrabold uppercase">
                    <span className={badge.unlocked ? 'text-[#E23636]' : 'text-[#0D0D0D]/60'}>
                      {badge.unlocked ? 'COMPLETE' : `${pct}% PROGRESS`}
                    </span>
                    <span className="border border-[#0D0D0D] bg-white px-1.5 py-0.5 text-[#0D0D0D]">
                      {badge.current} / {badge.target}
                    </span>
                  </div>

                  <div className="relative h-5 w-full overflow-hidden border-2 border-[#0D0D0D] bg-white shadow-[2px_2px_0px_#0D0D0D]">
                    <div
                      className={`comic-stripes h-full transition-all duration-500 ${
                        badge.unlocked ? tier.meterGradient : 'bg-[#0D0D0D]/75'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                    {/* Segmented comic tick dividers */}
                    <div className="pointer-events-none absolute inset-0 grid grid-cols-4">
                      <div className="border-r border-[#0D0D0D]/25" />
                      <div className="border-r border-[#0D0D0D]/25" />
                      <div className="border-r border-[#0D0D0D]/25" />
                      <div />
                    </div>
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
