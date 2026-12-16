// Dual-panel canvas compositor: caches the Original and Twin illustrated panels,
// draws synchronized ambient motion, celebratory found markers, hint sonar radar,
// synchronized 2.2x Twin Magnifying Loupe, particles, and floating score popups.

import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  PANEL_GAP,
  PANEL_HEIGHT,
  PANEL_WIDTH,
} from './stages.js';
import { renderAtelierScene } from './scenes/atelier-scene.js';
import { renderBakeryScene } from './scenes/bakery-scene.js';
import { renderConservatoryScene } from './scenes/conservatory-scene.js';
import { renderCabinScene } from './scenes/cabin-scene.js';
import { renderHarborScene } from './scenes/harbor-scene.js';

const SCENE_RENDERERS = {
  atelier: renderAtelierScene,
  bakery: renderBakeryScene,
  conservatory: renderConservatoryScene,
  cabin: renderCabinScene,
  harbor: renderHarborScene,
};

export function renderSceneThumbnail(canvas, stageId) {
  const ctx = canvas.getContext('2d');
  const renderer = SCENE_RENDERERS[stageId] ?? renderAtelierScene;
  ctx.save();
  ctx.scale(canvas.width / PANEL_WIDTH, canvas.height / PANEL_HEIGHT);
  renderer(ctx, new Set());
  ctx.restore();
}

const BUFFER_SCALE = 2;

export class DualPanelRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.leftBuffer = createOffscreenCanvas(PANEL_WIDTH * BUFFER_SCALE, PANEL_HEIGHT * BUFFER_SCALE);
    this.rightBuffer = createOffscreenCanvas(PANEL_WIDTH * BUFFER_SCALE, PANEL_HEIGHT * BUFFER_SCALE);
    this.cachedKey = '';
  }

  ensureSceneBuffers(state) {
    const activeIds = state.differences.map((d) => d.id).join(',');
    const key = `${state.stage.id}:${activeIds}`;
    if (key === this.cachedKey) return;
    this.cachedKey = key;

    const renderer = SCENE_RENDERERS[state.stage.id] ?? renderAtelierScene;
    const leftCtx = this.leftBuffer.getContext('2d');
    const rightCtx = this.rightBuffer.getContext('2d');

    leftCtx.save();
    leftCtx.setTransform(BUFFER_SCALE, 0, 0, BUFFER_SCALE, 0, 0);
    leftCtx.clearRect(0, 0, PANEL_WIDTH, PANEL_HEIGHT);
    renderer(leftCtx, new Set());
    leftCtx.restore();

    rightCtx.save();
    rightCtx.setTransform(BUFFER_SCALE, 0, 0, BUFFER_SCALE, 0, 0);
    rightCtx.clearRect(0, 0, PANEL_WIDTH, PANEL_HEIGHT);
    renderer(rightCtx, new Set(state.differences.map((d) => d.id)));
    rightCtx.restore();
  }

  render(state, nowSec) {
    this.ensureSceneBuffers(state);
    const ctx = this.ctx;
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Draw Left (Original) and Right (Twin) 2x supersampled illustrated panels.
    ctx.drawImage(this.leftBuffer, 0, 0, PANEL_WIDTH, PANEL_HEIGHT);
    ctx.drawImage(this.rightBuffer, PANEL_WIDTH + PANEL_GAP, 0, PANEL_WIDTH, PANEL_HEIGHT);

    // Draw center brass divider bar.
    drawCenterDivider(ctx, nowSec);

    // Synchronized subtle ambient particles (identical on both panels).
    this.drawAmbientOverlay(ctx, state.stage.id, nowSec, 0);
    this.drawAmbientOverlay(ctx, state.stage.id, nowSec, PANEL_WIDTH + PANEL_GAP);

    // Draw markers, hints, misses, particles, and popups on both panels.
    for (const offsetX of [0, PANEL_WIDTH + PANEL_GAP]) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(offsetX, 0, PANEL_WIDTH, PANEL_HEIGHT);
      ctx.clip();
      ctx.translate(offsetX, 0);

      this.drawHintRadar(ctx, state, nowSec);
      this.drawFoundMarkers(ctx, state, nowSec);
      this.drawMissMarks(ctx, state, nowSec);
      this.drawParticles(ctx, state, nowSec);
      this.drawPopups(ctx, state, nowSec);

      ctx.restore();
    }

    // Draw mirrored inspection reticle or Twin Magnifying Loupe.
    if (state.cursor.visible && state.status === 'playing') {
      if (state.loupeActive || state.loupeHold) {
        this.drawTwinLoupe(ctx, state.cursor.x, state.cursor.y);
      } else {
        this.drawTwinCrosshair(ctx, state.cursor.x, state.cursor.y, state.cursor.panel);
      }
    }

    // Subtle crisp inner brass border on both panels.
    drawPanelFrames(ctx);
  }

  drawAmbientOverlay(ctx, stageId, nowSec, offsetX) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(offsetX, 0, PANEL_WIDTH, PANEL_HEIGHT);
    ctx.clip();
    ctx.translate(offsetX, 0);

    if (stageId === 'atelier' || stageId === 'bakery' || stageId === 'cabin') {
      // Drifting sunlit dust motes
      for (let i = 0; i < 16; i++) {
        const x = ((i * 83 + nowSec * (8 + (i % 4) * 3)) % (PANEL_WIDTH - 40)) + 20;
        const y = 70 + ((i * 59 + Math.sin(nowSec * 0.9 + i) * 14) % 360);
        const alpha = 0.16 + 0.14 * Math.sin(nowSec * 1.7 + i * 1.3);
        ctx.fillStyle = `rgba(255, 240, 195, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, 1.5 + (i % 2) * 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (stageId === 'conservatory') {
      // Soft glowing fireflies
      for (let i = 0; i < 14; i++) {
        const x = 60 + ((i * 97) % 480) + Math.sin(nowSec * 0.8 + i * 2.1) * 14;
        const y = 110 + ((i * 71) % 310) + Math.cos(nowSec * 0.7 + i * 1.7) * 10;
        const pulse = 0.28 + 0.42 * Math.max(0, Math.sin(nowSec * 2.3 + i * 1.9));
        ctx.fillStyle = `rgba(175, 255, 210, ${(pulse * 0.45).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(245, 255, 225, ${pulse.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (stageId === 'harbor') {
      // Shimmering twilight harbor reflections
      for (let i = 0; i < 14; i++) {
        const x = 40 + ((i * 89) % 520) + Math.sin(nowSec * 1.4 + i) * 6;
        const y = 345 + ((i * 23) % 150);
        const alpha = 0.14 + 0.16 * Math.sin(nowSec * 2.2 + i * 1.4);
        ctx.fillStyle = `rgba(255, 220, 155, ${alpha.toFixed(3)})`;
        ctx.fillRect(x, y, 16 + (i % 3) * 8, 2);
      }
    }
    ctx.restore();
  }

  drawFoundMarkers(ctx, state, nowSec) {
    for (const diff of state.differences) {
      if (!state.foundIds.has(diff.id)) continue;
      const anim = state.effects.foundAnims.find((a) => a.id === diff.id);
      const age = anim ? Math.max(0, nowSec - anim.bornAt) : 5;
      const pop = age < 0.28 ? 1 + 0.24 * Math.sin((age / 0.28) * Math.PI) : 1;
      const ringRadius = Math.max(20, Math.min(31, diff.r)) * pop;

      // Celebratory expanding shockwave on fresh find
      if (age < 0.75) {
        const waveT = age / 0.75;
        ctx.save();
        ctx.strokeStyle = `rgba(247, 223, 139, ${(1 - waveT) * 0.9})`;
        ctx.lineWidth = 3.5 * (1 - waveT) + 1;
        ctx.beginPath();
        ctx.arc(diff.x, diff.y, ringRadius + waveT * 26, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      // Subtle dark outer halo for crisp contrast on bright or dark scenes
      ctx.strokeStyle = 'rgba(14, 18, 22, 0.78)';
      ctx.lineWidth = 6.5;
      ctx.beginPath();
      ctx.arc(diff.x, diff.y, ringRadius, 0, Math.PI * 2);
      ctx.stroke();

      // Luminous emerald-gold ring
      ctx.fillStyle = 'rgba(57, 217, 138, 0.16)';
      ctx.fill();
      ctx.strokeStyle = '#42f29b';
      ctx.lineWidth = 3.2;
      ctx.stroke();

      // Inner gold accent ring
      ctx.strokeStyle = 'rgba(255, 232, 146, 0.85)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(diff.x, diff.y, ringRadius - 4.5, 0, Math.PI * 2);
      ctx.stroke();

      // Crisp checkmark badge at top-right rim
      const bx = diff.x + ringRadius * 0.72;
      const by = diff.y - ringRadius * 0.72;
      ctx.fillStyle = '#1b8f56';
      ctx.strokeStyle = '#f8f2d8';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(bx, by, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.1;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(bx - 3.6, by + 0.4);
      ctx.lineTo(bx - 0.8, by + 3.2);
      ctx.lineTo(bx + 4.2, by - 3.0);
      ctx.stroke();
      ctx.restore();
    }
  }

  drawHintRadar(ctx, state, nowSec) {
    if (!state.activeHintId) return;
    const target = state.differences.find((d) => d.id === state.activeHintId);
    if (!target || state.foundIds.has(target.id)) return;

    const pulse = (nowSec * 1.45) % 1;
    const baseR = state.hintTightened ? target.r + 12 : target.r + 30;
    const cx = target.x + (state.hintTightened ? 0 : 7);
    const cy = target.y + (state.hintTightened ? 0 : -5);

    ctx.save();
    // Soft warm spotlight
    const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, baseR + 18);
    glow.addColorStop(0, 'rgba(255, 224, 112, 0.34)');
    glow.addColorStop(0.7, 'rgba(255, 196, 62, 0.16)');
    glow.addColorStop(1, 'rgba(255, 196, 62, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, baseR + 18, 0, Math.PI * 2);
    ctx.fill();

    // Expanding sonar wave
    ctx.strokeStyle = `rgba(255, 220, 102, ${(1 - pulse) * 0.92})`;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(cx, cy, baseR * 0.45 + pulse * (baseR * 0.9), 0, Math.PI * 2);
    ctx.stroke();

    // Rotating dashed guidance ring
    ctx.translate(cx, cy);
    ctx.rotate(nowSec * 0.9);
    ctx.strokeStyle = 'rgba(20, 14, 24, 0.8)';
    ctx.lineWidth = 5;
    ctx.setLineDash([10, 7]);
    ctx.beginPath();
    ctx.arc(0, 0, baseR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#ffd559';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(0, 0, baseR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Compact readable HINT pill above radar ring
    ctx.save();
    const labelY = Math.max(24, cy - baseR - 14);
    ctx.font = '800 10px -apple-system, BlinkMacSystemFont, sans-serif';
    const text = state.hintTightened ? '✦ FOCUS HINT' : '✦ HINT AREA';
    const w = ctx.measureText(text).width + 14;
    ctx.fillStyle = 'rgba(26, 18, 32, 0.9)';
    ctx.strokeStyle = '#ffd559';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(cx - w / 2, labelY - 9, w, 18, 9);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffe58f';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, labelY + 0.5);
    ctx.restore();
  }

  drawMissMarks(ctx, state, nowSec) {
    for (const mark of state.effects.missMarks) {
      const age = nowSec - mark.bornAt;
      const t = Math.min(1, age / 0.85);
      const shake = Math.sin(age * 46) * (1 - t) * 5;
      const alpha = 1 - t;
      ctx.save();
      ctx.translate(mark.x + shake, mark.y);
      ctx.strokeStyle = `rgba(255, 77, 90, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-10, -10);
      ctx.lineTo(10, 10);
      ctx.moveTo(10, -10);
      ctx.lineTo(-10, 10);
      ctx.stroke();
      ctx.restore();
    }
  }

  drawParticles(ctx, state, nowSec) {
    for (const p of state.effects.particles) {
      const age = nowSec - p.bornAt;
      const t = Math.min(1, age / p.life);
      const px = p.x + p.vx * age;
      const py = p.y + p.vy * age + 28 * age * age;
      ctx.save();
      ctx.globalAlpha = 1 - t;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(px, py, p.size * (1 - t * 0.45), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  drawPopups(ctx, state, nowSec) {
    ctx.save();
    ctx.font = '800 16px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const pop of state.effects.popups) {
      const age = nowSec - pop.bornAt;
      const t = Math.min(1, age / 1.35);
      const py = pop.y - t * 34;
      ctx.globalAlpha = t < 0.7 ? 1 : (1 - t) / 0.3;
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(18, 12, 24, 0.9)';
      ctx.strokeText(pop.text, pop.x, py);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, pop.x, py);
    }
    ctx.restore();
  }

  drawTwinCrosshair(ctx, x, y, primaryPanel) {
    const pairs = [
      { offsetX: 0, isPrimary: primaryPanel === 'left' },
      { offsetX: PANEL_WIDTH + PANEL_GAP, isPrimary: primaryPanel === 'right' },
    ];
    for (const item of pairs) {
      const cx = item.offsetX + x;
      const cy = y;
      ctx.save();
      ctx.beginPath();
      ctx.rect(item.offsetX, 0, PANEL_WIDTH, PANEL_HEIGHT);
      ctx.clip();

      ctx.strokeStyle = item.isPrimary ? 'rgba(255, 232, 150, 0.92)' : 'rgba(92, 224, 245, 0.88)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, 13, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx - 18, cy);
      ctx.lineTo(cx - 7, cy);
      ctx.moveTo(cx + 7, cy);
      ctx.lineTo(cx + 18, cy);
      ctx.moveTo(cx, cy - 18);
      ctx.lineTo(cx, cy - 7);
      ctx.moveTo(cx, cy + 7);
      ctx.lineTo(cx, cy + 18);
      ctx.stroke();

      ctx.fillStyle = item.isPrimary ? '#ffe58f' : '#8bf0ff';
      ctx.beginPath();
      ctx.arc(cx, cy, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  drawTwinLoupe(ctx, x, y) {
    const lensRadius = 62;
    const zoom = 2.15;
    const panels = [
      { offsetX: 0, buffer: this.leftBuffer, label: '2.2× ORIGINAL' },
      { offsetX: PANEL_WIDTH + PANEL_GAP, buffer: this.rightBuffer, label: '2.2× TWIN' },
    ];

    for (const p of panels) {
      const cx = p.offsetX + x;
      const cy = y;
      ctx.save();
      ctx.beginPath();
      ctx.rect(p.offsetX, 0, PANEL_WIDTH, PANEL_HEIGHT);
      ctx.clip();

      // Drop shadow under brass loupe
      ctx.fillStyle = 'rgba(10, 7, 15, 0.45)';
      ctx.beginPath();
      ctx.arc(cx + 4, cy + 6, lensRadius + 5, 0, Math.PI * 2);
      ctx.fill();

      // Clip inside circular lens and draw zoomed region from scene buffer
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, lensRadius, 0, Math.PI * 2);
      ctx.clip();

      const srcSize = ((lensRadius * 2) / zoom) * BUFFER_SCALE;
      ctx.fillStyle = '#18131d';
      ctx.fillRect(cx - lensRadius, cy - lensRadius, lensRadius * 2, lensRadius * 2);
      ctx.drawImage(
        p.buffer,
        x * BUFFER_SCALE - srcSize / 2,
        y * BUFFER_SCALE - srcSize / 2,
        srcSize,
        srcSize,
        cx - lensRadius,
        cy - lensRadius,
        lensRadius * 2,
        lensRadius * 2,
      );

      // Subtle optical glass reflection
      const sheen = ctx.createLinearGradient(cx - lensRadius, cy - lensRadius, cx + lensRadius, cy + lensRadius);
      sheen.addColorStop(0, 'rgba(255, 255, 255, 0.24)');
      sheen.addColorStop(0.35, 'rgba(255, 255, 255, 0.02)');
      sheen.addColorStop(1, 'rgba(80, 190, 255, 0.08)');
      ctx.fillStyle = sheen;
      ctx.fillRect(cx - lensRadius, cy - lensRadius, lensRadius * 2, lensRadius * 2);

      // Fine center reticle inside lens
      ctx.strokeStyle = 'rgba(255, 232, 155, 0.72)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx - 8, cy);
      ctx.lineTo(cx + 8, cy);
      ctx.moveTo(cx, cy - 8);
      ctx.lineTo(cx, cy + 8);
      ctx.stroke();
      ctx.restore();

      // Brass rim bezel
      ctx.strokeStyle = '#201624';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(cx, cy, lensRadius + 1, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#f2c96b';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(cx, cy, lensRadius + 1, 0, Math.PI * 2);
      ctx.stroke();

      // Tiny loupe handle
      ctx.strokeStyle = '#d6a449';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx + lensRadius * 0.72, cy + lensRadius * 0.72);
      ctx.lineTo(cx + lensRadius * 0.98, cy + lensRadius * 0.98);
      ctx.stroke();

      // Small zoom badge below rim
      const badgeY = Math.min(PANEL_HEIGHT - 16, cy + lensRadius + 14);
      ctx.font = '800 9px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(20, 15, 26, 0.88)';
      ctx.beginPath();
      ctx.roundRect(cx - 42, badgeY - 8, 84, 16, 8);
      ctx.fill();
      ctx.fillStyle = '#f5d27a';
      ctx.fillText(p.label, cx, badgeY + 0.5);

      ctx.restore();
    }
  }
}

function drawCenterDivider(ctx, nowSec) {
  const x = PANEL_WIDTH;
  const grad = ctx.createLinearGradient(x, 0, x + PANEL_GAP, 0);
  grad.addColorStop(0, '#2a202d');
  grad.addColorStop(0.5, '#46374b');
  grad.addColorStop(1, '#2a202d');
  ctx.fillStyle = grad;
  ctx.fillRect(x, 0, PANEL_GAP, PANEL_HEIGHT);

  // Brass filigree center seam
  ctx.strokeStyle = 'rgba(242, 201, 107, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x + PANEL_GAP / 2, 14);
  ctx.lineTo(x + PANEL_GAP / 2, PANEL_HEIGHT - 14);
  ctx.stroke();

  // Center emblem diamond
  const cy = PANEL_HEIGHT / 2;
  const shimmer = 0.75 + 0.25 * Math.sin(nowSec * 2.5);
  ctx.fillStyle = `rgba(242, 201, 107, ${shimmer.toFixed(3)})`;
  ctx.beginPath();
  ctx.moveTo(x + PANEL_GAP / 2, cy - 8);
  ctx.lineTo(x + PANEL_GAP / 2 + 5, cy);
  ctx.lineTo(x + PANEL_GAP / 2, cy + 8);
  ctx.lineTo(x + PANEL_GAP / 2 - 5, cy);
  ctx.closePath();
  ctx.fill();
}

function drawPanelFrames(ctx) {
  ctx.save();
  ctx.strokeStyle = 'rgba(242, 201, 107, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, PANEL_WIDTH - 2, PANEL_HEIGHT - 2);
  ctx.strokeRect(PANEL_WIDTH + PANEL_GAP + 1, 1, PANEL_WIDTH - 2, PANEL_HEIGHT - 2);
  ctx.restore();
}

function createOffscreenCanvas(width, height) {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  return c;
}
