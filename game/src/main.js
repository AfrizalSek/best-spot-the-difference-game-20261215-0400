// Pengendali utama PASAR MALAM NUSANTARA: boot, masukan sentuh/mouse/keyboard,
// HUD, timer, petunjuk, dan mode tangkapan layar (?shot=cover/level2/level3/win).

import { LEVELS, getLevel, PANEL_WIDTH, PANEL_HEIGHT } from './levels.js';
import {
  createGameState, applyTap, useHint, remainingCount,
  computeScore, starsForResult, formatTime,
} from './engine.js';
import { renderPanels } from './render.js';
import { playFoundChime, playMissBuzz, playHintTone, playWinFanfare } from './audio.js';

const canvasA = document.getElementById('canvasA');
const canvasB = document.getElementById('canvasB');
const frameA = document.getElementById('frameA');
const frameB = document.getElementById('frameB');
const ctxA = canvasA.getContext('2d');
const ctxB = canvasB.getContext('2d');
const levelNameEl = document.getElementById('levelName');
const sisaBoxEl = document.getElementById('sisaBox');
const timerEl = document.getElementById('timerValue');
const scoreEl = document.getElementById('scoreValue');
const missEl = document.getElementById('missValue');
const menuOverlay = document.getElementById('menuOverlay');
const winOverlay = document.getElementById('winOverlay');
const winStarsEl = document.getElementById('winStars');
const winStatsEl = document.getElementById('winStats');
const nextButton = document.getElementById('nextButton');
const toastEl = document.getElementById('toast');
const levelPickEl = document.getElementById('levelPick');

const SHOT_PRESETS = {
  cover: { level: 0, found: [0, 2, 5], elapsed: 47, mistakes: 1, hints: 0 },
  level2: { level: 1, found: [0, 2], elapsed: 65, mistakes: 0, hints: 0 },
  level3: { level: 2, found: [0, 2, 4, 6], elapsed: 92, mistakes: 2, hints: 0 },
  win: { level: 0, found: [0, 1, 2, 3, 4, 5, 6], elapsed: 83, mistakes: 1, hints: 0 },
};

const params = new URLSearchParams(window.location.search);
const shotName = params.get('shot') || 'cover';
const isShotMode = Object.prototype.hasOwnProperty.call(SHOT_PRESETS, shotName);

let selectedLevel = 0;
let state = createGameState(0);
let playing = false;
let frozenTimer = false;
let activePanel = 0;
let crosshair = { x: PANEL_WIDTH / 2, y: PANEL_HEIGHT / 2 };
let keyboardMode = false;
let hintIndex = -1;
let hintUntil = 0;
let toastTimer = 0;
let lastFrameMs = performance.now();

function currentLevel() {
  return getLevel(state.levelIndex);
}

function showToast(text) {
  toastEl.textContent = text;
  toastEl.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove('show'), 1600);
}

function updateActiveFrame() {
  frameA.classList.toggle('active', activePanel === 0);
  frameB.classList.toggle('active', activePanel === 1);
}

function updateHud() {
  const level = currentLevel();
  levelNameEl.textContent = level.name;
  sisaBoxEl.textContent = `SISA ${remainingCount(level, state)}`;
  timerEl.textContent = formatTime(state.elapsedSeconds);
  scoreEl.textContent = String(computeScore(level, state));
  missEl.textContent = String(state.mistakes);
}

function markLevelPick() {
  for (const btn of levelPickEl.querySelectorAll('button')) {
    btn.classList.toggle('selected', Number(btn.dataset.level) === selectedLevel);
  }
}

function startLevel(levelIndex) {
  selectedLevel = levelIndex;
  state = createGameState(levelIndex);
  hintIndex = -1;
  hintUntil = 0;
  keyboardMode = false;
  crosshair = { x: PANEL_WIDTH / 2, y: PANEL_HEIGHT / 2 };
  frozenTimer = false;
  playing = true;
  menuOverlay.classList.add('hidden');
  winOverlay.classList.add('hidden');
  markLevelPick();
  updateHud();
}

function applyShotPreset(name) {
  const preset = SHOT_PRESETS[name];
  selectedLevel = preset.level;
  state = createGameState(preset.level);
  for (const i of preset.found) state.found.add(i);
  state.elapsedSeconds = preset.elapsed;
  state.mistakes = preset.mistakes;
  state.hintsUsed = preset.hints;
  state.finished = preset.found.length >= currentLevel().differences.length;
  frozenTimer = true;
  playing = !state.finished;
  menuOverlay.classList.add('hidden');
  if (state.finished) showWinOverlay();
  else winOverlay.classList.add('hidden');
  markLevelPick();
  updateHud();
}

function showWinOverlay() {
  const level = currentLevel();
  const stars = starsForResult(level, state);
  winStarsEl.textContent = '★★★'.slice(0, stars) + '☆☆☆'.slice(0, 3 - stars);
  winStatsEl.textContent =
    `Waktu ${formatTime(state.elapsedSeconds)} · Salah ${state.mistakes} · Skor ${computeScore(level, state)}`;
  nextButton.style.display = state.levelIndex < LEVELS.length - 1 ? '' : 'none';
  winOverlay.classList.remove('hidden');
}

function shakePanel(panelIndex) {
  const frame = panelIndex === 0 ? frameA : frameB;
  frame.classList.remove('shake');
  void frame.offsetWidth;
  frame.classList.add('shake');
  window.setTimeout(() => frame.classList.remove('shake'), 360);
}

function handleTap(panelIndex, x, y) {
  if (!playing || state.finished) return;
  activePanel = panelIndex;
  updateActiveFrame();
  const level = currentLevel();
  const outcome = applyTap(level, state, x, y);
  if (outcome.result === 'found') {
    playFoundChime();
    const label = level.differences[outcome.index].label;
    const sisa = remainingCount(level, state);
    if (sisa > 0) showToast(`Ketemu: ${label}! Sisa ${sisa}`);
    if (state.finished) {
      playing = false;
      playWinFanfare();
      window.setTimeout(showWinOverlay, 500);
    }
  } else if (outcome.result === 'already') {
    showToast('Sudah ketemu itu. Cari yang lain!');
  } else {
    playMissBuzz();
    shakePanel(panelIndex);
    showToast('Belum tepat! +5 detik');
  }
  updateHud();
}

function canvasPoint(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * PANEL_WIDTH,
    y: ((clientY - rect.top) / rect.height) * PANEL_HEIGHT,
  };
}

function bindPanel(canvas, panelIndex) {
  canvas.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    keyboardMode = false;
    const p = canvasPoint(canvas, event.clientX, event.clientY);
    handleTap(panelIndex, p.x, p.y);
  });
}

bindPanel(canvasA, 0);
bindPanel(canvasB, 1);

function requestHint() {
  if (!playing || state.finished) return;
  const index = useHint(currentLevel(), state);
  if (index === -1) return;
  hintIndex = index;
  hintUntil = performance.now() + 2600;
  playHintTone();
  showToast('Petunjuk: lihat cincin kuning! (−50 poin)');
  updateHud();
}

function openMenu() {
  playing = false;
  winOverlay.classList.add('hidden');
  menuOverlay.classList.remove('hidden');
  markLevelPick();
}

document.getElementById('hintButton').addEventListener('click', requestHint);
document.getElementById('restartButton').addEventListener('click', () => startLevel(state.levelIndex));
document.getElementById('menuButton').addEventListener('click', openMenu);
document.getElementById('startButton').addEventListener('click', () => startLevel(selectedLevel));
document.getElementById('againButton').addEventListener('click', () => startLevel(state.levelIndex));
document.getElementById('winMenuButton').addEventListener('click', openMenu);
nextButton.addEventListener('click', () => {
  if (state.levelIndex < LEVELS.length - 1) startLevel(state.levelIndex + 1);
});
for (const btn of levelPickEl.querySelectorAll('button')) {
  btn.addEventListener('click', () => {
    selectedLevel = Number(btn.dataset.level);
    markLevelPick();
  });
}

window.addEventListener('keydown', (event) => {
  const key = event.key;
  if (key === 'Tab') {
    event.preventDefault();
    activePanel = activePanel === 0 ? 1 : 0;
    keyboardMode = true;
    updateActiveFrame();
    return;
  }
  if (key.startsWith('Arrow')) {
    event.preventDefault();
    keyboardMode = true;
    const step = event.shiftKey ? 36 : 14;
    if (key === 'ArrowLeft') crosshair.x -= step;
    if (key === 'ArrowRight') crosshair.x += step;
    if (key === 'ArrowUp') crosshair.y -= step;
    if (key === 'ArrowDown') crosshair.y += step;
    crosshair.x = Math.max(8, Math.min(PANEL_WIDTH - 8, crosshair.x));
    crosshair.y = Math.max(8, Math.min(PANEL_HEIGHT - 8, crosshair.y));
    return;
  }
  if (key === 'Enter' || key === ' ') {
    if (playing) {
      event.preventDefault();
      handleTap(activePanel, crosshair.x, crosshair.y);
    }
    return;
  }
  const lower = key.toLowerCase();
  if (lower === 'h') requestHint();
  else if (lower === 'r') startLevel(state.levelIndex);
  else if (lower === 'm') openMenu();
  else if (key === '1') startLevel(0);
  else if (key === '2') startLevel(1);
  else if (key === '3') startLevel(2);
});

function frame(nowMs) {
  const deltaSeconds = Math.min(0.1, (nowMs - lastFrameMs) / 1000);
  lastFrameMs = nowMs;
  if (playing && !state.finished && !frozenTimer) {
    state.elapsedSeconds += deltaSeconds;
    updateHud();
  }
  renderPanels(ctxA, ctxB, currentLevel(), state, {
    hintIndex,
    hintUntil,
    nowMs,
    showCrosshair: keyboardMode && playing,
    activePanel,
    crosshair,
  });
  if (!window.__siap) window.__siap = true;
  window.requestAnimationFrame(frame);
}

// Boot: mode tangkapan layar (bawaan tanpa query = cover) atau menu biasa.
if (isShotMode) {
  applyShotPreset(shotName);
} else {
  startLevel(0);
  openMenu();
}
updateActiveFrame();
updateHud();
window.requestAnimationFrame(frame);
