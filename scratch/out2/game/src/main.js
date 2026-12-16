// Application entry point: wires game state, dual-panel renderer, audio, input, UI,
// animation loop, and deterministic ?shot=... inspection presets for screenshot capture.

import { STAGES } from './stages.js';
import {
  advanceTimer,
  createGameState,
  evaluateSpotAttempt,
  startEndlessRound,
  startStage,
  triggerHint,
} from './game-state.js';
import { DualPanelRenderer } from './renderer.js';
import { InputController } from './input.js';
import { SoundEngine } from './audio.js';
import { GameUI } from './ui.js';

const canvas = document.getElementById('game-canvas');
const state = createGameState();
const renderer = new DualPanelRenderer(canvas);
const sound = new SoundEngine();

const ui = new GameUI({
  onHint: () => handleHint(),
  onToggleLoupe: () => handleToggleLoupe(),
  onToggleMute: () => handleToggleMute(),
  onOpenGallery: () => openGallery(true),
  onSelectStage: (index) => launchStage(index, false),
  onPlayNextCampaign: () => launchNextUnfinishedStage(),
  onStartEndless: () => launchEndless(1),
  onResumeStage: () => resumeFromGallery(),
  onNextStage: () => advanceToNextStage(),
  onRetryStage: () => retryCurrentStage(true),
});

const input = new InputController(canvas, {
  onPointerMove: (x, y, panel) => {
    state.cursor.x = x;
    state.cursor.y = y;
    state.cursor.panel = panel;
    state.cursor.visible = true;
  },
  onPointerLeave: () => {
    if (!state.loupeActive) state.cursor.visible = false;
  },
  onSpot: (x, y) => handleSpot(x, y),
  onKeyboardSpot: () => {
    if (state.status === 'playing') {
      state.cursor.visible = true;
      handleSpot(state.cursor.x, state.cursor.y);
    }
  },
  onHint: () => handleHint(),
  onToggleLoupe: () => handleToggleLoupe(),
  onLoupeHold: (held) => {
    state.loupeHold = held;
    if (held) state.cursor.visible = true;
  },
  onToggleMute: () => handleToggleMute(),
  onRetry: () => retryCurrentStage(false),
  onToggleGallery: () => {
    if (state.status === 'gallery') resumeFromGallery();
    else openGallery(true);
  },
});

function getNowSec() {
  return performance.now() / 1000;
}

function handleSpot(sceneX, sceneY) {
  const nowSec = getNowSec();
  const result = evaluateSpotAttempt(state, sceneX, sceneY, nowSec);

  if (result.type === 'found') {
    sound.playFind(result.streak);
    const bonusNote = result.earnedHint ? ' · +1 Bonus Hint!' : '';
    ui.setToast(`Found: ${result.diff.label} (+${result.gained}${bonusNote})`, 'success');
    if (result.stageCleared) {
      sound.playVictory();
      setTimeout(() => {
        if (state.status === 'won') ui.showResult(state);
      }, 550);
    }
  } else if (result.type === 'miss') {
    sound.playMiss();
    ui.setToast(`No difference there! -${result.penalty}s time penalty — look closer or hold Space for Loupe.`, 'miss');
  } else if (result.type === 'timeout') {
    sound.playTimeout();
    ui.setToast('Time expired! Try again or inspect with the Twin Loupe.', 'miss');
    ui.showResult(state);
  }
}

function handleHint() {
  const result = triggerHint(state, getNowSec());
  if (result.type === 'activated') {
    sound.playHint();
    ui.setToast('Hint Radar active — scan the pulsing golden zone on both panels!', 'hint');
  } else if (result.type === 'tightened') {
    sound.playHint();
    ui.setToast('Hint Radar focused tighter (no extra charge used)!', 'hint');
  } else if (result.type === 'empty') {
    sound.playMiss();
    ui.setToast('No hints left on this stage — chain a ×4 streak to earn a bonus hint!', 'miss');
  }
}

function handleToggleLoupe() {
  state.loupeActive = !state.loupeActive;
  if (state.loupeActive) state.cursor.visible = true;
  ui.setToast(
    state.loupeActive
      ? 'Twin Magnifier enabled (2.2× synchronized zoom on both panels).'
      : 'Twin Magnifier closed.',
    'neutral',
  );
}

function handleToggleMute() {
  const muted = sound.toggleMute();
  ui.setToast(muted ? 'Sound muted.' : 'Sound enabled.', 'neutral');
}

function launchStage(index, remix) {
  startStage(state, index, { remix });
  ui.hideOverlays();
  ui.setToast(`Stage ${state.stage.number}: ${state.stage.title} — spot all ${state.differences.length} differences!`, 'neutral');
}

function launchEndless(round) {
  startEndlessRound(state, round);
  ui.hideOverlays();
  ui.setToast(`Endless Curio Round #${round} — randomized ${state.differences.length}-difference remix!`, 'hint');
}

function launchNextUnfinishedStage() {
  const next = STAGES.find((s) => !(state.progress.stageStars[s.id] > 0));
  launchStage(next ? next.index : 0, false);
}

function advanceToNextStage() {
  if (state.mode === 'endless') {
    launchEndless(state.endlessRound + 1);
  } else if (state.stageIndex < STAGES.length - 1) {
    launchStage(state.stageIndex + 1, false);
  } else {
    launchEndless(1);
  }
}

function retryCurrentStage(remix) {
  if (state.mode === 'endless') {
    launchEndless(state.endlessRound || 1);
  } else {
    launchStage(state.stageIndex, remix);
  }
}

function openGallery(allowResume) {
  if (state.status === 'playing') {
    state.status = 'gallery';
  }
  ui.showGallery(state, allowResume);
}

function resumeFromGallery() {
  if (state.status === 'gallery') {
    state.status = 'playing';
    ui.hideOverlays();
  }
}

// Deterministic showcase states for automated headless browser screenshot verification.
function applyShotPresetIfRequested() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (!shot) {
    launchStage(0, false);
    return;
  }

  const nowSec = getNowSec();

  if (shot === 'atelier') {
    launchStage(0, false);
    state.progress.totalFinds = 11;
    state.score = 620;
    state.timeLeft = 78;
    const toSpot = [state.differences[0], state.differences[1], state.differences[4]];
    // First two finds settled cleanly; third find shows fresh celebratory burst & popup!
    evaluateSpotAttempt(state, toSpot[0].x, toSpot[0].y, nowSec - 6.0);
    evaluateSpotAttempt(state, toSpot[1].x, toSpot[1].y, nowSec - 4.0);
    evaluateSpotAttempt(state, toSpot[2].x, toSpot[2].y, nowSec - 0.14);
    state.effects.popups = state.effects.popups.slice(-1);
    state.effects.particles = state.effects.particles.slice(-16);
    state.frozenTime = true;
    ui.setToast(`Found: ${toSpot[2].label} (+330 · ×3 Streak!)`, 'success');
    return;
  }

  if (shot === 'conservatory') {
    launchStage(2, false);
    state.progress.totalFinds = 19;
    state.score = 2940;
    state.timeLeft = 17;
    const toSpot = [state.differences[0], state.differences[1], state.differences[3], state.differences[5], state.differences[7]];
    for (const d of toSpot) {
      evaluateSpotAttempt(state, d.x, d.y, nowSec - 2.0);
    }
    state.activeHintId = state.differences[4].id;
    state.hintsRemaining = 2;
    state.hintTightened = false;
    state.hintPulseTime = nowSec - 0.3;
    state.frozenTime = true;
    ui.setToast('Hint Radar active — time is running low, scan the glowing golden zone!', 'hint');
    return;
  }

  if (shot === 'harbor') {
    launchStage(4, false);
    state.progress.totalFinds = 34;
    state.score = 6420;
    state.timeLeft = 64;
    const toSpot = [state.differences[0], state.differences[3], state.differences[4], state.differences[8]];
    for (const d of toSpot) {
      evaluateSpotAttempt(state, d.x, d.y, nowSec - 1.5);
    }
    state.loupeActive = true;
    state.cursor.visible = true;
    state.cursor.x = state.differences[9].x - 6;
    state.cursor.y = state.differences[9].y + 4;
    state.cursor.panel = 'right';
    state.frozenTime = true;
    ui.setToast('Twin Magnifier active (2.2×) — scrutinize the pier cafe umbrella trim!', 'neutral');
    return;
  }

  if (shot === 'gallery') {
    state.progress.totalFinds = 38;
    state.progress.bestScore = 8450;
    state.progress.stageStars = { atelier: 3, bakery: 3, conservatory: 2, cabin: 2, harbor: 0 };
    launchStage(2, false);
    openGallery(true);
    state.frozenTime = true;
    return;
  }

  launchStage(0, false);
}

let lastFrameMs = performance.now();

function frameLoop(nowMs) {
  const dt = Math.min(0.05, Math.max(0, (nowMs - lastFrameMs) / 1000));
  lastFrameMs = nowMs;
  const nowSec = nowMs / 1000;

  input.updateKeyboardCursor(state, dt);
  const timerEvents = advanceTimer(state, dt, nowSec);
  if (timerEvents.tickUrgent) {
    sound.playUrgentTick(state.timeLeft <= 8);
  }
  if (timerEvents.timedOut) {
    sound.playTimeout();
    ui.showResult(state);
  }

  renderer.render(state, nowSec);
  ui.syncHud(state, nowSec, sound.muted);
  requestAnimationFrame(frameLoop);
}

applyShotPresetIfRequested();
renderer.render(state, getNowSec());
ui.syncHud(state, getNowSec(), sound.muted);
requestAnimationFrame(frameLoop);
