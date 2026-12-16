// Core game state machine, progression persistence, hit evaluation, hints, streaks, and scoring.

import { STAGES, buildEndlessRoundConfig, getStageById } from './stages.js';
import { selectStageDifferences } from './differences.js';

const STORAGE_KEY = 'twinframe_collectors_eye_v1';
const MISS_PENALTY_SECONDS = 5;

export function loadProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw);
    return {
      totalFinds: Number(parsed.totalFinds) || 0,
      bestScore: Number(parsed.bestScore) || 0,
      stageStars: parsed.stageStars && typeof parsed.stageStars === 'object' ? parsed.stageStars : {},
      stageBestScores: parsed.stageBestScores && typeof parsed.stageBestScores === 'object' ? parsed.stageBestScores : {},
      endlessBestRound: Number(parsed.endlessBestRound) || 0,
    };
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(progress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

function createDefaultProgress() {
  return {
    totalFinds: 0,
    bestScore: 0,
    stageStars: {},
    stageBestScores: {},
    endlessBestRound: 0,
  };
}

export function createGameState() {
  return {
    mode: 'campaign', // 'campaign' | 'endless'
    status: 'playing', // 'playing' | 'won' | 'lost' | 'gallery'
    stage: STAGES[0],
    stageIndex: 0,
    endlessRound: 0,
    seedCounter: 101,
    differences: [],
    foundIds: new Set(),
    foundOrder: [],
    activeHintId: null,
    hintTightened: false,
    hintPulseTime: 0,
    hintsRemaining: 3,
    timeLimit: 110,
    timeLeft: 110,
    score: 0,
    stageScore: 0,
    streak: 0,
    maxStreak: 0,
    wrongClicks: 0,
    correctClicks: 0,
    hintsUsed: 0,
    lastFoundLabel: '',
    lastTickSecond: -1,
    loupeActive: false,
    loupeHold: false,
    cursor: { x: 300, y: 260, visible: false, panel: 'right' },
    effects: {
      foundAnims: [],   // { id, x, y, bornAt }
      missMarks: [],    // { x, y, bornAt }
      popups: [],       // { x, y, text, color, bornAt }
      particles: [],    // { x, y, vx, vy, color, size, bornAt, life }
      penaltyFlashUntil: 0,
    },
    progress: loadProgress(),
    elapsed: 0,
    frozenTime: false,
  };
}

export function startStage(state, stageIndex, options = {}) {
  const { remix = false, resetCampaignScore = false } = options;
  const clamped = ((stageIndex % STAGES.length) + STAGES.length) % STAGES.length;
  const stage = STAGES[clamped];
  state.mode = 'campaign';
  state.stageIndex = clamped;
  state.stage = stage;
  state.endlessRound = 0;
  if (resetCampaignScore) state.score = 0;
  setupRound(state, stage, { remix, seed: state.seedCounter += 37 });
}

export function startEndlessRound(state, roundNumber = 1) {
  const config = buildEndlessRoundConfig(roundNumber, 7001 + state.seedCounter);
  state.mode = 'endless';
  state.endlessRound = roundNumber;
  state.stageIndex = config.index;
  state.stage = config;
  if (roundNumber === 1) state.score = 0;
  setupRound(state, config, { remix: true, seed: config.seed });
}

function setupRound(state, stageConfig, options) {
  const diffs = selectStageDifferences(stageConfig.id, stageConfig.diffCount, options);
  state.status = 'playing';
  state.differences = diffs;
  state.foundIds = new Set();
  state.foundOrder = [];
  state.activeHintId = null;
  state.hintTightened = false;
  state.hintPulseTime = 0;
  state.hintsRemaining = stageConfig.hints;
  state.timeLimit = stageConfig.timeLimit;
  state.timeLeft = stageConfig.timeLimit;
  state.stageScore = 0;
  state.streak = 0;
  state.maxStreak = 0;
  state.wrongClicks = 0;
  state.correctClicks = 0;
  state.hintsUsed = 0;
  state.lastFoundLabel = '';
  state.lastTickSecond = Math.ceil(stageConfig.timeLimit);
  state.effects.foundAnims = [];
  state.effects.missMarks = [];
  state.effects.popups = [];
  state.effects.particles = [];
  state.effects.penaltyFlashUntil = 0;
  state.frozenTime = false;
}

export function getRemainingCount(state) {
  return Math.max(0, state.differences.length - state.foundIds.size);
}

export function evaluateSpotAttempt(state, sceneX, sceneY, nowSec) {
  if (state.status !== 'playing') return { type: 'ignored' };

  // Check if user clicked an already-found spot (ignore gently without penalizing).
  for (const diff of state.differences) {
    if (!state.foundIds.has(diff.id)) continue;
    const dist = Math.hypot(sceneX - diff.x, sceneY - diff.y);
    if (dist <= diff.r + 8) {
      return { type: 'already_found', diff };
    }
  }

  // Find closest unfound difference within generous fair radius.
  let best = null;
  let bestDist = Infinity;
  for (const diff of state.differences) {
    if (state.foundIds.has(diff.id)) continue;
    const dist = Math.hypot(sceneX - diff.x, sceneY - diff.y);
    const hitRadius = diff.r + 7;
    if (dist <= hitRadius && dist < bestDist) {
      best = diff;
      bestDist = dist;
    }
  }

  if (best) {
    state.foundIds.add(best.id);
    state.foundOrder.push(best.id);
    state.correctClicks += 1;
    state.streak += 1;
    state.maxStreak = Math.max(state.maxStreak, state.streak);
    state.lastFoundLabel = best.label;

    const multiplier = Math.min(4, 1 + Math.floor((state.streak - 1) / 1));
    const streakBonus = (state.streak - 1) * 65;
    const gained = state.stage.basePoints + streakBonus;
    state.stageScore += gained;
    state.score += gained;
    state.progress.totalFinds += 1;
    if (state.score > state.progress.bestScore) {
      state.progress.bestScore = state.score;
    }

    // Clear hint if it pointed to this find.
    if (state.activeHintId === best.id) {
      state.activeHintId = null;
      state.hintTightened = false;
    }

    // Reward a bonus hint on a 4-streak (capped at 3).
    let earnedHint = false;
    if (state.streak > 0 && state.streak % 4 === 0 && state.hintsRemaining < 3) {
      state.hintsRemaining += 1;
      earnedHint = true;
    }

    // Spawn celebratory visual animations.
    state.effects.foundAnims.push({ id: best.id, x: best.x, y: best.y, bornAt: nowSec });
    const popupText = state.streak >= 2 ? `+${gained} ×${state.streak}` : `+${gained}`;
    state.effects.popups.push({
      x: best.x,
      y: best.y - 20,
      text: popupText,
      color: '#f7df8b',
      bornAt: nowSec,
    });
    spawnSparkles(state, best.x, best.y, nowSec);

    const remaining = getRemainingCount(state);
    let stageCleared = false;
    if (remaining === 0) {
      stageCleared = true;
      completeStage(state);
    } else {
      saveProgress(state.progress);
    }

    return {
      type: 'found',
      diff: best,
      gained,
      streak: state.streak,
      multiplier,
      earnedHint,
      remaining,
      stageCleared,
    };
  }

  // Wrong click: fair -5s time penalty & streak reset.
  state.wrongClicks += 1;
  state.streak = 0;
  state.timeLeft = Math.max(0, state.timeLeft - MISS_PENALTY_SECONDS);
  state.effects.missMarks.push({ x: sceneX, y: sceneY, bornAt: nowSec });
  state.effects.popups.push({
    x: sceneX,
    y: sceneY - 12,
    text: `-${MISS_PENALTY_SECONDS}s`,
    color: '#ff6b76',
    bornAt: nowSec,
  });
  state.effects.penaltyFlashUntil = nowSec + 1.1;

  if (state.timeLeft <= 0) {
    failStage(state);
    return { type: 'timeout' };
  }

  return { type: 'miss', penalty: MISS_PENALTY_SECONDS };
}

export function triggerHint(state, nowSec) {
  if (state.status !== 'playing') return { type: 'ignored' };

  const unfound = state.differences.filter((diff) => !state.foundIds.has(diff.id));
  if (unfound.length === 0) return { type: 'none' };

  // If a hint is already active on an unfound diff, tighten its radar instead of burning a second charge.
  if (state.activeHintId && !state.foundIds.has(state.activeHintId)) {
    state.hintTightened = true;
    state.hintPulseTime = nowSec;
    const active = unfound.find((item) => item.id === state.activeHintId);
    return { type: 'tightened', diff: active };
  }

  if (state.hintsRemaining <= 0) {
    return { type: 'empty' };
  }

  // Prefer higher-weight (subtler) unfound differences first so hints genuinely help!
  const sorted = [...unfound].sort((a, b) => (b.weight || 1) - (a.weight || 1));
  const target = sorted[0];
  state.hintsRemaining -= 1;
  state.hintsUsed += 1;
  state.activeHintId = target.id;
  state.hintTightened = false;
  state.hintPulseTime = nowSec;
  return { type: 'activated', diff: target };
}

export function computeStarRating(state) {
  if (getRemainingCount(state) > 0) return 0;
  const timeRatio = state.timeLeft / Math.max(1, state.timeLimit);
  if (timeRatio >= 0.42 && state.wrongClicks <= 1 && state.hintsUsed <= 1) return 3;
  if (timeRatio >= 0.2 && state.wrongClicks <= 4) return 2;
  return 1;
}

function completeStage(state) {
  state.status = 'won';
  const timeBonus = Math.round(state.timeLeft * 18);
  const accuracyBonus = state.wrongClicks === 0 ? 350 : 0;
  state.stageScore += timeBonus + accuracyBonus;
  state.score += timeBonus + accuracyBonus;

  const stars = computeStarRating(state);
  const stageId = state.stage.id;
  state.progress.stageStars[stageId] = Math.max(state.progress.stageStars[stageId] || 0, stars);
  state.progress.stageBestScores[stageId] = Math.max(
    state.progress.stageBestScores[stageId] || 0,
    state.stageScore,
  );
  if (state.score > state.progress.bestScore) {
    state.progress.bestScore = state.score;
  }
  if (state.mode === 'endless') {
    state.progress.endlessBestRound = Math.max(state.progress.endlessBestRound, state.endlessRound);
  }
  saveProgress(state.progress);
}

function failStage(state) {
  state.status = 'lost';
  state.timeLeft = 0;
  saveProgress(state.progress);
}

export function advanceTimer(state, dt, nowSec) {
  state.elapsed = nowSec;
  // Prune expired transient effects.
  state.effects.missMarks = state.effects.missMarks.filter((m) => nowSec - m.bornAt < 0.85);
  state.effects.popups = state.effects.popups.filter((p) => nowSec - p.bornAt < 1.35);
  state.effects.particles = state.effects.particles.filter((p) => nowSec - p.bornAt < p.life);

  if (state.status !== 'playing' || state.frozenTime) {
    return { tickUrgent: false, timedOut: false };
  }

  state.timeLeft = Math.max(0, state.timeLeft - dt);
  const sec = Math.ceil(state.timeLeft);
  let tickUrgent = false;
  if (sec !== state.lastTickSecond) {
    state.lastTickSecond = sec;
    if (sec > 0 && sec <= 15) {
      tickUrgent = true;
    }
  }

  if (state.timeLeft <= 0) {
    failStage(state);
    return { tickUrgent: false, timedOut: true };
  }
  return { tickUrgent, timedOut: false };
}

function spawnSparkles(state, x, y, nowSec) {
  const palette = ['#f7df8b', '#39d98a', '#ffffff', '#69e2ff'];
  for (let i = 0; i < 16; i++) {
    const angle = (Math.PI * 2 * i) / 16 + (i % 2) * 0.14;
    const speed = 38 + (i % 4) * 26;
    state.effects.particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      color: palette[i % palette.length],
      size: 2.5 + (i % 3) * 1.1,
      bornAt: nowSec,
      life: 0.72 + (i % 3) * 0.14,
    });
  }
}

export function getAccuracyPercent(state) {
  const total = state.correctClicks + state.wrongClicks;
  if (total === 0) return 100;
  return Math.round((state.correctClicks / total) * 100);
}

export function getStageMeta(stageId) {
  return getStageById(stageId);
}
