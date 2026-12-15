// Stage 3: Midnight Glass Conservatory — moonlit Victorian ironwork dome, hanging vines,
// moonlight rays, koi pond, glowing lanterns, stone owl statue, rare orchids, and terrarium.

import {
  INK,
  drawHangingVine,
  drawLeafCluster,
  drawPaperGrain,
  drawRadialGlow,
  drawSoftShadow,
  drawStar,
  drawVerticalGradient,
  drawWarmSunbeam,
  fillStrokeRoundedRect,
  hasDiff,
} from '../scene-art.js';
import { PANEL_HEIGHT, PANEL_WIDTH } from '../stages.js';

export function renderConservatoryScene(ctx, diffs) {
  // Deep indigo moonlit night sky seen through domed glass
  drawVerticalGradient(ctx, 0, 0, PANEL_WIDTH, 325, [
    [0, '#0b1228'],
    [0.45, '#17274a'],
    [0.82, '#223e61'],
    [1, '#1a334a'],
  ]);

  // Starfield & crescent moon (moon_phase at 300, 74; star_constellation at 446, 86)
  drawNightSkyAndMoon(ctx, diffs);

  // Soft silver moonlight slanting down through dome glass
  drawWarmSunbeam(ctx, 300, 96, 290, 440, 88, 220, 'rgba(176, 224, 255, 0.12)');

  // Victorian domed ironwork greenhouse structure (arch_finial at 300, 168)
  drawIronworkDome(ctx, diffs);

  // Layered lush tropical palms & hanging conservatory vines
  drawBackgroundFoliage(ctx);

  // Stone flagstone floor & central koi pond (koi_orange at 266, 432; lily_blossom at 368, 446)
  drawFloorAndKoiPond(ctx, diffs);

  // Stone owl on carved pedestal (owl_eyes at 298, 264)
  drawStoneOwl(ctx, diffs);

  // Hanging glass lanterns left & right (left_lantern at 138,162; right_lantern at 462,170)
  drawHangingLanterns(ctx, diffs);

  // Left: Rare night orchids in ceramic urn (orchid_bloom at 110, 302)
  drawNightOrchids(ctx, diffs);

  // Right: Wooden potting bench, bell-jar terrarium & copper watering can
  // (terrarium_mushroom at 498, 310; watering_can at 526, 410)
  drawPottingBenchAndTerrarium(ctx, diffs);

  // Foreground botanical monstera leaves (monstera_leaf at 74, 430)
  drawForegroundBotanicals(ctx, diffs);

  drawPaperGrain(ctx, PANEL_WIDTH, PANEL_HEIGHT, 0.035);
}

function drawNightSkyAndMoon(ctx, diffs) {
  drawRadialGlow(ctx, 300, 74, 92, 'rgba(182, 224, 255, 0.28)');

  const stars = [
    [95, 56, 2], [156, 82, 1.8], [214, 48, 2.2], [386, 52, 2],
    [492, 62, 1.8], [528, 108, 2.1], [72, 118, 1.6], [418, 112, 1.6],
    [186, 126, 1.4], [352, 92, 1.5], [244, 112, 1.4],
  ];
  ctx.fillStyle = '#e8f5ff';
  for (const [sx, sy, sr] of stars) {
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Prominent North Star in right pane (star_constellation at 446, 86)
  if (!hasDiff(diffs, 'star_constellation')) {
    drawRadialGlow(ctx, 446, 86, 18, 'rgba(170, 240, 255, 0.45)');
    drawStar(ctx, 446, 86, 4, 11, 3.5, '#e8fbff', null, 0);
  }

  // Crescent Moon (moon_phase at 300, 74)
  const inverted = hasDiff(diffs, 'moon_phase');
  ctx.save();
  ctx.fillStyle = '#fff5cf';
  ctx.beginPath();
  ctx.arc(300, 74, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#152344';
  ctx.beginPath();
  ctx.arc(inverted ? 290 : 310, 70, 19, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawIronworkDome(ctx, diffs) {
  ctx.save();
  // Glass skylight subtle reflections
  ctx.strokeStyle = 'rgba(155, 220, 240, 0.16)';
  ctx.lineWidth = 2;
  for (let i = 1; i <= 5; i++) {
    ctx.beginPath();
    ctx.arc(300, 255, 105 + i * 44, Math.PI, 0);
    ctx.stroke();
  }

  // Heavy wrought-iron ribs & arched side windows
  ctx.strokeStyle = '#1a2a38';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(300, 270, 265, Math.PI, 0);
  ctx.stroke();

  const ribs = [-210, -110, 0, 110, 210];
  for (const rx of ribs) {
    ctx.beginPath();
    ctx.moveTo(300 + rx * 0.55, 16);
    ctx.quadraticCurveTo(300 + rx * 0.9, 130, 300 + rx, 320);
    ctx.stroke();
  }

  // Horizontal ornamental iron transom beam with filigree rings
  fillStrokeRoundedRect(ctx, 0, 162, PANEL_WIDTH, 12, 0, '#223645', INK, 1.8);
  ctx.strokeStyle = 'rgba(130, 184, 204, 0.32)';
  ctx.lineWidth = 1.4;
  for (let gx = 40; gx < PANEL_WIDTH; gx += 44) {
    if (Math.abs(gx - 300) < 26) continue;
    ctx.beginPath();
    ctx.arc(gx, 168, 4.5, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Center gothic arch keystone rosette (arch_finial at 300, 168)
  const rosetteColor = hasDiff(diffs, 'arch_finial') ? '#ff5978' : '#58d6c4';
  ctx.fillStyle = '#1a2a36';
  ctx.strokeStyle = '#74a2b5';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(300, 168, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  drawStar(ctx, 300, 168, 6, 10, 4.5, rosetteColor, INK, 1.1);
  ctx.restore();
}

function drawBackgroundFoliage(ctx) {
  // Trailing conservatory ivy vines hanging from iron transom
  drawHangingVine(ctx, 56, 174, 82, '#287a5e');
  drawHangingVine(ctx, 224, 174, 68, '#236953');
  drawHangingVine(ctx, 376, 174, 72, '#236953');
  drawHangingVine(ctx, 544, 174, 86, '#287a5e');

  // Layered tropical botanical silhouettes along conservatory wall
  const mounds = [
    [54, 290, 74, '#18403e'],
    [144, 305, 62, '#1f544c'],
    [224, 312, 54, '#184441'],
    [380, 310, 58, '#1b4b45'],
    [468, 302, 68, '#18403e'],
    [556, 286, 76, '#143836'],
  ];
  for (const [mx, my, mr, col] of mounds) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Delicate background palm frond fans
  for (const [px, py] of [[190, 324], [412, 322]]) {
    for (let i = -2; i <= 2; i++) {
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(i * 0.34);
      ctx.fillStyle = 'rgba(54, 138, 104, 0.45)';
      ctx.beginPath();
      ctx.ellipse(0, -34, 8, 36, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}

function drawFloorAndKoiPond(ctx, diffs) {
  drawVerticalGradient(ctx, 0, 330, PANEL_WIDTH, PANEL_HEIGHT - 330, [
    [0, '#2a3a48'],
    [1, '#1a2531'],
  ]);

  // Flagstone joints
  ctx.strokeStyle = 'rgba(12, 18, 26, 0.55)';
  ctx.lineWidth = 1.6;
  for (const y of [366, 412, 464]) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(PANEL_WIDTH, y);
    ctx.stroke();
  }
  for (const [sx, sy] of [[92, 366], [210, 366], [420, 366], [516, 412], [118, 464], [472, 464]]) {
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx - 12, sy + 46);
    ctx.stroke();
  }

  // Luminous oval koi pond with stone rim
  ctx.fillStyle = '#536878';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.ellipse(300, 434, 152, 62, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const pondGrad = ctx.createRadialGradient(300, 424, 18, 300, 434, 144);
  pondGrad.addColorStop(0, '#278299');
  pondGrad.addColorStop(0.65, '#164e66');
  pondGrad.addColorStop(1, '#0d3245');
  ctx.fillStyle = pondGrad;
  ctx.beginPath();
  ctx.ellipse(300, 434, 140, 52, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Concentric pond water ripples & moon reflection
  ctx.strokeStyle = 'rgba(170, 232, 255, 0.22)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(300, 416, 44, 11, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = 'rgba(205, 240, 255, 0.22)';
  ctx.beginPath();
  ctx.ellipse(300, 412, 32, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Golden Koi fish (koi_orange at 266, 432)
  const flipped = hasDiff(diffs, 'koi_orange');
  ctx.save();
  ctx.translate(266, 432);
  if (flipped) ctx.scale(-1, 1);
  ctx.fillStyle = '#ff9d42';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-16, 0);
  ctx.lineTo(-27, -9);
  ctx.lineTo(-24, 0);
  ctx.lineTo(-27, 9);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ff7b36';
  ctx.beginPath();
  ctx.ellipse(0, 0, 18, 8.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fff3d4';
  ctx.beginPath();
  ctx.ellipse(2, -1, 7, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Lily pads
  const drawLilyPad = (lx, ly, r, notch) => {
    ctx.fillStyle = '#2d8a64';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.arc(lx, ly, r, notch + 0.35, notch + Math.PI * 2 - 0.35);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  };
  drawLilyPad(212, 444, 16, 0.4);
  drawLilyPad(368, 446, 20, 2.5);

  // Pink lotus blossom on right lily pad (lily_blossom at 368, 446)
  if (!hasDiff(diffs, 'lily_blossom')) {
    ctx.fillStyle = '#ff8bb3';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.3;
    for (let i = -2; i <= 2; i++) {
      ctx.save();
      ctx.translate(368, 442);
      ctx.rotate(i * 0.34);
      ctx.beginPath();
      ctx.ellipse(0, -6, 4.5, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = '#ffe578';
    ctx.beginPath();
    ctx.arc(368, 441, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawStoneOwl(ctx, diffs) {
  const cx = 298;
  // Carved fluted limestone pedestal
  fillStrokeRoundedRect(ctx, cx - 26, 294, 52, 68, 4, '#6b7d88', INK, 2);
  ctx.strokeStyle = 'rgba(32, 42, 50, 0.35)';
  ctx.lineWidth = 1.4;
  for (const fx of [-14, 0, 14]) {
    ctx.beginPath();
    ctx.moveTo(cx + fx, 302);
    ctx.lineTo(cx + fx, 354);
    ctx.stroke();
  }
  fillStrokeRoundedRect(ctx, cx - 32, 286, 64, 11, 3, '#8396a2', INK, 1.8);

  // Sculpted stone owl body with feather chest lines
  ctx.fillStyle = '#9aaeb8';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(cx, 266, 22, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx - 16, 248);
  ctx.lineTo(cx - 20, 234);
  ctx.lineTo(cx - 6, 244);
  ctx.moveTo(cx + 16, 248);
  ctx.lineTo(cx + 20, 234);
  ctx.lineTo(cx + 6, 244);
  ctx.fill();
  ctx.stroke();

  // Owl eyes (owl_eyes at 298, 264)
  const glowing = hasDiff(diffs, 'owl_eyes');
  if (glowing) {
    drawRadialGlow(ctx, cx, 258, 26, 'rgba(255, 198, 72, 0.45)');
  }
  for (const ex of [cx - 8, cx + 8]) {
    ctx.fillStyle = glowing ? '#ffd24c' : '#394650';
    ctx.beginPath();
    ctx.arc(ex, 257, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#181e24';
    ctx.beginPath();
    ctx.arc(ex, 257, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#60707a';
  ctx.beginPath();
  ctx.moveTo(cx - 4, 263);
  ctx.lineTo(cx + 4, 263);
  ctx.lineTo(cx, 270);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function drawHangingLanterns(ctx, diffs) {
  const drawLantern = (x, y, glowColor, glassColor, showTassel) => {
    ctx.strokeStyle = '#1d2d3a';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x, 108);
    ctx.lineTo(x, y - 18);
    ctx.stroke();

    drawRadialGlow(ctx, x, y, 56, glowColor);
    fillStrokeRoundedRect(ctx, x - 16, y - 18, 32, 36, 9, glassColor, INK, 2);
    fillStrokeRoundedRect(ctx, x - 19, y - 22, 38, 7, 3, '#233544', INK, 1.5);
    fillStrokeRoundedRect(ctx, x - 15, y + 16, 30, 6, 3, '#233544', INK, 1.5);

    if (showTassel) {
      ctx.strokeStyle = '#e85b6a';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(x, y + 22);
      ctx.lineTo(x, y + 36);
      ctx.stroke();
      ctx.fillStyle = '#ffd569';
      ctx.beginPath();
      ctx.arc(x, y + 24, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const leftViolet = hasDiff(diffs, 'left_lantern');
  drawLantern(
    138,
    162,
    leftViolet ? 'rgba(182, 118, 255, 0.52)' : 'rgba(255, 206, 102, 0.52)',
    leftViolet ? '#c997ff' : '#ffe28f',
    true,
  );

  drawLantern(
    462,
    162,
    'rgba(255, 206, 102, 0.52)',
    '#ffe28f',
    !hasDiff(diffs, 'right_lantern'),
  );
}

function drawNightOrchids(ctx, diffs) {
  const cx = 110;
  fillStrokeRoundedRect(ctx, cx - 24, 336, 48, 44, 12, '#3d7080', INK, 2);
  ctx.strokeStyle = 'rgba(210, 245, 255, 0.35)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(cx - 18, 354);
  ctx.lineTo(cx + 18, 354);
  ctx.stroke();
  fillStrokeRoundedRect(ctx, cx - 28, 330, 56, 10, 4, '#5693a6', INK, 1.8);

  ctx.strokeStyle = '#3b9b6a';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(cx, 332);
  ctx.quadraticCurveTo(cx - 22, 294, cx + 10, 268);
  ctx.stroke();

  const drawOrchid = (ox, oy) => {
    drawRadialGlow(ctx, ox, oy, 18, 'rgba(220, 140, 255, 0.35)');
    for (let i = 0; i < 5; i++) {
      const a = (Math.PI * 2 * i) / 5;
      ctx.fillStyle = '#e089ff';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(ox + Math.cos(a) * 6, oy + Math.sin(a) * 6, 5.5, 4, a, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = '#ffe578';
    ctx.beginPath();
    ctx.arc(ox, oy, 3.2, 0, Math.PI * 2);
    ctx.fill();
  };

  drawOrchid(cx - 10, 308);
  drawOrchid(cx - 4, 286);
  drawOrchid(cx + 12, 270);

  if (hasDiff(diffs, 'orchid_bloom')) {
    drawOrchid(118, 306);
  }
}

function drawPottingBenchAndTerrarium(ctx, diffs) {
  fillStrokeRoundedRect(ctx, 434, 344, 146, 16, 3, '#7b4d32', INK, 2);
  fillStrokeRoundedRect(ctx, 448, 360, 14, 72, 2, '#5a3622', INK, 1.8);
  fillStrokeRoundedRect(ctx, 552, 360, 14, 72, 2, '#5a3622', INK, 1.8);

  // Small terracotta seed pot resting beside bell jar
  fillStrokeRoundedRect(ctx, 540, 324, 24, 20, 3, '#c46846', INK, 1.6);
  ctx.fillStyle = '#48a86b';
  ctx.beginPath();
  ctx.arc(552, 320, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Glass bell-jar terrarium at (498, 310)
  fillStrokeRoundedRect(ctx, 470, 336, 56, 10, 3, '#533528', INK, 1.8);
  ctx.fillStyle = '#3d8f58';
  ctx.beginPath();
  ctx.ellipse(498, 336, 22, 7, 0, Math.PI, 0);
  ctx.fill();

  if (hasDiff(diffs, 'terrarium_mushroom')) {
    drawRadialGlow(ctx, 498, 314, 24, 'rgba(72, 245, 255, 0.55)');
    ctx.fillStyle = '#d4f7ff';
    ctx.fillRect(495, 318, 6, 16);
    ctx.fillStyle = '#42f0ff';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(498, 318, 12, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.fillStyle = '#52b874';
    ctx.beginPath();
    ctx.ellipse(494, 322, 5, 11, -0.3, 0, Math.PI * 2);
    ctx.ellipse(503, 323, 5, 10, 0.35, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = 'rgba(182, 232, 255, 0.16)';
  ctx.strokeStyle = 'rgba(210, 242, 255, 0.72)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(498, 306, 24, Math.PI, 0);
  ctx.lineTo(522, 336);
  ctx.lineTo(474, 336);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Copper watering can under bench (watering_can at 526, 410)
  const cx = 520;
  const cy = 414;
  drawSoftShadow(ctx, cx, cy + 20, 24, 6, 0.3);
  const spoutUp = hasDiff(diffs, 'watering_can');
  ctx.strokeStyle = '#d9814c';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx + 12, cy + 4);
  ctx.lineTo(cx + 32, spoutUp ? cy - 22 : cy - 4);
  ctx.stroke();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  fillStrokeRoundedRect(ctx, cx - 16, cy - 12, 30, 30, 5, '#cc7341', INK, 1.8);
  ctx.strokeStyle = '#e08d58';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(cx - 16, cy + 2, 10, Math.PI * 0.5, Math.PI * 1.5);
  ctx.stroke();
}

function drawForegroundBotanicals(ctx, diffs) {
  drawLeafCluster(ctx, 52, 464, 6, 42, ['#236e55', '#2d8a69', '#1b5644']);
  drawLeafCluster(ctx, 558, 474, 5, 36, ['#236e55', '#2d8a69']);

  if (hasDiff(diffs, 'monstera_leaf')) {
    drawRadialGlow(ctx, 74, 430, 20, 'rgba(218, 255, 112, 0.65)');
    ctx.fillStyle = '#e8ff85';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(74, 430, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
}
