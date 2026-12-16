// Stage 2: Sunlit Canal Bakery — charming European patisserie facade, striped awning,
// tiered pastry display, flower boxes, vintage bicycle, wrought-iron lamp, and canal skiff.

import {
  INK,
  drawPaperGrain,
  drawRadialGlow,
  drawSoftShadow,
  drawStar,
  drawVerticalGradient,
  fillStrokeRoundedRect,
  hasDiff,
} from '../scene-art.js';
import { PANEL_HEIGHT, PANEL_WIDTH } from '../stages.js';

export function renderBakeryScene(ctx, diffs) {
  // Crisp pastel morning sky
  drawVerticalGradient(ctx, 0, 0, PANEL_WIDTH, 130, [
    [0, '#72a8d8'],
    [0.65, '#b6d7eb'],
    [1, '#f4e0c8'],
  ]);

  // Warm cream stucco building facade with stone corner quoins & bakery gold frieze
  fillStrokeRoundedRect(ctx, 44, 24, 512, 376, 4, '#f2dec2', INK, 2);
  ctx.fillStyle = '#e2caa7';
  for (let qy = 34; qy < 380; qy += 28) {
    ctx.fillRect(46, qy, 14, 14);
    ctx.fillRect(540, qy, 14, 14);
  }
  // Subtle shop frieze signboard centered cleanly between upper shutters
  fillStrokeRoundedRect(ctx, 224, 52, 120, 22, 3, '#3c2b36', '#e6bd64', 1.6);
  ctx.fillStyle = '#f6dc9c';
  ctx.font = '700 10px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('BOULANGERIE', 284, 63.5);
  // Terracotta cornice roof line
  fillStrokeRoundedRect(ctx, 34, 16, 532, 16, 4, '#c76950', INK, 2);

  // Upper apartment window & shutters (upper_shutter at 194, 58)
  drawUpperWindows(ctx, diffs);

  // Perched pigeon on right ledge (pigeon_facing at 410, 80)
  drawRooftopPigeon(ctx, diffs);

  // Bakery storefront woodwork & display window
  drawStorefrontAndPastries(ctx, diffs);

  // Striped fabric awning (awning_stripe at 298, 112)
  drawStripedAwning(ctx, diffs);

  // Hanging wrought-iron sign (sign_pretzel at 96, 138)
  drawHangingSign(ctx, diffs);

  // Wrought-iron streetlamp on right (lamp_glow at 522, 140)
  drawStreetLamp(ctx, diffs);

  // Cobblestone quay & sparkling canal foreground
  drawQuayAndCanal(ctx, diffs);

  // Chalkboard menu on left sidewalk (chalk_price at 116, 342)
  drawChalkboard(ctx, diffs);

  // Window flower box (flower_tulip at 296, 318)
  drawFlowerBox(ctx, diffs);

  // Vintage bicycle parked right (bike_bell at 470, 352; bike_frame at 498, 416)
  drawVintageBicycle(ctx, diffs);

  drawPaperGrain(ctx, PANEL_WIDTH, PANEL_HEIGHT, 0.035);
}

function drawUpperWindows(ctx, diffs) {
  // Left upper window with pastel blue shutters
  fillStrokeRoundedRect(ctx, 132, 38, 54, 48, 3, '#4c6882', INK, 1.8);
  ctx.fillStyle = 'rgba(255, 245, 220, 0.45)';
  ctx.fillRect(138, 44, 18, 34);
  fillStrokeRoundedRect(ctx, 108, 38, 22, 48, 2, '#6291a8', INK, 1.6);
  fillStrokeRoundedRect(ctx, 188, 38, 22, 48, 2, '#6291a8', INK, 1.6);

  // Brass latch bolt on right shutter (upper_shutter at 194, 58)
  if (!hasDiff(diffs, 'upper_shutter')) {
    fillStrokeRoundedRect(ctx, 189, 55, 11, 6, 2, '#f0c457', INK, 1.2);
  }

  // Right upper window
  fillStrokeRoundedRect(ctx, 382, 38, 54, 48, 3, '#4c6882', INK, 1.8);
  fillStrokeRoundedRect(ctx, 358, 38, 22, 48, 2, '#6291a8', INK, 1.6);
  fillStrokeRoundedRect(ctx, 438, 38, 22, 48, 2, '#6291a8', INK, 1.6);
}

function drawRooftopPigeon(ctx, diffs) {
  const cx = 410;
  const cy = 80;
  const facingLeft = hasDiff(diffs, 'pigeon_facing');
  ctx.save();
  ctx.translate(cx, cy);
  if (facingLeft) ctx.scale(-1, 1);

  ctx.fillStyle = '#8b99ab';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(0, 2, 12, 7.5, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Head
  ctx.beginPath();
  ctx.arc(9, -6, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Wing stripe
  ctx.fillStyle = '#5c697a';
  ctx.beginPath();
  ctx.ellipse(-2, 2, 7, 3.5, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // Beak & eye
  ctx.fillStyle = '#f2a944';
  ctx.beginPath();
  ctx.moveTo(14, -7);
  ctx.lineTo(20, -5);
  ctx.lineTo(14, -3);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(10.5, -7, 1.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawStripedAwning(ctx, diffs) {
  const startX = 148;
  const topY = 92;
  const stripeW = 30;
  const count = 10;
  for (let i = 0; i < count; i++) {
    const sx = startX + i * stripeW;
    let color = i % 2 === 0 ? '#d85c5c' : '#fbf2e0';
    // Center awning stripe difference (awning_stripe at 298, 112)
    if (i === 5 && hasDiff(diffs, 'awning_stripe')) {
      color = '#55c7a3';
    }
    ctx.fillStyle = color;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(sx, topY);
    ctx.lineTo(sx + stripeW, topY);
    ctx.lineTo(sx + stripeW + 3, topY + 42);
    ctx.arc(sx + stripeW / 2 + 3, topY + 42, stripeW / 2, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

function drawHangingSign(ctx, diffs) {
  // Wrought-iron bracket
  ctx.strokeStyle = '#2c2530';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(46, 108);
  ctx.lineTo(132, 108);
  ctx.moveTo(46, 134);
  ctx.lineTo(74, 108);
  ctx.stroke();

  // Oval hanging plaque (sign_pretzel at 96, 138)
  fillStrokeRoundedRect(ctx, 64, 118, 64, 42, 14, '#382a3b', '#e5b961', 2.4);
  ctx.save();
  ctx.translate(96, 139);
  if (hasDiff(diffs, 'sign_pretzel')) {
    // Golden croissant emblem
    ctx.fillStyle = '#f2b754';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 4, 14, Math.PI * 1.1, Math.PI * 1.9);
    ctx.quadraticCurveTo(0, -1, -13, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    // Warm twisted pretzel emblem
    ctx.strokeStyle = '#e89d47';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(-6, -2, 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(6, -2, 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-11, 5);
    ctx.lineTo(11, -7);
    ctx.moveTo(11, 5);
    ctx.lineTo(-11, -7);
    ctx.stroke();
  }
  ctx.restore();
}

function drawStreetLamp(ctx, diffs) {
  const lx = 522;
  // Iron post
  ctx.strokeStyle = '#29222d';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(lx, 174);
  ctx.lineTo(lx, 396);
  ctx.stroke();

  // Ornate bracket & lantern head (lamp_glow at 522, 140)
  const lit = !hasDiff(diffs, 'lamp_glow');
  if (lit) {
    drawRadialGlow(ctx, lx, 142, 48, 'rgba(255, 224, 128, 0.52)');
  }
  ctx.fillStyle = lit ? '#ffea9c' : '#657282';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(lx - 15, 126);
  ctx.lineTo(lx + 15, 126);
  ctx.lineTo(lx + 10, 160);
  ctx.lineTo(lx - 10, 160);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Lantern cap
  ctx.fillStyle = '#2c2530';
  ctx.beginPath();
  ctx.moveTo(lx - 19, 126);
  ctx.lineTo(lx, 110);
  ctx.lineTo(lx + 19, 126);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function drawStorefrontAndPastries(ctx, diffs) {
  // Sage green wooden shopfront surround
  fillStrokeRoundedRect(ctx, 138, 146, 326, 250, 5, '#4b756b', INK, 2);

  // Arched wooden door on left side of shop
  fillStrokeRoundedRect(ctx, 74, 186, 60, 206, 6, '#5c3c2e', INK, 2);
  fillStrokeRoundedRect(ctx, 84, 202, 40, 86, 4, '#9cc1d6', INK, 1.6);
  ctx.fillStyle = '#f2c866';
  ctx.beginPath();
  ctx.arc(124, 304, 4, 0, Math.PI * 2);
  ctx.fill();

  // Large warm lit display window
  fillStrokeRoundedRect(ctx, 158, 162, 286, 148, 6, '#3b2926', '#f2e0c4', 3);
  drawVerticalGradient(ctx, 162, 166, 278, 140, [
    [0, '#5a3d34'],
    [0.5, '#865b45'],
    [1, '#b5845e'],
  ]);

  // Bakery shelves inside window
  fillStrokeRoundedRect(ctx, 170, 214, 262, 8, 2, '#d8b48a', INK, 1.4);
  fillStrokeRoundedRect(ctx, 170, 274, 262, 8, 2, '#d8b48a', INK, 1.4);

  // Upper shelf croissants & baguette loaves
  for (const cx of [196, 232, 268]) {
    ctx.fillStyle = '#e59d43';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(cx, 204, 14, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  fillStrokeRoundedRect(ctx, 316, 194, 88, 18, 9, '#d88b3a', INK, 1.6);

  // Lower shelf left: Berry Tart (tart_berries at 242, 246)
  fillStrokeRoundedRect(ctx, 208, 258, 68, 14, 4, '#d9964e', INK, 1.6);
  ctx.fillStyle = '#f7e5c3';
  ctx.beginPath();
  ctx.ellipse(242, 256, 30, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Berries on top of tart
  const berries = [
    [224, 252, '#d94558'],
    [233, 249, '#3e4f96'],
    [251, 249, '#3e4f96'],
    [260, 252, '#d94558'],
  ];
  for (const [bx, by, col] of berries) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(bx, by, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }
  // Center bright berry toggles!
  if (!hasDiff(diffs, 'tart_berries')) {
    ctx.fillStyle = '#4c7cff';
    ctx.beginPath();
    ctx.arc(242, 246, 6.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Lower shelf right: Macaron Tower (macaron_color at 350, 250)
  const layers = [
    { y: 266, w: 34, color: '#f29cb0' },
    { y: 257, w: 26, color: '#9ee0b8' },
    { y: 248, w: 18, color: hasDiff(diffs, 'macaron_color') ? '#b689f5' : '#ffd86b' },
  ];
  for (const layer of layers) {
    fillStrokeRoundedRect(ctx, 350 - layer.w / 2, layer.y - 4, layer.w, 8, 4, layer.color, INK, 1.4);
  }

  // Glass reflection diagonal streak
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.beginPath();
  ctx.moveTo(174, 166);
  ctx.lineTo(212, 166);
  ctx.lineTo(176, 306);
  ctx.lineTo(162, 306);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawFlowerBox(ctx, diffs) {
  // Terracotta planter box under display window
  fillStrokeRoundedRect(ctx, 186, 326, 224, 30, 5, '#b85c42', INK, 2);

  // Foliage mound
  for (let x = 200; x <= 394; x += 22) {
    ctx.fillStyle = x % 44 === 0 ? '#3f8c56' : '#53a668';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(x, 324, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Blooms across planter
  const drawTulip = (tx, ty, color) => {
    ctx.strokeStyle = '#2d6e42';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(tx, ty + 14);
    ctx.lineTo(tx, ty);
    ctx.stroke();

    ctx.fillStyle = color;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(tx, ty, 7.5, 0, Math.PI);
    ctx.lineTo(tx - 7, ty - 7);
    ctx.lineTo(tx, ty - 2);
    ctx.lineTo(tx + 7, ty - 7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  };

  drawTulip(218, 314, '#ffd257');
  drawTulip(256, 316, '#ff8599');
  drawTulip(340, 315, '#ffd257');
  drawTulip(378, 314, '#ff8599');

  // Extra coral tulip in center (flower_tulip at 296, 318)
  if (hasDiff(diffs, 'flower_tulip')) {
    drawTulip(296, 312, '#ff5964');
  }
}

function drawChalkboard(ctx, diffs) {
  // A-frame menu board (chalk_price at 116, 342)
  ctx.fillStyle = '#6c422c';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  fillStrokeRoundedRect(ctx, 84, 310, 64, 86, 4, '#6c422c', INK, 2);
  fillStrokeRoundedRect(ctx, 90, 316, 52, 66, 2, '#283033', INK, 1.4);

  // Chalk lettering lines
  ctx.strokeStyle = 'rgba(246, 240, 224, 0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(98, 362);
  ctx.lineTo(134, 362);
  ctx.moveTo(103, 371);
  ctx.lineTo(129, 371);
  ctx.stroke();

  // Icon at (116, 342): chalk heart vs chalk star
  if (hasDiff(diffs, 'chalk_price')) {
    drawStar(ctx, 116, 340, 5, 11, 5, '#ffe078', null, 0);
  } else {
    ctx.fillStyle = '#ff8599';
    ctx.beginPath();
    ctx.moveTo(116, 349);
    ctx.bezierCurveTo(102, 340, 104, 326, 116, 335);
    ctx.bezierCurveTo(128, 326, 130, 340, 116, 349);
    ctx.fill();
  }
}

function drawVintageBicycle(ctx, diffs) {
  const bx = 468;
  const by = 414;
  drawSoftShadow(ctx, bx + 26, by + 26, 58, 9, 0.3);

  // Wheels
  const drawWheel = (wx, wy) => {
    ctx.strokeStyle = '#25212a';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(wx, wy, 23, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#d8dee6';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * i) / 4;
      ctx.beginPath();
      ctx.moveTo(wx - Math.cos(a) * 21, wy - Math.sin(a) * 21);
      ctx.lineTo(wx + Math.cos(a) * 21, wy + Math.sin(a) * 21);
      ctx.stroke();
    }
  };
  drawWheel(bx - 4, by);
  drawWheel(bx + 62, by);

  // Rear fender stripe (bike_frame at 498, 416)
  ctx.strokeStyle = hasDiff(diffs, 'bike_frame') ? '#ffd24c' : '#3ea3b8';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(bx + 62, by, 26, Math.PI * 1.1, Math.PI * 1.85);
  ctx.stroke();

  // Mint bicycle frame
  ctx.strokeStyle = '#48b5a3';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(bx - 4, by);
  ctx.lineTo(bx + 10, by - 36);
  ctx.lineTo(bx + 44, by - 28);
  ctx.lineTo(bx + 62, by);
  ctx.lineTo(bx + 26, by);
  ctx.lineTo(bx + 10, by - 36);
  ctx.stroke();

  // Leather saddle & handlebars
  fillStrokeRoundedRect(ctx, bx + 36, by - 36, 18, 7, 3, '#7b492e', INK, 1.5);
  ctx.strokeStyle = '#332c38';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(bx + 10, by - 36);
  ctx.lineTo(bx + 4, by - 54);
  ctx.lineTo(bx + 18, by - 56);
  ctx.stroke();

  // Wicker front basket (bike_bell at 470, 352)
  if (hasDiff(diffs, 'bike_bell')) {
    // Tucked crusty baguette sticking out!
    ctx.save();
    ctx.translate(466, 352);
    ctx.rotate(-0.45);
    fillStrokeRoundedRect(ctx, -6, -18, 12, 34, 6, '#e39a44', INK, 1.6);
    ctx.restore();
  }
  fillStrokeRoundedRect(ctx, bx - 16, by - 54, 24, 18, 4, '#c78c4b', INK, 1.6);
}

function drawQuayAndCanal(ctx, diffs) {
  // Cobblestone quay promenade
  fillStrokeRoundedRect(ctx, 0, 392, PANEL_WIDTH, 42, 0, '#96877c', INK, 2);
  ctx.strokeStyle = 'rgba(42, 34, 38, 0.32)';
  ctx.lineWidth = 1.2;
  for (let x = 24; x < PANEL_WIDTH; x += 36) {
    ctx.beginPath();
    ctx.moveTo(x, 392);
    ctx.lineTo(x - 10, 434);
    ctx.stroke();
  }

  // Canal water
  drawVerticalGradient(ctx, 0, 434, PANEL_WIDTH, PANEL_HEIGHT - 434, [
    [0, '#2e6782'],
    [0.5, '#3d839e'],
    [1, '#27576e'],
  ]);

  // Ripples
  ctx.strokeStyle = 'rgba(210, 244, 255, 0.35)';
  ctx.lineWidth = 1.6;
  for (const [rx, ry, rw] of [[42, 456, 46], [280, 468, 62], [430, 488, 54], [350, 450, 38]]) {
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx + rw, ry);
    ctx.stroke();
  }

  // Moored wooden canal skiff (canal_boat_flag at 158, 462)
  const bowColor = hasDiff(diffs, 'canal_boat_flag') ? '#d94558' : '#3ab8a6';
  ctx.fillStyle = '#7b4c30';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(92, 460);
  ctx.quadraticCurveTo(156, 492, 232, 462);
  ctx.lineTo(222, 484);
  ctx.quadraticCurveTo(156, 504, 104, 482);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Painted bow accent stripe
  ctx.fillStyle = bowColor;
  ctx.beginPath();
  ctx.moveTo(100, 463);
  ctx.quadraticCurveTo(156, 488, 224, 464);
  ctx.lineTo(220, 474);
  ctx.quadraticCurveTo(156, 494, 105, 472);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}
