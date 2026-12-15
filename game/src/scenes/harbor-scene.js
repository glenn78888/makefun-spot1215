// Stage 5: Lantern Harbor Twilight — golden-violet coastal pier, striped lighthouse,
// festival paper lanterns, moored sailboat, harbor clocktower, café umbrella, and harbor ripples.

import {
  INK,
  drawPaperGrain,
  drawRadialGlow,
  drawSoftShadow,
  drawVerticalGradient,
  drawWoodPlanks,
  fillStrokeRoundedRect,
  hasDiff,
} from '../scene-art.js';
import { PANEL_HEIGHT, PANEL_WIDTH } from '../stages.js';

export function renderHarborScene(ctx, diffs) {
  // Luminous twilight sunset gradient sky
  drawVerticalGradient(ctx, 0, 0, PANEL_WIDTH, 290, [
    [0, '#272348'],
    [0.35, '#5b3963'],
    [0.7, '#c26164'],
    [1, '#f4b16c'],
  ]);

  // Low glowing sunset disc on horizon
  drawRadialGlow(ctx, 250, 268, 92, 'rgba(255, 226, 146, 0.65)');
  ctx.fillStyle = '#ffe59c';
  ctx.beginPath();
  ctx.arc(250, 272, 28, Math.PI, 0);
  ctx.fill();

  // Distant twilight hills
  ctx.fillStyle = '#3f3054';
  ctx.beginPath();
  ctx.moveTo(0, 278);
  ctx.quadraticCurveTo(95, 224, 200, 274);
  ctx.quadraticCurveTo(340, 232, 460, 276);
  ctx.lineTo(600, 278);
  ctx.closePath();
  ctx.fill();

  // Harbor water plane
  drawVerticalGradient(ctx, 0, 272, PANEL_WIDTH, PANEL_HEIGHT - 272, [
    [0, '#8d5669'],
    [0.24, '#474c74'],
    [0.62, '#243c5e'],
    [1, '#162842'],
  ]);

  // Distant harbor clocktower right background (clocktower_dial at 492, 162)
  drawHarborClocktower(ctx, diffs);

  // Left rocky headland & striped Lighthouse (lighthouse_stripe at 112,184; lighthouse_beam at 148,108)
  drawLighthouse(ctx, diffs);

  // Moored sailboat center-right (sail_emblem at 332,224; boat_pennant at 316,156)
  drawMooredSailboat(ctx, diffs);

  // Floating red harbor buoy (buoy_ring at 202, 332)
  drawHarborBuoy(ctx, diffs);

  // Shimmering water reflections (water_reflection at 256, 448)
  drawHarborReflections(ctx, diffs);

  // Overhead festival paper lanterns strung across harbor (lantern_violet at 300, 108)
  drawFestivalLanterns(ctx, diffs);

  // Foreground wooden boardwalk pier, pilings, life preserver & seagulls
  // (lifering_stripes at 96,376; gull_perched at 448,276)
  drawWoodenPierAndGulls(ctx, diffs);

  // Right pier cafe umbrella & espresso table (cafe_umbrella at 506,320; coffee_cup at 498,408)
  drawPierCafe(ctx, diffs);

  drawPaperGrain(ctx, PANEL_WIDTH, PANEL_HEIGHT, 0.035);
}

function drawLighthouse(ctx, diffs) {
  // Sweeping golden lighthouse light beam
  ctx.save();
  const beamGrad = ctx.createLinearGradient(112, 106, 290, 84);
  beamGrad.addColorStop(0, 'rgba(255, 240, 168, 0.48)');
  beamGrad.addColorStop(1, 'rgba(255, 240, 168, 0)');
  ctx.fillStyle = beamGrad;
  ctx.beginPath();
  ctx.moveTo(116, 102);
  ctx.lineTo(310, 56);
  ctx.lineTo(310, 134);
  ctx.lineTo(116, 114);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Rocky headland base
  ctx.fillStyle = '#3c3148';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(30, 280);
  ctx.quadraticCurveTo(96, 232, 184, 278);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Tapered white lighthouse tower
  ctx.fillStyle = '#f4ead7';
  ctx.beginPath();
  ctx.moveTo(96, 122);
  ctx.lineTo(128, 122);
  ctx.lineTo(138, 260);
  ctx.lineTo(86, 260);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Crimson lighthouse stripes (lighthouse_stripe at 112, 184 adds a middle band!)
  ctx.fillStyle = '#d44852';
  ctx.fillRect(94, 142, 36, 20);
  ctx.fillRect(89, 214, 46, 22);
  if (hasDiff(diffs, 'lighthouse_stripe')) {
    ctx.fillRect(91, 178, 42, 20);
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(96, 122);
  ctx.lineTo(128, 122);
  ctx.lineTo(138, 260);
  ctx.lineTo(86, 260);
  ctx.closePath();
  ctx.stroke();

  // Gallery balcony & lantern room (lighthouse_beam at 148, 108 — glass turns emerald!)
  fillStrokeRoundedRect(ctx, 90, 116, 44, 8, 2, '#2d2638', INK, 1.6);
  const lanternGlass = hasDiff(diffs, 'lighthouse_beam') ? '#49f0a4' : '#ffe896';
  fillStrokeRoundedRect(ctx, 98, 94, 28, 22, 3, lanternGlass, INK, 1.8);
  // Dome roof
  ctx.fillStyle = '#c8424d';
  ctx.beginPath();
  ctx.arc(112, 94, 16, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Tiny beacon glow indicator on right of lantern room so click area around 148,108 feels natural
  drawRadialGlow(ctx, 134, 105, 22, hasDiff(diffs, 'lighthouse_beam') ? 'rgba(73, 240, 164, 0.55)' : 'rgba(255, 232, 150, 0.55)');
}

function drawHarborClocktower(ctx, diffs) {
  const cx = 492;
  // Brick waterfront tower silhouette
  fillStrokeRoundedRect(ctx, cx - 26, 132, 52, 142, 3, '#583f59', INK, 2);
  // Spire roof
  ctx.fillStyle = '#332842';
  ctx.beginPath();
  ctx.moveTo(cx - 32, 132);
  ctx.lineTo(cx, 88);
  ctx.lineTo(cx + 32, 132);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Clocktower glowing dial (clocktower_dial at 492, 162)
  const dialFill = hasDiff(diffs, 'clocktower_dial') ? '#ffd24c' : '#f7eedc';
  ctx.fillStyle = dialFill;
  ctx.beginPath();
  ctx.arc(cx, 162, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, 162);
  ctx.lineTo(cx, 151);
  ctx.moveTo(cx, 162);
  ctx.lineTo(cx + 8, 166);
  ctx.stroke();
}

function drawMooredSailboat(ctx, diffs) {
  const mastX = 316;
  const hullY = 278;

  // Mast
  ctx.strokeStyle = '#3a2824';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(mastX, hullY);
  ctx.lineTo(mastX, 152);
  ctx.stroke();

  // Masthead wind pennant (boat_pennant at 316, 156)
  const leftWind = hasDiff(diffs, 'boat_pennant');
  ctx.fillStyle = '#ff5964';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(mastX, 152);
  ctx.lineTo(leftWind ? mastX - 24 : mastX + 24, 158);
  ctx.lineTo(mastX, 164);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Mainsail (sail_emblem at 332, 224)
  ctx.fillStyle = '#fbf0d9';
  ctx.beginPath();
  ctx.moveTo(mastX + 3, 164);
  ctx.quadraticCurveTo(mastX + 54, 214, mastX + 46, 266);
  ctx.lineTo(mastX + 3, 266);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Optional navy crescent emblem on mainsail
  if (hasDiff(diffs, 'sail_emblem')) {
    ctx.fillStyle = '#2d4b82';
    ctx.beginPath();
    ctx.arc(335, 224, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fbf0d9';
    ctx.beginPath();
    ctx.arc(340, 221, 10, 0, Math.PI * 2);
    ctx.fill();
  }

  // Front jib sail
  ctx.fillStyle = '#f3dfc0';
  ctx.beginPath();
  ctx.moveTo(mastX - 3, 178);
  ctx.lineTo(mastX - 38, 264);
  ctx.lineTo(mastX - 3, 264);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Wooden hull
  ctx.fillStyle = '#2b4d6e';
  ctx.beginPath();
  ctx.moveTo(mastX - 46, hullY);
  ctx.lineTo(mastX + 54, hullY);
  ctx.lineTo(mastX + 38, hullY + 20);
  ctx.lineTo(mastX - 34, hullY + 20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#e8c468';
  ctx.fillRect(mastX - 40, hullY + 4, 86, 4);
}

function drawHarborBuoy(ctx, diffs) {
  const bx = 202;
  const by = 342;
  // Floating red harbor buoy
  ctx.fillStyle = '#d94b54';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(bx, by + 6, 18, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Buoy iron frame
  ctx.beginPath();
  ctx.moveTo(bx - 10, by + 2);
  ctx.lineTo(bx - 4, by - 16);
  ctx.lineTo(bx + 4, by - 16);
  ctx.lineTo(bx + 10, by + 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Brass bell cap toggles (buoy_ring at 202, 332)
  if (!hasDiff(diffs, 'buoy_ring')) {
    ctx.fillStyle = '#ffd559';
    ctx.beginPath();
    ctx.arc(bx, by - 19, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
}

function drawHarborReflections(ctx, diffs) {
  // Sunset reflection streaks
  ctx.fillStyle = 'rgba(255, 206, 128, 0.35)';
  for (const [x, y, w] of [[224, 294, 52], [232, 310, 38], [220, 328, 56], [238, 352, 34]]) {
    ctx.fillRect(x, y, w, 4);
  }

  // Prominent golden lantern reflection ripple foreground (water_reflection at 256, 448)
  if (!hasDiff(diffs, 'water_reflection')) {
    drawRadialGlow(ctx, 256, 448, 32, 'rgba(255, 214, 102, 0.42)');
    ctx.fillStyle = '#ffe082';
    ctx.fillRect(230, 440, 52, 5);
    ctx.fillRect(238, 449, 36, 4);
    ctx.fillRect(244, 457, 24, 3);
  }
}

function drawFestivalLanterns(ctx, diffs) {
  // Draped festoon cable across top
  ctx.strokeStyle = '#1f1928';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(0, 62);
  ctx.quadraticCurveTo(300, 122, PANEL_WIDTH, 62);
  ctx.stroke();

  const lanterns = [
    { x: 184, y: 92, color: '#ff8a5b', glow: 'rgba(255, 138, 91, 0.48)' },
    {
      x: 300,
      y: 108,
      color: hasDiff(diffs, 'lantern_violet') ? '#45f0df' : '#ffba52',
      glow: hasDiff(diffs, 'lantern_violet') ? 'rgba(69, 240, 223, 0.55)' : 'rgba(255, 186, 82, 0.52)',
    },
    { x: 416, y: 92, color: '#ff707e', glow: 'rgba(255, 112, 126, 0.48)' },
  ];

  for (const l of lanterns) {
    drawRadialGlow(ctx, l.x, l.y, 40, l.glow);
    ctx.fillStyle = l.color;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(l.x, l.y, 14, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    fillStrokeRoundedRect(ctx, l.x - 6, l.y - 19, 12, 4, 1, '#261d2b', INK, 1.2);
    fillStrokeRoundedRect(ctx, l.x - 6, l.y + 15, 12, 4, 1, '#261d2b', INK, 1.2);
  }
}

function drawWoodenPierAndGulls(ctx, diffs) {
  // Left foreground wooden pier deck & heavy pilings
  drawWoodPlanks(ctx, 0, 396, 176, 124, '#6b4531', '#452a1e', 16);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 396, 176, 124);

  // Heavy pier piling post on left
  fillStrokeRoundedRect(ctx, 74, 316, 44, 144, 6, '#573624', INK, 2);

  // Life preserver hanging on piling (lifering_stripes at 96, 376)
  const stripeColor = hasDiff(diffs, 'lifering_stripes') ? '#2c4f8f' : '#e04654';
  ctx.save();
  ctx.translate(96, 376);
  ctx.fillStyle = '#f8f0df';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Four colored ring bands
  ctx.strokeStyle = stripeColor;
  ctx.lineWidth = 8;
  for (let i = 0; i < 4; i++) {
    const a = (Math.PI * i) / 2;
    ctx.beginPath();
    ctx.arc(0, 0, 17.5, a - 0.25, a + 0.25);
    ctx.stroke();
  }

  ctx.fillStyle = '#573624';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, 0, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Right boardwalk pier deck & safety railing
  drawWoodPlanks(ctx, 366, 384, 234, 136, '#6b4531', '#452a1e', 16);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.strokeRect(366, 384, 234, 136);

  // Wooden harbor railing along right pier
  fillStrokeRoundedRect(ctx, 372, 290, 228, 10, 2, '#7d5036', INK, 1.8);
  for (const px of [386, 446, 512, 574]) {
    fillStrokeRoundedRect(ctx, px, 296, 12, 88, 2, '#5e3b28', INK, 1.8);
  }

  // Perched seagulls along rail (gull_perched at 448, 276 toggles second gull!)
  const drawGull = (gx, gy) => {
    ctx.save();
    ctx.translate(gx, gy);
    ctx.fillStyle = '#f8f4ea';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(0, 4, 13, 7, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#8b99a8';
    ctx.beginPath();
    ctx.ellipse(-2, 4, 8, 3.5, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f8f4ea';
    ctx.beginPath();
    ctx.arc(10, -4, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f2a83b';
    ctx.beginPath();
    ctx.moveTo(15, -5);
    ctx.lineTo(22, -3);
    ctx.lineTo(15, -1);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  drawGull(392, 278);
  if (hasDiff(diffs, 'gull_perched')) {
    drawGull(448, 278);
  }
}

function drawPierCafe(ctx, diffs) {
  const cx = 506;
  // Cafe umbrella pole
  ctx.strokeStyle = '#3c2b28';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx, 320);
  ctx.lineTo(cx, 456);
  ctx.stroke();

  // Bistro round table
  drawSoftShadow(ctx, cx, 466, 36, 9, 0.3);
  ctx.fillStyle = '#d9ccb8';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(cx, 418, 46, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Espresso cup on table (coffee_cup at 498, 408)
  fillStrokeRoundedRect(ctx, cx - 22, 402, 16, 13, 3, '#f7efe0', INK, 1.5);
  ctx.fillStyle = '#4e2b1d';
  ctx.beginPath();
  ctx.ellipse(cx - 14, 403, 7, 2.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Extra golden croissant on saucer!
  if (hasDiff(diffs, 'coffee_cup')) {
    ctx.fillStyle = '#e89d42';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(cx + 12, 410, 14, 7, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Striped bistro umbrella canopy (cafe_umbrella at 506, 320)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - 64, 336);
  ctx.quadraticCurveTo(cx, 272, cx + 64, 336);
  ctx.closePath();
  ctx.fillStyle = '#d94e5a';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Center cream panel
  ctx.fillStyle = '#faf0dc';
  ctx.beginPath();
  ctx.moveTo(cx - 22, 336);
  ctx.quadraticCurveTo(cx, 286, cx + 22, 336);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Difference: golden scalloped valance trim across umbrella edge
  if (hasDiff(diffs, 'cafe_umbrella')) {
    ctx.fillStyle = '#ffd452';
    for (let sx = cx - 56; sx <= cx + 56; sx += 16) {
      ctx.beginPath();
      ctx.arc(sx, 336, 8, 0, Math.PI);
      ctx.fill();
      ctx.stroke();
    }
  }
  ctx.restore();
}
