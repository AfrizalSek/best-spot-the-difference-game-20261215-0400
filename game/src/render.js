// Perender panel: menggambar Gambar A dan Gambar B, cincin ditemukan,
// cincin petunjuk, dan crosshair keyboard di atas adegan prosedural.

import { drawScene } from './scenes.js';

export function drawFoundMarker(ctx, x, y, r) {
  ctx.save();
  // Cincin hijau besar bercahaya
  ctx.shadowColor = '#39ff6a';
  ctx.shadowBlur = 22;
  ctx.strokeStyle = '#1fae4a';
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#7dff9e';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  // Lencana centang di kanan atas cincin
  const bx = x + r * 0.72;
  const by = y - r * 0.72;
  ctx.fillStyle = '#1fae4a';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(bx, by, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - 7, by);
  ctx.lineTo(bx - 2, by + 6);
  ctx.lineTo(bx + 8, by - 6);
  ctx.stroke();
  ctx.restore();
}

export function drawHintRing(ctx, x, y, r, timeMs) {
  ctx.save();
  const pulse = 1 + Math.sin(timeMs / 180) * 0.07;
  ctx.strokeStyle = '#ffd91a';
  ctx.lineWidth = 7;
  ctx.setLineDash([14, 10]);
  ctx.lineDashOffset = -(timeMs / 40) % 24;
  ctx.shadowColor = '#ffd91a';
  ctx.shadowBlur = 16;
  ctx.beginPath();
  ctx.arc(x, y, r * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function drawCrosshair(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.shadowColor = 'rgba(0,0,0,0.8)';
  ctx.shadowBlur = 4;
  ctx.beginPath();
  ctx.arc(x, y, 20, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 30, y);
  ctx.lineTo(x - 10, y);
  ctx.moveTo(x + 10, y);
  ctx.lineTo(x + 30, y);
  ctx.moveTo(x, y - 30);
  ctx.lineTo(x, y - 10);
  ctx.moveTo(x, y + 10);
  ctx.lineTo(x, y + 30);
  ctx.stroke();
  ctx.fillStyle = '#ffd91a';
  ctx.beginPath();
  ctx.arc(x, y, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawPanel(ctx, level, variant, state, extras) {
  drawScene(ctx, level.scene, variant);
  // Cincin untuk perbedaan yang sudah ditemukan (sedikit lebih besar dari
  // area ketuk agar teks papan di dalamnya tetap terbaca)
  for (const index of state.found) {
    const d = level.differences[index];
    if (d) drawFoundMarker(ctx, d.x, d.y, d.r + 12);
  }
  // Cincin petunjuk bila aktif
  if (extras && extras.hintIndex >= 0 && extras.hintUntil > extras.nowMs) {
    const d = level.differences[extras.hintIndex];
    if (d) drawHintRing(ctx, d.x, d.y, d.r + 12, extras.nowMs);
  }
  // Crosshair keyboard hanya di panel aktif
  if (extras && extras.showCrosshair && extras.activePanel === variant) {
    drawCrosshair(ctx, extras.crosshair.x, extras.crosshair.y);
  }
}

export function renderPanels(ctxA, ctxB, level, state, extras) {
  drawPanel(ctxA, level, 0, state, extras);
  drawPanel(ctxB, level, 1, state, extras);
}
