// DOM HUD updates, discovery toast messages, Stage Gallery modal with live illustrated
// mini-previews, and Stage Complete / Time Out summary modal.

import { STAGES } from './stages.js';
import { computeStarRating, getAccuracyPercent, getRemainingCount } from './game-state.js';
import { renderSceneThumbnail } from './renderer.js';

export class GameUI {
  constructor(callbacks) {
    this.callbacks = callbacks;
    this.el = {
      app: document.getElementById('app'),
      stageName: document.getElementById('hud-stage-name'),
      difficulty: document.getElementById('hud-difficulty'),
      remainingNum: document.getElementById('hud-remaining-num'),
      foundRatio: document.getElementById('hud-found-ratio'),
      pips: document.getElementById('hud-pips'),
      timer: document.getElementById('hud-timer'),
      timerFill: document.getElementById('hud-timer-fill'),
      penaltyFlash: document.getElementById('hud-penalty-flash'),
      score: document.getElementById('hud-score'),
      streak: document.getElementById('hud-streak'),
      totalFinds: document.getElementById('hud-total-finds'),
      hintsLeft: document.getElementById('hud-hints-left'),
      btnHint: document.getElementById('btn-hint'),
      btnLoupe: document.getElementById('btn-loupe'),
      btnSound: document.getElementById('btn-sound'),
      btnGallery: document.getElementById('btn-gallery'),
      modeIndicator: document.getElementById('mode-indicator'),
      toast: document.getElementById('discovery-toast'),
      toastMessage: document.getElementById('toast-message'),

      overlayGallery: document.getElementById('overlay-gallery'),
      stageGrid: document.getElementById('stage-grid'),
      galleryTotalFinds: document.getElementById('gallery-total-finds'),
      galleryStarsEarned: document.getElementById('gallery-stars-earned'),
      galleryBestScore: document.getElementById('gallery-best-score'),
      btnPlayCampaign: document.getElementById('btn-play-campaign'),
      btnPlayEndless: document.getElementById('btn-play-endless'),
      btnResumeStage: document.getElementById('btn-resume-stage'),

      overlayResult: document.getElementById('overlay-result'),
      resultBadge: document.getElementById('result-badge'),
      resultTitle: document.getElementById('result-title'),
      resultStars: document.getElementById('result-stars'),
      resFound: document.getElementById('res-found'),
      resTime: document.getElementById('res-time'),
      resAccuracy: document.getElementById('res-accuracy'),
      resScore: document.getElementById('res-score'),
      resultSummary: document.getElementById('result-summary'),
      btnNextStage: document.getElementById('btn-next-stage'),
      btnRetryStage: document.getElementById('btn-retry-stage'),
      btnBackGallery: document.getElementById('btn-back-gallery'),
    };

    this.lastPipSignature = '';
    this.bindControls();
  }

  bindControls() {
    this.el.btnHint.addEventListener('click', () => this.callbacks.onHint());
    this.el.btnLoupe.addEventListener('click', () => this.callbacks.onToggleLoupe());
    this.el.btnSound.addEventListener('click', () => this.callbacks.onToggleMute());
    this.el.btnGallery.addEventListener('click', () => this.callbacks.onOpenGallery());

    this.el.btnPlayCampaign.addEventListener('click', () => this.callbacks.onPlayNextCampaign());
    this.el.btnPlayEndless.addEventListener('click', () => this.callbacks.onStartEndless());
    this.el.btnResumeStage.addEventListener('click', () => this.callbacks.onResumeStage());

    this.el.btnNextStage.addEventListener('click', () => this.callbacks.onNextStage());
    this.el.btnRetryStage.addEventListener('click', () => this.callbacks.onRetryStage());
    this.el.btnBackGallery.addEventListener('click', () => this.callbacks.onOpenGallery());
  }

  syncHud(state, nowSec, muted) {
    const total = state.differences.length;
    const found = state.foundIds.size;
    const remaining = getRemainingCount(state);

    this.el.stageName.textContent =
      state.mode === 'endless'
        ? `Remix #${state.endlessRound} · ${STAGES[state.stageIndex].title}`
        : `${state.stage.number} · ${state.stage.title}`;

    this.el.difficulty.textContent = state.stage.tier;
    this.el.difficulty.className = `difficulty-badge ${state.stage.tierClass}`;

    this.el.remainingNum.textContent = String(remaining);
    this.el.foundRatio.textContent = `${found} / ${total} FOUND`;

    const pipSig = `${total}:${found}`;
    if (pipSig !== this.lastPipSignature) {
      this.lastPipSignature = pipSig;
      this.el.pips.innerHTML = '';
      for (let i = 0; i < total; i++) {
        const dot = document.createElement('span');
        dot.className = i < found ? 'pip found' : 'pip';
        this.el.pips.appendChild(dot);
      }
    }

    this.el.timer.textContent = formatTime(state.timeLeft);
    const pct = Math.max(0, Math.min(100, (state.timeLeft / Math.max(1, state.timeLimit)) * 100));
    this.el.timerFill.style.width = `${pct.toFixed(1)}%`;

    this.el.app.classList.toggle('time-warning', state.status === 'playing' && state.timeLeft <= 30 && state.timeLeft > 20);
    this.el.app.classList.toggle('time-critical', state.status === 'playing' && state.timeLeft <= 20);

    const showPenalty = nowSec < state.effects.penaltyFlashUntil;
    this.el.penaltyFlash.textContent = showPenalty ? '-5s' : '';
    this.el.penaltyFlash.classList.toggle('visible', showPenalty);

    this.el.score.textContent = state.score.toLocaleString('en-US');
    this.el.streak.textContent = `×${Math.max(1, state.streak)}`;
    this.el.totalFinds.textContent = `TOTAL ${state.progress.totalFinds}`;

    this.el.hintsLeft.textContent = String(state.hintsRemaining);
    this.el.btnHint.disabled = state.status !== 'playing' || (state.hintsRemaining <= 0 && !state.activeHintId);

    this.el.btnLoupe.classList.toggle('active', state.loupeActive || state.loupeHold);
    this.el.btnSound.innerHTML = muted
      ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>'
      : '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';

    this.el.modeIndicator.textContent =
      state.mode === 'endless'
        ? `ENDLESS CURIO · ROUND ${state.endlessRound}`
        : `CAMPAIGN · STAGE ${state.stage.number} OF ${STAGES.length}`;
  }

  setToast(message, tone = 'neutral') {
    this.el.toast.className = `discovery-toast ${tone}`;
    this.el.toastMessage.textContent = message;
  }

  showGallery(state, allowResume) {
    this.el.overlayResult.classList.add('hidden');
    this.el.overlayGallery.classList.remove('hidden');
    this.el.btnResumeStage.classList.toggle('hidden', !allowResume);

    const earnedStars = STAGES.reduce((acc, s) => acc + (state.progress.stageStars[s.id] || 0), 0);
    this.el.galleryTotalFinds.textContent = String(state.progress.totalFinds);
    this.el.galleryStarsEarned.textContent = `${earnedStars} / ${STAGES.length * 3}`;
    this.el.galleryBestScore.textContent = state.progress.bestScore.toLocaleString('en-US');

    this.el.stageGrid.innerHTML = '';
    for (const stage of STAGES) {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `stage-card${stage.index === state.stageIndex ? ' active-stage' : ''}`;

      const thumbWrap = document.createElement('div');
      thumbWrap.className = 'stage-thumb-wrap';
      const thumbCanvas = document.createElement('canvas');
      thumbCanvas.width = 240;
      thumbCanvas.height = 208;
      renderSceneThumbnail(thumbCanvas, stage.id);

      const numBadge = document.createElement('span');
      numBadge.className = 'stage-card-num';
      numBadge.textContent = `STAGE ${stage.number}`;

      const diffBadge = document.createElement('span');
      diffBadge.className = 'stage-card-diffs';
      diffBadge.textContent = `${stage.diffCount} DIFFS`;

      thumbWrap.appendChild(thumbCanvas);
      thumbWrap.appendChild(numBadge);
      thumbWrap.appendChild(diffBadge);

      const body = document.createElement('div');
      body.className = 'stage-card-body';

      const title = document.createElement('div');
      title.className = 'stage-card-title';
      title.textContent = stage.title;

      const meta = document.createElement('div');
      meta.className = 'stage-card-meta';

      const tier = document.createElement('span');
      tier.className = `difficulty-badge ${stage.tierClass}`;
      tier.textContent = stage.tier;

      const stars = document.createElement('span');
      stars.className = 'stage-card-stars';
      const count = state.progress.stageStars[stage.id] || 0;
      stars.textContent = '★'.repeat(count) + '☆'.repeat(3 - count);

      meta.appendChild(tier);
      meta.appendChild(stars);
      body.appendChild(title);
      body.appendChild(meta);
      card.appendChild(thumbWrap);
      card.appendChild(body);

      card.addEventListener('click', () => this.callbacks.onSelectStage(stage.index));
      this.el.stageGrid.appendChild(card);
    }
  }

  hideOverlays() {
    this.el.overlayGallery.classList.add('hidden');
    this.el.overlayResult.classList.add('hidden');
  }

  showResult(state) {
    const won = state.status === 'won';
    const stars = computeStarRating(state);
    this.el.overlayGallery.classList.add('hidden');
    this.el.overlayResult.classList.remove('hidden');

    this.el.resultBadge.textContent = won ? 'CASE SOLVED' : 'TIME EXPIRED';
    this.el.resultBadge.className = `result-eyebrow${won ? '' : ' failed'}`;
    this.el.resultTitle.textContent = won
      ? `${state.stage.title} Cleared!`
      : `${state.stage.title} — Out of Time`;
    this.el.resultStars.textContent = won ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '☆☆☆';

    this.el.resFound.textContent = `${state.foundIds.size} / ${state.differences.length}`;
    this.el.resTime.textContent = formatTime(state.timeLeft);
    this.el.resAccuracy.textContent = `${getAccuracyPercent(state)}%`;
    this.el.resScore.textContent = state.stageScore.toLocaleString('en-US');

    if (won) {
      this.el.resultSummary.textContent =
        state.mode === 'endless'
          ? `Endless Round #${state.endlessRound} mastered with a best streak of ×${state.maxStreak}! Ready for an even tighter remix?`
          : `Sharp eye! Max streak ×${state.maxStreak} · Total career differences spotted: ${state.progress.totalFinds}.`;
      this.el.btnNextStage.classList.remove('hidden');
      this.el.btnNextStage.textContent =
        state.mode === 'endless'
          ? `Endless Round #${state.endlessRound + 1} →`
          : state.stageIndex < STAGES.length - 1
            ? `Next: ${STAGES[state.stageIndex + 1].title} →`
            : 'Enter Endless Curio Mode →';
    } else {
      const left = getRemainingCount(state);
      this.el.resultSummary.textContent =
        `${left} difference${left === 1 ? '' : 's'} remained hidden. Use the Twin Loupe (Space) or Hint Radar (H) on your next run!`;
      this.el.btnNextStage.classList.add('hidden');
    }
  }
}

export function formatTime(seconds) {
  const clamped = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
