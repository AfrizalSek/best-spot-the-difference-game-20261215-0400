// Uji logika PASAR MALAM NUSANTARA dengan Node (tanpa DOM).
// Jalankan: node test.mjs — keluar non-zero bila ada yang gagal.

import { LEVELS } from './game/src/levels.js';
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

check('ada 3 level', LEVELS.length === 3);

for (const level of LEVELS) {
  check(`${level.name}: 7 perbedaan`, level.differences.length === 7);
  // Pusat tiap perbedaan harus mengenai indeksnya sendiri.
  level.differences.forEach((d, i) => {
    check(`${level.name} beda ${i} (${d.label}) kena pusat`, hitTestDifference(level, d.x, d.y) === i);
    check(`${level.name} beda ${i} radius wajar`, d.r >= 40 && d.r <= 60);
    check(`${level.name} beda ${i} di dalam panel`, d.x >= 0 && d.x <= 640 && d.y >= 0 && d.y <= 480);
  });
  // Titik jauh dari semua perbedaan harus meleset.
  const farPoints = [[5, 5], [635, 475], [320, 5], [5, 475]];
  for (const [x, y] of farPoints) {
    const hit = hitTestDifference(level, x, y);
    const nearSome = level.differences.some((d) => Math.hypot(x - d.x, y - d.y) <= d.r);
    check(`${level.name}: titik (${x},${y}) konsisten`, nearSome ? hit !== -1 : hit === -1);
  }
  // Ketuk semua perbedaan -> menang, sisa 0.
  const state = createGameState(0);
  check(`${level.name}: sisa awal 7`, remainingCount(level, state) === 7);
  level.differences.forEach((d, i) => {
    const outcome = applyTap(level, state, d.x, d.y);
    check(`${level.name}: ketuk beda ${i} = found`, outcome.result === 'found' && outcome.index === i);
    check(`${level.name}: sisa sesudah ${i + 1} ketemu`, remainingCount(level, state) === 7 - (i + 1));
  });
  check(`${level.name}: selesai sesudah 7/7`, state.finished === true && isLevelComplete(level, state));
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
  const miss = applyTap(level, messy, 320, 240);
  if (miss.result === 'miss') {
    check('salah ketuk menambah salah', messy.mistakes === 1);
    check('salah ketuk menambah 5 detik', messy.elapsedSeconds === 65);
    check('skor turun sesudah salah', computeScore(level, messy) < cleanScore);
  } else {
    check('titik tengah level 1 adalah meleset', false);
  }
  const hinted = createGameState(0);
  hinted.elapsedSeconds = 60;
  const hintIndex = useHint(level, hinted);
  check('petunjuk memberi indeks belum ketemu', hintIndex >= 0 && !hinted.found.has(hintIndex));
  check('skor turun sesudah petunjuk', computeScore(level, hinted) < cleanScore);
  const hinted2 = useHint(level, hinted);
  check('petunjuk kedua tetap indeks sah', hinted2 >= 0 && hinted.hintsUsed === 2);
}

// Bintang: permainan bersih cepat = 3 bintang.
{
  const level = LEVELS[1];
  const state = createGameState(1);
  for (const d of level.differences) applyTap(level, state, d.x, d.y);
  state.elapsedSeconds = 55;
  check('bersih + cepat = 3 bintang', starsForResult(level, state) === 3);
  state.mistakes = 9;
  state.hintsUsed = 4;
  state.elapsedSeconds = 400;
  check('banyak salah tetap minimal 1 bintang', starsForResult(level, state) >= 1);
}

console.log(`Uji selesai: ${passed} lolos, ${failed} gagal.`);
if (failed > 0) process.exit(1);
