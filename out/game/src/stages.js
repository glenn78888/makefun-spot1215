// Stage definitions, difficulty progression, and deterministic PRNG for Endless Curio Mode.

export const PANEL_WIDTH = 600;
export const PANEL_HEIGHT = 520;
export const PANEL_GAP = 16;
export const CANVAS_WIDTH = PANEL_WIDTH * 2 + PANEL_GAP;
export const CANVAS_HEIGHT = PANEL_HEIGHT;

export const STAGES = [
  {
    id: 'atelier',
    index: 0,
    number: 1,
    title: "Clockmaker's Atelier",
    subtitle: 'Sunlit Horology Workshop',
    tier: 'NOVICE',
    tierClass: 'tier-novice',
    diffCount: 7,
    timeLimit: 110,
    hints: 3,
    basePoints: 200,
    accent: '#f0b859',
    description: 'Warm morning light across brass timepieces, apothecary jars, and a dozing workshop cat.',
  },
  {
    id: 'bakery',
    index: 1,
    number: 2,
    title: 'Sunlit Canal Bakery',
    subtitle: 'Riverside Patisserie Window',
    tier: 'APPRENTICE',
    tierClass: 'tier-apprentice',
    diffCount: 8,
    timeLimit: 110,
    hints: 3,
    basePoints: 220,
    accent: '#f28482',
    description: 'Striped awning, flaky pastries, terracotta blooms, and a moored wooden skiff.',
  },
  {
    id: 'conservatory',
    index: 2,
    number: 3,
    title: 'Midnight Conservatory',
    subtitle: 'Moonlit Glass Botanical Dome',
    tier: 'SLEUTH',
    tierClass: 'tier-sleuth',
    diffCount: 9,
    timeLimit: 115,
    hints: 3,
    basePoints: 250,
    accent: '#5ce0c8',
    description: 'Starlit ironwork arches, glowing paper lanterns, koi ripples, and rare nocturnal orchids.',
  },
  {
    id: 'cabin',
    index: 3,
    number: 4,
    title: "Cartographer's Cabin",
    subtitle: 'Voyager Study at Sea',
    tier: 'DETECTIVE',
    tierClass: 'tier-detective',
    diffCount: 10,
    timeLimit: 120,
    hints: 3,
    basePoints: 280,
    accent: '#ff9c54',
    description: 'Nautical sea charts, brass portholes, ship-in-a-bottle, sextant, and wax-sealed logs.',
  },
  {
    id: 'harbor',
    index: 4,
    number: 5,
    title: 'Lantern Harbor Twilight',
    subtitle: 'Sunset Lighthouse Pier',
    tier: 'MASTER',
    tierClass: 'tier-master',
    diffCount: 11,
    timeLimit: 125,
    hints: 3,
    basePoints: 320,
    accent: '#ff6b8b',
    description: 'Golden twilight over the striped lighthouse, festival lanterns, sailboats, and pier cafe.',
  },
];

export function createSeededRng(seed) {
  let state = (seed >>> 0) || 1;
  return function nextRandom() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getStageById(stageId) {
  return STAGES.find((stage) => stage.id === stageId) ?? STAGES[0];
}

export function buildEndlessRoundConfig(roundNumber, seedBase) {
  const baseStage = STAGES[(roundNumber - 1) % STAGES.length];
  const diffCount = Math.min(12, 8 + Math.floor((roundNumber - 1) / 2));
  const timeLimit = Math.max(70, 112 - (roundNumber - 1) * 5);
  return {
    ...baseStage,
    title: `${baseStage.title} · Remix #${roundNumber}`,
    tier: 'ENDLESS',
    tierClass: 'tier-endless',
    diffCount,
    timeLimit,
    hints: 2,
    basePoints: 260 + roundNumber * 25,
    endlessRound: roundNumber,
    seed: (seedBase + roundNumber * 9973) >>> 0,
  };
}
