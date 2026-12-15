// Mesin logika murni game cari perbedaan. Tanpa DOM, bisa diuji dengan Node.
// Skor dasar 1000. Salah ketuk: +5 detik dan -25 poin. Petunjuk: -50 poin.

export const BASE_SCORE = 1000;
export const MISS_TIME_PENALTY = 5;
export const MISS_SCORE_PENALTY = 25;
export const HINT_SCORE_PENALTY = 50;
export const FIND_BONUS = 100;

export function createGameState(levelIndex) {
  return {
    levelIndex: levelIndex | 0,
    found: new Set(),
    mistakes: 0,
    hintsUsed: 0,
    elapsedSeconds: 0,
    finished: false,
  };
}

export function hitTestDifference(level, x, y) {
  if (!level || !Array.isArray(level.differences)) return -1;
  let best = -1;
  let bestDist = Infinity;
  for (let i = 0; i < level.differences.length; i++) {
    const d = level.differences[i];
    const dx = x - d.x;
    const dy = y - d.y;
    const dist = Math.hypot(dx, dy);
    if (dist <= d.r && dist < bestDist) {
      best = i;
      bestDist = dist;
    }
  }
  return best;
}

export function remainingCount(level, state) {
  const total = level.differences.length;
  return Math.max(0, total - state.found.size);
}

export function foundCount(state) {
  return state.found.size;
}

export function isLevelComplete(level, state) {
  return state.found.size >= level.differences.length;
}

// Menerapkan satu ketukan. Mengembalikan { result, index }.
// result: 'found' | 'already' | 'miss'
export function applyTap(level, state, x, y) {
  if (state.finished) return { result: 'already', index: -1 };
  const index = hitTestDifference(level, x, y);
  if (index === -1) {
    state.mistakes += 1;
    state.elapsedSeconds += MISS_TIME_PENALTY;
    return { result: 'miss', index: -1 };
  }
  if (state.found.has(index)) {
    return { result: 'already', index };
  }
  state.found.add(index);
  if (isLevelComplete(level, state)) state.finished = true;
  return { result: 'found', index };
}

export function useHint(level, state) {
  for (let i = 0; i < level.differences.length; i++) {
    if (!state.found.has(i)) {
      state.hintsUsed += 1;
      return i;
    }
  }
  return -1;
}

export function computeScore(level, state) {
  const timePenalty = Math.floor(state.elapsedSeconds) * 2;
  const score =
    BASE_SCORE +
    state.found.size * FIND_BONUS -
    timePenalty -
    state.mistakes * MISS_SCORE_PENALTY -
    state.hintsUsed * HINT_SCORE_PENALTY;
  return Math.max(0, score);
}

export function starsForResult(level, state) {
  if (!isLevelComplete(level, state)) return 0;
  const score = computeScore(level, state);
  // Ambang disesuaikan untuk 10 perbedaan per level (skor maks ±2000).
  if (state.mistakes === 0 && state.hintsUsed === 0 && state.elapsedSeconds <= 180) return 3;
  if (score >= 1650) return 3;
  if (score >= 1150) return 2;
  return 1;
}

export function formatTime(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}
