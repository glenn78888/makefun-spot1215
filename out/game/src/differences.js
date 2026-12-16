// Structured catalog of 60 handcrafted differences (12 per stage) with exact coordinates,
// generous fair hit radii, subtle difficulty tiers, and celebratory discovery captions.

import { createSeededRng } from './stages.js';

export const DIFFERENCE_CATALOG = {
  atelier: [
    { id: 'clock_hands', x: 108, y: 122, r: 30, weight: 1, label: 'Pendulum clock hands shifted to 2:45' },
    { id: 'pendulum_silver', x: 108, y: 222, r: 24, weight: 1, label: 'Brass pendulum bob turned silver' },
    { id: 'window_moon', x: 300, y: 92, r: 26, weight: 1, label: 'Sun medallion in stained glass turned crescent moon' },
    { id: 'skyline_spire', x: 332, y: 174, r: 26, weight: 2, label: 'Clocktower spire missing in distant skyline' },
    { id: 'cuckoo_bird', x: 492, y: 120, r: 28, weight: 1, label: 'Cuckoo clock bird emerged from its shutter' },
    { id: 'jar_emerald', x: 472, y: 240, r: 24, weight: 1, label: 'Apothecary elixir bottle changed from amber to emerald' },
    { id: 'extra_key', x: 546, y: 238, r: 24, weight: 2, label: 'Third brass key hanging on the peg rack' },
    { id: 'cat_bell', x: 144, y: 406, r: 26, weight: 1, label: 'Sleeping cat collar bell turned bright teal' },
    { id: 'teacup_handle', x: 258, y: 374, r: 24, weight: 2, label: 'Teacup handle flipped to the opposite side' },
    { id: 'blueprint_gear', x: 356, y: 416, r: 28, weight: 2, label: 'Extra red compass circle drawn on blueprint' },
    { id: 'lamp_shade', x: 494, y: 320, r: 28, weight: 1, label: 'Desk lamp shade striped with warm ruby trim' },
    { id: 'fern_blossom', x: 58, y: 362, r: 26, weight: 2, label: 'Tiny golden blossom sprouting in the potted fern' },
  ],

  bakery: [
    { id: 'awning_stripe', x: 298, y: 112, r: 28, weight: 1, label: 'Center awning stripe swapped from cream to mint' },
    { id: 'sign_pretzel', x: 96, y: 138, r: 28, weight: 1, label: 'Hanging bakery sign shows a croissant instead of pretzel' },
    { id: 'lamp_glow', x: 522, y: 140, r: 26, weight: 1, label: 'Wrought-iron streetlamp lantern switched off' },
    { id: 'pigeon_facing', x: 410, y: 80, r: 24, weight: 2, label: 'Rooftop pigeon turned to face the canal' },
    { id: 'tart_berries', x: 242, y: 246, r: 24, weight: 2, label: 'Berry tart missing its center blueberry' },
    { id: 'macaron_color', x: 350, y: 250, r: 24, weight: 1, label: 'Top macaron tower layer turned lavender' },
    { id: 'chalk_price', x: 116, y: 342, r: 26, weight: 2, label: 'Chalkboard special heart icon replaced with a star' },
    { id: 'flower_tulip', x: 296, y: 318, r: 26, weight: 1, label: 'Extra coral tulip blooming in the window box' },
    { id: 'bike_bell', x: 470, y: 352, r: 26, weight: 2, label: 'Bicycle wicker basket gained a tucked baguette' },
    { id: 'bike_frame', x: 498, y: 416, r: 26, weight: 1, label: 'Vintage bicycle fender stripe changed to gold' },
    { id: 'canal_boat_flag', x: 158, y: 462, r: 26, weight: 2, label: 'Canal skiff bow painted crimson instead of teal' },
    { id: 'upper_shutter', x: 194, y: 58, r: 26, weight: 2, label: 'Upper window shutter latch missing its brass bolt' },
  ],

  conservatory: [
    { id: 'moon_phase', x: 300, y: 74, r: 28, weight: 1, label: 'Crescent moon through the glass dome inverted' },
    { id: 'star_constellation', x: 446, y: 86, r: 24, weight: 2, label: 'Bright North Star missing from right glass pane' },
    { id: 'left_lantern', x: 138, y: 162, r: 26, weight: 1, label: 'Left hanging glass lantern glowing violet instead of gold' },
    { id: 'right_lantern', x: 462, y: 170, r: 26, weight: 1, label: 'Right hanging lantern tassel missing' },
    { id: 'owl_eyes', x: 298, y: 264, r: 26, weight: 1, label: 'Stone owl pedestal gained glowing amber eyes' },
    { id: 'orchid_bloom', x: 110, y: 302, r: 26, weight: 2, label: 'Rare night orchid opened an extra fourth petal cluster' },
    { id: 'terrarium_mushroom', x: 498, y: 310, r: 26, weight: 1, label: 'Glass bell jar holds a glowing cyan mushroom' },
    { id: 'watering_can', x: 526, y: 410, r: 26, weight: 2, label: 'Copper watering can spout turned upward' },
    { id: 'koi_orange', x: 266, y: 432, r: 26, weight: 1, label: 'Golden koi fish swimming the opposite direction' },
    { id: 'lily_blossom', x: 368, y: 446, r: 24, weight: 2, label: 'Pink lotus bud vanished from the lily pad' },
    { id: 'monstera_leaf', x: 74, y: 430, r: 28, weight: 2, label: 'Small firefly perched on foreground fern frond' },
    { id: 'arch_finial', x: 300, y: 168, r: 24, weight: 2, label: 'Wrought-iron keystone rosette turned ruby' },
  ],

  cabin: [
    { id: 'porthole_lighthouse', x: 146, y: 126, r: 28, weight: 1, label: 'Distant lighthouse beam switched off outside left porthole' },
    { id: 'porthole_ship', x: 454, y: 126, r: 28, weight: 1, label: 'Tiny sailboat silhouette appeared in right porthole' },
    { id: 'map_compass', x: 300, y: 148, r: 26, weight: 2, label: 'Compass rose north arrow painted crimson' },
    { id: 'map_pin', x: 342, y: 196, r: 24, weight: 1, label: 'Extra emerald route pin stuck on the island chart' },
    { id: 'sextant_knob', x: 538, y: 246, r: 24, weight: 2, label: 'Hanging brass sextant turned upright' },
    { id: 'globe_ring', x: 118, y: 292, r: 28, weight: 1, label: 'Antique globe meridian band changed to silver' },
    { id: 'bottle_flag', x: 256, y: 314, r: 26, weight: 2, label: 'Ship-in-a-bottle mast flies a red pennant' },
    { id: 'candelabra_flame', x: 468, y: 274, r: 26, weight: 1, label: 'Middle candelabra candle extinguished' },
    { id: 'hourglass_sand', x: 374, y: 318, r: 24, weight: 2, label: 'Hourglass sand flipped into the upper bulb' },
    { id: 'wax_seal', x: 314, y: 396, r: 26, weight: 1, label: 'Captain scroll wax seal stamped in royal blue' },
    { id: 'book_bookmark', x: 180, y: 406, r: 26, weight: 2, label: 'Silk bookmark ribbon tucked out of leather ledger' },
    { id: 'rug_diamond', x: 432, y: 464, r: 28, weight: 2, label: 'Carpet corner motif swapped from diamond to star' },
  ],

  harbor: [
    { id: 'lighthouse_stripe', x: 112, y: 184, r: 28, weight: 1, label: 'Lighthouse tower gained an extra crimson band' },
    { id: 'lighthouse_beam', x: 148, y: 108, r: 28, weight: 1, label: 'Lighthouse lantern dome window turned emerald' },
    { id: 'clocktower_dial', x: 492, y: 162, r: 26, weight: 2, label: 'Harbor clocktower face switched from cream to gold' },
    { id: 'lantern_violet', x: 300, y: 108, r: 26, weight: 1, label: 'Center festival paper lantern glows turquoise' },
    { id: 'sail_emblem', x: 332, y: 224, r: 28, weight: 1, label: 'Moored sailboat mainsail gained a crescent emblem' },
    { id: 'boat_pennant', x: 316, y: 156, r: 24, weight: 2, label: 'Masthead wind pennant flying opposite direction' },
    { id: 'gull_perched', x: 448, y: 276, r: 24, weight: 1, label: 'Second seagull perched along the wooden rail' },
    { id: 'buoy_ring', x: 202, y: 332, r: 24, weight: 2, label: 'Floating harbor buoy bell cap missing' },
    { id: 'lifering_stripes', x: 96, y: 376, r: 26, weight: 1, label: 'Life preserver stripes changed from red to navy' },
    { id: 'cafe_umbrella', x: 506, y: 320, r: 28, weight: 1, label: 'Pier cafe umbrella trim switched to gold scallops' },
    { id: 'coffee_cup', x: 498, y: 408, r: 24, weight: 2, label: 'Steaming espresso saucer gained a pastry croissant' },
    { id: 'water_reflection', x: 256, y: 448, r: 28, weight: 2, label: 'Golden lantern reflection missing on harbor ripple' },
  ],
};

// Carefully balanced default campaign sets so every stage spreads differences across the whole canvas.
const CAMPAIGN_DEFAULT_IDS = {
  atelier: ['clock_hands', 'window_moon', 'cuckoo_bird', 'jar_emerald', 'cat_bell', 'blueprint_gear', 'lamp_shade'],
  bakery: ['awning_stripe', 'sign_pretzel', 'lamp_glow', 'tart_berries', 'macaron_color', 'flower_tulip', 'bike_bell', 'canal_boat_flag'],
  conservatory: ['moon_phase', 'left_lantern', 'right_lantern', 'owl_eyes', 'orchid_bloom', 'terrarium_mushroom', 'watering_can', 'koi_orange', 'lily_blossom'],
  cabin: ['porthole_lighthouse', 'porthole_ship', 'map_compass', 'map_pin', 'globe_ring', 'bottle_flag', 'candelabra_flame', 'hourglass_sand', 'wax_seal', 'book_bookmark'],
  harbor: ['lighthouse_stripe', 'lighthouse_beam', 'clocktower_dial', 'lantern_violet', 'sail_emblem', 'boat_pennant', 'gull_perched', 'buoy_ring', 'lifering_stripes', 'cafe_umbrella', 'coffee_cup'],
};

export function selectStageDifferences(stageId, count, options = {}) {
  const pool = DIFFERENCE_CATALOG[stageId] ?? [];
  const { remix = false, seed = 1 } = options;

  if (!remix && CAMPAIGN_DEFAULT_IDS[stageId]) {
    const preferred = CAMPAIGN_DEFAULT_IDS[stageId]
      .map((id) => pool.find((item) => item.id === id))
      .filter(Boolean);
    if (preferred.length >= count) {
      return preferred.slice(0, count).map((item) => ({ ...item }));
    }
  }

  const rng = createSeededRng(seed);
  const copy = pool.map((item) => ({ ...item }));
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy.slice(0, Math.min(count, copy.length));
}
