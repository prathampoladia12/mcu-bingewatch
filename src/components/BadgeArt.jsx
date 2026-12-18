import React from 'react';

export default function BadgeArt({ badgeId }) {
  switch (badgeId) {
    // 1. FIRST CONTACT (Bronze): Retro movie reel bursting into a cosmic portal with energy rays
    case 'first-contact':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          {/* Energy rays */}
          <path
            d="M32 4V12M32 52V60M4 32H12M52 32H60M11 11L17 17M47 47L53 53M53 11L47 17M17 47L11 53"
            stroke="#D97706"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Cosmic portal ring */}
          <circle cx="32" cy="32" r="19" fill="#B87333" stroke="#0D0D0D" strokeWidth="2.5" />
          <circle cx="32" cy="32" r="14" fill="#FDE68A" stroke="#0D0D0D" strokeWidth="2" />
          {/* Movie reel */}
          <circle cx="32" cy="32" r="9" fill="#E23636" stroke="#0D0D0D" strokeWidth="2.5" />
          <circle cx="32" cy="26.5" r="1.8" fill="#FAF9F6" stroke="#0D0D0D" strokeWidth="1.2" />
          <circle cx="32" cy="37.5" r="1.8" fill="#FAF9F6" stroke="#0D0D0D" strokeWidth="1.2" />
          <circle cx="26.5" cy="32" r="1.8" fill="#FAF9F6" stroke="#0D0D0D" strokeWidth="1.2" />
          <circle cx="37.5" cy="32" r="1.8" fill="#FAF9F6" stroke="#0D0D0D" strokeWidth="1.2" />
          {/* Stars */}
          <path d="M51 15L53 19L57 20L53 22L52 26L50 22L46 21L50 19Z" fill="#F59E0B" stroke="#0D0D0D" strokeWidth="1.5" />
        </svg>
      );

    // 2. PRE-MODERN PIONEER (Gold): Retro comic TV emitting superhero rays & stars
    case 'pre-modern-pioneer':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          {/* Antennas */}
          <path d="M24 18L16 8M40 18L48 8" stroke="#0D0D0D" strokeWidth="3" strokeLinecap="round" />
          <circle cx="16" cy="8" r="2.5" fill="#E23636" stroke="#0D0D0D" strokeWidth="1.8" />
          <circle cx="48" cy="8" r="2.5" fill="#F59E0B" stroke="#0D0D0D" strokeWidth="1.8" />
          {/* TV Body */}
          <rect x="10" y="18" width="44" height="34" rx="5" fill="#D97706" stroke="#0D0D0D" strokeWidth="2.5" />
          {/* Screen */}
          <rect x="15" y="23" width="26" height="24" rx="3" fill="#FEF3C7" stroke="#0D0D0D" strokeWidth="2" />
          {/* Lightning bolt on screen */}
          <path d="M30 26L23 35H29L26 44L35 33H29L30 26Z" fill="#E23636" stroke="#0D0D0D" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Dials */}
          <circle cx="47" cy="28" r="3" fill="#FAF9F6" stroke="#0D0D0D" strokeWidth="2" />
          <circle cx="47" cy="38" r="3" fill="#FAF9F6" stroke="#0D0D0D" strokeWidth="2" />
          {/* Stand */}
          <path d="M18 52L14 57M46 52L50 57" stroke="#0D0D0D" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    // 3. MILLENNIUM BLOCKBUSTER (Gold): Vintage cinema projector / starburst
    case 'early-blockbuster':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          {/* Light beam */}
          <path d="M40 31L59 20V48L40 37Z" fill="#FDE68A" stroke="#0D0D0D" strokeWidth="2" strokeLinejoin="round" />
          {/* Film reels */}
          <circle cx="20" cy="18" r="9" fill="#F59E0B" stroke="#0D0D0D" strokeWidth="2.5" />
          <circle cx="35" cy="20" r="7" fill="#E23636" stroke="#0D0D0D" strokeWidth="2.5" />
          <circle cx="20" cy="18" r="2.5" fill="#0D0D0D" />
          <circle cx="35" cy="20" r="2" fill="#0D0D0D" />
          {/* Projector body */}
          <rect x="12" y="27" width="28" height="18" rx="3" fill="#D97706" stroke="#0D0D0D" strokeWidth="2.5" />
          <rect x="38" y="30" width="6" height="10" fill="#0D0D0D" />
          {/* Tripod legs */}
          <path d="M22 45L14 57M26 45V57M30 45L38 57" stroke="#0D0D0D" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    // 4. INFINITY SAGA VETERAN (Platinum): Winged star shield with cosmic energy
    case 'infinity-saga-veteran':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          {/* Wings */}
          <path d="M12 24L4 17L7 29L13 31Z" fill="#E2E8F0" stroke="#0D0D0D" strokeWidth="2" strokeLinejoin="round" />
          <path d="M52 24L60 17L57 29L51 31Z" fill="#E2E8F0" stroke="#0D0D0D" strokeWidth="2" strokeLinejoin="round" />
          {/* Concentric Shield */}
          <circle cx="32" cy="34" r="21" fill="#E23636" stroke="#0D0D0D" strokeWidth="2.5" />
          <circle cx="32" cy="34" r="15.5" fill="#FAF9F6" stroke="#0D0D0D" strokeWidth="2" />
          <circle cx="32" cy="34" r="10.5" fill="#38BDF8" stroke="#0D0D0D" strokeWidth="2" />
          {/* Center Star */}
          <path
            d="M32 25L34.3 30.8L40.5 31.2L35.7 35.1L37.2 41.2L32 37.8L26.8 41.2L28.3 35.1L23.5 31.2L29.7 30.8Z"
            fill="#FAF9F6"
            stroke="#0D0D0D"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );

    // 5. MULTIVERSE EXPLORER (Silver): Dimensional portal rings
    case 'multiverse-explorer':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <ellipse cx="32" cy="32" rx="24" ry="11" transform="rotate(-25 32 32)" stroke="#0D0D0D" strokeWidth="3" fill="#CBD5E1" fillOpacity="0.45" />
          <ellipse cx="32" cy="32" rx="24" ry="11" transform="rotate(25 32 32)" stroke="#0D0D0D" strokeWidth="3" fill="#94A3B8" fillOpacity="0.45" />
          <circle cx="32" cy="32" r="10" fill="#E23636" stroke="#0D0D0D" strokeWidth="2.5" />
          <circle cx="32" cy="32" r="4" fill="#FAF9F6" stroke="#0D0D0D" strokeWidth="1.8" />
          <circle cx="14" cy="20" r="3" fill="#64748B" stroke="#0D0D0D" strokeWidth="1.8" />
          <circle cx="50" cy="44" r="3" fill="#64748B" stroke="#0D0D0D" strokeWidth="1.8" />
        </svg>
      );

    // 6. ANIMATED CONNOISSEUR (Silver): Comic ink brush & cel frame
    case 'animated-connoisseur':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <rect x="8" y="14" width="38" height="32" rx="3" fill="#E2E8F0" stroke="#0D0D0D" strokeWidth="2.5" />
          <rect x="13" y="19" width="28" height="22" fill="#94A3B8" stroke="#0D0D0D" strokeWidth="2" />
          {/* Starburst inside frame */}
          <path d="M27 22L29.5 27.5L35 28L30.5 31.5L32 37L27 33.8L22 37L23.5 31.5L19 28L24.5 27.5Z" fill="#E23636" stroke="#0D0D0D" strokeWidth="1.5" />
          {/* Ink brush */}
          <path d="M40 48L54 14L58 17L45 50Z" fill="#64748B" stroke="#0D0D0D" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M36 53C38 48 42 47 45 50C43 54 39 55 36 53Z" fill="#0D0D0D" />
        </svg>
      );

    // 7. X-GENE CARRIER (Silver): Bold X emblem with lightning
    case 'mutant-gene':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="22" fill="#64748B" stroke="#0D0D0D" strokeWidth="2.5" />
          <circle cx="32" cy="32" r="17" fill="#E2E8F0" stroke="#0D0D0D" strokeWidth="2" />
          <path
            d="M21 21L32 32L43 21M21 43L32 32L43 43"
            stroke="#0D0D0D"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21 21L32 32L43 21M21 43L32 32L43 43"
            stroke="#E23636"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    // 8. WEB-HEAD (Silver): Geometric spider-web emblem
    case 'web-head':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="22" fill="#E23636" stroke="#0D0D0D" strokeWidth="2.5" />
          <path
            d="M32 10V54M10 32H54M16 16L48 48M48 16L16 48"
            stroke="#0D0D0D"
            strokeWidth="2"
          />
          <circle cx="32" cy="32" r="14" stroke="#0D0D0D" strokeWidth="2" />
          <circle cx="32" cy="32" r="7" fill="#FAF9F6" stroke="#0D0D0D" strokeWidth="2" />
        </svg>
      );

    // 9. ONE-SHOT COLLECTOR (Gold): Classic film clapperboard with starburst
    case 'one-shot-collector':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <path d="M10 20L50 11L53 20L13 29Z" fill="#F59E0B" stroke="#0D0D0D" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M20 18L24 26M32 15L36 23M44 12L48 20" stroke="#0D0D0D" strokeWidth="2.5" />
          <rect x="12" y="26" width="40" height="27" rx="2" fill="#D97706" stroke="#0D0D0D" strokeWidth="2.5" />
          <path d="M32 31L34.5 36.5L40 37L35.5 40.5L37 46L32 42.8L27 46L28.5 40.5L24 37L29.5 36.5Z" fill="#FEF3C7" stroke="#0D0D0D" strokeWidth="1.8" />
        </svg>
      );

    // 10. MULTIVERSE TRAVELER (Gold): Comic globe & compass rays
    case 'multiverse-traveler':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="20" fill="#F59E0B" stroke="#0D0D0D" strokeWidth="2.5" />
          <ellipse cx="32" cy="32" rx="10" ry="20" stroke="#0D0D0D" strokeWidth="2" />
          <path d="M12 32H52M15 22H49M15 42H49" stroke="#0D0D0D" strokeWidth="2" />
          <path d="M32 6L35 14L32 12L29 14Z" fill="#E23636" stroke="#0D0D0D" strokeWidth="1.5" />
          <path d="M32 58L35 50L32 52L29 50Z" fill="#E23636" stroke="#0D0D0D" strokeWidth="1.5" />
        </svg>
      );

    // 11. THE WATCHER (Platinum): Cosmic Watcher eye in astral starburst
    case 'the-watcher':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <path
            d="M32 5L37 18L50 13L44 26L58 32L44 38L50 51L37 46L32 59L27 46L14 51L20 38L6 32L20 26L14 13L27 18Z"
            fill="#8B5CF6"
            stroke="#0D0D0D"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M14 32C19 23 25 19 32 19C39 19 45 23 50 32C45 41 39 45 32 45C25 45 19 41 14 32Z"
            fill="#FAF9F6"
            stroke="#0D0D0D"
            strokeWidth="2.5"
          />
          <circle cx="32" cy="32" r="7" fill="#38BDF8" stroke="#0D0D0D" strokeWidth="2" />
          <circle cx="32" cy="32" r="2.8" fill="#0D0D0D" />
          <circle cx="34.5" cy="29.5" r="1.4" fill="#FAF9F6" />
        </svg>
      );

    // 12. ABSOLUTE ARCHIVE MASTER (Platinum): Multi-gemmed Infinity Gauntlet / Crown with cosmic starburst
    case 'multiverse-master':
    default:
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          {/* Cosmic starburst */}
          <path
            d="M32 3L36 14L47 9L43 20L55 23L45 31L54 41L42 42L44 54L32 47L20 54L22 42L10 41L19 31L9 23L21 20L17 9L28 14Z"
            fill="#8B5CF6"
            stroke="#0D0D0D"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Gauntlet / Crown silhouette */}
          <path
            d="M18 44L15 24L24 31L32 18L40 31L49 24L46 44Z"
            fill="#F59E0B"
            stroke="#0D0D0D"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect x="18" y="44" width="28" height="8" rx="1.5" fill="#E2E8F0" stroke="#0D0D0D" strokeWidth="2.5" />
          {/* 6 Infinity Gems */}
          <circle cx="22" cy="38" r="2.3" fill="#38BDF8" stroke="#0D0D0D" strokeWidth="1.2" />
          <circle cx="27" cy="34" r="2.3" fill="#E23636" stroke="#0D0D0D" strokeWidth="1.2" />
          <circle cx="32" cy="29" r="2.6" fill="#FDE047" stroke="#0D0D0D" strokeWidth="1.2" />
          <circle cx="37" cy="34" r="2.3" fill="#10B981" stroke="#0D0D0D" strokeWidth="1.2" />
          <circle cx="42" cy="38" r="2.3" fill="#A855F7" stroke="#0D0D0D" strokeWidth="1.2" />
          <circle cx="32" cy="40" r="2.2" fill="#F97316" stroke="#0D0D0D" strokeWidth="1.2" />
        </svg>
      );
  }
}
