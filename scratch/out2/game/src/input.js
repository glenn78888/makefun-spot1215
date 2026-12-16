// Unified mouse & keyboard controller for dual-panel spotting, smooth WASD/Arrow
// cursor aiming, Twin Magnifier (Space/L), Hint (H), Retry (R), Mute (M), and Gallery (Esc).

import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  PANEL_GAP,
  PANEL_HEIGHT,
  PANEL_WIDTH,
} from './stages.js';

export class InputController {
  constructor(canvas, handlers) {
    this.canvas = canvas;
    this.handlers = handlers;
    this.keysDown = new Set();
    this.bindEvents();
  }

  bindEvents() {
    this.canvas.addEventListener('mousemove', (ev) => {
      const mapped = this.mapClientToScene(ev.clientX, ev.clientY);
      if (mapped) {
        this.handlers.onPointerMove(mapped.x, mapped.y, mapped.panel);
      }
    });

    this.canvas.addEventListener('mouseleave', () => {
      this.handlers.onPointerLeave();
    });

    this.canvas.addEventListener('mousedown', (ev) => {
      if (ev.button === 2) {
        ev.preventDefault();
        this.handlers.onToggleLoupe();
        return;
      }
      if (ev.button !== 0) return;
      const mapped = this.mapClientToScene(ev.clientX, ev.clientY);
      if (mapped) {
        this.handlers.onPointerMove(mapped.x, mapped.y, mapped.panel);
        this.handlers.onSpot(mapped.x, mapped.y);
      }
    });

    this.canvas.addEventListener('contextmenu', (ev) => {
      ev.preventDefault();
    });

    window.addEventListener('keydown', (ev) => {
      if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
      const key = ev.key.toLowerCase();

      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(key)) {
        ev.preventDefault();
        this.keysDown.add(key);
        return;
      }

      if (key === ' ') {
        ev.preventDefault();
        if (!ev.repeat) this.handlers.onLoupeHold(true);
        return;
      }

      if (ev.repeat) return;

      if (key === 'enter') {
        ev.preventDefault();
        this.handlers.onKeyboardSpot();
      } else if (key === 'h') {
        this.handlers.onHint();
      } else if (key === 'l') {
        this.handlers.onToggleLoupe();
      } else if (key === 'm') {
        this.handlers.onToggleMute();
      } else if (key === 'r') {
        this.handlers.onRetry();
      } else if (key === 'escape' || key === 'p') {
        this.handlers.onToggleGallery();
      }
    });

    window.addEventListener('keyup', (ev) => {
      const key = ev.key.toLowerCase();
      this.keysDown.delete(key);
      if (key === ' ') {
        this.handlers.onLoupeHold(false);
      }
    });

    window.addEventListener('blur', () => {
      this.keysDown.clear();
      this.handlers.onLoupeHold(false);
    });
  }

  updateKeyboardCursor(state, dt) {
    if (state.status !== 'playing') return;
    let dx = 0;
    let dy = 0;
    if (this.keysDown.has('arrowleft') || this.keysDown.has('a')) dx -= 1;
    if (this.keysDown.has('arrowright') || this.keysDown.has('d')) dx += 1;
    if (this.keysDown.has('arrowup') || this.keysDown.has('w')) dy -= 1;
    if (this.keysDown.has('arrowdown') || this.keysDown.has('s')) dy += 1;

    if (dx === 0 && dy === 0) return;
    const len = Math.hypot(dx, dy);
    const speed = state.loupeActive || state.loupeHold ? 185 : 310;
    state.cursor.visible = true;
    state.cursor.x = clamp(state.cursor.x + (dx / len) * speed * dt, 10, PANEL_WIDTH - 10);
    state.cursor.y = clamp(state.cursor.y + (dy / len) * speed * dt, 10, PANEL_HEIGHT - 10);
  }

  mapClientToScene(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    const canvasX = ((clientX - rect.left) / rect.width) * CANVAS_WIDTH;
    const canvasY = ((clientY - rect.top) / rect.height) * CANVAS_HEIGHT;
    if (canvasY < 0 || canvasY > PANEL_HEIGHT) return null;

    if (canvasX >= 0 && canvasX <= PANEL_WIDTH) {
      return { x: canvasX, y: canvasY, panel: 'left' };
    }
    const rightStart = PANEL_WIDTH + PANEL_GAP;
    if (canvasX >= rightStart && canvasX <= rightStart + PANEL_WIDTH) {
      return { x: canvasX - rightStart, y: canvasY, panel: 'right' };
    }
    return null;
  }
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}
