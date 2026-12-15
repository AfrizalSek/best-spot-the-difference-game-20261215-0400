// Perender panel: menggambar Gambar A dan Gambar B, cincin ditemukan,
// cincin petunjuk, crosshair keyboard, dan lensa kaca pembesar 2x di atas
// adegan prosedural. Lensa hanya memperbesar gambar (termasuk cincin yang
// sudah ketemu); ia tidak pernah menandai perbedaan yang belum ditemukan.

import { drawScene } from './scenes.js';

export const LENS_RADIUS = 96;
export const LENS_ZOOM = 2;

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

// Lensa kaca pembesar: menggambar ulang adegan + cincin ketemu pada skala 2x
// di dalam lingkaran lensa, lalu bingkai emas, gagang, dan lencana "2x".
export function drawMagnifier(ctx, level, variant, state, lens) {
  const { x, y } = lens;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, LENS_RADIUS, 0, Math.PI * 2);
  ctx.clip();
  ctx.translate(x, y);
  ctx.scale(LENS_ZOOM, LENS_ZOOM);
  ctx.translate(-x, -y);
  drawScene(ctx, level.scene, variant);
  for (const index of state.found) {
    const d = level.differences[index];
    if (d) drawFoundMarker(ctx, d.x, d.y, d.r + 12);
  }
  ctx.restore();

  ctx.save();
  // Gagang kaca di kanan bawah
  ctx.strokeStyle = '#5d3a1a';
  ctx.lineWidth = 17;
  ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.moveTo(x + LENS_RADIUS * 0.68, y + LENS_RADIUS * 0.68);
  ctx.lineTo(x + LENS_RADIUS * 1.22, y + LENS_RADIUS * 1.22);
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#8d5a2b';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(x + LENS_RADIUS * 0.68, y + LENS_RADIUS * 0.68);
  ctx.lineTo(x + LENS_RADIUS * 1.22, y + LENS_RADIUS * 1.22);
  ctx.stroke();
  // Bingkai emas + garis putih dalam
  ctx.strokeStyle = '#f7c948';
  ctx.lineWidth = 11;
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.arc(x, y, LENS_RADIUS, 0, Math.PI * 2);
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, LENS_RADIUS - 7, 0, Math.PI * 2);
  ctx.stroke();
  // Kilau kaca
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x, y, LENS_RADIUS * 0.78, Math.PI * 1.08, Math.PI * 1.42);
  ctx.stroke();
  // Lencana 2x di kiri atas bingkai
  const bx = x - LENS_RADIUS * 0.72;
  const by = y - LENS_RADIUS * 0.72;
  ctx.fillStyle = '#c62828';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(bx, by, 19, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 17px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('2x', bx, by + 1);
  ctx.restore();
}

export function drawPanel(ctx, level, variant, state, extras) {
  drawScene(ctx, level.scene, variant);
  // Cincin untuk perbedaan yang sudah ditemukan (sedikit lebih besar dari
  // area ketuk agar isi di dalamnya tetap terbaca)
  for (const index of state.found) {
    const d = level.differences[index];
    if (d) drawFoundMarker(ctx, d.x, d.y, d.r + 12);
  }
  // Cincin petunjuk bila aktif
  if (extras && extras.hintIndex >= 0 && extras.hintUntil > extras.nowMs) {
    const d = level.differences[extras.hintIndex];
    if (d) drawHintRing(ctx, d.x, d.y, d.r + 12, extras.nowMs);
  }
  // Lensa kaca pembesar hanya di panel tempat pointer/bidik berada
  if (extras && extras.lens && extras.lens.on && extras.lens.panel === variant) {
    drawMagnifier(ctx, level, variant, state, extras.lens);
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
