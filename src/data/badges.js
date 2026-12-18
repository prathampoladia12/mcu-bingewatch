import { CONTINUITIES, MARVEL_CATALOG } from './marvelCatalog';

export const BADGE_DEFINITIONS = [
  {
    id: 'first-contact',
    title: 'First Contact',
    description: 'Watch your very first Marvel title in the archive.',
    tier: 'Bronze',
    icon: 'Sparkles',
    evaluate: (statuses, catalog = MARVEL_CATALOG) => {
      const count = catalog.filter((item) => statuses[item.id] === 'watched').length;
      return { unlocked: count >= 1, current: Math.min(count, 1), target: 1 };
    },
  },
  {
    id: 'pre-modern-pioneer',
    title: 'Pre-Modern Pioneer',
    description: 'Watch all titles from the 1940s–1990s era.',
    tier: 'Gold',
    icon: 'Tv',
    evaluate: (statuses, catalog = MARVEL_CATALOG) => {
      const pool = catalog.filter((item) => item.era === '1940s–1990s');
      const count = pool.filter((item) => statuses[item.id] === 'watched').length;
      return { unlocked: pool.length > 0 && count >= pool.length, current: count, target: pool.length };
    },
  },
  {
    id: 'early-blockbuster',
    title: 'Millennium Blockbuster',
    description: 'Watch all titles from the 2000–2007 era.',
    tier: 'Gold',
    icon: 'Film',
    evaluate: (statuses, catalog = MARVEL_CATALOG) => {
      const pool = catalog.filter((item) => item.era === '2000–2007');
      const count = pool.filter((item) => statuses[item.id] === 'watched').length;
      return { unlocked: pool.length > 0 && count >= pool.length, current: count, target: pool.length };
    },
  },
  {
    id: 'infinity-saga-veteran',
    title: 'Infinity Saga Veteran',
    description: 'Complete all Phase 1–3 MCU Films (Iron Man to Far From Home).',
    tier: 'Platinum',
    icon: 'Shield',
    evaluate: (statuses, catalog = MARVEL_CATALOG) => {
      const pool = catalog.filter(
        (item) => item.era === '2008–2019' && item.format === 'MCU Film'
      );
      const count = pool.filter((item) => statuses[item.id] === 'watched').length;
      return { unlocked: pool.length > 0 && count >= pool.length, current: count, target: pool.length };
    },
  },
  {
    id: 'multiverse-explorer',
    title: 'Multiverse Explorer',
    description: 'Watch at least 10 titles from the 2020–2026 Multiverse Saga.',
    tier: 'Silver',
    icon: 'Orbit',
    evaluate: (statuses, catalog = MARVEL_CATALOG) => {
      const pool = catalog.filter((item) => item.era === '2020–2026');
      const count = pool.filter((item) => statuses[item.id] === 'watched').length;
      return { unlocked: count >= 10, current: Math.min(count, 10), target: 10 };
    },
  },
  {
    id: 'animated-connoisseur',
    title: 'Animated Connoisseur',
    description: 'Watch 15 Animated Series or Animated DTV features.',
    tier: 'Silver',
    icon: 'Palette',
    evaluate: (statuses, catalog = MARVEL_CATALOG) => {
      const pool = catalog.filter(
        (item) => item.format === 'Animated Series' || item.format === 'Animated DTV'
      );
      const count = pool.filter((item) => statuses[item.id] === 'watched').length;
      return { unlocked: count >= 15, current: Math.min(count, 15), target: 15 };
    },
  },
  {
    id: 'mutant-gene',
    title: 'X-Gene Carrier',
    description: 'Watch at least 8 Fox X-Men continuity titles.',
    tier: 'Silver',
    icon: 'Zap',
    evaluate: (statuses, catalog = MARVEL_CATALOG) => {
      const pool = catalog.filter((item) => item.continuity === 'Fox X-Men');
      const count = pool.filter((item) => statuses[item.id] === 'watched').length;
      return { unlocked: count >= 8, current: Math.min(count, 8), target: 8 };
    },
  },
  {
    id: 'web-head',
    title: 'Web-Head',
    description: 'Watch at least 6 Sony Spider-Verse continuity titles.',
    tier: 'Silver',
    icon: 'Compass',
    evaluate: (statuses, catalog = MARVEL_CATALOG) => {
      const pool = catalog.filter((item) => item.continuity === 'Sony Spider-Verse');
      const count = pool.filter((item) => statuses[item.id] === 'watched').length;
      return { unlocked: count >= 6, current: Math.min(count, 6), target: 6 };
    },
  },
  {
    id: 'one-shot-collector',
    title: 'One-Shot Collector',
    description: 'Watch all MCU One-Shot short films.',
    tier: 'Gold',
    icon: 'Clapperboard',
    evaluate: (statuses, catalog = MARVEL_CATALOG) => {
      const pool = catalog.filter((item) => item.format === 'One-Shot');
      const count = pool.filter((item) => statuses[item.id] === 'watched').length;
      return { unlocked: pool.length > 0 && count >= pool.length, current: count, target: pool.length };
    },
  },
  {
    id: 'multiverse-traveler',
    title: 'Multiverse Traveler',
    description: 'Watch at least 1 title from all 5 Marvel continuities.',
    tier: 'Gold',
    icon: 'Globe',
    evaluate: (statuses, catalog = MARVEL_CATALOG) => {
      const covered = CONTINUITIES.filter((cont) =>
        catalog.some((item) => item.continuity === cont && statuses[item.id] === 'watched')
      ).length;
      return { unlocked: covered === CONTINUITIES.length, current: covered, target: CONTINUITIES.length };
    },
  },
  {
    id: 'the-watcher',
    title: 'The Watcher',
    description: 'Reach 100 watched titles across the Marvel Multiverse.',
    tier: 'Platinum',
    icon: 'Eye',
    evaluate: (statuses, catalog = MARVEL_CATALOG) => {
      const count = catalog.filter((item) => statuses[item.id] === 'watched').length;
      return { unlocked: count >= 100, current: Math.min(count, 100), target: 100 };
    },
  },
  {
    id: 'multiverse-master',
    title: 'Absolute Archive Master',
    description: 'Complete every single Marvel title in the archive.',
    tier: 'Platinum',
    icon: 'Crown',
    evaluate: (statuses, catalog = MARVEL_CATALOG) => {
      const count = catalog.filter((item) => statuses[item.id] === 'watched').length;
      const target = catalog.length;
      return { unlocked: target > 0 && count >= target, current: count, target };
    },
  },
];
