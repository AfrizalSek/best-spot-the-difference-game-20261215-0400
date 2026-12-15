// Uji logika PASAR MALAM NUSANTARA (v3) dengan Node (tanpa DOM).
// Jalankan: node test.mjs — keluar non-zero bila ada yang gagal.

import { LEVELS, DIFFERENCES_PER_LEVEL, PANEL_WIDTH, PANEL_HEIGHT } from './game/src/levels.js';
import {
  createGameState, hitTestDifference, applyTap, useHint,
  remainingCount, computeScore, starsForResult, isLevelComplete,
} from './game/src/engine.js';

let passed = 0;
let failed = 0;

function check(name, condition) {
  if (condition) {
    passed++;
  } else {
    failed++;
    console.error(`GAGAL: ${name}`);
  }
}

check('ada 6 level', LEVELS.length === 6);
check('10 perbedaan per level (konstanta)', DIFFERENCES_PER_LEVEL === 10);
check(
  'total 60 perbedaan',
  LEVELS.reduce((sum, level) => sum + level.differences.length, 0) === 60,
);
check(
  'id level unik',
  new Set(LEVELS.map((level) => level.id)).size === LEVELS.length,
);
check(
  'adegan level unik',
  new Set(LEVELS.map((level) => level.scene)).size === LEVELS.length,
);

// Cari titik yang jauh dari semua perbedaan (untuk uji meleset yang jujur).
function farPoint(level) {
  let best = null;
  let bestDist = -1;
  for (let x = 8; x <= PANEL_WIDTH - 8; x += 8) {
    for (let y = 8; y <= PANEL_HEIGHT - 8; y += 8) {
      const nearest = Math.min(...level.differences.map((d) => Math.hypot(x - d.x, y - d.y) - d.r));
      if (nearest > bestDist) {
        bestDist = nearest;
        best = [x, y];
      }
    }
  }
  return bestDist > 0 ? best : null;
}

for (const level of LEVELS) {
  check(`${level.name}: 10 perbedaan`, level.differences.length === 10);
  check(`${level.name}: label unik`, new Set(level.differences.map((d) => d.label)).size === 10);
  // Pusat tiap perbedaan harus mengenai indeksnya sendiri.
  level.differences.forEach((d, i) => {
    check(`${level.name} beda ${i} (${d.label}) kena pusat`, hitTestDifference(level, d.x, d.y) === i);
    check(`${level.name} beda ${i} radius 48-58`, d.r >= 48 && d.r <= 58);
    check(
      `${level.name} beda ${i} pusat di dalam panel`,
      d.x >= 40 && d.x <= PANEL_WIDTH - 40 && d.y >= 45 && d.y <= PANEL_HEIGHT - 35,
    );
  });
  // Pusat antarperbedaan tidak tumpang tindih berlebihan (>= 100 px).
  for (let i = 0; i < level.differences.length; i++) {
    for (let j = i + 1; j < level.differences.length; j++) {
      const a = level.differences[i];
      const b = level.differences[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      check(`${level.name}: jarak beda ${i}-${j} >= 100 (${Math.round(dist)})`, dist >= 100);
    }
  }
  // Titik jauh dari semua perbedaan harus meleset.
  const far = farPoint(level);
  check(`${level.name}: ada titik meleset yang sah`, far !== null);
  if (far) {
    check(`${level.name}: titik jauh (${far[0]},${far[1]}) meleset`, hitTestDifference(level, far[0], far[1]) === -1);
  }
  // Ketuk semua perbedaan -> menang, sisa 0.
  const state = createGameState(0);
  check(`${level.name}: sisa awal 10`, remainingCount(level, state) === 10);
  level.differences.forEach((d, i) => {
    const outcome = applyTap(level, state, d.x, d.y);
    check(`${level.name}: ketuk beda ${i} = found`, outcome.result === 'found' && outcome.index === i);
    check(`${level.name}: sisa sesudah ${i + 1} ketemu`, remainingCount(level, state) === 10 - (i + 1));
  });
  check(`${level.name}: selesai sesudah 10/10`, state.finished === true && isLevelComplete(level, state));
  check(`${level.name}: bintang 1-3 saat menang`, starsForResult(level, state) >= 1 && starsForResult(level, state) <= 3);
  // Ketuk ulang yang sudah ketemu -> already, tidak menambah salah.
  const again = createGameState(0);
  applyTap(level, again, level.differences[0].x, level.differences[0].y);
  const mistakesBefore = again.mistakes;
  const repeat = applyTap(level, again, level.differences[0].x, level.differences[0].y);
  check(`${level.name}: ketuk ulang = already`, repeat.result === 'already' && again.mistakes === mistakesBefore);
}

// Skor turun saat salah ketuk dan saat memakai petunjuk.
{
  const level = LEVELS[0];
  const clean = createGameState(0);
  clean.elapsedSeconds = 60;
  const cleanScore = computeScore(level, clean);
  const messy = createGameState(0);
  messy.elapsedSeconds = 60;
  const [fx, fy] = farPoint(level);
  const miss = applyTap(level, messy, fx, fy);
  check('titik jauh level 1 adalah meleset', miss.result === 'miss');
  check('salah ketuk menambah salah', messy.mistakes === 1);
  check('salah ketuk menambah 5 detik', messy.elapsedSeconds === 65);
  check('skor turun sesudah salah', computeScore(level, messy) < cleanScore);
  const hinted = createGameState(0);
  hinted.elapsedSeconds = 60;
  const hintIndex = useHint(level, hinted);
  check('petunjuk memberi indeks belum ketemu', hintIndex >= 0 && !hinted.found.has(hintIndex));
  check('skor turun sesudah petunjuk', computeScore(level, hinted) < cleanScore);
  const hinted2 = useHint(level, hinted);
  check('petunjuk kedua tetap indeks sah', hinted2 >= 0 && hinted.hintsUsed === 2);
}

// Bintang: permainan bersih cepat = 3 bintang; kotor tetap minimal 1.
{
  const level = LEVELS[3];
  const state = createGameState(3);
  for (const d of level.differences) applyTap(level, state, d.x, d.y);
  state.elapsedSeconds = 90;
  check('bersih + cepat = 3 bintang', starsForResult(level, state) === 3);
  state.mistakes = 9;
  state.hintsUsed = 4;
  state.elapsedSeconds = 500;
  check('banyak salah tetap minimal 1 bintang', starsForResult(level, state) >= 1);
  const slow = createGameState(3);
  for (const d of level.differences) applyTap(level, slow, d.x, d.y);
  slow.elapsedSeconds = 260;
  slow.mistakes = 2;
  check('lambat + 2 salah = 2 bintang', starsForResult(level, slow) === 2);
}

console.log(`Uji selesai: ${passed} lolos, ${failed} gagal.`);
if (failed > 0) process.exit(1);
