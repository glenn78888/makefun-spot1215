// Stage 1: The Clockmaker's Atelier — warm sunlit horology workshop with stained-glass
// arched window, grandfather & cuckoo clocks, sleeping ginger cat, blueprint, and apothecary shelf.

import {
  INK,
  drawGear,
  drawPaperGrain,
  drawRadialGlow,
  drawRoundedRect,
  drawSoftShadow,
  drawStar,
  drawVerticalGradient,
  drawWarmSunbeam,
  drawWoodPlanks,
  fillStrokeRoundedRect,
  hasDiff,
} from '../scene-art.js';
import { PANEL_HEIGHT, PANEL_WIDTH } from '../stages.js';

export function renderAtelierScene(ctx, diffs) {
  // Warm plaster & wainscoted workshop walls
  drawVerticalGradient(ctx, 0, 0, PANEL_WIDTH, 325, [
    [0, '#463345'],
    [0.55, '#684c52'],
    [1, '#7c5c58'],
  ]);

  // Decorative warm wallpaper subtle stripes
  ctx.save();
  ctx.fillStyle = 'rgba(255, 224, 178, 0.045)';
  for (let x = 12; x < PANEL_WIDTH; x += 28) {
    ctx.fillRect(x, 0, 8, 325);
  }
  ctx.restore();

  // Lower wood paneling behind bench
  drawWoodPlanks(ctx, 0, 278, PANEL_WIDTH, 92, '#4a3128', '#331f1a', 18);
  fillStrokeRoundedRect(ctx, 0, 272, PANEL_WIDTH, 10, 0, '#744b34', INK, 1.5);

  // Arched Gothic-Victorian window (center)
  drawArchedWindow(ctx, diffs);

  // Diagonal morning sunbeam across workbench
  drawWarmSunbeam(ctx, 300, 120, 250, 480, 110, 230, 'rgba(255, 226, 152, 0.16)');

  // Left: Tall Grandfather Clock (clock_hands at 108,122; pendulum_silver at 108,222)
  drawGrandfatherClock(ctx, diffs);

  // Right upper: Carved Cuckoo Clock (cuckoo_bird at 492,120)
  drawCuckooClock(ctx, diffs);

  // Right middle: Apothecary wooden shelf & bottles (jar_emerald at 472,240) + Key rack (extra_key at 546,238)
  drawApothecaryShelfAndKeys(ctx, diffs);

  // Large oak workbench foreground
  drawWorkbench(ctx);

  // Workbench props: Potted fern, sleeping ginger cat, steaming teacup, cyanotype blueprint, brass astrolabe, desk lamp
  drawPottedFern(ctx, diffs);
  drawSleepingCat(ctx, diffs);
  drawTeacup(ctx, diffs);
  drawBlueprintAndTools(ctx, diffs);
  drawBrassAstrolabe(ctx);
  drawDeskLamp(ctx, diffs);

  // Final cohesive paper grain & vignette
  drawPaperGrain(ctx, PANEL_WIDTH, PANEL_HEIGHT, 0.04);
}

function drawArchedWindow(ctx, diffs) {
  const cx = 300;
  const topY = 42;
  const w = 166;
  const h = 216;
  const left = cx - w / 2;

  ctx.save();
  // Window arch clip path
  ctx.beginPath();
  ctx.arc(cx, topY + w / 2, w / 2, Math.PI, 0);
  ctx.lineTo(left + w, topY + h);
  ctx.lineTo(left, topY + h);
  ctx.closePath();
  ctx.save();
  ctx.clip();

  // Golden morning sky outside
  drawVerticalGradient(ctx, left, topY, w, h, [
    [0, '#5f87b8'],
    [0.45, '#c4a18d'],
    [0.78, '#f6c989'],
    [1, '#fae3b4'],
  ]);

  // Soft clouds
  ctx.fillStyle = 'rgba(255, 248, 232, 0.65)';
  ctx.beginPath();
  ctx.arc(255, 134, 18, 0, Math.PI * 2);
  ctx.arc(274, 130, 22, 0, Math.PI * 2);
  ctx.arc(294, 136, 15, 0, Math.PI * 2);
  ctx.fill();

  // Distant rooftops & spires (skyline_spire at 332, 174)
  ctx.fillStyle = '#5c4d64';
  ctx.fillRect(216, 206, 48, 56);
  ctx.fillRect(262, 194, 34, 68);
  ctx.fillRect(294, 212, 34, 50);
  ctx.fillRect(326, 198, 58, 64);

  // Left domed silhouette
  ctx.beginPath();
  ctx.arc(279, 194, 15, Math.PI, 0);
  ctx.fill();

  // Spire on right skyline tower — difference toggles presence!
  if (!hasDiff(diffs, 'skyline_spire')) {
    ctx.fillStyle = '#473950';
    ctx.beginPath();
    ctx.moveTo(324, 198);
    ctx.lineTo(332, 156);
    ctx.lineTo(340, 198);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    // Little weathervane ball
    ctx.fillStyle = '#f2c96b';
    ctx.beginPath();
    ctx.arc(332, 154, 2.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Warm lit distant tiny windows
  ctx.fillStyle = '#ffe59c';
  for (const [wx, wy] of [[230, 220], [244, 220], [274, 210], [346, 214], [360, 214]]) {
    ctx.fillRect(wx, wy, 6, 9);
  }

  // Stained glass upper arch fanlight + center medallion (window_moon at 300, 92)
  ctx.fillStyle = 'rgba(122, 74, 134, 0.34)';
  ctx.fillRect(left, topY, w, 84);
  ctx.strokeStyle = '#3c2934';
  ctx.lineWidth = 3;
  // Mullion grid
  ctx.beginPath();
  ctx.moveTo(cx, topY + 84);
  ctx.lineTo(cx, topY + h);
  ctx.moveTo(left, topY + 148);
  ctx.lineTo(left + w, topY + 148);
  ctx.moveTo(left, topY + 84);
  ctx.lineTo(left + w, topY + 84);
  ctx.stroke();

  // Stained glass medallion at (300, 92)
  ctx.fillStyle = '#2e4068';
  ctx.strokeStyle = '#d9a94e';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(300, 92, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  if (hasDiff(diffs, 'window_moon')) {
    // Silver crescent moon
    ctx.fillStyle = '#eef5ff';
    ctx.beginPath();
    ctx.arc(302, 92, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2e4068';
    ctx.beginPath();
    ctx.arc(308, 89, 10, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Golden radiant sun
    drawStar(ctx, 300, 92, 8, 13, 6.5, '#ffd45e', INK, 1.1);
    ctx.fillStyle = '#fff0a8';
    ctx.beginPath();
    ctx.arc(300, 92, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();

  // Thick timber window arch frame & sill
  ctx.strokeStyle = '#3f2822';
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.stroke();
  fillStrokeRoundedRect(ctx, left - 10, topY + h - 4, w + 20, 14, 4, '#6d4431', INK, 2);
  ctx.restore();
}

function drawGrandfatherClock(ctx, diffs) {
  const cx = 108;
  // Clock cabinet shadow
  drawSoftShadow(ctx, cx + 6, 336, 46, 12, 0.3);

  // Tall walnut body
  fillStrokeRoundedRect(ctx, cx - 34, 162, 68, 174, 4, '#5a3625', INK, 2);
  fillStrokeRoundedRect(ctx, cx - 42, 72, 84, 96, 8, '#693f2a', INK, 2);
  // Crown pediment
  ctx.beginPath();
  ctx.moveTo(cx - 46, 76);
  ctx.quadraticCurveTo(cx, 38, cx + 46, 76);
  ctx.closePath();
  ctx.fillStyle = '#583322';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.stroke();
  // Brass crown finial
  ctx.fillStyle = '#e7bd60';
  ctx.beginPath();
  ctx.arc(cx, 54, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Pendulum glass trunk
  fillStrokeRoundedRect(ctx, cx - 22, 176, 44, 118, 4, '#241920', '#9d6c3d', 2);
  // Pendulum rod + bob (pendulum_silver at 108, 222)
  ctx.strokeStyle = '#c89e4b';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(cx, 178);
  ctx.lineTo(cx, 222);
  ctx.stroke();

  const bobFill = hasDiff(diffs, 'pendulum_silver') ? '#d7e6f5' : '#f2c15a';
  const bobHi = hasDiff(diffs, 'pendulum_silver') ? '#ffffff' : '#fff0b2';
  ctx.fillStyle = bobFill;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(cx, 222, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = bobHi;
  ctx.beginPath();
  ctx.arc(cx - 4, 218, 4, 0, Math.PI * 2);
  ctx.fill();

  // Clock dial face (clock_hands at 108, 122)
  ctx.fillStyle = '#d9aa4e';
  ctx.beginPath();
  ctx.arc(cx, 122, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#f8eed9';
  ctx.beginPath();
  ctx.arc(cx, 122, 29, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Hour tick marks
  ctx.strokeStyle = '#33252a';
  for (let i = 0; i < 12; i++) {
    const a = (Math.PI * 2 * i) / 12;
    const r1 = i % 3 === 0 ? 20 : 23;
    ctx.lineWidth = i % 3 === 0 ? 2 : 1.1;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r1, 122 + Math.sin(a) * r1);
    ctx.lineTo(cx + Math.cos(a) * 26, 122 + Math.sin(a) * 26);
    ctx.stroke();
  }

  // Clock hands: 10:10 vs 2:45
  const shifted = hasDiff(diffs, 'clock_hands');
  const hourAngle = shifted ? -0.35 : -2.55;
  const minAngle = shifted ? 2.85 : -0.55;

  ctx.strokeStyle = '#1f1722';
  ctx.lineCap = 'round';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(cx, 122);
  ctx.lineTo(cx + Math.cos(hourAngle) * 14, 122 + Math.sin(hourAngle) * 14);
  ctx.stroke();

  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(cx, 122);
  ctx.lineTo(cx + Math.cos(minAngle) * 21, 122 + Math.sin(minAngle) * 21);
  ctx.stroke();

  ctx.fillStyle = '#c84b4b';
  ctx.beginPath();
  ctx.arc(cx, 122, 3.2, 0, Math.PI * 2);
  ctx.fill();
}

function drawCuckooClock(ctx, diffs) {
  const cx = 492;
  // Hanging pinecone weights
  ctx.strokeStyle = '#b98d44';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(cx - 14, 184);
  ctx.lineTo(cx - 14, 214);
  ctx.moveTo(cx + 14, 184);
  ctx.lineTo(cx + 14, 222);
  ctx.stroke();
  fillStrokeRoundedRect(ctx, cx - 19, 210, 10, 16, 4, '#925b31', INK, 1.4);
  fillStrokeRoundedRect(ctx, cx + 9, 218, 10, 16, 4, '#925b31', INK, 1.4);

  // Chalet clock house
  fillStrokeRoundedRect(ctx, cx - 38, 104, 76, 82, 5, '#7c4d32', INK, 2);
  // Steep roof eaves
  ctx.beginPath();
  ctx.moveTo(cx - 50, 110);
  ctx.lineTo(cx, 66);
  ctx.lineTo(cx + 50, 110);
  ctx.lineTo(cx + 42, 117);
  ctx.lineTo(cx, 80);
  ctx.lineTo(cx - 42, 117);
  ctx.closePath();
  ctx.fillStyle = '#a3483b';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Lower mini dial
  ctx.fillStyle = '#f5e7ca';
  ctx.beginPath();
  ctx.arc(cx, 158, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx, 158);
  ctx.lineTo(cx + 7, 151);
  ctx.moveTo(cx, 158);
  ctx.lineTo(cx - 8, 160);
  ctx.stroke();

  // Upper cuckoo window (cuckoo_bird at 492, 120)
  fillStrokeRoundedRect(ctx, cx - 12, 108, 24, 24, 4, '#241820', '#d6a452', 1.8);
  if (hasDiff(diffs, 'cuckoo_bird')) {
    // Open side shutters
    fillStrokeRoundedRect(ctx, cx - 22, 108, 10, 24, 2, '#4a7a5c', INK, 1.3);
    fillStrokeRoundedRect(ctx, cx + 12, 108, 10, 24, 2, '#4a7a5c', INK, 1.3);
    // Cute azure wooden cuckoo bird popped out!
    ctx.fillStyle = '#4ec4e8';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(cx, 121, 9, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Yellow beak & eye
    ctx.fillStyle = '#ffd147';
    ctx.beginPath();
    ctx.moveTo(cx + 8, 118);
    ctx.lineTo(cx + 15, 121);
    ctx.lineTo(cx + 8, 124);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#18141c';
    ctx.beginPath();
    ctx.arc(cx + 4, 119, 1.6, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Closed carved green shutters
    fillStrokeRoundedRect(ctx, cx - 11, 109, 11, 22, 1, '#4a7a5c', INK, 1.3);
    fillStrokeRoundedRect(ctx, cx, 109, 11, 22, 1, '#4a7a5c', INK, 1.3);
  }
}

function drawApothecaryShelfAndKeys(ctx, diffs) {
  // Wooden shelf on right wall
  fillStrokeRoundedRect(ctx, 412, 258, 168, 12, 3, '#6f452d', INK, 2);

  // Small cobalt jar
  fillStrokeRoundedRect(ctx, 424, 228, 24, 30, 6, '#3e73b5', INK, 1.6);
  fillStrokeRoundedRect(ctx, 429, 221, 14, 7, 2, '#b98952', INK, 1.4);
  ctx.fillStyle = '#f4e6c8';
  ctx.fillRect(428, 238, 16, 10);

  // Center apothecary elixir bottle (jar_emerald at 472, 240)
  const elixirColor = hasDiff(diffs, 'jar_emerald') ? '#34d38b' : '#e89335';
  const elixirGlow = hasDiff(diffs, 'jar_emerald') ? 'rgba(52, 211, 139, 0.35)' : 'rgba(232, 147, 53, 0.32)';
  drawRadialGlow(ctx, 472, 240, 22, elixirGlow);
  ctx.fillStyle = elixirColor;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(472, 244, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  fillStrokeRoundedRect(ctx, 466, 220, 12, 12, 2, '#d8e3e8', INK, 1.5);
  fillStrokeRoundedRect(ctx, 467, 214, 10, 6, 2, '#a77447', INK, 1.3);
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.beginPath();
  ctx.arc(467, 239, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Key peg rack on far right (extra_key at 546, 238)
  fillStrokeRoundedRect(ctx, 504, 212, 68, 14, 3, '#573322', INK, 1.6);
  const drawBrassKey = (kx, ky, scale = 1) => {
    ctx.save();
    ctx.translate(kx, ky);
    ctx.scale(scale, scale);
    ctx.strokeStyle = INK;
    ctx.fillStyle = '#f0c259';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 6, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#4a3128';
    ctx.beginPath();
    ctx.arc(0, 6, 2.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f0c259';
    ctx.fillRect(-2, 12, 4, 18);
    ctx.strokeRect(-2, 12, 4, 18);
    ctx.fillRect(2, 22, 5, 3);
    ctx.fillRect(2, 27, 4, 3);
    ctx.restore();
  };
  drawBrassKey(516, 220, 0.95);
  drawBrassKey(531, 220, 1.0);
  if (hasDiff(diffs, 'extra_key')) {
    drawBrassKey(548, 220, 1.02);
  }
}

function drawWorkbench(ctx) {
  // Workbench top perspective surface
  const grad = ctx.createLinearGradient(0, 340, 0, PANEL_HEIGHT);
  grad.addColorStop(0, '#9a6842');
  grad.addColorStop(0.28, '#7f5032');
  grad.addColorStop(1, '#4b2d1f');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 340, PANEL_WIDTH, PANEL_HEIGHT - 340);

  // Edge molding lip
  fillStrokeRoundedRect(ctx, 0, 336, PANEL_WIDTH, 10, 0, '#b57e52', INK, 2);

  // Subtle plank seams across tabletop
  ctx.strokeStyle = 'rgba(35, 19, 14, 0.35)';
  ctx.lineWidth = 1.5;
  for (const py of [376, 422, 470]) {
    ctx.beginPath();
    ctx.moveTo(0, py);
    ctx.lineTo(PANEL_WIDTH, py);
    ctx.stroke();
  }
}

function drawPottedFern(ctx, diffs) {
  const cx = 56;
  const potY = 410;
  drawSoftShadow(ctx, cx, potY + 26, 28, 8, 0.32);

  // Lush fern fronds
  const fronds = [
    [-26, -34, -0.7],
    [-14, -48, -0.32],
    [2, -52, 0.04],
    [18, -46, 0.38],
    [30, -30, 0.72],
    [-22, -16, -1.0],
    [24, -18, 1.05],
  ];
  for (const [dx, dy, rot] of fronds) {
    ctx.save();
    ctx.translate(cx + dx * 0.45, potY - 14 + dy * 0.45);
    ctx.rotate(rot);
    ctx.fillStyle = '#3d8f58';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(0, -14, 7, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Optional tiny golden blossom (fern_blossom at 58, 362)
  if (hasDiff(diffs, 'fern_blossom')) {
    drawStar(ctx, 58, 362, 5, 10, 4.5, '#ffd859', INK, 1.3);
    ctx.fillStyle = '#e86842';
    ctx.beginPath();
    ctx.arc(58, 362, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Terracotta pot
  ctx.fillStyle = '#c56742';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 22, potY - 12);
  ctx.lineTo(cx + 22, potY - 12);
  ctx.lineTo(cx + 16, potY + 26);
  ctx.lineTo(cx - 16, potY + 26);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  fillStrokeRoundedRect(ctx, cx - 26, potY - 18, 52, 9, 3, '#d77a52', INK, 1.8);
}

function drawSleepingCat(ctx, diffs) {
  const cx = 148;
  const cy = 414;
  drawSoftShadow(ctx, cx, cy + 28, 58, 14, 0.34);

  // Plum velvet cushion
  ctx.fillStyle = '#6c3252';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(cx, cy + 16, 56, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#e5b85c';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(cx, cy + 16, 48, 16, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Curled ginger cat body
  ctx.fillStyle = '#de833b';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(cx - 2, cy + 2, 39, 23, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Tabby stripes
  ctx.strokeStyle = '#a34e1c';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (const sx of [-18, -8, 2]) {
    ctx.beginPath();
    ctx.moveTo(cx + sx, cy - 16);
    ctx.quadraticCurveTo(cx + sx + 4, cy - 5, cx + sx - 2, cy + 4);
    ctx.stroke();
  }

  // Curled tail
  ctx.strokeStyle = '#de833b';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(cx + 8, cy + 12, 24, 0.25, 2.2);
  ctx.stroke();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx + 8, cy + 12, 29, 0.25, 2.15);
  ctx.stroke();

  // Cat head
  ctx.fillStyle = '#e69049';
  ctx.beginPath();
  ctx.arc(cx + 20, cy - 6, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Ears
  ctx.beginPath();
  ctx.moveTo(cx + 9, cy - 18);
  ctx.lineTo(cx + 12, cy - 30);
  ctx.lineTo(cx + 21, cy - 21);
  ctx.moveTo(cx + 24, cy - 21);
  ctx.lineTo(cx + 33, cy - 29);
  ctx.lineTo(cx + 35, cy - 15);
  ctx.fill();
  ctx.stroke();

  // Sleeping closed happy eyes
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(cx + 16, cy - 7, 3.5, 0.15, Math.PI - 0.15);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx + 27, cy - 7, 3.5, 0.15, Math.PI - 0.15);
  ctx.stroke();

  // Collar + bell (cat_bell at 144, 406)
  ctx.strokeStyle = '#b73245';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx - 10, cy - 1);
  ctx.quadraticCurveTo(cx + 2, cy + 3, cx + 10, cy - 2);
  ctx.stroke();

  const bellColor = hasDiff(diffs, 'cat_bell') ? '#34e5d8' : '#ffd24c';
  ctx.fillStyle = bellColor;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(144, 406, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function drawTeacup(ctx, diffs) {
  const cx = 258;
  const cy = 376;
  drawSoftShadow(ctx, cx, cy + 16, 24, 6, 0.28);

  // Gentle steam wisps
  ctx.strokeStyle = 'rgba(255, 248, 232, 0.55)';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  for (const dx of [-5, 4]) {
    ctx.beginPath();
    ctx.moveTo(cx + dx, cy - 16);
    ctx.quadraticCurveTo(cx + dx - 5, cy - 26, cx + dx + 3, cy - 35);
    ctx.stroke();
  }

  // Handle flips side (teacup_handle at 258, 374)
  const flipped = hasDiff(diffs, 'teacup_handle');
  ctx.strokeStyle = '#f3ebd8';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(flipped ? cx - 16 : cx + 16, cy - 2, 7.5, flipped ? Math.PI * 0.5 : -Math.PI * 0.5, flipped ? Math.PI * 1.5 : Math.PI * 0.5);
  ctx.stroke();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Saucer
  ctx.fillStyle = '#ede2cb';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(cx, cy + 13, 24, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cup body
  ctx.fillStyle = '#f7efe0';
  ctx.beginPath();
  ctx.moveTo(cx - 16, cy - 12);
  ctx.lineTo(cx + 16, cy - 12);
  ctx.quadraticCurveTo(cx + 14, cy + 12, cx, cy + 12);
  ctx.quadraticCurveTo(cx - 14, cy + 12, cx - 16, cy - 12);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Blue floral rim stripe
  ctx.strokeStyle = '#3f6da8';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(cx - 14, cy - 6);
  ctx.lineTo(cx + 14, cy - 6);
  ctx.stroke();

  // Tea surface
  ctx.fillStyle = '#9e5225';
  ctx.beginPath();
  ctx.ellipse(cx, cy - 12, 15, 3.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.3;
  ctx.stroke();
}

function drawBlueprintAndTools(ctx, diffs) {
  // Unrolled cyanotype blueprint sheet centered around (350, 424)
  ctx.save();
  ctx.translate(348, 426);
  ctx.rotate(-0.04);
  drawSoftShadow(ctx, 4, 8, 92, 46, 0.25);

  fillStrokeRoundedRect(ctx, -88, -44, 176, 88, 3, '#255284', INK, 2);
  // Subtle drafting grid
  ctx.strokeStyle = 'rgba(182, 224, 255, 0.22)';
  ctx.lineWidth = 1;
  for (let gx = -72; gx <= 72; gx += 18) {
    ctx.beginPath();
    ctx.moveTo(gx, -38);
    ctx.lineTo(gx, 38);
    ctx.stroke();
  }
  for (let gy = -28; gy <= 28; gy += 18) {
    ctx.beginPath();
    ctx.moveTo(-80, gy);
    ctx.lineTo(80, gy);
    ctx.stroke();
  }

  // Technical white clockwork circles
  ctx.strokeStyle = 'rgba(235, 248, 255, 0.85)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(-34, 0, 22, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-34, 0, 10, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(36, 4, 15, 0, Math.PI * 2);
  ctx.stroke();

  // Extra red drafting compass ring (blueprint_gear at 356, 416)
  if (hasDiff(diffs, 'blueprint_gear')) {
    ctx.strokeStyle = '#ff6b6b';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(8, -10, 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-12, -10);
    ctx.lineTo(28, -10);
    ctx.moveTo(8, -30);
    ctx.lineTo(8, 10);
    ctx.stroke();
  }
  ctx.restore();

  // Scattered brass gears on bench
  drawGear(ctx, 252, 456, 17, 12, 8, '#e3b352', INK);
  drawGear(ctx, 280, 474, 12, 8, 7, '#c78a3b', INK);
}

function drawBrassAstrolabe(ctx) {
  const cx = 424;
  const cy = 342;
  drawSoftShadow(ctx, cx, cy + 36, 22, 6, 0.25);

  // Stand base
  fillStrokeRoundedRect(ctx, cx - 18, cy + 28, 36, 8, 3, '#c8943c', INK, 1.6);
  ctx.strokeStyle = '#e6ba5e';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(cx, cy + 28);
  ctx.lineTo(cx, cy + 16);
  ctx.stroke();

  // Concentric brass rings
  ctx.strokeStyle = '#f0c563';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy - 6, 22, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.strokeStyle = '#d9a446';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(cx, cy - 6, 22, 9, 0.55, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(cx, cy - 6, 22, 9, -0.55, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#ffdf88';
  ctx.beginPath();
  ctx.arc(cx, cy - 6, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.stroke();
}

function drawDeskLamp(ctx, diffs) {
  const baseX = 532;
  const baseY = 434;
  drawSoftShadow(ctx, baseX, baseY + 8, 32, 9, 0.35);

  // Warm cone of light cast downward from lamp
  drawRadialGlow(ctx, 488, 376, 88, 'rgba(255, 228, 146, 0.28)');

  // Brass articulated neck
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(baseX, baseY);
  ctx.quadraticCurveTo(552, 360, 504, 316);
  ctx.stroke();
  ctx.strokeStyle = '#dfae4f';
  ctx.lineWidth = 4.5;
  ctx.stroke();

  // Weighted brass base
  fillStrokeRoundedRect(ctx, baseX - 24, baseY - 6, 48, 14, 6, '#c7933b', INK, 2);

  // Lamp shade (lamp_shade at 494, 320)
  ctx.save();
  ctx.translate(494, 320);
  ctx.rotate(-0.24);
  ctx.fillStyle = '#2d8a64';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-26, 12);
  ctx.quadraticCurveTo(-18, -16, 0, -18);
  ctx.quadraticCurveTo(18, -16, 26, 12);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Difference: warm ruby band across lamp shade
  if (hasDiff(diffs, 'lamp_shade')) {
    ctx.fillStyle = '#e0485a';
    ctx.beginPath();
    ctx.moveTo(-24, 6);
    ctx.lineTo(24, 6);
    ctx.lineTo(26, 13);
    ctx.lineTo(-26, 13);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Glowing bulb rim
  ctx.fillStyle = '#fff1b3';
  ctx.beginPath();
  ctx.ellipse(0, 12, 22, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}
