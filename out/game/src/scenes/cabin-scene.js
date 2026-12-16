// Stage 4: The Cartographer's Cabin — timber ship cabin with dual brass portholes,
// pinned nautical chart, antique globe, ship-in-a-bottle, candelabra, hourglass, and wax-sealed log.

import {
  INK,
  drawPaperGrain,
  drawRadialGlow,
  drawSoftShadow,
  drawStar,
  drawVerticalGradient,
  drawWoodPlanks,
  fillStrokeRoundedRect,
  hasDiff,
} from '../scene-art.js';
import { PANEL_HEIGHT, PANEL_WIDTH } from '../stages.js';

export function renderCabinScene(ctx, diffs) {
  // Warm mahogany cabin timber walls with overhead deck beam ribs
  drawWoodPlanks(ctx, 0, 0, PANEL_WIDTH, 324, '#543225', '#361e16', 26);
  fillStrokeRoundedRect(ctx, 0, 0, PANEL_WIDTH, 16, 0, '#3f2319', INK, 1.6);
  for (const bx of [54, 206, 394, 546]) {
    fillStrokeRoundedRect(ctx, bx - 6, 14, 12, 34, 2, '#47281c', INK, 1.4);
  }

  // Horizontal oak wainscoting beam
  fillStrokeRoundedRect(ctx, 0, 294, PANEL_WIDTH, 16, 0, '#784931', INK, 2);

  // Left & Right Brass Portholes (porthole_lighthouse at 146,126; porthole_ship at 454,126)
  drawBrassPorthole(ctx, 146, 126, 'left', diffs);
  drawBrassPorthole(ctx, 454, 126, 'right', diffs);

  // Center Wall: Pinned Nautical Sea Chart (map_compass at 300,148; map_pin at 342,196)
  drawNauticalChart(ctx, diffs);

  // Far Right Wall: Hanging Brass Sextant (sextant_knob at 538, 246)
  drawHangingSextant(ctx, diffs);

  // Cabin plank floor & Persian rug lower right (rug_diamond at 432, 464)
  drawCabinFloorAndRug(ctx, diffs);

  // Large captain's writing desk
  drawCaptainDesk(ctx);

  // Desk items: Antique globe, Ship-in-a-bottle, Hourglass, Candelabra, Leather tomes, Wax-sealed scroll
  drawAntiqueGlobe(ctx, diffs);
  drawShipInBottle(ctx, diffs);
  drawHourglass(ctx, diffs);
  drawCandelabra(ctx, diffs);
  drawLeatherTomes(ctx, diffs);
  drawCaptainScroll(ctx, diffs);

  drawPaperGrain(ctx, PANEL_WIDTH, PANEL_HEIGHT, 0.04);
}

function drawBrassPorthole(ctx, cx, cy, side, diffs) {
  ctx.save();
  // Outer brass bezel
  ctx.fillStyle = '#c9943e';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(cx, cy, 56, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Rivet bolts around brass rim
  ctx.fillStyle = '#f2cc70';
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI * 2 * i) / 8;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * 48, cy + Math.sin(a) * 48, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Circular ocean vista clip
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, 41, 0, Math.PI * 2);
  ctx.clip();

  drawVerticalGradient(ctx, cx - 42, cy - 42, 84, 52, [
    [0, '#2a4a78'],
    [0.65, '#6489b2'],
    [1, '#e8b989'],
  ]);
  drawVerticalGradient(ctx, cx - 42, cy + 10, 84, 34, [
    [0, '#215475'],
    [1, '#12344d'],
  ]);

  if (side === 'left') {
    // Distant rocky island & miniature lighthouse
    ctx.fillStyle = '#3c394d';
    ctx.beginPath();
    ctx.arc(cx - 10, cy + 14, 18, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#f3ebd8';
    ctx.fillRect(cx - 14, cy - 12, 8, 22);
    ctx.fillStyle = '#d94d56';
    ctx.fillRect(cx - 15, cy - 16, 10, 5);

    // Lighthouse sweeping beam (porthole_lighthouse at 146, 126)
    if (!hasDiff(diffs, 'porthole_lighthouse')) {
      ctx.fillStyle = 'rgba(255, 236, 146, 0.72)';
      ctx.beginPath();
      ctx.moveTo(cx - 8, cy - 13);
      ctx.lineTo(cx + 38, cy - 26);
      ctx.lineTo(cx + 38, cy - 2);
      ctx.closePath();
      ctx.fill();
    }
  } else {
    // Ocean clouds
    ctx.fillStyle = 'rgba(255, 240, 224, 0.55)';
    ctx.beginPath();
    ctx.arc(cx - 14, cy - 16, 10, 0, Math.PI * 2);
    ctx.arc(cx, cy - 18, 12, 0, Math.PI * 2);
    ctx.fill();

    // Distant sailboat silhouette (porthole_ship at 454, 126)
    if (hasDiff(diffs, 'porthole_ship')) {
      ctx.fillStyle = '#2d2433';
      ctx.beginPath();
      ctx.moveTo(cx - 14, cy + 10);
      ctx.lineTo(cx + 16, cy + 10);
      ctx.lineTo(cx + 10, cy + 17);
      ctx.lineTo(cx - 9, cy + 17);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fff3d6';
      ctx.beginPath();
      ctx.moveTo(cx, cy - 16);
      ctx.lineTo(cx + 12, cy + 7);
      ctx.lineTo(cx, cy + 7);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx - 2, cy - 11);
      ctx.lineTo(cx - 11, cy + 7);
      ctx.lineTo(cx - 2, cy + 7);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Glass glare streak
  ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.beginPath();
  ctx.moveTo(cx - 28, cy - 36);
  ctx.lineTo(cx - 10, cy - 36);
  ctx.lineTo(cx - 32, cy + 28);
  ctx.lineTo(cx - 42, cy + 28);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 41, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawNauticalChart(ctx, diffs) {
  // Parchment sea map pinned between portholes
  fillStrokeRoundedRect(ctx, 218, 86, 164, 148, 4, '#ead7b0', INK, 2);

  // Subtle latitude/longitude grid
  ctx.strokeStyle = 'rgba(116, 84, 52, 0.25)';
  ctx.lineWidth = 1;
  for (let gx = 246; gx < 375; gx += 28) {
    ctx.beginPath();
    ctx.moveTo(gx, 92);
    ctx.lineTo(gx, 228);
    ctx.stroke();
  }
  for (let gy = 114; gy < 224; gy += 28) {
    ctx.beginPath();
    ctx.moveTo(224, gy);
    ctx.lineTo(376, gy);
    ctx.stroke();
  }

  // Charted archipelago islands
  ctx.fillStyle = '#c5a976';
  ctx.strokeStyle = '#6f5232';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(258, 190, 24, 16, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(344, 198, 20, 14, 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Dotted sea voyage line
  ctx.strokeStyle = '#9e3b38';
  ctx.lineWidth = 1.8;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(260, 186);
  ctx.quadraticCurveTo(300, 164, 342, 196);
  ctx.stroke();
  ctx.setLineDash([]);

  // Compass Rose (map_compass at 300, 148)
  ctx.save();
  ctx.translate(300, 148);
  drawStar(ctx, 0, 0, 4, 20, 6, '#70553c', INK, 1.2);
  // North arrow changes color: gold vs bright crimson!
  ctx.fillStyle = hasDiff(diffs, 'map_compass') ? '#e83f4d' : '#f2c557';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(0, -24);
  ctx.lineTo(6, -5);
  ctx.lineTo(-6, -5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Corner pins
  for (const [px, py] of [[226, 94], [374, 94], [226, 226], [374, 226]]) {
    ctx.fillStyle = '#d94d4d';
    ctx.beginPath();
    ctx.arc(px, py, 3.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Extra emerald route pin on right island (map_pin at 342, 196)
  if (hasDiff(diffs, 'map_pin')) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(342, 196);
    ctx.lineTo(348, 184);
    ctx.stroke();
    ctx.fillStyle = '#36e095';
    ctx.beginPath();
    ctx.arc(348, 182, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
}

function drawHangingSextant(ctx, diffs) {
  // Hanging brass sextant on right timber bulkhead (sextant_knob at 538, 246)
  const flipped = hasDiff(diffs, 'sextant_knob');
  ctx.save();
  ctx.translate(538, 246);
  if (flipped) ctx.scale(1, -1);
  ctx.strokeStyle = '#e5b857';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.lineTo(-20, 14);
  ctx.arc(0, -18, 36, Math.PI * 0.34, Math.PI * 0.66);
  ctx.lineTo(0, -18);
  ctx.stroke();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = '#f5d278';
  ctx.beginPath();
  ctx.arc(0, -18, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawCabinFloorAndRug(ctx, diffs) {
  drawWoodPlanks(ctx, 0, 412, PANEL_WIDTH, PANEL_HEIGHT - 412, '#42261c', '#2c1811', 20);

  // Patterned Persian rug peeking out lower right (rug_diamond at 432, 464)
  fillStrokeRoundedRect(ctx, 356, 434, 214, 72, 4, '#7d2836', '#e0b359', 2.4);
  fillStrokeRoundedRect(ctx, 368, 444, 190, 52, 2, '#5a1e2b', '#c99345', 1.5);

  if (hasDiff(diffs, 'rug_diamond')) {
    drawStar(ctx, 432, 468, 5, 16, 7, '#f2c96b', INK, 1.3);
  } else {
    ctx.fillStyle = '#f2c96b';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(432, 452);
    ctx.lineTo(448, 468);
    ctx.lineTo(432, 484);
    ctx.lineTo(416, 468);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

function drawCaptainDesk(ctx) {
  // Massive oak study desk
  const grad = ctx.createLinearGradient(0, 322, 0, 444);
  grad.addColorStop(0, '#8a5434');
  grad.addColorStop(1, '#5d341e');
  ctx.fillStyle = grad;
  ctx.fillRect(28, 322, 544, 114);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 322, 544, 114);
  // Desk trim rail
  fillStrokeRoundedRect(ctx, 20, 316, 560, 12, 3, '#a86b42', INK, 2);
}

function drawAntiqueGlobe(ctx, diffs) {
  const cx = 118;
  const cy = 292;
  drawSoftShadow(ctx, cx, cy + 56, 30, 8, 0.32);

  // Turned wooden stand
  fillStrokeRoundedRect(ctx, cx - 24, cy + 44, 48, 12, 4, '#6b3e24', INK, 1.8);
  fillStrokeRoundedRect(ctx, cx - 6, cy + 28, 12, 18, 2, '#824d2d', INK, 1.6);

  // Ocean sphere
  ctx.fillStyle = '#477c8f';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Continents
  ctx.fillStyle = '#cfb276';
  ctx.beginPath();
  ctx.ellipse(cx - 10, cy - 8, 14, 10, 0.3, 0, Math.PI * 2);
  ctx.ellipse(cx + 12, cy + 6, 12, 14, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // Meridian arc ring (globe_ring at 118, 292): brass gold vs polished silver!
  ctx.strokeStyle = hasDiff(diffs, 'globe_ring') ? '#dce8f5' : '#f0c054';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 39, -Math.PI * 0.65, Math.PI * 0.65);
  ctx.stroke();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.2;
  ctx.stroke();
}

function drawShipInBottle(ctx, diffs) {
  const cx = 256;
  const cy = 324;
  drawSoftShadow(ctx, cx, cy + 16, 48, 8, 0.28);

  // Wooden cradle
  fillStrokeRoundedRect(ctx, cx - 34, cy + 10, 68, 9, 3, '#693c24', INK, 1.5);

  // Glass bottle silhouette
  ctx.fillStyle = 'rgba(176, 228, 232, 0.28)';
  ctx.strokeStyle = '#bce6ec';
  ctx.lineWidth = 2;
  fillStrokeRoundedRect(ctx, cx - 44, cy - 22, 74, 34, 14, 'rgba(176, 228, 232, 0.24)', '#b4dce3', 2);
  fillStrokeRoundedRect(ctx, cx + 28, cy - 11, 20, 12, 3, 'rgba(176, 228, 232, 0.3)', '#b4dce3', 1.8);
  // Cork stopper
  fillStrokeRoundedRect(ctx, cx + 44, cy - 10, 9, 10, 2, '#b97e48', INK, 1.4);

  // Miniature ocean & galleon inside
  ctx.fillStyle = '#256c8a';
  ctx.fillRect(cx - 40, cy + 2, 66, 8);
  ctx.fillStyle = '#6c3b20';
  ctx.beginPath();
  ctx.moveTo(cx - 24, cy + 2);
  ctx.lineTo(cx + 12, cy + 2);
  ctx.lineTo(cx + 6, cy + 8);
  ctx.lineTo(cx - 18, cy + 8);
  ctx.closePath();
  ctx.fill();

  // Masts & sails
  ctx.strokeStyle = '#472a18';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(cx - 10, cy + 2);
  ctx.lineTo(cx - 10, cy - 16);
  ctx.moveTo(cx + 2, cy + 2);
  ctx.lineTo(cx + 2, cy - 14);
  ctx.stroke();

  ctx.fillStyle = '#f8f0dc';
  ctx.fillRect(cx - 16, cy - 13, 11, 10);
  ctx.fillRect(cx - 3, cy - 11, 9, 8);

  // Bright red pennant atop main mast (bottle_flag at 256, 314)
  if (hasDiff(diffs, 'bottle_flag')) {
    ctx.fillStyle = '#ff495c';
    ctx.beginPath();
    ctx.moveTo(cx - 10, cy - 17);
    ctx.lineTo(cx + 3, cy - 14);
    ctx.lineTo(cx - 10, cy - 11);
    ctx.closePath();
    ctx.fill();
  }
}

function drawHourglass(ctx, diffs) {
  const cx = 374;
  const cy = 318;
  drawSoftShadow(ctx, cx, cy + 24, 18, 5, 0.28);

  // Top & bottom brass caps
  fillStrokeRoundedRect(ctx, cx - 16, cy - 24, 32, 6, 2, '#dfb252', INK, 1.5);
  fillStrokeRoundedRect(ctx, cx - 16, cy + 18, 32, 6, 2, '#dfb252', INK, 1.5);
  // Brass side rods
  ctx.strokeStyle = '#d4a342';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 12, cy - 18);
  ctx.lineTo(cx - 12, cy + 18);
  ctx.moveTo(cx + 12, cy - 18);
  ctx.lineTo(cx + 12, cy + 18);
  ctx.stroke();

  // Glass bulbs
  ctx.fillStyle = 'rgba(218, 240, 248, 0.25)';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cx - 10, cy - 18);
  ctx.lineTo(cx + 10, cy - 18);
  ctx.lineTo(cx + 2, cy);
  ctx.lineTo(cx + 10, cy + 18);
  ctx.lineTo(cx - 10, cy + 18);
  ctx.lineTo(cx - 2, cy);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Sand position toggles (hourglass_sand at 374, 318)
  ctx.fillStyle = '#f2c56b';
  if (hasDiff(diffs, 'hourglass_sand')) {
    ctx.beginPath();
    ctx.moveTo(cx - 8, cy - 16);
    ctx.lineTo(cx + 8, cy - 16);
    ctx.lineTo(cx, cy - 1);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(cx - 8, cy + 17);
    ctx.lineTo(cx + 8, cy + 17);
    ctx.lineTo(cx, cy + 3);
    ctx.closePath();
    ctx.fill();
  }
}

function drawCandelabra(ctx, diffs) {
  const cx = 468;
  const baseY = 350;
  drawSoftShadow(ctx, cx, baseY + 8, 28, 7, 0.3);

  // Brass stem & branching arms
  ctx.strokeStyle = '#e0b04e';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx, baseY);
  ctx.lineTo(cx, 294);
  ctx.moveTo(cx - 26, 304);
  ctx.quadraticCurveTo(cx - 18, 324, cx, 320);
  ctx.quadraticCurveTo(cx + 18, 324, cx + 26, 304);
  ctx.stroke();
  fillStrokeRoundedRect(ctx, cx - 18, baseY - 4, 36, 9, 4, '#d19d3d', INK, 1.6);

  const candles = [
    { x: cx - 26, y: 282, lit: true },
    { x: cx, y: 272, lit: !hasDiff(diffs, 'candelabra_flame') },
    { x: cx + 26, y: 282, lit: true },
  ];

  for (const c of candles) {
    fillStrokeRoundedRect(ctx, c.x - 5, c.y, 10, 24, 2, '#f7eedc', INK, 1.4);
    if (c.lit) {
      drawRadialGlow(ctx, c.x, c.y - 8, 26, 'rgba(255, 214, 106, 0.45)');
      ctx.fillStyle = '#ffbe3d';
      ctx.beginPath();
      ctx.ellipse(c.x, c.y - 7, 4.5, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff9d1';
      ctx.beginPath();
      ctx.ellipse(c.x, c.y - 5, 2.2, 4.2, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Unlit tiny wick & smoke curl
      ctx.strokeStyle = '#2d242e';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(c.x, c.y);
      ctx.lineTo(c.x, c.y - 5);
      ctx.stroke();
    }
  }
}

function drawLeatherTomes(ctx, diffs) {
  // Stacked captain ledgers on left desk (book_bookmark at 180, 406)
  fillStrokeRoundedRect(ctx, 114, 384, 96, 20, 3, '#3b5e4d', INK, 1.8);
  fillStrokeRoundedRect(ctx, 120, 366, 86, 19, 3, '#7b2c3b', INK, 1.8);
  ctx.fillStyle = '#f2e3c2';
  ctx.fillRect(198, 370, 6, 12);
  ctx.fillRect(202, 388, 6, 12);

  // Gold spine bands
  ctx.strokeStyle = '#e8bd61';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(132, 366);
  ctx.lineTo(132, 385);
  ctx.moveTo(148, 384);
  ctx.lineTo(148, 404);
  ctx.stroke();

  // Silk bookmark ribbon sticking out!
  if (hasDiff(diffs, 'book_bookmark')) {
    ctx.fillStyle = '#ff5768';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(175, 385);
    ctx.lineTo(186, 385);
    ctx.lineTo(186, 422);
    ctx.lineTo(180.5, 415);
    ctx.lineTo(175, 422);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

function drawCaptainScroll(ctx, diffs) {
  // Unrolled captain log scroll center desk (wax_seal at 314, 396)
  fillStrokeRoundedRect(ctx, 250, 362, 124, 54, 4, '#f2e2be', INK, 1.8);
  ctx.strokeStyle = '#7b5c3c';
  ctx.lineWidth = 1.6;
  for (const ly of [375, 385, 395, 405]) {
    ctx.beginPath();
    ctx.moveTo(264, ly);
    ctx.lineTo(304, ly);
    ctx.stroke();
  }

  // Wax seal stamp: crimson vs royal blue!
  const sealColor = hasDiff(diffs, 'wax_seal') ? '#3875e0' : '#cc3749';
  ctx.fillStyle = sealColor;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(314, 396, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 240, 210, 0.5)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(314, 396, 6.5, 0, Math.PI * 2);
  ctx.stroke();
}
