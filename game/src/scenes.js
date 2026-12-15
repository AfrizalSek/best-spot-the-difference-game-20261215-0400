// Penggambar prosedural enam adegan PASAR MALAM NUSANTARA (v3).
// Canvas 2D murni, tanpa aset luar. variant 0 = Gambar A, 1 = Gambar B.
// Seluruh gambar deterministik: variasi memakai pseudo(seed) saja,
// tanpa fungsi acak atau jam sistem di jalur render. A dan B identik
// kecuali sepuluh perbedaan yang digambar kondisional per variant.
// v3: enam level x 10 perbedaan swap objek besar (total 60), tiga adegan
// baru (kebun teh, stasiun kereta, pasar apung), karakter foreground
// lebih besar, adegan padat ber-outline dan berbayangan.

const W = 640;
const H = 480;
const INK = 'rgba(18,12,28,0.55)';

function pseudo(i) {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
}

function outline(ctx, width) {
  ctx.strokeStyle = INK;
  ctx.lineWidth = width || 2.5;
  ctx.stroke();
}

function groundShadow(ctx, x, y, rx, ry) {
  ctx.save();
  ctx.fillStyle = 'rgba(8,5,20,0.35)';
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function glowDisc(ctx, x, y, r, rgba) {
  const g = ctx.createRadialGradient(x, y, r * 0.15, x, y, r);
  g.addColorStop(0, rgba);
  g.addColorStop(1, 'rgba(255,240,170,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function layeredCloud(ctx, x, y, s, fill, shade) {
  ctx.save();
  ctx.fillStyle = shade;
  ctx.beginPath();
  ctx.ellipse(x, y + 7 * s, 58 * s, 15 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 34 * s, y + 10 * s, 40 * s, 12 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(x, y, 58 * s, 16 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(x - 30 * s, y + 4 * s, 34 * s, 12 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 32 * s, y + 3 * s, 42 * s, 13 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 4 * s, y - 8 * s, 30 * s, 12 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function buntingRow(ctx, x0, y0, x1, y1, sag, count, seed) {
  const cols = ['#ff5252', '#ffd54f', '#4fc3f7', '#69f0ae', '#ff8a65', '#ea80fc'];
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1);
  ctx.stroke();
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const px = x0 + (x1 - x0) * t;
    const py = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (Math.max(y0, y1) + sag) + t * t * y1;
    ctx.fillStyle = cols[(i + seed) % cols.length];
    ctx.beginPath();
    ctx.moveTo(px - 11, py);
    ctx.lineTo(px + 11, py);
    ctx.lineTo(px, py + 20);
    ctx.closePath();
    ctx.fill();
    outline(ctx, 1.5);
  }
  ctx.restore();
}

function bulbString(ctx, x0, y0, x1, y1, sag, count, seed) {
  const cols = ['#ffd54f', '#ff8a65', '#81d4fa', '#a5d6a7', '#f48fb1', '#fff59d'];
  ctx.save();
  ctx.strokeStyle = 'rgba(20,14,30,0.8)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1);
  ctx.stroke();
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const px = x0 + (x1 - x0) * t;
    const py = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (Math.max(y0, y1) + sag) + t * t * y1;
    glowDisc(ctx, px, py + 7, 13, 'rgba(255,230,140,0.35)');
    ctx.fillStyle = cols[(i + seed) % cols.length];
    ctx.beginPath();
    ctx.arc(px, py + 7, 5.5, 0, Math.PI * 2);
    ctx.fill();
    outline(ctx, 1.2);
  }
  ctx.restore();
}

// ---------- Langit & benda langit ----------

export function drawStarField(ctx, count, maxY, seed) {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const x = pseudo(seed + i * 3) * W;
    const y = pseudo(seed + i * 3 + 1) * maxY;
    const r = 1 + pseudo(seed + i * 3 + 2) * 2;
    ctx.globalAlpha = 0.4 + pseudo(seed + i * 7) * 0.6;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    if (i % 9 === 0) {
      ctx.globalAlpha *= 0.8;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x - r * 3, y);
      ctx.lineTo(x + r * 3, y);
      ctx.moveTo(x, y - r * 3);
      ctx.lineTo(x, y + r * 3);
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function drawSparkleStar(ctx, x, y, r, color) {
  ctx.save();
  glowDisc(ctx, x, y, r * 2, 'rgba(255,236,160,0.5)');
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y);
  ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(x, y, r * 0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawRingedPlanet(ctx, x, y, r) {
  ctx.save();
  glowDisc(ctx, x, y, r * 2.1, 'rgba(190,160,255,0.45)');
  ctx.strokeStyle = '#ffd54f';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.ellipse(x, y + 4, r * 1.7, r * 0.5, -0.25, Math.PI * 0.05, Math.PI * 0.95);
  ctx.stroke();
  const body = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.2, x, y, r);
  body.addColorStop(0, '#d1c4e9');
  body.addColorStop(1, '#7e57c2');
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x, y, r * 0.72, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  ctx.strokeStyle = '#ffd54f';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.ellipse(x, y + 4, r * 1.7, r * 0.5, -0.25, Math.PI * 1.05, Math.PI * 1.95);
  ctx.stroke();
  ctx.restore();
}

export function drawMoonFull(ctx, x, y, r) {
  ctx.save();
  glowDisc(ctx, x, y, r * 2.2, 'rgba(255,244,180,0.55)');
  const body = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.2, x, y, r);
  body.addColorStop(0, '#fffde7');
  body.addColorStop(1, '#f5df8e');
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.fillStyle = 'rgba(196,170,95,0.55)';
  ctx.beginPath();
  ctx.arc(x - r * 0.35, y - r * 0.18, r * 0.17, 0, Math.PI * 2);
  ctx.arc(x + r * 0.28, y + r * 0.32, r * 0.13, 0, Math.PI * 2);
  ctx.arc(x + r * 0.42, y - r * 0.36, r * 0.1, 0, Math.PI * 2);
  ctx.arc(x - r * 0.1, y + r * 0.45, r * 0.09, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawMoonCrescent(ctx, x, y, r) {
  ctx.save();
  glowDisc(ctx, x, y, r * 2, 'rgba(255,244,180,0.45)');
  ctx.fillStyle = '#fdf3b8';
  ctx.beginPath();
  ctx.arc(x, y, r, Math.PI * 0.5, Math.PI * 1.5, false);
  ctx.arc(x + r * 0.48, y, r * 0.84, Math.PI * 1.5, Math.PI * 0.5, true);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2.5);
  drawSparkleStar(ctx, x + r * 0.85, y - r * 0.4, r * 0.34, '#ffe082');
  ctx.restore();
}

// ---------- Lampion, balon, layangan ----------

export function drawLantern(ctx, x, y, r, color, shape) {
  const tall = shape === 'tall';
  const ry = tall ? r * 1.25 : r * 0.85;
  ctx.save();
  glowDisc(ctx, x, y, r * 2.5, 'rgba(255,220,120,0.5)');
  ctx.strokeStyle = '#2b2118';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(x, y - ry - 30);
  ctx.lineTo(x, y - ry * 0.9);
  ctx.stroke();
  const body = ctx.createRadialGradient(x - r * 0.3, y - ry * 0.3, r * 0.2, x, y, r * 1.3);
  body.addColorStop(0, '#ffffff');
  body.addColorStop(0.25, color);
  body.addColorStop(1, color);
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.ellipse(x, y, r, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (const t of [-0.6, -0.3, 0, 0.3, 0.6]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(2, r * Math.abs(t) + 2), ry, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(x, y, r * 0.96, ry * 0.45, 0, Math.PI * 0.1, Math.PI * 0.5);
  ctx.stroke();
  ctx.fillStyle = '#f7c948';
  ctx.fillRect(x - r * 0.32, y - ry - 3, r * 0.64, 8);
  ctx.fillRect(x - r * 0.32, y + ry - 5, r * 0.64, 8);
  ctx.strokeStyle = '#e53935';
  ctx.lineWidth = 3;
  for (const dx of [-7, 0, 7]) {
    ctx.beginPath();
    ctx.moveTo(x + dx, y + ry + 3);
    ctx.lineTo(x + dx, y + ry + 16);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawBalloon(ctx, x, y, color) {
  ctx.save();
  glowDisc(ctx, x, y, 66, 'rgba(255,240,160,0.35)');
  const body = ctx.createRadialGradient(x - 12, y - 16, 6, x, y, 52);
  body.addColorStop(0, '#ffffff');
  body.addColorStop(0.3, color);
  body.addColorStop(1, color);
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.ellipse(x, y, 34, 44, 0, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(x, y, 20, 42, 0, Math.PI * 0.7, Math.PI * 1.25);
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - 7, y + 42);
  ctx.lineTo(x + 7, y + 42);
  ctx.lineTo(x, y + 54);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#f5f5f5';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x, y + 54);
  ctx.quadraticCurveTo(x + 14, y + 92, x + 4, y + 132);
  ctx.stroke();
  ctx.restore();
}

function drawBalloonCluster(ctx, x, y) {
  drawBalloon(ctx, x - 34, y + 16, '#ff5252');
  drawBalloon(ctx, x + 36, y + 18, '#4fc3f7');
  drawBalloon(ctx, x, y - 14, '#ffd91a');
}

function drawKite(ctx, x, y) {
  ctx.save();
  glowDisc(ctx, x, y, 70, 'rgba(255,180,220,0.3)');
  ctx.fillStyle = '#e040fb';
  ctx.beginPath();
  ctx.moveTo(x, y - 52);
  ctx.lineTo(x + 40, y);
  ctx.lineTo(x, y + 58);
  ctx.lineTo(x - 40, y);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 3);
  ctx.fillStyle = '#ffd54f';
  ctx.beginPath();
  ctx.moveTo(x, y - 52);
  ctx.lineTo(x + 40, y);
  ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#4fc3f7';
  ctx.beginPath();
  ctx.moveTo(x, y + 58);
  ctx.lineTo(x - 40, y);
  ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, y + 58);
  ctx.quadraticCurveTo(x - 26, y + 92, x + 8, y + 126);
  ctx.stroke();
  const bowCols = ['#ff5252', '#ffd54f', '#69f0ae'];
  for (let i = 0; i < 3; i++) {
    const bx = x - 10 + i * 8;
    const by = y + 78 + i * 20;
    ctx.fillStyle = bowCols[i];
    ctx.beginPath();
    ctx.moveTo(bx - 10, by - 6);
    ctx.lineTo(bx + 10, by - 6);
    ctx.lineTo(bx, by + 8);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

// ---------- Bianglala ----------

export function drawFerrisWheel(ctx, cx, cy, radius, topCabinColor) {
  ctx.save();
  groundShadow(ctx, cx, cy + radius * 1.32, radius * 0.75, 12);
  ctx.strokeStyle = '#39406e';
  ctx.lineWidth = 12;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx - radius * 0.58, cy + radius * 1.28);
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + radius * 0.58, cy + radius * 1.28);
  ctx.stroke();
  ctx.strokeStyle = '#8fa3ff';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.62, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    ctx.fillStyle = i % 2 === 0 ? '#ffd54f' : '#ff8a65';
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }
  const cabinColors = ['#ffb020', '#37c978', '#ff6b9d', '#4fc3f7', '#b388ff', '#ff8a65', '#81c784'];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    const px = cx + Math.cos(a) * radius;
    const py = cy + Math.sin(a) * radius;
    ctx.strokeStyle = '#8fa3ff';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(px, py);
    ctx.stroke();
    const isTop = i === 0;
    ctx.fillStyle = isTop ? topCabinColor : cabinColors[(i - 1 + cabinColors.length) % cabinColors.length];
    ctx.beginPath();
    ctx.roundRect(px - 21, py - 4, 42, 34, 8);
    ctx.fill();
    outline(ctx, 2.5);
    ctx.fillStyle = '#fff8d6';
    ctx.fillRect(px - 13, py + 4, 26, 12);
    outline(ctx, 1.5);
    if (isTop) {
      ctx.fillStyle = '#ffffff';
      if (topCabinColor === '#e53935') {
        ctx.beginPath();
        for (let k = 0; k < 5; k++) {
          const aa = -Math.PI / 2 + (k * Math.PI * 2) / 5;
          const ab = aa + Math.PI / 5;
          ctx.lineTo(px + Math.cos(aa) * 10, py + 20 + Math.sin(aa) * 8);
          ctx.lineTo(px + Math.cos(ab) * 4.5, py + 20 + Math.sin(ab) * 3.5);
        }
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(px, py + 20, 8, Math.PI * 0.5, Math.PI * 1.5, false);
        ctx.arc(px + 4, py + 20, 6.5, Math.PI * 1.5, Math.PI * 0.5, true);
        ctx.closePath();
        ctx.fill();
      }
    }
  }
  ctx.fillStyle = '#ffd54f';
  ctx.beginPath();
  ctx.arc(cx, cy, 14, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.restore();
}

// ---------- Hewan & orang ----------

export function drawCatOnRoof(ctx, x, y) {
  ctx.save();
  groundShadow(ctx, x, y + 22, 34, 7);
  ctx.fillStyle = '#ef6c00';
  ctx.beginPath();
  ctx.ellipse(x, y + 4, 27, 21, 0, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.fillStyle = '#ffb74d';
  ctx.beginPath();
  ctx.ellipse(x + 4, y + 10, 15, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ef6c00';
  ctx.beginPath();
  ctx.arc(x + 15, y - 20, 16, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.beginPath();
  ctx.moveTo(x + 3, y - 31);
  ctx.lineTo(x + 5, y - 46);
  ctx.lineTo(x + 13, y - 34);
  ctx.moveTo(x + 17, y - 34);
  ctx.lineTo(x + 25, y - 46);
  ctx.lineTo(x + 27, y - 30);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2);
  ctx.strokeStyle = '#e65100';
  ctx.lineWidth = 3;
  for (const dx of [-14, -4, 6]) {
    ctx.beginPath();
    ctx.moveTo(x + dx, y - 12);
    ctx.lineTo(x + dx + 3, y + 2);
    ctx.stroke();
  }
  ctx.strokeStyle = '#ef6c00';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 22, y + 10);
  ctx.quadraticCurveTo(x - 42, y + 2, x - 38, y - 24);
  ctx.stroke();
  ctx.strokeStyle = '#e65100';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 40, y - 12);
  ctx.lineTo(x - 33, y - 9);
  ctx.stroke();
  ctx.fillStyle = '#1c1c26';
  ctx.beginPath();
  ctx.arc(x + 10, y - 21, 2.8, 0, Math.PI * 2);
  ctx.arc(x + 20, y - 21, 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ff8a80';
  ctx.beginPath();
  ctx.moveTo(x + 13, y - 16);
  ctx.lineTo(x + 17, y - 16);
  ctx.lineTo(x + 15, y - 13);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawOwl(ctx, x, y) {
  ctx.save();
  groundShadow(ctx, x, y + 24, 32, 7);
  ctx.fillStyle = '#eceff1';
  ctx.beginPath();
  ctx.ellipse(x, y, 26, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.fillStyle = '#b0bec5';
  ctx.beginPath();
  ctx.ellipse(x - 24, y + 2, 9, 20, 0.25, 0, Math.PI * 2);
  ctx.ellipse(x + 24, y + 2, 9, 20, -0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(x - 10, y - 12, 10, 0, Math.PI * 2);
  ctx.arc(x + 10, y - 12, 10, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2);
  ctx.fillStyle = '#1c1c26';
  ctx.beginPath();
  ctx.arc(x - 10, y - 12, 4.5, 0, Math.PI * 2);
  ctx.arc(x + 10, y - 12, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffb020';
  ctx.beginPath();
  ctx.moveTo(x - 5, y - 3);
  ctx.lineTo(x + 5, y - 3);
  ctx.lineTo(x, y + 5);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#90a4ae';
  ctx.lineWidth = 2.5;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(x, y + 10 + i * 7, 12 - i * 2, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawPerson(ctx, x, y, scale, shirt, skin, opts) {
  const o = opts || {};
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  groundShadow(ctx, 0, 38, 22, 5);
  ctx.fillStyle = o.pants || '#2e3448';
  ctx.fillRect(-15, 2, 12, 32);
  ctx.fillRect(3, 2, 12, 32);
  ctx.fillStyle = '#1c1c26';
  ctx.fillRect(-17, 32, 16, 6);
  ctx.fillRect(1, 32, 16, 6);
  ctx.fillStyle = shirt;
  ctx.beginPath();
  ctx.roundRect(-18, -42, 36, 46, 10);
  ctx.fill();
  outline(ctx, 2);
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillRect(-18, -18, 36, 6);
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.roundRect(-27, -38, 9, 32, 4);
  ctx.roundRect(18, -38, 9, 32, 4);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -56, 15, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2);
  ctx.fillStyle = '#1c1c26';
  ctx.beginPath();
  ctx.arc(-5, -57, 2, 0, Math.PI * 2);
  ctx.arc(5, -57, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#1c1c26';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -51, 6, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,138,128,0.7)';
  ctx.beginPath();
  ctx.arc(-10, -51, 3.5, 0, Math.PI * 2);
  ctx.arc(10, -51, 3.5, 0, Math.PI * 2);
  ctx.fill();
  if (o.hat === 'cap') {
    ctx.fillStyle = o.hatColor || '#e53935';
    ctx.beginPath();
    ctx.arc(0, -63, 15, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-2, -65, 24, 5);
  } else if (o.hat === 'hijab') {
    ctx.fillStyle = o.hatColor || '#7e57c2';
    ctx.beginPath();
    ctx.arc(0, -58, 18, Math.PI * 0.95, Math.PI * 2.05);
    ctx.lineTo(18, -38);
    ctx.lineTo(-18, -38);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.arc(0, -56, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1c1c26';
    ctx.beginPath();
    ctx.arc(-4.5, -57, 1.8, 0, Math.PI * 2);
    ctx.arc(4.5, -57, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1c1c26';
    ctx.beginPath();
    ctx.arc(0, -51, 5.5, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
  } else if (o.hat === 'straw') {
    ctx.fillStyle = '#f7c948';
    ctx.beginPath();
    ctx.ellipse(0, -66, 24, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, -66, 12, Math.PI, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#241a12';
    ctx.beginPath();
    ctx.arc(0, -62, 15, Math.PI, Math.PI * 2);
    ctx.fill();
  }
  if (o.bag) {
    ctx.fillStyle = o.bag;
    ctx.beginPath();
    ctx.roundRect(20, -14, 16, 20, 3);
    ctx.fill();
    outline(ctx, 1.5);
    ctx.strokeStyle = '#1c1c26';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(28, -14, 6, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

// ---------- Papan & properti pasar ----------

export function drawSignBoard(ctx, x, y, w, h, text, boardColor, textColor, fontPx) {
  ctx.save();
  groundShadow(ctx, x, y + h / 2 + 4, w * 0.42, 5);
  ctx.fillStyle = boardColor;
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - h / 2, w, h, 9);
  ctx.fill();
  outline(ctx, 3.5);
  ctx.strokeStyle = 'rgba(0,0,0,0.2)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x - w / 2 + 6, y - h / 2 + 6, w - 12, h - 12, 6);
  ctx.stroke();
  ctx.fillStyle = textColor;
  ctx.font = `900 ${fontPx}px Arial, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 1);
  ctx.restore();
}

function roofTiles(ctx, x0, y0, x1, y1, apexX, apexY, color, dark) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(apexX, apexY);
  ctx.lineTo(x1, y1);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 3);
  ctx.strokeStyle = dark;
  ctx.lineWidth = 2.5;
  for (let i = 1; i <= 3; i++) {
    const t = i / 4;
    ctx.beginPath();
    ctx.moveTo(x0 + (apexX - x0) * t, y0 + (apexY - y0) * t);
    ctx.lineTo(x1 + (apexX - x1) * t, y1 + (apexY - y1) * t);
    ctx.stroke();
  }
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const bx = x0 + (x1 - x0) * t;
    ctx.beginPath();
    ctx.arc(bx, y0 + 2, 8, 0, Math.PI);
    ctx.stroke();
  }
  ctx.restore();
}

function satayGrill(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = '#37474f';
  ctx.fillRect(x - 34, y, 68, 16);
  outline(ctx, 2);
  ctx.fillStyle = '#ff7043';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.arc(x - 24 + i * 12, y + 8, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#d7a86a';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const sx = x - 22 + i * 14;
    ctx.beginPath();
    ctx.moveTo(sx, y - 22);
    ctx.lineTo(sx + 8, y + 2);
    ctx.stroke();
    ctx.fillStyle = '#8d4e1f';
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      ctx.arc(sx + 2 + k * 2.5, y - 16 + k * 6, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 3;
  for (const dx of [-16, 2, 18]) {
    ctx.beginPath();
    ctx.moveTo(x + dx, y - 28);
    ctx.quadraticCurveTo(x + dx - 6, y - 40, x + dx + 3, y - 52);
    ctx.stroke();
  }
  ctx.restore();
}

function baksoPot(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = '#90a4ae';
  ctx.beginPath();
  ctx.roundRect(x - 26, y - 26, 52, 34, 7);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.fillStyle = '#eceff1';
  ctx.beginPath();
  ctx.ellipse(x, y - 26, 26, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2);
  ctx.fillStyle = '#8d4e1f';
  for (const [dx, dy] of [[-12, -28], [0, -30], [12, -27]]) {
    ctx.beginPath();
    ctx.arc(x + dx, y + dy, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.6)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 8, y - 38);
  ctx.quadraticCurveTo(x - 14, y - 48, x - 6, y - 58);
  ctx.moveTo(x + 8, y - 38);
  ctx.quadraticCurveTo(x + 2, y - 48, x + 10, y - 58);
  ctx.stroke();
  ctx.restore();
}

function gorenganTray(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = '#a8763e';
  ctx.fillRect(x - 36, y, 72, 10);
  outline(ctx, 2);
  const cols = ['#f2b04a', '#e8912d', '#f7c948', '#d97c1e'];
  for (let i = 0; i < 7; i++) {
    ctx.fillStyle = cols[i % cols.length];
    ctx.beginPath();
    ctx.ellipse(x - 26 + i * 9, y - 5 - (i % 2) * 5, 8, 6, pseudo(i * 3 + 5) * 0.8, 0, Math.PI * 2);
    ctx.fill();
    outline(ctx, 1.5);
  }
  ctx.restore();
}

function drinkJars(ctx, x, y) {
  const cols = ['#ff5252', '#ffd54f', '#69f0ae', '#4fc3f7'];
  ctx.save();
  for (let i = 0; i < 4; i++) {
    const jx = x + i * 24;
    ctx.fillStyle = cols[i];
    ctx.beginPath();
    ctx.roundRect(jx - 9, y - 26, 18, 28, 4);
    ctx.fill();
    outline(ctx, 2);
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.fillRect(jx - 6, y - 22, 4, 18);
    ctx.strokeStyle = '#e53935';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(jx + 2, y - 26);
    ctx.lineTo(jx + 8, y - 38);
    ctx.stroke();
  }
  ctx.restore();
}

function crateStack(ctx, x, y) {
  ctx.save();
  const drawCrate = (cx, cy, w, h, col) => {
    ctx.fillStyle = col;
    ctx.fillRect(cx, cy, w, h);
    outline(ctx, 2.5);
    ctx.strokeStyle = 'rgba(0,0,0,0.3)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + w, cy + h);
    ctx.moveTo(cx + w, cy);
    ctx.lineTo(cx, cy + h);
    ctx.stroke();
  };
  drawCrate(x, y - 30, 44, 30, '#a8763e');
  drawCrate(x + 46, y - 30, 40, 30, '#96602e');
  drawCrate(x + 12, y - 58, 42, 28, '#b9834a');
  ctx.fillStyle = '#ff7043';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(x + 22 + i * 10, y - 62, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function cobbleGround(ctx, y0, base, stoneA, stoneB, seed) {
  ctx.save();
  ctx.fillStyle = base;
  ctx.fillRect(0, y0, W, H - y0);
  for (let row = 0; row < 4; row++) {
    const yy = y0 + 14 + row * ((H - y0 - 16) / 4);
    for (let i = 0; i < 11; i++) {
      const xx = ((i + (row % 2) * 0.5) / 11) * W + pseudo(seed + row * 13 + i) * 14;
      ctx.fillStyle = (i + row) % 2 === 0 ? stoneA : stoneB;
      ctx.beginPath();
      ctx.ellipse(xx, yy, 26, 9, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.fillStyle = 'rgba(140,170,255,0.16)';
  ctx.beginPath();
  ctx.ellipse(120, y0 + 58, 66, 11, 0, 0, Math.PI * 2);
  ctx.ellipse(520, y0 + 76, 74, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// ---------- Pelabuhan ----------

export function drawLighthouse(ctx, x, baseY, lampOn) {
  ctx.save();
  if (lampOn) {
    const beam = ctx.createLinearGradient(x, baseY - 195, x + 350, baseY - 150);
    beam.addColorStop(0, 'rgba(255,240,160,0.6)');
    beam.addColorStop(1, 'rgba(255,240,160,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(x + 10, baseY - 200);
    ctx.lineTo(x + 360, baseY - 245);
    ctx.lineTo(x + 360, baseY - 115);
    ctx.lineTo(x + 10, baseY - 178);
    ctx.closePath();
    ctx.fill();
  }
  const topY = baseY - 178;
  for (let i = 0; i < 4; i++) {
    const y0 = topY + i * 45;
    const wTop = 40 - i * 3;
    const wBot = 40 - (i + 1) * 3 + 5;
    ctx.fillStyle = i % 2 === 0 ? '#fafafa' : '#d63b2f';
    ctx.beginPath();
    ctx.moveTo(x - wTop / 2, y0);
    ctx.lineTo(x + wTop / 2, y0);
    ctx.lineTo(x + wBot / 2, y0 + 45);
    ctx.lineTo(x - wBot / 2, y0 + 45);
    ctx.closePath();
    ctx.fill();
    outline(ctx, 2);
  }
  ctx.fillStyle = '#37474f';
  ctx.fillRect(x - 24, baseY - 186, 48, 8);
  ctx.fillStyle = lampOn ? '#ffe66d' : '#2e3440';
  ctx.beginPath();
  ctx.roundRect(x - 19, baseY - 212, 38, 28, 4);
  ctx.fill();
  outline(ctx, 3);
  if (lampOn) glowDisc(ctx, x, baseY - 198, 62, 'rgba(255,240,160,0.85)');
  ctx.fillStyle = '#20242e';
  ctx.beginPath();
  ctx.moveTo(x - 25, baseY - 212);
  ctx.lineTo(x, baseY - 236);
  ctx.lineTo(x + 25, baseY - 212);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#26304a';
  ctx.beginPath();
  ctx.roundRect(x - 9, baseY - 36, 18, 36, 7);
  ctx.fill();
  ctx.fillStyle = lampOn ? '#ffd54f' : '#455a64';
  ctx.beginPath();
  ctx.roundRect(x - 7, baseY - 120, 14, 18, 3);
  ctx.fill();
  ctx.restore();
}

export function drawSailboat(ctx, x, y, sailColor) {
  ctx.save();
  groundShadow(ctx, x, y + 42, 95, 9);
  ctx.fillStyle = sailColor;
  ctx.beginPath();
  ctx.moveTo(x, y - 132);
  ctx.lineTo(x, y - 8);
  ctx.quadraticCurveTo(x + 52, y - 60, x + 86, y - 8);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2.5);
  if (sailColor === '#e53935') {
    ctx.save();
    ctx.clip();
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 4; i++) ctx.fillRect(x - 4, y - 118 + i * 28, 96, 12);
    ctx.restore();
    ctx.beginPath();
    ctx.moveTo(x, y - 132);
    ctx.lineTo(x, y - 8);
    ctx.quadraticCurveTo(x + 52, y - 60, x + 86, y - 8);
    ctx.closePath();
    outline(ctx, 2.5);
  }
  ctx.fillStyle = '#fdf6e3';
  ctx.beginPath();
  ctx.moveTo(x - 5, y - 116);
  ctx.lineTo(x - 5, y - 8);
  ctx.quadraticCurveTo(x - 36, y - 52, x - 58, y - 8);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2.5);
  ctx.strokeStyle = '#5d3a1a';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y - 140);
  ctx.lineTo(x, y + 8);
  ctx.stroke();
  ctx.fillStyle = '#e53935';
  ctx.beginPath();
  ctx.moveTo(x, y - 140);
  ctx.lineTo(x + 30, y - 131);
  ctx.lineTo(x, y - 122);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 1.5);
  ctx.fillStyle = '#7a3b1e';
  ctx.beginPath();
  ctx.moveTo(x - 92, y);
  ctx.lineTo(x + 102, y);
  ctx.lineTo(x + 76, y + 38);
  ctx.lineTo(x - 60, y + 38);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2.5);
  ctx.fillStyle = '#a8542a';
  ctx.fillRect(x - 92, y, 194, 10);
  ctx.fillStyle = '#ffd54f';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(x - 40 + i * 40, y + 20, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#26304a';
  ctx.beginPath();
  ctx.arc(x - 24, y - 16, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(x - 32, y - 10, 16, 14);
  ctx.strokeStyle = 'rgba(255,255,255,0.8)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 110, y + 44);
  ctx.quadraticCurveTo(x - 70, y + 34, x - 30, y + 44);
  ctx.moveTo(x + 20, y + 46);
  ctx.quadraticCurveTo(x + 60, y + 36, x + 105, y + 46);
  ctx.stroke();
  ctx.restore();
}

export function drawSeagull(ctx, x, y, s) {
  ctx.save();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4.5 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 24 * s, y);
  ctx.quadraticCurveTo(x - 11 * s, y - 12 * s, x, y - 2 * s);
  ctx.quadraticCurveTo(x + 11 * s, y - 12 * s, x + 24 * s, y);
  ctx.stroke();
  ctx.restore();
}

function drawPelican(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(x, y, 34, 16, -0.15, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.beginPath();
  ctx.moveTo(x - 6, y - 8);
  ctx.quadraticCurveTo(x - 44, y - 38, x - 74, y - 30);
  ctx.quadraticCurveTo(x - 40, y - 12, x - 14, y + 4);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2.5);
  ctx.beginPath();
  ctx.moveTo(x + 8, y - 10);
  ctx.quadraticCurveTo(x + 40, y - 40, x + 72, y - 34);
  ctx.quadraticCurveTo(x + 42, y - 12, x + 16, y + 2);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2.5);
  ctx.beginPath();
  ctx.arc(x + 34, y - 12, 12, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2);
  ctx.fillStyle = '#ffb020';
  ctx.beginPath();
  ctx.moveTo(x + 44, y - 14);
  ctx.lineTo(x + 84, y - 6);
  ctx.lineTo(x + 46, y - 2);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2);
  ctx.fillStyle = '#1c1c26';
  ctx.beginPath();
  ctx.arc(x + 37, y - 14, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawAnchor(ctx, x, y) {
  ctx.save();
  groundShadow(ctx, x, y + 34, 40, 7);
  ctx.strokeStyle = '#263238';
  ctx.fillStyle = '#455a64';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x, y - 30, 10, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, y - 20);
  ctx.lineTo(x, y + 30);
  ctx.moveTo(x - 20, y - 8);
  ctx.lineTo(x + 20, y - 8);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 34, y + 10);
  ctx.quadraticCurveTo(x - 32, y + 32, x, y + 32);
  ctx.quadraticCurveTo(x + 32, y + 32, x + 34, y + 10);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 44, y + 18);
  ctx.lineTo(x - 33, y + 2);
  ctx.lineTo(x - 24, y + 20);
  ctx.closePath();
  ctx.moveTo(x + 44, y + 18);
  ctx.lineTo(x + 33, y + 2);
  ctx.lineTo(x + 24, y + 20);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8d6e63';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, y - 38);
  ctx.quadraticCurveTo(x + 26, y - 52, x + 40, y - 34);
  ctx.stroke();
  ctx.restore();
}

function drawRopeCoilBuoy(ctx, x, y) {
  ctx.save();
  groundShadow(ctx, x, y + 30, 46, 8);
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 8;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(x - 8, y + 16 - i * 9, 30 - i * 5, 11 - i * 2, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#e53935';
  ctx.beginPath();
  ctx.arc(x + 30, y + 6, 17, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x + 14, y + 1, 32, 9);
  ctx.restore();
}

export function drawFlag(ctx, x, y, color) {
  ctx.save();
  ctx.strokeStyle = '#4e342e';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y + 100);
  ctx.lineTo(x, y - 34);
  ctx.stroke();
  ctx.fillStyle = '#ffd54f';
  ctx.beginPath();
  ctx.arc(x, y - 38, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = color;
  if (color === '#2eab4f') {
    ctx.beginPath();
    ctx.moveTo(x, y - 32);
    ctx.lineTo(x + 62, y - 16);
    ctx.lineTo(x, y + 2);
    ctx.closePath();
    ctx.fill();
    outline(ctx, 2.5);
  } else {
    ctx.beginPath();
    ctx.roundRect(x, y - 32, 58, 38, 4);
    ctx.fill();
    outline(ctx, 2.5);
    ctx.fillStyle = '#e53935';
    ctx.beginPath();
    for (let k = 0; k < 5; k++) {
      const aa = -Math.PI / 2 + (k * Math.PI * 2) / 5;
      const ab = aa + Math.PI / 5;
      ctx.lineTo(x + 29 + Math.cos(aa) * 13, y - 13 + Math.sin(aa) * 11);
      ctx.lineTo(x + 29 + Math.cos(ab) * 6, y - 13 + Math.sin(ab) * 5);
    }
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function fishIcon(ctx, x, y, s, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, 26 * s, 12 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 24 * s, y);
  ctx.lineTo(x + 40 * s, y - 12 * s);
  ctx.lineTo(x + 40 * s, y + 12 * s);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(x - 15 * s, y - 2 * s, 3.5 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// ---------- Pos jalan raya ----------

export function drawSignpost(ctx, x, y, text) {
  const flip = text === 'PANARUKAN';
  ctx.save();
  groundShadow(ctx, x, y + 150, 40, 7);
  ctx.fillStyle = '#5d3a1a';
  ctx.fillRect(x - 7, y - 8, 14, 158);
  outline(ctx, 2);
  ctx.fillStyle = '#fdf6e3';
  ctx.beginPath();
  if (!flip) {
    ctx.moveTo(x - 118, y - 30);
    ctx.lineTo(x + 88, y - 30);
    ctx.lineTo(x + 118, y - 4);
    ctx.lineTo(x + 88, y + 22);
    ctx.lineTo(x - 118, y + 22);
  } else {
    ctx.moveTo(x + 118, y - 30);
    ctx.lineTo(x - 88, y - 30);
    ctx.lineTo(x - 118, y - 4);
    ctx.lineTo(x - 88, y + 22);
    ctx.lineTo(x + 118, y + 22);
  }
  ctx.closePath();
  ctx.fill();
  outline(ctx, 4);
  ctx.fillStyle = '#26304a';
  ctx.font = `900 ${flip ? 21 : 27}px Arial, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, flip ? x + 14 : x - 14, y - 3);
  ctx.restore();
}

export function drawBigTree(ctx, x, y) {
  ctx.save();
  groundShadow(ctx, x, y + 100, 52, 9);
  ctx.fillStyle = '#4e342e';
  ctx.beginPath();
  ctx.moveTo(x - 11, y + 98);
  ctx.lineTo(x - 6, y + 8);
  ctx.lineTo(x + 6, y + 8);
  ctx.lineTo(x + 11, y + 98);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2);
  ctx.strokeStyle = '#4e342e';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y + 26);
  ctx.lineTo(x - 30, y - 6);
  ctx.moveTo(x, y + 20);
  ctx.lineTo(x + 28, y - 10);
  ctx.stroke();
  ctx.fillStyle = '#1e6b3a';
  for (const [dx, dy, r] of [[0, -42, 52], [-38, -14, 36], [38, -14, 36], [-18, -58, 34], [20, -60, 31]]) {
    ctx.beginPath();
    ctx.arc(x + dx, y + dy, r, 0, Math.PI * 2);
    ctx.fill();
    outline(ctx, 2);
  }
  ctx.fillStyle = '#2e8b4f';
  for (const [dx, dy, r] of [[-12, -48, 24], [18, -32, 20], [-32, -20, 16], [4, -66, 16]]) {
    ctx.beginPath();
    ctx.arc(x + dx, y + dy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#ffd54f';
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.arc(x - 40 + pseudo(70 + i * 3) * 80, y - 70 + pseudo(71 + i * 3) * 60, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawPineTree(ctx, x, y) {
  ctx.save();
  groundShadow(ctx, x, y + 100, 46, 9);
  ctx.fillStyle = '#4e342e';
  ctx.fillRect(x - 7, y + 40, 14, 60);
  outline(ctx, 2);
  const layers = [[0, -78, 30], [0, -44, 46], [0, -6, 60], [0, 34, 72]];
  for (const [dx, dy, w] of layers) {
    ctx.fillStyle = '#14532d';
    ctx.beginPath();
    ctx.moveTo(x + dx - w, y + dy + 30);
    ctx.lineTo(x + dx, y + dy - 30);
    ctx.lineTo(x + dx + w, y + dy + 30);
    ctx.closePath();
    ctx.fill();
    outline(ctx, 2.5);
    ctx.fillStyle = '#1e7a46';
    ctx.beginPath();
    ctx.moveTo(x + dx - w * 0.5, y + dy + 30);
    ctx.lineTo(x + dx, y + dy - 30);
    ctx.lineTo(x + dx + w * 0.2, y + dy + 30);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function drawKmStone(ctx, x, y, text) {
  ctx.save();
  groundShadow(ctx, x, y + 48, 38, 7);
  ctx.fillStyle = '#dfe3e8';
  ctx.beginPath();
  ctx.roundRect(x - 33, y - 46, 66, 94, 11);
  ctx.fill();
  outline(ctx, 3.5);
  ctx.fillStyle = text === '40' ? '#c62828' : '#1565c0';
  ctx.fillRect(x - 33, y - 46, 66, 18);
  ctx.fillStyle = '#26304a';
  ctx.font = '900 40px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y - 4);
  ctx.font = '700 16px Arial, sans-serif';
  ctx.fillText('KM', x, y + 26);
  ctx.restore();
}

export function drawHorseCart(ctx, x, y, withMailSack) {
  ctx.save();
  groundShadow(ctx, x + 30, y + 58, 150, 10);
  ctx.fillStyle = '#3a2a1c';
  ctx.beginPath();
  ctx.ellipse(x + 95, y - 30, 54, 25, 0, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.beginPath();
  ctx.moveTo(x + 128, y - 44);
  ctx.lineTo(x + 164, y - 70);
  ctx.lineTo(x + 182, y - 58);
  ctx.lineTo(x + 148, y - 28);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2);
  ctx.beginPath();
  ctx.moveTo(x + 160, y - 74);
  ctx.lineTo(x + 167, y - 90);
  ctx.lineTo(x + 174, y - 74);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#241a12';
  ctx.beginPath();
  ctx.moveTo(x + 132, y - 52);
  ctx.quadraticCurveTo(x + 150, y - 78, x + 166, y - 84);
  ctx.quadraticCurveTo(x + 156, y - 60, x + 142, y - 40);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(x + 168, y - 62, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c1c26';
  ctx.beginPath();
  ctx.arc(x + 169, y - 62, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2a1c';
  ctx.fillRect(x + 56, y - 16, 11, 48);
  ctx.fillRect(x + 78, y - 16, 11, 48);
  ctx.fillRect(x + 112, y - 16, 11, 48);
  ctx.fillRect(x + 132, y - 16, 11, 48);
  ctx.fillStyle = '#1c1c26';
  ctx.fillRect(x + 55, y + 28, 13, 6);
  ctx.fillRect(x + 77, y + 28, 13, 6);
  ctx.fillRect(x + 111, y + 28, 13, 6);
  ctx.fillRect(x + 131, y + 28, 13, 6);
  ctx.strokeStyle = '#241a12';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 44, y - 40);
  ctx.quadraticCurveTo(x + 26, y - 16, x + 34, y + 12);
  ctx.stroke();
  ctx.strokeStyle = '#c62828';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x + 120, y - 48);
  ctx.lineTo(x + 108, y - 18);
  ctx.stroke();
  ctx.fillStyle = '#7a4a22';
  ctx.fillRect(x - 96, y - 24, 138, 38);
  outline(ctx, 2.5);
  ctx.fillStyle = '#96602e';
  ctx.fillRect(x - 96, y - 24, 138, 9);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(x - 96, y - 24 + i * 10);
    ctx.lineTo(x + 42, y - 24 + i * 10);
    ctx.stroke();
  }
  ctx.strokeStyle = '#4e342e';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x + 42, y - 6);
  ctx.lineTo(x + 80, y - 26);
  ctx.stroke();
  for (const wx of [x - 66, x + 6]) {
    ctx.strokeStyle = '#3a2a1c';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(wx, y + 30, 26, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 3.5;
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI;
      ctx.beginPath();
      ctx.moveTo(wx - Math.cos(a) * 24, y + 30 - Math.sin(a) * 24);
      ctx.lineTo(wx + Math.cos(a) * 24, y + 30 + Math.sin(a) * 24);
      ctx.stroke();
    }
    ctx.fillStyle = '#c62828';
    ctx.beginPath();
    ctx.arc(wx, y + 30, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  drawLantern(ctx, x + 30, y - 52, 11, '#ffd54f');
  if (withMailSack) {
    ctx.fillStyle = '#d9b878';
    ctx.beginPath();
    ctx.ellipse(x - 28, y - 46, 34, 27, 0, 0, Math.PI * 2);
    ctx.fill();
    outline(ctx, 3);
    ctx.fillStyle = '#b8934f';
    ctx.beginPath();
    ctx.ellipse(x - 28, y - 68, 14, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5d4318';
    ctx.font = '900 20px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('POS', x - 28, y - 44);
    ctx.strokeStyle = '#7a5c2e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - 58, y - 40);
    ctx.lineTo(x + 2, y - 40);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#c62828';
    ctx.beginPath();
    ctx.roundRect(x - 60, y - 70, 64, 48, 6);
    ctx.fill();
    outline(ctx, 3);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x - 52, y - 62, 48, 9);
    ctx.font = '900 17px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SURAT', x - 28, y - 38);
  }
  ctx.restore();
}

function grassTufts(ctx, y0, y1, count, seed, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const gx = pseudo(seed + i * 3) * W;
    const gy = y0 + pseudo(seed + i * 3 + 1) * (y1 - y0);
    for (const dx of [-5, 0, 5]) {
      ctx.beginPath();
      ctx.moveTo(gx + dx, gy);
      ctx.quadraticCurveTo(gx + dx * 1.6, gy - 9, gx + dx * 2.2, gy - 14);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function flowerDots(ctx, y0, y1, count, seed) {
  const cols = ['#ff8a80', '#ffd54f', '#ea80fc', '#ffffff'];
  ctx.save();
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = cols[i % cols.length];
    ctx.beginPath();
    ctx.arc(pseudo(seed + i * 4) * W, y0 + pseudo(seed + i * 4 + 1) * (y1 - y0), 3.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// ---------- Adegan 1: Pasar Malam ----------

export function drawPasarMalam(ctx, variant) {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#12164a');
  sky.addColorStop(0.5, '#2c2a72');
  sky.addColorStop(1, '#6a2a72');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);
  drawStarField(ctx, 95, 250, 11);
  layeredCloud(ctx, 120, 46, 0.9, 'rgba(90,80,170,0.55)', 'rgba(50,40,110,0.5)');
  layeredCloud(ctx, 380, 30, 0.7, 'rgba(90,80,170,0.5)', 'rgba(50,40,110,0.45)');
  layeredCloud(ctx, 610, 130, 0.65, 'rgba(100,70,160,0.5)', 'rgba(55,40,110,0.45)');

  // Beda 1: bulan penuh <-> sabit
  if (variant === 0) drawMoonFull(ctx, 560, 70, 34);
  else drawMoonCrescent(ctx, 560, 70, 34);

  // Beda 2: kabin atas bianglala merah bintang <-> biru bulan
  drawFerrisWheel(ctx, 150, 188, 108, variant === 0 ? '#e53935' : '#1e88e5');

  bulbString(ctx, 235, 36, 640, 22, 34, 11, 2);
  bulbString(ctx, 0, 96, 250, 70, 26, 8, 4);
  buntingRow(ctx, 250, 78, 630, 58, 30, 10, 1);

  // Beda 10 (v3): lampion merah bulat <-> lampion bintang biru
  if (variant === 0) drawLantern(ctx, 322, 66, 30, '#e53935', 'round');
  else drawStarLantern(ctx, 322, 66, 36, '#4fc3f7');

  // Beda 3: lampion besar merah bulat <-> hijau tinggi
  drawLantern(ctx, 430, 112, 33, variant === 0 ? '#e53935' : '#2eab4f', variant === 0 ? 'round' : 'tall');
  drawLantern(ctx, 512, 158, 17, '#ffb020');
  drawLantern(ctx, 355, 88, 14, '#4fc3f7');

  // Beda 4: gugus balon <-> layangan besar
  if (variant === 0) drawBalloonCluster(ctx, 330, 172);
  else drawKite(ctx, 330, 172);

  // Tenda latar tengah
  ctx.fillStyle = 'rgba(30,20,70,0.85)';
  for (const [tx, tw] of [[268, 84], [520, 92]]) {
    ctx.beginPath();
    ctx.moveTo(tx, 318);
    ctx.lineTo(tx + tw / 2, 282);
    ctx.lineTo(tx + tw, 318);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(tx + 8, 318, tw - 16, 40);
  }
  bulbString(ctx, 250, 268, 630, 250, 22, 10, 5);

  cobbleGround(ctx, 378, '#241a3d', '#312254', '#2a1e4e', 21);

  // Warung kiri besar: sate & bakso + papan (beda 6)
  groundShadow(ctx, 152, 402, 130, 10);
  ctx.fillStyle = '#6d3b16';
  ctx.fillRect(42, 298, 220, 100);
  outline(ctx, 2.5);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(42, 298 + i * 20);
    ctx.lineTo(262, 298 + i * 20);
    ctx.stroke();
  }
  roofTiles(ctx, 28, 302, 276, 302, 152, 258, '#c62828', 'rgba(90,10,10,0.55)');
  ctx.fillStyle = '#fff3c4';
  ctx.fillRect(58, 316, 56, 30);
  outline(ctx, 2);
  ctx.fillRect(192, 316, 56, 30);
  outline(ctx, 2);
  ctx.fillStyle = '#8a4d1f';
  ctx.fillRect(42, 346, 220, 12);
  satayGrill(ctx, 92, 330);
  baksoPot(ctx, 218, 332);
  gorenganTray(ctx, 152, 344);
  drawPerson(ctx, 152, 322, 0.62, '#1fae4a', '#c98a5e', { hat: 'cap', hatColor: '#ffd54f' });
  drawSignBoard(ctx, 152, 380, 204, 56, variant === 0 ? 'SATE' : 'BAKSO', '#fff3c4', '#b71c1c', 34);
  if (variant === 0) {
    ctx.strokeStyle = '#8d4e1f';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(66, 366);
    ctx.lineTo(82, 392);
    ctx.stroke();
    ctx.fillStyle = '#8d4e1f';
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      ctx.arc(70 + k * 4, 372 + k * 6, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    ctx.fillStyle = '#eceff1';
    ctx.beginPath();
    ctx.arc(74, 382, 14, 0, Math.PI);
    ctx.fill();
    outline(ctx, 2);
    ctx.fillStyle = '#8d4e1f';
    ctx.beginPath();
    ctx.arc(69, 378, 4.5, 0, Math.PI * 2);
    ctx.arc(79, 378, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Warung kanan besar + kucing/burung hantu di atap (beda 5)
  groundShadow(ctx, 492, 402, 128, 10);
  ctx.fillStyle = '#54401f';
  ctx.fillRect(382, 330, 218, 68);
  outline(ctx, 2.5);
  roofTiles(ctx, 368, 334, 614, 334, 491, 292, '#1565c0', 'rgba(8,40,90,0.55)');
  ctx.fillStyle = '#ffe9a8';
  ctx.fillRect(400, 346, 48, 28);
  outline(ctx, 2);
  ctx.fillRect(534, 346, 48, 28);
  outline(ctx, 2);
  ctx.fillStyle = '#6d4c1d';
  ctx.fillRect(382, 384, 218, 12);
  drinkJars(ctx, 430, 380);
  crateStack(ctx, 512, 396);
  drawPerson(ctx, 492, 356, 0.6, '#e040fb', '#f2c79b', { hat: 'hijab', hatColor: '#ffd54f' });
  if (variant === 0) drawCatOnRoof(ctx, 475, 302);
  else drawOwl(ctx, 475, 296);

  // Pohon kanan + pagar kiri
  drawBigTree(ctx, 632, 300);
  ctx.fillStyle = '#5d4a2f';
  for (let i = 0; i < 4; i++) ctx.fillRect(4 + i * 14, 392, 7, 34);
  ctx.fillRect(2, 400, 60, 6);

  // Kerumunan depan (penjual gerobak sudut kiri + pengunjung)
  drawPerson(ctx, 68, 422, 0.9, '#ff7043', '#f2c79b', { hat: 'cap', bag: '#ffd54f' });
  drawPerson(ctx, 184, 458, 0.72, '#26a69a', '#c98a5e', { hat: 'hijab', hatColor: '#4fc3f7' });
  drawPerson(ctx, 442, 438, 0.9, '#5c6bc0', '#f2c79b', { bag: '#ff5252' });
  drawPerson(ctx, 500, 446, 0.78, '#ffb020', '#c98a5e', { hat: 'straw' });

  // Beda 8 (v3): gerobak es biru <-> gerobak jagung bakar kuning
  if (variant === 0) drawIceCart(ctx, 48, 442);
  else drawCornCart(ctx, 48, 442);

  // Beda 9 (v3): sepeda merah <-> becak kuning
  if (variant === 0) drawBicycle(ctx, 565, 435);
  else drawBecak(ctx, 565, 435);

  // Beda 7: payung gerobak depan merah-putih <-> tosca-kuning
  ctx.save();
  groundShadow(ctx, 320, 474, 96, 8);
  ctx.strokeStyle = '#4e342e';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(320, 430);
  ctx.lineTo(320, 480);
  ctx.stroke();
  const canopy = (cols, dots) => {
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = cols[i % cols.length];
      ctx.beginPath();
      ctx.moveTo(320, 402);
      ctx.arc(320, 428, 96, Math.PI + (i * Math.PI) / 8, Math.PI + ((i + 1) * Math.PI) / 8);
      ctx.closePath();
      ctx.fill();
      outline(ctx, 2);
    }
    if (dots) {
      ctx.fillStyle = '#ffffff';
      for (let i = 0; i < 7; i++) {
        ctx.beginPath();
        ctx.arc(248 + i * 24, 414 - Math.sin((i / 6) * Math.PI) * 14, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.fillStyle = '#ffd54f';
    ctx.beginPath();
    ctx.arc(320, 400, 7, 0, Math.PI * 2);
    ctx.fill();
  };
  if (variant === 0) canopy(['#e53935', '#ffffff'], false);
  else canopy(['#00acc1', '#ffd54f'], true);
  ctx.fillStyle = '#7a4a22';
  ctx.fillRect(262, 452, 116, 28);
  outline(ctx, 2.5);
  gorenganTray(ctx, 320, 450);
  ctx.restore();
}

// ---------- Adegan 2: Pelabuhan Senja ----------

export function drawPelabuhanSenja(ctx, variant) {
  const sky = ctx.createLinearGradient(0, 0, 0, 260);
  sky.addColorStop(0, '#3d2b6e');
  sky.addColorStop(0.45, '#c94f6d');
  sky.addColorStop(0.8, '#ff8f5a');
  sky.addColorStop(1, '#ffb347');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 260);

  // Beda 1: matahari besar berpendar <-> kecil tertutup awan
  const sunR = variant === 0 ? 50 : 23;
  glowDisc(ctx, 320, 150, sunR * 2.7, 'rgba(255,220,130,0.75)');
  if (variant === 0) {
    ctx.strokeStyle = 'rgba(255,213,79,0.85)';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.4;
      ctx.beginPath();
      ctx.moveTo(320 + Math.cos(a) * 60, 150 + Math.sin(a) * 60);
      ctx.lineTo(320 + Math.cos(a) * 78, 150 + Math.sin(a) * 78);
      ctx.stroke();
    }
  }
  const sunBody = ctx.createRadialGradient(306, 136, 6, 320, 150, sunR);
  sunBody.addColorStop(0, '#fff9c4');
  sunBody.addColorStop(1, '#ffb020');
  ctx.fillStyle = sunBody;
  ctx.beginPath();
  ctx.arc(320, 150, sunR, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2.5);
  if (variant === 1) layeredCloud(ctx, 322, 168, 0.85, 'rgba(255,190,170,0.95)', 'rgba(190,110,130,0.8)');

  layeredCloud(ctx, 130, 72, 1, 'rgba(255,205,185,0.9)', 'rgba(200,120,140,0.75)');
  layeredCloud(ctx, 500, 48, 0.8, 'rgba(255,205,185,0.85)', 'rgba(200,120,140,0.7)');
  layeredCloud(ctx, 205, 118, 0.6, 'rgba(255,215,195,0.8)', 'rgba(205,130,145,0.65)');
  layeredCloud(ctx, 585, 140, 0.55, 'rgba(255,215,195,0.8)', 'rgba(205,130,145,0.65)');

  drawSeagull(ctx, 175, 108, 1);
  drawSeagull(ctx, 420, 66, 0.8);
  drawSeagull(ctx, 255, 58, 0.65);
  drawSeagull(ctx, 560, 105, 0.7);
  // Beda 8 (v3): layangan ikan <-> balon merah besar
  if (variant === 0) drawFishKite(ctx, 205, 55);
  else drawBalloon(ctx, 205, 52, '#ff5252');
  // Beda 4: pelikan besar ada <-> tidak ada
  if (variant === 0) drawPelican(ctx, 485, 92);

  ctx.fillStyle = '#5b3a6e';
  ctx.beginPath();
  ctx.moveTo(0, 242);
  ctx.quadraticCurveTo(140, 205, 300, 238);
  ctx.quadraticCurveTo(480, 208, 640, 240);
  ctx.lineTo(640, 262);
  ctx.lineTo(0, 262);
  ctx.closePath();
  ctx.fill();

  const sea = ctx.createLinearGradient(0, 240, 0, H);
  sea.addColorStop(0, '#2f8fae');
  sea.addColorStop(1, '#123a5c');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 240, W, 240);
  ctx.save();
  ctx.fillStyle = 'rgba(255,190,90,0.4)';
  for (let i = 0; i < 12; i++) {
    const wy = 250 + i * 16;
    const ww = 26 + i * 7;
    ctx.fillRect(320 - ww / 2 + (pseudo(30 + i) - 0.5) * 16, wy, ww, 5);
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  for (let row = 0; row < 7; row++) {
    const wy = 262 + row * 30;
    for (let i = 0; i < 5; i++) {
      const wx = pseudo(90 + row * 11 + i * 5) * 540 + 24;
      ctx.beginPath();
      ctx.moveTo(wx, wy);
      ctx.quadraticCurveTo(wx + 17, wy - 7, wx + 34, wy);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Perahu latar kecil
  ctx.save();
  ctx.translate(528, 298);
  ctx.scale(0.42, 0.42);
  ctx.translate(-528, -298);
  drawSailboat(ctx, 528, 330, '#fdf6e3');
  ctx.restore();

  // Karang + mercusuar (beda 2: berkas menyala <-> mati)
  ctx.fillStyle = '#3c3f4a';
  ctx.beginPath();
  ctx.moveTo(8, 352);
  ctx.lineTo(48, 316);
  ctx.lineTo(118, 318);
  ctx.lineTo(172, 352);
  ctx.lineTo(172, 372);
  ctx.lineTo(8, 372);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2.5);
  ctx.fillStyle = '#565b68';
  ctx.beginPath();
  ctx.ellipse(60, 332, 26, 9, -0.2, 0, Math.PI * 2);
  ctx.ellipse(122, 340, 22, 8, 0.15, 0, Math.PI * 2);
  ctx.fill();
  drawLighthouse(ctx, 90, 332, variant === 0);

  // Beda 3: layar putih polos <-> merah bergaris
  drawSailboat(ctx, 305, 348, variant === 0 ? '#ffffff' : '#e53935');

  // Beda 9 (v3): perahu dayung nelayan <-> pelampung raksasa bercamar
  if (variant === 0) drawRowboat(ctx, 150, 275);
  else drawBuoy(ctx, 150, 275);

  // Dermaga kanan berplank
  groundShadow(ctx, 532, 438, 112, 9);
  ctx.fillStyle = '#6d4c2f';
  ctx.fillRect(422, 366, 218, 16);
  outline(ctx, 2.5);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 7; i++) {
    ctx.beginPath();
    ctx.moveTo(422 + i * 31, 366);
    ctx.lineTo(422 + i * 31, 382);
    ctx.stroke();
  }
  ctx.fillStyle = '#54381f';
  for (const px of [440, 498, 556, 612]) ctx.fillRect(px, 382, 13, 52);
  ctx.strokeStyle = '#8a6238';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(422, 356);
  ctx.lineTo(640, 356);
  ctx.stroke();
  for (let i = 0; i < 7; i++) ctx.fillRect(430 + i * 32, 356, 5, 12);

  // Beda 5: bendera segitiga hijau <-> persegi kuning bintang
  drawFlag(ctx, 560, 262, variant === 0 ? '#2eab4f' : '#ffd91a');

  // Beda 7: jangkar <-> gulungan tali + pelampung
  if (variant === 0) drawAnchor(ctx, 475, 402);
  else drawRopeCoilBuoy(ctx, 475, 402);

  crateStack(ctx, 578, 366);
  ctx.fillStyle = '#7a4a22';
  ctx.beginPath();
  ctx.ellipse(620, 404, 18, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.strokeStyle = '#4e342e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(603, 392);
  ctx.lineTo(637, 392);
  ctx.moveTo(603, 414);
  ctx.lineTo(637, 414);
  ctx.stroke();

  // Jaring ikan + lampu dermaga
  ctx.strokeStyle = 'rgba(255,255,255,0.6)';
  ctx.lineWidth = 1.8;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(428 + i * 12, 386);
    ctx.lineTo(436 + i * 12, 424);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(428, 392 + i * 9);
    ctx.lineTo(466, 398 + i * 9);
    ctx.stroke();
  }
  ctx.strokeStyle = '#263238';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(618, 366);
  ctx.lineTo(618, 300);
  ctx.stroke();
  drawLantern(ctx, 618, 292, 13, '#ffd54f');

  // Papan ikan (beda 6)
  ctx.fillStyle = '#4e342e';
  ctx.fillRect(96, 420, 13, 46);
  ctx.fillRect(192, 420, 13, 46);
  ctx.fillStyle = '#fdf6e3';
  ctx.beginPath();
  ctx.roundRect(68, 346, 164, 84, 9);
  ctx.fill();
  outline(ctx, 3.5);
  fishIcon(ctx, 150, 366, 0.8, '#0d47a1');
  ctx.fillStyle = '#0d47a1';
  ctx.font = '900 26px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('IKAN', 150, 392);
  ctx.fillStyle = variant === 0 ? '#1fae4a' : '#b71c1c';
  ctx.fillText(variant === 0 ? 'SEGAR' : 'ASIN', 150, 418);

  // Orang dermaga + pemancing
  drawPerson(ctx, 268, 430, 0.88, '#ffb020', '#c98a5e', { hat: 'straw' });
  drawPerson(ctx, 512, 344, 0.72, '#26a69a', '#f2c79b', { hat: 'cap', hatColor: '#1565c0' });
  ctx.strokeStyle = '#4e342e';
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(524, 322);
  ctx.lineTo(566, 282);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(566, 282);
  ctx.lineTo(570, 322);
  ctx.stroke();

  // Beda 10 (v3): lumba-lumba melompat <-> penyu besar berenang
  if (variant === 0) drawDolphin(ctx, 365, 442);
  else drawTurtle(ctx, 365, 442);

  // Busa ombak depan
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (const [fx, fw] of [[30, 120], [250, 150], [470, 130]]) {
    ctx.beginPath();
    ctx.moveTo(fx, 462);
    ctx.quadraticCurveTo(fx + fw / 2, 450, fx + fw, 462);
    ctx.stroke();
  }
}

// ---------- Adegan 3: Pos Jalan Raya ----------

export function drawPosJalanRaya(ctx, variant) {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#0c123e');
  sky.addColorStop(0.6, '#1d2a63');
  sky.addColorStop(1, '#35457e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);
  drawStarField(ctx, 100, 230, 41);
  layeredCloud(ctx, 250, 40, 0.75, 'rgba(80,90,170,0.5)', 'rgba(45,55,120,0.45)');
  layeredCloud(ctx, 430, 120, 0.6, 'rgba(80,90,170,0.45)', 'rgba(45,55,120,0.4)');
  drawMoonCrescent(ctx, 95, 62, 26);

  // Beda 8 (v3): gagak besar terbang <-> kelelawar besar
  if (variant === 0) drawCrow(ctx, 58, 160);
  else drawBat(ctx, 58, 160);

  // Beda 1: bintang besar <-> planet cincin
  if (variant === 0) drawSparkleStar(ctx, 520, 70, 38, '#ffe082');
  else drawRingedPlanet(ctx, 520, 70, 30);

  ctx.fillStyle = '#232f5e';
  ctx.beginPath();
  ctx.moveTo(0, 296);
  ctx.quadraticCurveTo(170, 232, 340, 292);
  ctx.quadraticCurveTo(500, 238, 640, 296);
  ctx.lineTo(640, 480);
  ctx.lineTo(0, 480);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1a2449';
  ctx.beginPath();
  ctx.moveTo(0, 326);
  ctx.quadraticCurveTo(220, 282, 430, 322);
  ctx.quadraticCurveTo(550, 296, 640, 326);
  ctx.lineTo(640, 480);
  ctx.lineTo(0, 480);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd54f';
  for (let i = 0; i < 14; i++) {
    ctx.globalAlpha = 0.5 + pseudo(200 + i) * 0.5;
    ctx.beginPath();
    ctx.arc(20 + pseudo(210 + i * 3) * 600, 286 + pseudo(211 + i * 3) * 30, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  ctx.fillStyle = '#24351f';
  ctx.fillRect(0, 345, W, 135);
  grassTufts(ctx, 352, 472, 26, 55, '#3d6b34');
  flowerDots(ctx, 360, 470, 16, 77);

  ctx.fillStyle = '#4a4038';
  ctx.beginPath();
  ctx.moveTo(228, 480);
  ctx.lineTo(312, 350);
  ctx.lineTo(384, 350);
  ctx.lineTo(504, 480);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2.5);
  ctx.fillStyle = '#5d5248';
  for (let i = 0; i < 12; i++) {
    const t = pseudo(300 + i * 3);
    const ry = 362 + t * 108;
    const cxr = 348 + (ry - 350) * 0.12;
    ctx.beginPath();
    ctx.ellipse(cxr + (pseudo(301 + i * 3) - 0.5) * (60 + t * 120), ry, 12 + t * 10, 5 + t * 3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#f5e6b8';
  ctx.lineWidth = 6;
  ctx.setLineDash([22, 20]);
  ctx.beginPath();
  ctx.moveTo(362, 480);
  ctx.lineTo(348, 356);
  ctx.stroke();
  ctx.setLineDash([]);

  // Rumah pos detail + jendela (beda 2)
  groundShadow(ctx, 162, 362, 118, 10);
  ctx.fillStyle = '#e8dcc3';
  ctx.fillRect(68, 230, 188, 128);
  outline(ctx, 3);
  ctx.strokeStyle = 'rgba(120,90,50,0.35)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(68, 230 + i * 26);
    ctx.lineTo(256, 230 + i * 26);
    ctx.stroke();
  }
  roofTiles(ctx, 50, 234, 274, 234, 162, 176, '#8a3324', 'rgba(60,18,10,0.55)');
  ctx.fillStyle = '#6d4c2f';
  ctx.fillRect(214, 196, 18, 30);
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(223, 190);
  ctx.quadraticCurveTo(214, 176, 224, 162);
  ctx.stroke();
  ctx.fillStyle = '#5d3a1a';
  ctx.fillRect(206, 276, 38, 82);
  outline(ctx, 2.5);
  ctx.fillStyle = '#ffd54f';
  ctx.beginPath();
  ctx.arc(236, 318, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = variant === 0 ? '#ffd54f' : '#1d2431';
  ctx.beginPath();
  ctx.roundRect(126, 230, 68, 60, 5);
  ctx.fill();
  outline(ctx, 4);
  ctx.strokeStyle = '#5d3a1a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(160, 230);
  ctx.lineTo(160, 290);
  ctx.moveTo(126, 260);
  ctx.lineTo(194, 260);
  ctx.stroke();
  if (variant === 0) {
    glowDisc(ctx, 160, 260, 76, 'rgba(255,213,79,0.45)');
    ctx.fillStyle = '#26304a';
    ctx.beginPath();
    ctx.arc(178, 256, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(170, 264, 16, 22);
  } else {
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.beginPath();
    ctx.moveTo(132, 286);
    ctx.lineTo(156, 234);
    ctx.lineTo(168, 234);
    ctx.lineTo(144, 286);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#c62828';
  ctx.beginPath();
  ctx.roundRect(84, 302, 30, 42, 5);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 13px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('POS', 99, 324);
  drawSignBoard(ctx, 162, 208, 116, 32, 'POS', '#26304a', '#ffd54f', 22);

  // Beda 5: lampion pos kuning bulat <-> merah tinggi
  ctx.strokeStyle = '#2b2118';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(268, 356);
  ctx.lineTo(268, 124);
  ctx.lineTo(252, 124);
  ctx.stroke();
  drawLantern(ctx, 250, 152, 23, variant === 0 ? '#ffd91a' : '#e53935', variant === 0 ? 'round' : 'tall');

  // Beda 3: papan ANYER panah kanan <-> PANARUKAN panah kiri
  drawSignpost(ctx, 350, 225, variant === 0 ? 'ANYER' : 'PANARUKAN');

  // Beda 6: pohon rindang <-> pohon cemara
  if (variant === 0) drawBigTree(ctx, 565, 278);
  else drawPineTree(ctx, 565, 278);

  // Beda 4: karung surat <-> kotak surat merah
  drawHorseCart(ctx, 445, 348, variant === 0);
  // Beda 10 (v3): warung kopi beratap merah <-> pos ronda beratap biru berkentongan
  if (variant === 0) drawCoffeeStall(ctx, 548, 432);
  else drawGuardPost(ctx, 548, 432);
  drawPerson(ctx, 618, 448, 0.62, '#1565c0', '#c98a5e', { hat: 'cap', hatColor: '#ffd54f' });

  // Beda 7: pal KM 40 pita merah <-> 39 pita biru
  drawKmStone(ctx, 90, 402, variant === 0 ? '40' : '39');

  ctx.fillStyle = '#5d4a2f';
  for (let i = 0; i < 5; i++) ctx.fillRect(262 + i * 24, 372, 7, 32);
  ctx.fillRect(259, 380, 122, 6);
  for (let i = 0; i < 3; i++) ctx.fillRect(508 + i * 24, 398, 7, 30);
  ctx.fillRect(505, 406, 74, 6);

  drawPerson(ctx, 180, 430, 0.85, '#e53935', '#f2c79b', { bag: '#c9a86a' });

  // Beda 9 (v3): sepeda pos merah berkotak surat <-> gerobak dorong berkarung
  if (variant === 0) drawPostBike(ctx, 355, 435);
  else drawPushCart(ctx, 355, 435);
  drawBigTree(ctx, 4, 348);

  ctx.fillStyle = '#ffe082';
  for (let i = 0; i < 10; i++) {
    ctx.globalAlpha = 0.35 + pseudo(400 + i) * 0.6;
    ctx.beginPath();
    ctx.arc(pseudo(410 + i * 3) * W, 320 + pseudo(411 + i * 3) * 130, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

// ---------- Helper v3: objek swap besar ----------

function drawStarLantern(ctx, x, y, r, color) {
  ctx.save();
  glowDisc(ctx, x, y, r * 2.4, 'rgba(160,220,255,0.5)');
  ctx.strokeStyle = '#2b2118';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(x, y - r - 26);
  ctx.lineTo(x, y - r * 0.8);
  ctx.stroke();
  const body = ctx.createRadialGradient(x - r * 0.25, y - r * 0.25, r * 0.15, x, y, r * 1.2);
  body.addColorStop(0, '#ffffff');
  body.addColorStop(0.35, color);
  body.addColorStop(1, color);
  ctx.fillStyle = body;
  ctx.beginPath();
  for (let k = 0; k < 5; k++) {
    const aa = -Math.PI / 2 + (k * Math.PI * 2) / 5;
    const ab = aa + Math.PI / 5;
    ctx.lineTo(x + Math.cos(aa) * r, y + Math.sin(aa) * r);
    ctx.lineTo(x + Math.cos(ab) * r * 0.48, y + Math.sin(ab) * r * 0.48);
  }
  ctx.closePath();
  ctx.fill();
  outline(ctx, 3);
  ctx.fillStyle = '#fff59d';
  ctx.beginPath();
  ctx.arc(x, y, r * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e53935';
  ctx.lineWidth = 3;
  for (const dx of [-7, 0, 7]) {
    ctx.beginPath();
    ctx.moveTo(x + dx, y + r * 0.85);
    ctx.lineTo(x + dx, y + r * 0.85 + 14);
    ctx.stroke();
  }
  ctx.restore();
}

function drawIceCart(ctx, x, y) {
  ctx.save();
  groundShadow(ctx, x, y + 36, 58, 8);
  ctx.fillStyle = '#4fc3f7';
  ctx.beginPath();
  ctx.roundRect(x - 50, y - 18, 100, 48, 7);
  ctx.fill();
  outline(ctx, 3);
  ctx.fillStyle = '#e1f5fe';
  ctx.beginPath();
  ctx.roundRect(x - 42, y - 30, 84, 16, 5);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.fillStyle = '#ffffff';
  for (const dx of [-26, -6, 14, 30]) {
    ctx.beginPath();
    ctx.roundRect(x + dx, y - 42, 14, 13, 3);
    ctx.fill();
    outline(ctx, 1.5);
  }
  ctx.fillStyle = '#0d47a1';
  ctx.font = '900 26px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ES', x, y + 7);
  ctx.fillStyle = '#263238';
  for (const dx of [-32, 32]) {
    ctx.beginPath();
    ctx.arc(x + dx, y + 34, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#eceff1';
    ctx.beginPath();
    ctx.arc(x + dx, y + 34, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#263238';
  }
  ctx.restore();
}

function drawCornCart(ctx, x, y) {
  ctx.save();
  groundShadow(ctx, x, y + 36, 58, 8);
  ctx.fillStyle = '#ffb020';
  ctx.beginPath();
  ctx.roundRect(x - 50, y - 18, 100, 48, 7);
  ctx.fill();
  outline(ctx, 3);
  ctx.fillStyle = '#37474f';
  ctx.beginPath();
  ctx.roundRect(x - 44, y - 32, 88, 16, 5);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  for (const dx of [-24, 0, 24]) {
    ctx.beginPath();
    ctx.moveTo(x + dx, y - 38);
    ctx.quadraticCurveTo(x + dx - 6, y - 52, x + dx + 2, y - 64);
    ctx.stroke();
  }
  for (const dx of [-28, -9, 10, 29]) {
    ctx.fillStyle = '#ffd91a';
    ctx.beginPath();
    ctx.ellipse(x + dx, y - 26, 7, 12, 0.3, 0, Math.PI * 2);
    ctx.fill();
    outline(ctx, 1.5);
    ctx.fillStyle = '#2eab4f';
    ctx.beginPath();
    ctx.moveTo(x + dx - 5, y - 16);
    ctx.lineTo(x + dx + 5, y - 16);
    ctx.lineTo(x + dx, y - 8);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#b71c1c';
  ctx.font = '900 22px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('JAGUNG', x, y + 7);
  ctx.fillStyle = '#263238';
  for (const dx of [-32, 32]) {
    ctx.beginPath();
    ctx.arc(x + dx, y + 34, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#eceff1';
    ctx.beginPath();
    ctx.arc(x + dx, y + 34, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#263238';
  }
  ctx.restore();
}

function drawBicycle(ctx, x, y) {
  ctx.save();
  groundShadow(ctx, x, y + 38, 62, 8);
  ctx.strokeStyle = '#263238';
  ctx.lineWidth = 5;
  for (const dx of [-34, 34]) {
    ctx.beginPath();
    ctx.arc(x + dx, y + 18, 20, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 2;
    for (let k = 0; k < 3; k++) {
      const a = (k * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(x + dx - Math.cos(a) * 18, y + 18 - Math.sin(a) * 18);
      ctx.lineTo(x + dx + Math.cos(a) * 18, y + 18 + Math.sin(a) * 18);
      ctx.stroke();
    }
    ctx.lineWidth = 5;
  }
  ctx.strokeStyle = '#e53935';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 34, y + 18);
  ctx.lineTo(x - 8, y - 12);
  ctx.lineTo(x + 28, y - 8);
  ctx.lineTo(x + 34, y + 18);
  ctx.moveTo(x - 8, y - 12);
  ctx.lineTo(x + 2, y + 16);
  ctx.lineTo(x + 28, y - 8);
  ctx.stroke();
  ctx.strokeStyle = '#263238';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x - 16, y - 16);
  ctx.lineTo(x - 2, y - 16);
  ctx.moveTo(x + 28, y - 8);
  ctx.lineTo(x + 34, y - 20);
  ctx.lineTo(x + 44, y - 16);
  ctx.stroke();
  ctx.fillStyle = '#b07a3f';
  ctx.beginPath();
  ctx.roundRect(x + 36, y - 12, 24, 18, 3);
  ctx.fill();
  outline(ctx, 2);
  for (const [fx, fy, fc] of [[42, -14, '#ff5252'], [50, -17, '#ffd54f'], [56, -13, '#ea80fc']]) {
    ctx.fillStyle = fc;
    ctx.beginPath();
    ctx.arc(x + fx, y + fy, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawBecak(ctx, x, y) {
  ctx.save();
  groundShadow(ctx, x, y + 38, 62, 8);
  ctx.strokeStyle = '#263238';
  ctx.lineWidth = 5;
  for (const dx of [-38, 8, 44]) {
    ctx.beginPath();
    ctx.arc(x + dx, y + 20, dx === 8 ? 15 : 18, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#ffd91a';
  ctx.beginPath();
  ctx.roundRect(x - 58, y - 14, 62, 30, 6);
  ctx.fill();
  outline(ctx, 3);
  ctx.fillStyle = '#e53935';
  ctx.beginPath();
  ctx.roundRect(x - 52, y - 8, 50, 12, 4);
  ctx.fill();
  ctx.strokeStyle = '#8d4e1f';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x - 56, y - 14);
  ctx.quadraticCurveTo(x - 28, y - 46, x + 2, y - 14);
  ctx.stroke();
  ctx.fillStyle = '#00acc1';
  ctx.beginPath();
  ctx.moveTo(x - 56, y - 14);
  ctx.quadraticCurveTo(x - 28, y - 46, x + 2, y - 14);
  ctx.quadraticCurveTo(x - 28, y - 26, x - 56, y - 14);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2.5);
  ctx.strokeStyle = '#263238';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 4, y + 8);
  ctx.lineTo(x + 26, y - 14);
  ctx.lineTo(x + 44, y + 20);
  ctx.moveTo(x + 26, y - 14);
  ctx.lineTo(x + 40, y - 22);
  ctx.stroke();
  ctx.fillStyle = '#263238';
  ctx.fillRect(x + 18, y - 18, 18, 5);
  ctx.restore();
}

function drawFishKite(ctx, x, y) {
  ctx.save();
  glowDisc(ctx, x, y, 64, 'rgba(255,220,150,0.4)');
  ctx.fillStyle = '#00acc1';
  ctx.beginPath();
  ctx.ellipse(x, y, 42, 20, -0.15, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 3);
  ctx.fillStyle = '#ff8a65';
  ctx.beginPath();
  ctx.moveTo(x + 38, y - 4);
  ctx.lineTo(x + 64, y - 22);
  ctx.lineTo(x + 60, y + 2);
  ctx.lineTo(x + 64, y + 20);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2.5);
  ctx.fillStyle = '#ffd54f';
  ctx.beginPath();
  ctx.moveTo(x - 4, y - 16);
  ctx.lineTo(x + 12, y - 30);
  ctx.lineTo(x + 18, y - 12);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(x - 26, y - 4, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c1c26';
  ctx.beginPath();
  ctx.arc(x - 26, y - 4, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x - 6, y + 18);
  ctx.quadraticCurveTo(x - 20, y + 56, x - 4, y + 92);
  ctx.stroke();
  const cols = ['#ff5252', '#ffd54f', '#69f0ae'];
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = cols[i];
    ctx.beginPath();
    ctx.moveTo(x - 16 + i * 3, y + 40 + i * 20);
    ctx.lineTo(x + 2 + i * 3, y + 40 + i * 20);
    ctx.lineTo(x - 7 + i * 3, y + 52 + i * 20);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawRowboat(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 62, y + 34);
  ctx.quadraticCurveTo(x, y + 24, x + 62, y + 34);
  ctx.stroke();
  drawPerson(ctx, x + 6, y + 2, 0.58, '#ffb020', '#c98a5e', { hat: 'straw' });
  ctx.strokeStyle = '#8d4e1f';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(x + 18, y - 8);
  ctx.lineTo(x + 48, y + 24);
  ctx.stroke();
  ctx.fillStyle = '#2eab4f';
  ctx.beginPath();
  ctx.moveTo(x - 62, y + 8);
  ctx.lineTo(x + 62, y + 8);
  ctx.lineTo(x + 44, y + 30);
  ctx.lineTo(x - 44, y + 30);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 3);
  ctx.fillStyle = '#8a4d1f';
  ctx.fillRect(x - 62, y + 4, 124, 7);
  ctx.fillStyle = '#ffd54f';
  ctx.beginPath();
  ctx.arc(x - 34, y + 19, 5, 0, Math.PI * 2);
  ctx.arc(x + 30, y + 19, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawBuoy(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 58, y + 36);
  ctx.quadraticCurveTo(x, y + 26, x + 58, y + 36);
  ctx.stroke();
  drawSeagull(ctx, x + 4, y - 44, 1.15);
  ctx.fillStyle = '#e53935';
  ctx.beginPath();
  ctx.moveTo(x - 26, y - 30);
  ctx.lineTo(x + 26, y - 30);
  ctx.lineTo(x + 36, y + 26);
  ctx.lineTo(x - 36, y + 26);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 3);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x - 30, y - 8, 60, 13);
  ctx.fillStyle = '#ffd54f';
  ctx.beginPath();
  ctx.arc(x, y - 38, 9, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2);
  ctx.strokeStyle = '#37474f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, y - 30);
  ctx.lineTo(x, y - 38);
  ctx.stroke();
  ctx.restore();
}

function drawDolphin(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = '#4fc3f7';
  ctx.beginPath();
  ctx.moveTo(x - 58, y + 16);
  ctx.quadraticCurveTo(x - 20, y - 34, x + 34, y - 26);
  ctx.quadraticCurveTo(x + 62, y - 20, x + 66, y - 6);
  ctx.quadraticCurveTo(x + 40, y + 2, x + 8, y + 8);
  ctx.quadraticCurveTo(x - 30, y + 14, x - 58, y + 16);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 3);
  ctx.fillStyle = '#e1f5fe';
  ctx.beginPath();
  ctx.moveTo(x - 30, y + 8);
  ctx.quadraticCurveTo(x + 6, y - 6, x + 44, y - 4);
  ctx.quadraticCurveTo(x + 10, y + 8, x - 30, y + 8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#29b6f6';
  ctx.beginPath();
  ctx.moveTo(x - 56, y + 14);
  ctx.lineTo(x - 76, y - 2);
  ctx.lineTo(x - 70, y + 20);
  ctx.lineTo(x - 78, y + 30);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2.5);
  ctx.beginPath();
  ctx.moveTo(x - 2, y - 24);
  ctx.lineTo(x + 10, y - 40);
  ctx.lineTo(x + 18, y - 22);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2);
  ctx.fillStyle = '#1c1c26';
  ctx.beginPath();
  ctx.arc(x + 48, y - 12, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  for (const dx of [-52, -20, 14, 46]) {
    ctx.beginPath();
    ctx.moveTo(x + dx, y + 30);
    ctx.quadraticCurveTo(x + dx + 10, y + 20, x + dx + 20, y + 30);
    ctx.stroke();
  }
  ctx.restore();
}

function drawTurtle(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = '#66bb6a';
  ctx.beginPath();
  ctx.ellipse(x - 48, y + 14, 16, 8, 0.5, 0, Math.PI * 2);
  ctx.ellipse(x + 40, y + 16, 16, 8, -0.5, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2);
  const shell = ctx.createRadialGradient(x - 14, y - 14, 8, x, y, 58);
  shell.addColorStop(0, '#a5d6a7');
  shell.addColorStop(1, '#2e7d32');
  ctx.fillStyle = shell;
  ctx.beginPath();
  ctx.ellipse(x, y, 52, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 3);
  ctx.strokeStyle = 'rgba(20,60,25,0.6)';
  ctx.lineWidth = 2.5;
  for (const dx of [-26, 0, 26]) {
    ctx.beginPath();
    ctx.ellipse(x + dx, y - 4, 13, 17, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#81c784';
  ctx.beginPath();
  ctx.arc(x + 60, y - 6, 13, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.fillStyle = '#1c1c26';
  ctx.beginPath();
  ctx.arc(x + 64, y - 9, 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  for (const dx of [-46, -12, 24]) {
    ctx.beginPath();
    ctx.moveTo(x + dx, y + 32);
    ctx.quadraticCurveTo(x + dx + 10, y + 23, x + dx + 20, y + 32);
    ctx.stroke();
  }
  ctx.restore();
}

function drawCrow(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = '#263238';
  ctx.beginPath();
  ctx.ellipse(x, y + 6, 30, 17, -0.2, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.beginPath();
  ctx.arc(x + 28, y - 6, 12, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2);
  ctx.fillStyle = '#ffb020';
  ctx.beginPath();
  ctx.moveTo(x + 38, y - 8);
  ctx.lineTo(x + 56, y - 3);
  ctx.lineTo(x + 38, y + 1);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#37474f';
  ctx.beginPath();
  ctx.moveTo(x - 6, y - 4);
  ctx.quadraticCurveTo(x - 22, y - 38, x - 52, y - 42);
  ctx.quadraticCurveTo(x - 34, y - 14, x - 26, y + 2);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2.5);
  ctx.beginPath();
  ctx.moveTo(x - 26, y + 12);
  ctx.lineTo(x - 54, y + 26);
  ctx.lineTo(x - 24, y + 22);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(x + 31, y - 8, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawBat(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = '#5e35b1';
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x + s * 8, y - 4);
    ctx.quadraticCurveTo(x + s * 34, y - 26, x + s * 58, y - 18);
    ctx.quadraticCurveTo(x + s * 48, y - 6, x + s * 52, y + 4);
    ctx.quadraticCurveTo(x + s * 38, y + 0, x + s * 36, y + 12);
    ctx.quadraticCurveTo(x + s * 22, y + 6, x + s * 10, y + 10);
    ctx.closePath();
    ctx.fill();
    outline(ctx, 2.5);
  }
  ctx.fillStyle = '#4527a0';
  ctx.beginPath();
  ctx.ellipse(x, y + 4, 15, 19, 0, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.beginPath();
  ctx.moveTo(x - 11, y - 12);
  ctx.lineTo(x - 14, y - 26);
  ctx.lineTo(x - 3, y - 16);
  ctx.moveTo(x + 11, y - 12);
  ctx.lineTo(x + 14, y - 26);
  ctx.lineTo(x + 3, y - 16);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd54f';
  ctx.beginPath();
  ctx.arc(x - 5, y - 4, 3, 0, Math.PI * 2);
  ctx.arc(x + 5, y - 4, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(x - 5, y + 6);
  ctx.lineTo(x - 2, y + 6);
  ctx.lineTo(x - 3.5, y + 11);
  ctx.moveTo(x + 2, y + 6);
  ctx.lineTo(x + 5, y + 6);
  ctx.lineTo(x + 3.5, y + 11);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawPostBike(ctx, x, y) {
  ctx.save();
  groundShadow(ctx, x, y + 36, 60, 8);
  ctx.strokeStyle = '#263238';
  ctx.lineWidth = 5;
  for (const dx of [-32, 32]) {
    ctx.beginPath();
    ctx.arc(x + dx, y + 16, 19, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = '#c62828';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 32, y + 16);
  ctx.lineTo(x - 6, y - 10);
  ctx.lineTo(x + 26, y - 6);
  ctx.lineTo(x + 32, y + 16);
  ctx.moveTo(x - 6, y - 10);
  ctx.lineTo(x + 2, y + 14);
  ctx.stroke();
  ctx.fillStyle = '#c62828';
  ctx.beginPath();
  ctx.roundRect(x - 58, y - 26, 34, 28, 4);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 13px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('POS', x - 41, y - 12);
  ctx.fillStyle = '#c9a86a';
  ctx.beginPath();
  ctx.ellipse(x + 44, y - 8, 14, 17, 0.2, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2);
  ctx.strokeStyle = '#263238';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x - 14, y - 14);
  ctx.lineTo(x - 1, y - 14);
  ctx.moveTo(x + 26, y - 6);
  ctx.lineTo(x + 33, y - 18);
  ctx.stroke();
  ctx.restore();
}

function drawPushCart(ctx, x, y) {
  ctx.save();
  groundShadow(ctx, x, y + 36, 60, 8);
  ctx.fillStyle = '#8a4d1f';
  ctx.beginPath();
  ctx.roundRect(x - 52, y - 6, 104, 26, 5);
  ctx.fill();
  outline(ctx, 3);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 2;
  for (const dx of [-26, 0, 26]) {
    ctx.beginPath();
    ctx.moveTo(x + dx, y - 6);
    ctx.lineTo(x + dx, y + 20);
    ctx.stroke();
  }
  ctx.fillStyle = '#c9a86a';
  for (const [dx, dy] of [[-30, -20], [2, -24], [32, -18]]) {
    ctx.beginPath();
    ctx.ellipse(x + dx, y + dy, 19, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    outline(ctx, 2);
    ctx.strokeStyle = '#8d6e3f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + dx - 8, y + dy - 12);
    ctx.lineTo(x + dx + 8, y + dy - 12);
    ctx.stroke();
  }
  ctx.fillStyle = '#37474f';
  for (const dx of [-34, 34]) {
    ctx.beginPath();
    ctx.arc(x + dx, y + 26, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#eceff1';
    ctx.beginPath();
    ctx.arc(x + dx, y + 26, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#37474f';
  }
  ctx.strokeStyle = '#5d3a1a';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 52, y + 4);
  ctx.lineTo(x + 74, y - 10);
  ctx.stroke();
  ctx.restore();
}

function drawCoffeeStall(ctx, x, y) {
  ctx.save();
  groundShadow(ctx, x, y + 36, 62, 8);
  ctx.fillStyle = '#6d4c2f';
  ctx.fillRect(x - 52, y - 8, 104, 42);
  outline(ctx, 2.5);
  roofTiles(ctx, x - 62, y - 6, x + 62, y - 6, x, y - 44, '#c62828', 'rgba(90,10,10,0.55)');
  ctx.fillStyle = '#ffe9a8';
  ctx.fillRect(x - 40, y + 2, 80, 20);
  outline(ctx, 2);
  drawPerson(ctx, x - 18, y + 10, 0.42, '#ffb020', '#c98a5e', { hat: 'cap', hatColor: '#1565c0' });
  ctx.fillStyle = '#37474f';
  ctx.beginPath();
  ctx.ellipse(x + 24, y + 16, 11, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2);
  ctx.strokeStyle = '#37474f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 33, y + 12);
  ctx.lineTo(x + 42, y + 8);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.6)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x + 22, y + 2);
  ctx.quadraticCurveTo(x + 18, y - 6, x + 23, y - 12);
  ctx.stroke();
  drawSignBoard(ctx, x, y + 30, 96, 30, 'KOPI', '#fff3c4', '#6d3b16', 20);
  ctx.restore();
}

function drawGuardPost(ctx, x, y) {
  ctx.save();
  groundShadow(ctx, x, y + 36, 62, 8);
  ctx.fillStyle = '#54401f';
  ctx.fillRect(x - 52, y - 8, 104, 42);
  outline(ctx, 2.5);
  roofTiles(ctx, x - 62, y - 6, x + 62, y - 6, x, y - 44, '#1565c0', 'rgba(8,40,90,0.55)');
  ctx.fillStyle = '#ffe9a8';
  ctx.fillRect(x - 40, y + 2, 80, 20);
  outline(ctx, 2);
  drawPerson(ctx, x - 18, y + 10, 0.42, '#2eab4f', '#f2c79b', { hat: 'cap', hatColor: '#ffd54f' });
  ctx.fillStyle = '#8d4e1f';
  ctx.beginPath();
  ctx.roundRect(x + 18, y - 2, 12, 26, 5);
  ctx.fill();
  outline(ctx, 2);
  ctx.strokeStyle = '#5d3a1a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 24, y - 2);
  ctx.lineTo(x + 24, y - 8);
  ctx.stroke();
  drawSignBoard(ctx, x, y + 30, 96, 30, 'RONDA', '#26304a', '#ffd54f', 18);
  ctx.restore();
}

function drawMorningSun(ctx, x, y, variant) {
  if (variant === 0) {
    glowDisc(ctx, x, y, 130, 'rgba(255,230,140,0.8)');
    ctx.strokeStyle = 'rgba(255,180,40,0.9)';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.3;
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(a) * 52, y + Math.sin(a) * 52);
      ctx.lineTo(x + Math.cos(a) * 68, y + Math.sin(a) * 68);
      ctx.stroke();
    }
    const body = ctx.createRadialGradient(x - 12, y - 12, 6, x, y, 44);
    body.addColorStop(0, '#fffde7');
    body.addColorStop(1, '#ffb020');
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.arc(x, y, 44, 0, Math.PI * 2);
    ctx.fill();
    outline(ctx, 2.5);
  } else {
    glowDisc(ctx, x, y, 70, 'rgba(255,230,140,0.55)');
    const body = ctx.createRadialGradient(x - 6, y - 6, 4, x, y, 22);
    body.addColorStop(0, '#fffde7');
    body.addColorStop(1, '#ffb020');
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
    outline(ctx, 2.5);
    layeredCloud(ctx, x + 4, y + 16, 0.95, 'rgba(255,255,255,0.97)', 'rgba(180,190,210,0.85)');
  }
}

function drawTeaBush(ctx, x, y, s, mode) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  groundShadow(ctx, 0, 26, 52, 7);
  ctx.fillStyle = '#5d3a1a';
  ctx.fillRect(-5, 8, 10, 18);
  const blobs = [[-34, 6, 26], [0, -10, 32], [34, 6, 26], [-16, 12, 24], [18, 12, 24]];
  for (const [bx, by, br] of blobs) {
    const g = ctx.createRadialGradient(bx - 8, by - 8, 4, bx, by, br);
    g.addColorStop(0, '#7ed957');
    g.addColorStop(1, '#2e8b3a');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();
    outline(ctx, 2);
  }
  if (mode === 'flower') {
    for (let i = 0; i < 12; i++) {
      const fx = -44 + pseudo(700 + i * 3) * 88;
      const fy = -24 + pseudo(701 + i * 3) * 44;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(fx, fy, 6, 0, Math.PI * 2);
      ctx.fill();
      outline(ctx, 1.2);
      ctx.fillStyle = '#ffd54f';
      ctx.beginPath();
      ctx.arc(fx, fy, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (mode === 'fruit') {
    for (let i = 0; i < 7; i++) {
      const fx = -38 + pseudo(730 + i * 3) * 76;
      const fy = -20 + pseudo(731 + i * 3) * 40;
      ctx.fillStyle = '#e53935';
      for (const [ox, oy] of [[0, 0], [8, 4], [-7, 5]]) {
        ctx.beginPath();
        ctx.arc(fx + ox, fy + oy, 6.5, 0, Math.PI * 2);
        ctx.fill();
        outline(ctx, 1.2);
      }
    }
  }
  ctx.restore();
}

function drawStork(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(x, y + 4, 34, 13, -0.12, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.beginPath();
  ctx.moveTo(x - 4, y - 4);
  ctx.quadraticCurveTo(x - 26, y - 36, x - 58, y - 38);
  ctx.quadraticCurveTo(x - 40, y - 12, x - 30, y + 2);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2.5);
  ctx.beginPath();
  ctx.moveTo(x + 6, y - 6);
  ctx.quadraticCurveTo(x + 26, y - 34, x + 54, y - 30);
  ctx.quadraticCurveTo(x + 36, y - 10, x + 26, y + 2);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2.5);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 28, y - 2);
  ctx.quadraticCurveTo(x + 44, y - 12, x + 52, y - 8);
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(x + 54, y - 8, 8, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2);
  ctx.fillStyle = '#ff8f00';
  ctx.beginPath();
  ctx.moveTo(x + 60, y - 10);
  ctx.lineTo(x + 82, y - 4);
  ctx.lineTo(x + 60, y - 2);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#ff8f00';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(x - 28, y + 10);
  ctx.lineTo(x - 48, y + 18);
  ctx.stroke();
  ctx.restore();
}

function drawButterfly(ctx, x, y) {
  ctx.save();
  glowDisc(ctx, x, y, 60, 'rgba(255,200,120,0.4)');
  for (const s of [-1, 1]) {
    ctx.fillStyle = '#ff8f00';
    ctx.beginPath();
    ctx.ellipse(x + s * 26, y - 14, 26, 17, s * -0.5, 0, Math.PI * 2);
    ctx.fill();
    outline(ctx, 2.5);
    ctx.fillStyle = '#ffb74d';
    ctx.beginPath();
    ctx.ellipse(x + s * 20, y + 14, 19, 13, s * 0.4, 0, Math.PI * 2);
    ctx.fill();
    outline(ctx, 2.5);
    ctx.fillStyle = '#5e35b1';
    ctx.beginPath();
    ctx.arc(x + s * 30, y - 16, 6, 0, Math.PI * 2);
    ctx.arc(x + s * 18, y + 12, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#4e342e';
  ctx.beginPath();
  ctx.ellipse(x, y, 6, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2);
  ctx.beginPath();
  ctx.arc(x, y - 24, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#4e342e';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 3, y - 29);
  ctx.quadraticCurveTo(x - 14, y - 42, x - 20, y - 40);
  ctx.moveTo(x + 3, y - 29);
  ctx.quadraticCurveTo(x + 14, y - 42, x + 20, y - 40);
  ctx.stroke();
  ctx.restore();
}

function drawDuck(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(x, y + 6, 30, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.beginPath();
  ctx.moveTo(x - 28, y + 2);
  ctx.lineTo(x - 42, y - 8);
  ctx.lineTo(x - 26, y + 10);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2);
  ctx.beginPath();
  ctx.arc(x + 24, y - 12, 12, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.fillStyle = '#ff8f00';
  ctx.beginPath();
  ctx.ellipse(x + 38, y - 9, 9, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 1.5);
  ctx.fillStyle = '#1c1c26';
  ctx.beginPath();
  ctx.arc(x + 27, y - 14, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(180,190,210,0.9)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(x - 2, y + 4, 16, 9, 0, Math.PI * 0.1, Math.PI * 0.9);
  ctx.stroke();
  ctx.restore();
}

function drawSwan(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = '#263238';
  ctx.beginPath();
  ctx.ellipse(x, y + 8, 31, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.strokeStyle = '#263238';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 22, y + 2);
  ctx.quadraticCurveTo(x + 38, y - 14, x + 28, y - 26);
  ctx.stroke();
  ctx.fillStyle = '#263238';
  ctx.beginPath();
  ctx.arc(x + 28, y - 28, 9, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2);
  ctx.fillStyle = '#e53935';
  ctx.beginPath();
  ctx.moveTo(x + 35, y - 30);
  ctx.lineTo(x + 48, y - 25);
  ctx.lineTo(x + 35, y - 22);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#37474f';
  ctx.beginPath();
  ctx.ellipse(x - 4, y + 4, 17, 9, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawSemaphore(ctx, x, y, variant) {
  ctx.save();
  groundShadow(ctx, x, y + 150, 34, 7);
  ctx.strokeStyle = '#37474f';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y + 148);
  ctx.lineTo(x, y - 34);
  ctx.stroke();
  ctx.fillStyle = '#eceff1';
  ctx.beginPath();
  ctx.roundRect(x - 14, y - 52, 28, 40, 5);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.fillStyle = variant === 0 ? '#263238' : '#ff5252';
  ctx.beginPath();
  ctx.arc(x, y - 40, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = variant === 0 ? '#39ff6a' : '#263238';
  ctx.beginPath();
  ctx.arc(x, y - 22, 7, 0, Math.PI * 2);
  ctx.fill();
  if (variant === 0) glowDisc(ctx, x, y - 22, 30, 'rgba(80,255,140,0.55)');
  else glowDisc(ctx, x, y - 40, 30, 'rgba(255,90,90,0.55)');
  ctx.save();
  ctx.translate(x, y - 6);
  ctx.rotate(variant === 0 ? -0.7 : 0.05);
  ctx.fillStyle = '#e53935';
  ctx.beginPath();
  ctx.roundRect(0, -8, 58, 16, 4);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(38, -8, 12, 16);
  ctx.restore();
  ctx.fillStyle = '#ffd54f';
  ctx.beginPath();
  ctx.arc(x, y - 6, 7, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2);
  ctx.restore();
}

function drawStationClock(ctx, x, y, variant) {
  ctx.save();
  if (variant === 0) {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(x, y, 34, 0, Math.PI * 2);
    ctx.fill();
    outline(ctx, 4);
    ctx.fillStyle = '#263238';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(x + Math.cos(a) * 27, y + Math.sin(a) * 27, i % 3 === 0 ? 3 : 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = '#263238';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 13, y + 15);
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - 24);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#ffd91a';
    ctx.beginPath();
    ctx.roundRect(x - 31, y - 31, 62, 62, 8);
    ctx.fill();
    outline(ctx, 4);
    ctx.fillStyle = '#263238';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(x + Math.cos(a) * 23, y + Math.sin(a) * 23, i % 3 === 0 ? 3 : 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = '#b71c1c';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 12, y + 16);
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - 20);
    ctx.stroke();
  }
  ctx.fillStyle = '#263238';
  ctx.beginPath();
  ctx.arc(x, y, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawDog(ctx, x, y) {
  ctx.save();
  groundShadow(ctx, x, y + 26, 36, 7);
  ctx.fillStyle = '#c98a5e';
  ctx.beginPath();
  ctx.ellipse(x, y + 8, 26, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.ellipse(x + 4, y + 14, 14, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c98a5e';
  ctx.beginPath();
  ctx.arc(x + 16, y - 16, 15, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.fillStyle = '#8d5a2b';
  ctx.beginPath();
  ctx.ellipse(x + 6, y - 22, 6, 12, 0.4, 0, Math.PI * 2);
  ctx.ellipse(x + 27, y - 22, 6, 12, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.ellipse(x + 22, y - 10, 9, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c1c26';
  ctx.beginPath();
  ctx.arc(x + 29, y - 12, 3.2, 0, Math.PI * 2);
  ctx.arc(x + 13, y - 18, 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c98a5e';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 24, y + 12);
  ctx.quadraticCurveTo(x - 42, y + 6, x - 40, y - 12);
  ctx.stroke();
  ctx.fillStyle = '#e53935';
  ctx.fillRect(x + 6, y - 6, 20, 6);
  ctx.restore();
}

function drawDrinkTray(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = '#8a4d1f';
  ctx.beginPath();
  ctx.roundRect(x - 34, y, 68, 8, 3);
  ctx.fill();
  outline(ctx, 2);
  const cols = ['#ff5252', '#4fc3f7', '#ffd54f', '#69f0ae'];
  for (let i = 0; i < 4; i++) {
    const bx = x - 24 + i * 16;
    ctx.fillStyle = cols[i];
    ctx.beginPath();
    ctx.roundRect(bx - 5, y - 22, 10, 22, 3);
    ctx.fill();
    outline(ctx, 1.5);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(bx - 5, y - 14, 10, 5);
  }
  ctx.restore();
}

function drawFruitBasket(ctx, x, y) {
  ctx.save();
  groundShadow(ctx, x, y + 24, 40, 6);
  ctx.fillStyle = '#b07a3f';
  ctx.beginPath();
  ctx.moveTo(x - 34, y - 4);
  ctx.lineTo(x + 34, y - 4);
  ctx.lineTo(x + 26, y + 22);
  ctx.lineTo(x - 26, y + 22);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2.5);
  ctx.strokeStyle = 'rgba(90,55,20,0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 30, y + 6);
  ctx.lineTo(x + 30, y + 6);
  ctx.moveTo(x - 28, y + 14);
  ctx.lineTo(x + 28, y + 14);
  ctx.stroke();
  const fruits = [[-20, -10, '#ff8f00'], [-4, -15, '#e53935'], [12, -11, '#ff8f00'], [24, -7, '#ffd54f'], [-12, -6, '#ffd54f'], [4, -7, '#ff8f00']];
  for (const [fx, fy, fc] of fruits) {
    ctx.fillStyle = fc;
    ctx.beginPath();
    ctx.arc(x + fx, y + fy, 9, 0, Math.PI * 2);
    ctx.fill();
    outline(ctx, 1.5);
  }
  ctx.restore();
}

function drawCanoe(ctx, x, y, w, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - w / 2, y);
  ctx.quadraticCurveTo(x - w / 2 + 6, y + 22, x - w / 4, y + 26);
  ctx.lineTo(x + w / 4, y + 26);
  ctx.quadraticCurveTo(x + w / 2 - 6, y + 22, x + w / 2, y);
  ctx.quadraticCurveTo(x, y + 10, x - w / 2, y);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 3);
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.fillRect(x - w / 2 + 10, y + 8, w - 20, 5);
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - w / 2 - 8, y + 30);
  ctx.quadraticCurveTo(x, y + 22, x + w / 2 + 8, y + 30);
  ctx.stroke();
  ctx.restore();
}

function drawFruitPile(ctx, x, y) {
  ctx.save();
  const rows = [[-38, 8], [-13, 10], [12, 9], [36, 7], [-26, -8], [0, -10], [24, -7], [-12, -24], [10, -23], [0, -36]];
  for (const [dx, dy] of rows) {
    const g = ctx.createRadialGradient(x + dx - 4, y + dy - 4, 3, x + dx, y + dy, 15);
    g.addColorStop(0, '#ffe0b2');
    g.addColorStop(1, '#f57c00');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x + dx, y + dy, 14, 0, Math.PI * 2);
    ctx.fill();
    outline(ctx, 2);
  }
  ctx.fillStyle = '#2eab4f';
  for (const [dx, dy] of [[-14, -34], [8, -46], [22, -18]]) {
    ctx.beginPath();
    ctx.ellipse(x + dx, y + dy, 9, 4.5, 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawVegPile(ctx, x, y) {
  ctx.save();
  for (const [dx, dy] of [[-34, 4], [-8, 8], [18, 5], [-20, -14], [6, -12]]) {
    ctx.fillStyle = '#66bb6a';
    ctx.beginPath();
    ctx.arc(x + dx, y + dy, 15, 0, Math.PI * 2);
    ctx.fill();
    outline(ctx, 2);
    ctx.strokeStyle = 'rgba(27,94,32,0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x + dx, y + dy, 9, Math.PI * 0.2, Math.PI * 1.4);
    ctx.stroke();
  }
  for (const [dx, dy] of [[34, 8], [24, -16], [-2, -28]]) {
    ctx.fillStyle = '#ffb020';
    ctx.beginPath();
    ctx.ellipse(x + dx, y + dy, 16, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    outline(ctx, 2);
    ctx.strokeStyle = 'rgba(160,90,0,0.6)';
    ctx.lineWidth = 2;
    for (const ox of [-8, 0, 8]) {
      ctx.beginPath();
      ctx.ellipse(x + dx + ox, y + dy, 4, 11, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = '#2e7d32';
    ctx.fillRect(x + dx - 2.5, y + dy - 16, 5, 6);
  }
  ctx.restore();
}

function drawBoatUmbrella(ctx, x, y, variant) {
  ctx.save();
  ctx.strokeStyle = '#4e342e';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y + 28);
  ctx.lineTo(x, y + 96);
  ctx.stroke();
  const cols = variant === 0 ? ['#e53935', '#ffffff'] : ['#00acc1', '#ffd54f'];
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = cols[i % cols.length];
    ctx.beginPath();
    ctx.moveTo(x, y - 8);
    ctx.arc(x, y + 28, 80, Math.PI + (i * Math.PI) / 8, Math.PI + ((i + 1) * Math.PI) / 8);
    ctx.closePath();
    ctx.fill();
    outline(ctx, 2);
  }
  if (variant === 1) {
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.arc(x - 56 + i * 22, y + 16 - Math.sin((i / 5) * Math.PI) * 12, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.fillStyle = '#ffd54f';
  ctx.beginPath();
  ctx.arc(x, y - 10, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawBirdCage(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = '#5d3a1a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, y - 44);
  ctx.lineTo(x, y - 32);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,243,196,0.35)';
  ctx.beginPath();
  ctx.roundRect(x - 26, y - 32, 52, 62, 8);
  ctx.fill();
  outline(ctx, 3);
  ctx.strokeStyle = '#5d3a1a';
  ctx.lineWidth = 2.2;
  for (const dx of [-17, -8, 0, 8, 17]) {
    ctx.beginPath();
    ctx.moveTo(x + dx, y - 32);
    ctx.lineTo(x + dx, y + 30);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(x - 26, y - 6);
  ctx.lineTo(x + 26, y - 6);
  ctx.stroke();
  ctx.fillStyle = '#4fc3f7';
  ctx.beginPath();
  ctx.ellipse(x - 2, y + 4, 12, 9, -0.2, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 1.8);
  ctx.beginPath();
  ctx.arc(x + 9, y - 3, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ff8f00';
  ctx.beginPath();
  ctx.moveTo(x + 15, y - 4);
  ctx.lineTo(x + 22, y - 1);
  ctx.lineTo(x + 15, y + 1);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#5d3a1a';
  ctx.fillRect(x - 28, y + 30, 56, 6);
  ctx.restore();
}

function drawBasketStack(ctx, x, y) {
  ctx.save();
  const layers = [[0, 16, 56], [2, -6, 48], [-2, -26, 40]];
  for (const [dx, dy, w] of layers) {
    ctx.fillStyle = '#c9a86a';
    ctx.beginPath();
    ctx.moveTo(x + dx - w / 2, y + dy);
    ctx.lineTo(x + dx + w / 2, y + dy);
    ctx.lineTo(x + dx + w / 2 - 7, y + dy + 20);
    ctx.lineTo(x + dx - w / 2 + 7, y + dy + 20);
    ctx.closePath();
    ctx.fill();
    outline(ctx, 2.5);
    ctx.strokeStyle = 'rgba(110,75,30,0.65)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + dx - w / 2 + 3, y + dy + 8);
    ctx.lineTo(x + dx + w / 2 - 3, y + dy + 8);
    ctx.moveTo(x + dx - w / 2 + 5, y + dy + 15);
    ctx.lineTo(x + dx + w / 2 - 5, y + dy + 15);
    ctx.stroke();
  }
  ctx.restore();
}

function drawPalmTree(ctx, x, y) {
  ctx.save();
  groundShadow(ctx, x, y + 66, 40, 8);
  ctx.strokeStyle = '#8d5a2b';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y + 64);
  ctx.quadraticCurveTo(x + 6, y + 10, x - 8, y - 34);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(90,55,20,0.6)';
  ctx.lineWidth = 2.5;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(x - 4 + i, y + 44 - i * 18);
    ctx.lineTo(x + 6 - i, y + 40 - i * 18);
    ctx.stroke();
  }
  ctx.strokeStyle = '#2eab4f';
  ctx.lineWidth = 7;
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI * 0.95 + (i / 6) * Math.PI * 0.95;
    ctx.beginPath();
    ctx.moveTo(x - 8, y - 34);
    ctx.quadraticCurveTo(x - 8 + Math.cos(a) * 34, y - 34 + Math.sin(a) * 30 - 8, x - 8 + Math.cos(a) * 58, y - 34 + Math.sin(a) * 44 + 14);
    ctx.stroke();
  }
  ctx.fillStyle = '#6d4c2f';
  for (const [dx, dy] of [[-16, -28], [-2, -24], [-10, -18]]) {
    ctx.beginPath();
    ctx.arc(x + dx, y + dy, 7, 0, Math.PI * 2);
    ctx.fill();
    outline(ctx, 1.8);
  }
  ctx.restore();
}

// ---------- Adegan 4: Kebun Teh Pagi ----------

export function drawKebunTehPagi(ctx, variant) {
  const sky = ctx.createLinearGradient(0, 0, 0, 260);
  sky.addColorStop(0, '#8fd0ff');
  sky.addColorStop(0.6, '#cdeffd');
  sky.addColorStop(1, '#fff3c4');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Beda 1: matahari besar berpendar <-> kecil tertutup awan
  drawMorningSun(ctx, 110, 80, variant);

  layeredCloud(ctx, 268, 56, 0.8, 'rgba(255,255,255,0.95)', 'rgba(190,205,230,0.8)');
  layeredCloud(ctx, 560, 146, 0.6, 'rgba(255,255,255,0.9)', 'rgba(190,205,230,0.75)');
  layeredCloud(ctx, 400, 34, 0.55, 'rgba(255,255,255,0.85)', 'rgba(190,205,230,0.7)');

  // Beda 2: bangau putih besar <-> kupu-kupu raksasa oranye
  if (variant === 0) drawStork(ctx, 470, 80);
  else drawButterfly(ctx, 470, 80);

  // Gunung latar berasap (latar, sama di kedua gambar)
  ctx.fillStyle = '#6a9a7d';
  ctx.beginPath();
  ctx.moveTo(150, 232);
  ctx.lineTo(320, 120);
  ctx.lineTo(490, 232);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2.5);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(292, 146);
  ctx.lineTo(320, 120);
  ctx.lineTo(348, 146);
  ctx.quadraticCurveTo(320, 158, 292, 146);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (const [sx, sy, sr] of [[326, 106, 13], [340, 92, 17], [358, 76, 21]]) {
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Bukit teh berlapis dengan barisan semak
  const hill = (y0, color, rowColor, seed) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, y0 + 26);
    ctx.quadraticCurveTo(170, y0 - 16, 340, y0 + 18);
    ctx.quadraticCurveTo(500, y0 - 10, 640, y0 + 24);
    ctx.lineTo(640, 480);
    ctx.lineTo(0, 480);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = rowColor;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    for (let r = 0; r < 3; r++) {
      ctx.beginPath();
      ctx.moveTo(-10, y0 + 30 + r * 20);
      ctx.quadraticCurveTo(320, y0 + 6 + r * 20, 650, y0 + 32 + r * 20);
      ctx.stroke();
    }
    for (let i = 0; i < 9; i++) {
      const bx = 30 + pseudo(seed + i * 3) * 580;
      const by = y0 + 34 + pseudo(seed + i * 3 + 1) * 44;
      drawTeaBush(ctx, bx, by, 0.42, 'plain');
    }
  };
  hill(212, '#7fb069', 'rgba(46,120,50,0.55)', 810);
  hill(288, '#5da85f', 'rgba(35,105,42,0.55)', 860);

  const ground = ctx.createLinearGradient(0, 368, 0, 480);
  ground.addColorStop(0, '#57a75a');
  ground.addColorStop(1, '#3d8a44');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 368, W, 112);
  ctx.fillStyle = '#d9c08a';
  ctx.beginPath();
  ctx.moveTo(292, 480);
  ctx.lineTo(322, 372);
  ctx.lineTo(372, 372);
  ctx.lineTo(428, 480);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2);

  // Beda 10: pohon rindang <-> pohon cemara
  if (variant === 0) drawBigTree(ctx, 590, 222);
  else drawPineTree(ctx, 590, 222);

  // Pondok teh kiri + atap (beda 3)
  groundShadow(ctx, 95, 364, 66, 8);
  ctx.fillStyle = '#f3e5c3';
  ctx.fillRect(45, 296, 100, 64);
  outline(ctx, 3);
  ctx.fillStyle = '#5d3a1a';
  ctx.fillRect(84, 318, 24, 42);
  outline(ctx, 2);
  ctx.fillStyle = '#ffe9a8';
  ctx.fillRect(54, 308, 22, 18);
  ctx.fillRect(114, 308, 22, 18);
  outline(ctx, 2);
  if (variant === 0) {
    roofTiles(ctx, 33, 298, 157, 298, 95, 256, '#c62828', 'rgba(90,10,10,0.55)');
  } else {
    ctx.fillStyle = '#f7c948';
    ctx.beginPath();
    ctx.moveTo(33, 300);
    ctx.lineTo(95, 254);
    ctx.lineTo(157, 300);
    ctx.closePath();
    ctx.fill();
    outline(ctx, 3);
    ctx.strokeStyle = 'rgba(160,110,10,0.7)';
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(52 + i * 16, 292 - Math.abs(i - 2.5) * 6);
      ctx.lineTo(56 + i * 16, 300);
      ctx.stroke();
    }
  }
  drawPerson(ctx, 128, 348, 0.5, '#26a69a', '#f2c79b', { hat: 'straw' });

  // Beda 4: papan TEH hijau berdaun <-> papan KOPI cokelat bercangkir
  ctx.fillStyle = '#5d3a1a';
  ctx.fillRect(452, 332, 12, 52);
  ctx.fillRect(576, 332, 12, 52);
  groundShadow(ctx, 520, 386, 92, 8);
  ctx.fillStyle = variant === 0 ? '#1b7a43' : '#6d3b16';
  ctx.beginPath();
  ctx.roundRect(432, 262, 176, 76, 10);
  ctx.fill();
  outline(ctx, 3.5);
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 34px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(variant === 0 ? 'TEH' : 'KOPI', 520, 312);
  if (variant === 0) {
    ctx.fillStyle = '#a5d6a7';
    ctx.beginPath();
    ctx.ellipse(520, 282, 17, 9, -0.5, 0, Math.PI * 2);
    ctx.fill();
    outline(ctx, 2);
    ctx.strokeStyle = '#1b7a43';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(506, 288);
    ctx.lineTo(534, 276);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(506, 272, 26, 16, 3);
    ctx.fill();
    outline(ctx, 2);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(536, 280, 6, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.8)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(513, 268);
    ctx.quadraticCurveTo(510, 261, 514, 255);
    ctx.stroke();
  }

  // Pemetik latar di bukit tengah
  drawPerson(ctx, 252, 330, 0.55, '#ffb020', '#c98a5e', { hat: 'straw' });
  drawPerson(ctx, 382, 312, 0.5, '#5c6bc0', '#f2c79b', { hat: 'straw' });
  drawPerson(ctx, 168, 352, 0.6, '#e040fb', '#c98a5e', { hat: 'hijab', hatColor: '#ffd54f' });

  // Beda 5: keranjang pemetik depan penuh daun hijau <-> penuh bunga merah muda
  ctx.save();
  ctx.fillStyle = '#b07a3f';
  ctx.beginPath();
  ctx.moveTo(202, 356);
  ctx.lineTo(288, 356);
  ctx.lineTo(276, 410);
  ctx.lineTo(214, 410);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 3);
  ctx.strokeStyle = 'rgba(90,55,20,0.6)';
  ctx.lineWidth = 2.5;
  for (const yy of [372, 388, 400]) {
    ctx.beginPath();
    ctx.moveTo(206, yy);
    ctx.lineTo(284, yy);
    ctx.stroke();
  }
  if (variant === 0) {
    for (const [dx, dy] of [[-30, -8], [-10, -16], [12, -15], [30, -7], [0, -4]]) {
      ctx.fillStyle = '#43a047';
      ctx.beginPath();
      ctx.arc(245 + dx, 356 + dy, 13, 0, Math.PI * 2);
      ctx.fill();
      outline(ctx, 2);
      ctx.fillStyle = '#7ed957';
      ctx.beginPath();
      ctx.ellipse(245 + dx - 3, 352 + dy, 7, 3.5, -0.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    const cols = ['#ff5252', '#ea80fc', '#ffd54f', '#ff8a65', '#f48fb1'];
    for (let i = 0; i < 9; i++) {
      const fx = 214 + pseudo(760 + i * 3) * 62;
      const fy = 336 + pseudo(761 + i * 3) * 18;
      ctx.fillStyle = cols[i % cols.length];
      ctx.beginPath();
      ctx.arc(fx, fy, 8, 0, Math.PI * 2);
      ctx.fill();
      outline(ctx, 1.5);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(fx, fy, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
  drawPerson(ctx, 188, 428, 1.45, '#e53935', '#c98a5e', { hat: 'straw' });

  // Beda 6: pemetik membawa keranjang <-> berpayung kuning besar
  drawPerson(ctx, 420, 382, 1.0, '#1565c0', '#f2c79b', { hat: 'cap', hatColor: '#ffd54f' });
  if (variant === 0) {
    drawFruitBasket(ctx, 420, 372);
  } else {
    ctx.strokeStyle = '#4e342e';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(420, 356);
    ctx.lineTo(420, 402);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#ffd91a' : '#ffffff';
      ctx.beginPath();
      ctx.moveTo(420, 312);
      ctx.arc(420, 338, 60, Math.PI + (i * Math.PI) / 8, Math.PI + ((i + 1) * Math.PI) / 8);
      ctx.closePath();
      ctx.fill();
      outline(ctx, 2);
    }
  }

  // Beda 9: kolam bebek putih <-> angsa hitam
  ctx.fillStyle = '#7ec8e3';
  ctx.beginPath();
  ctx.ellipse(75, 448, 66, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.strokeStyle = 'rgba(255,255,255,0.8)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(75, 448, 44, 14, 0, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  if (variant === 0) drawDuck(ctx, 75, 442);
  else drawSwan(ctx, 75, 442);
  ctx.strokeStyle = '#2e7d32';
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  for (const dx of [-58, 56]) {
    ctx.beginPath();
    ctx.moveTo(75 + dx, 452);
    ctx.quadraticCurveTo(75 + dx - 4, 428, 75 + dx + 2, 416);
    ctx.stroke();
  }

  // Beda 8: gerobak penuh karung teh hijau <-> penuh peti kayu cokelat
  drawPerson(ctx, 278, 456, 0.75, '#26a69a', '#c98a5e', { hat: 'cap', hatColor: '#e53935' });
  groundShadow(ctx, 345, 474, 66, 8);
  if (variant === 0) {
    ctx.fillStyle = '#2e8b3a';
    for (const [dx, dy] of [[-32, -26], [0, -32], [32, -26], [-16, -8], [16, -8]]) {
      ctx.beginPath();
      ctx.roundRect(345 + dx - 17, 440 + dy - 12, 34, 26, 8);
      ctx.fill();
      outline(ctx, 2.5);
    }
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 13px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('TEH', 345, 434);
  } else {
    crateStack(ctx, 345, 452);
    ctx.fillStyle = '#a8542a';
    ctx.beginPath();
    ctx.roundRect(322, 404, 46, 24, 3);
    ctx.fill();
    outline(ctx, 2.5);
  }
  ctx.fillStyle = '#8a4d1f';
  ctx.beginPath();
  ctx.roundRect(290, 452, 110, 14, 4);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.fillStyle = '#37474f';
  for (const dx of [-36, 36]) {
    ctx.beginPath();
    ctx.arc(345 + dx, 470, 11, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#5d3a1a';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(292, 456);
  ctx.lineTo(268, 444);
  ctx.stroke();

  // Beda 7: semak teh berbunga putih <-> berbuah merah
  drawTeaBush(ctx, 560, 435, 1.15, variant === 0 ? 'flower' : 'fruit');

  grassTufts(ctx, 392, 474, 18, 91, '#2e7d32');
  flowerDots(ctx, 398, 472, 10, 93);
}

// ---------- Adegan 5: Stasiun Kereta Senja ----------

export function drawStasiunSenja(ctx, variant) {
  const sky = ctx.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, '#3d2b6e');
  sky.addColorStop(0.5, '#c94f6d');
  sky.addColorStop(0.85, '#ff8f5a');
  sky.addColorStop(1, '#ffb347');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Beda 1: matahari senja besar <-> kecil tertutup awan
  drawMorningSun(ctx, 540, 90, variant);

  layeredCloud(ctx, 150, 60, 0.9, 'rgba(255,205,185,0.9)', 'rgba(200,120,140,0.75)');
  layeredCloud(ctx, 340, 42, 0.65, 'rgba(255,205,185,0.85)', 'rgba(200,120,140,0.7)');
  drawSeagull(ctx, 250, 96, 0.9);
  drawSeagull(ctx, 430, 64, 0.7);

  ctx.fillStyle = '#5b3a6e';
  ctx.beginPath();
  ctx.moveTo(0, 272);
  ctx.quadraticCurveTo(180, 238, 360, 270);
  ctx.quadraticCurveTo(520, 244, 640, 272);
  ctx.lineTo(640, 310);
  ctx.lineTo(0, 310);
  ctx.closePath();
  ctx.fill();

  // Gedung stasiun
  ctx.fillStyle = '#f3e5c3';
  ctx.fillRect(180, 150, 280, 164);
  outline(ctx, 3);
  ctx.strokeStyle = 'rgba(150,110,60,0.35)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(180, 150 + i * 27);
    ctx.lineTo(460, 150 + i * 27);
    ctx.stroke();
  }
  ctx.fillStyle = '#8a3324';
  ctx.beginPath();
  ctx.moveTo(162, 152);
  ctx.lineTo(320, 102);
  ctx.lineTo(478, 152);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 3);
  ctx.fillStyle = '#e8dcc3';
  ctx.fillRect(442, 128, 66, 186);
  outline(ctx, 3);
  ctx.fillStyle = '#6d2a1c';
  ctx.beginPath();
  ctx.moveTo(434, 130);
  ctx.lineTo(475, 92);
  ctx.lineTo(516, 130);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 2.5);
  ctx.fillStyle = '#ffe9a8';
  for (const wx of [205, 255, 385, 425]) {
    ctx.fillRect(wx, 210, 30, 44);
    outline(ctx, 2.5);
  }
  ctx.fillStyle = '#5d3a1a';
  ctx.fillRect(302, 252, 36, 62);
  outline(ctx, 2.5);

  // Beda 5: papan SENJA biru berbulan <-> papan PAGI krem bermatahari
  ctx.fillStyle = variant === 0 ? '#26304a' : '#fdf6e3';
  ctx.beginPath();
  ctx.roundRect(212, 126, 216, 48, 8);
  ctx.fill();
  outline(ctx, 3.5);
  ctx.fillStyle = variant === 0 ? '#ffd54f' : '#b71c1c';
  ctx.font = '900 30px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(variant === 0 ? 'SENJA' : 'PAGI', 332, 151);
  if (variant === 0) drawMoonCrescent(ctx, 238, 150, 13);
  else {
    ctx.fillStyle = '#ffb020';
    ctx.beginPath();
    ctx.arc(238, 150, 11, 0, Math.PI * 2);
    ctx.fill();
    outline(ctx, 2);
  }

  // Beda 6: jam bulat putih <-> jam kotak kuning
  drawStationClock(ctx, 470, 170, variant);

  // Peron + rel
  ctx.fillStyle = '#4a4038';
  ctx.fillRect(0, 386, W, 24);
  ctx.fillStyle = '#2e2822';
  for (let i = 0; i < 16; i++) ctx.fillRect(8 + i * 40, 390, 24, 16);
  ctx.strokeStyle = '#cfd8dc';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 394);
  ctx.lineTo(640, 394);
  ctx.moveTo(0, 406);
  ctx.lineTo(640, 406);
  ctx.stroke();
  ctx.fillStyle = '#8a7a68';
  ctx.fillRect(0, 410, W, 70);
  ctx.fillStyle = '#ffd54f';
  ctx.fillRect(0, 410, W, 6);
  ctx.strokeStyle = 'rgba(60,45,30,0.4)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 8; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 80, 416);
    ctx.lineTo(i * 80, 480);
    ctx.stroke();
  }

  // Beda 7: sinyal hijau lengan naik <-> sinyal merah lengan datar
  drawSemaphore(ctx, 55, 185, variant);

  // Tiang lampu peron (latar)
  ctx.strokeStyle = '#263238';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(602, 410);
  ctx.lineTo(602, 318);
  ctx.stroke();
  drawLantern(ctx, 602, 306, 14, '#ffd54f');

  // Kereta: gerbong belakang (latar), gerbong utama (beda 3), lokomotif
  const carBody = (x0, w, color, faces) => {
    ctx.fillStyle = '#37474f';
    ctx.beginPath();
    ctx.roundRect(x0 + 4, 278, w - 8, 16, 7);
    ctx.fill();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x0, 292, w, 84, 8);
    ctx.fill();
    outline(ctx, 3);
    ctx.fillStyle = '#fff3c4';
    const n = Math.floor(w / 52);
    for (let i = 0; i < n; i++) {
      const wx = x0 + 14 + i * 52;
      ctx.beginPath();
      ctx.roundRect(wx, 306, 36, 34, 5);
      ctx.fill();
      outline(ctx, 2.5);
      if (faces && i % 2 === 0) {
        ctx.fillStyle = '#c98a5e';
        ctx.beginPath();
        ctx.arc(wx + 18, 324, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1c1c26';
        ctx.beginPath();
        ctx.arc(wx + 15, 323, 1.8, 0, Math.PI * 2);
        ctx.arc(wx + 21, 323, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff3c4';
      }
    }
    ctx.fillStyle = '#263238';
    for (const dx of [26, w - 26]) {
      ctx.beginPath();
      ctx.arc(x0 + dx, 388, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#90a4ae';
      ctx.beginPath();
      ctx.arc(x0 + dx, 388, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#263238';
    }
  };
  carBody(486, 154, '#1565c0', true);
  carBody(314, 164, variant === 0 ? '#2e8b57' : '#c62828', true);

  // Lokomotif menghadap kiri
  groundShadow(ctx, 200, 408, 130, 9);
  ctx.fillStyle = '#37474f';
  ctx.beginPath();
  ctx.roundRect(112, 302, 150, 58, 14);
  ctx.fill();
  outline(ctx, 3);
  ctx.fillStyle = '#546e7a';
  ctx.beginPath();
  ctx.ellipse(190, 302, 26, 12, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  outline(ctx, 2);
  ctx.fillStyle = '#263238';
  ctx.fillRect(140, 258, 20, 48);
  outline(ctx, 2.5);
  ctx.fillRect(134, 252, 32, 10);
  ctx.fillStyle = '#37474f';
  ctx.beginPath();
  ctx.roundRect(250, 264, 58, 100, 7);
  ctx.fill();
  outline(ctx, 3);
  ctx.fillStyle = '#263238';
  ctx.beginPath();
  ctx.roundRect(244, 256, 70, 12, 5);
  ctx.fill();
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath();
  ctx.roundRect(262, 276, 34, 32, 5);
  ctx.fill();
  outline(ctx, 2.5);
  ctx.fillStyle = '#c98a5e';
  ctx.beginPath();
  ctx.arc(279, 292, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1565c0';
  ctx.beginPath();
  ctx.arc(279, 286, 10, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(279, 284, 14, 4);
  ctx.fillStyle = '#1c1c26';
  ctx.beginPath();
  ctx.arc(275, 292, 1.9, 0, Math.PI * 2);
  ctx.arc(283, 292, 1.9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c62828';
  ctx.fillRect(96, 352, 18, 22);
  outline(ctx, 2.5);
  ctx.fillStyle = '#263238';
  for (const [wx, wr] of [[128, 15], [182, 25], [238, 25], [288, 17]]) {
    ctx.beginPath();
    ctx.arc(wx, 390, wr, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#90a4ae';
    ctx.beginPath();
    ctx.arc(wx, 390, wr * 0.38, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#263238';
  }
  ctx.strokeStyle = '#90a4ae';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(182, 390);
  ctx.lineTo(238, 390);
  ctx.stroke();

  // Beda 2: asap putih mengepul <-> bendera merah di cerobong
  if (variant === 0) {
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    for (const [sx, sy, sr] of [[150, 238, 17], [138, 212, 22], [156, 184, 27], [146, 154, 20]]) {
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
      outline(ctx, 2);
    }
  } else {
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.beginPath();
    ctx.arc(150, 242, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#5d3a1a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(150, 254);
    ctx.lineTo(150, 196);
    ctx.stroke();
    ctx.fillStyle = '#e53935';
    ctx.beginPath();
    ctx.moveTo(150, 198);
    ctx.lineTo(196, 210);
    ctx.lineTo(150, 224);
    ctx.closePath();
    ctx.fill();
    outline(ctx, 2.5);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(164, 210, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Beda 4: lampu lokomotif menyala berpendar <-> lampu mati gelap
  if (variant === 0) {
    const beam = ctx.createLinearGradient(105, 330, 8, 330);
    beam.addColorStop(0, 'rgba(255,240,160,0.65)');
    beam.addColorStop(1, 'rgba(255,240,160,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(98, 318);
    ctx.lineTo(6, 296);
    ctx.lineTo(6, 364);
    ctx.lineTo(98, 342);
    ctx.closePath();
    ctx.fill();
    glowDisc(ctx, 105, 330, 46, 'rgba(255,240,160,0.85)');
    ctx.fillStyle = '#ffe66d';
    ctx.beginPath();
    ctx.arc(105, 330, 16, 0, Math.PI * 2);
    ctx.fill();
    outline(ctx, 3);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(105, 330, 7, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#455a64';
    ctx.beginPath();
    ctx.arc(105, 330, 15, 0, Math.PI * 2);
    ctx.fill();
    outline(ctx, 3);
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.beginPath();
    ctx.arc(100, 325, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Penumpang peron depan
  drawPerson(ctx, 212, 452, 0.8, '#26a69a', '#f2c79b', { hat: 'hijab', hatColor: '#e040fb', bag: '#ffd54f' });
  drawPerson(ctx, 252, 462, 0.55, '#ff7043', '#c98a5e', { hat: 'cap', hatColor: '#2eab4f' });
  drawPerson(ctx, 612, 448, 0.85, '#ab47bc', '#f2c79b', { hat: 'hijab', hatColor: '#4fc3f7' });
  crateStack(ctx, 28, 462);

  // Beda 8: koper merah besar <-> ransel hijau besar
  if (variant === 1) {
    ctx.fillStyle = '#2eab4f';
    ctx.beginPath();
    ctx.roundRect(84, 408, 34, 48, 9);
    ctx.fill();
    outline(ctx, 3);
    ctx.fillStyle = '#ffd54f';
    ctx.beginPath();
    ctx.roundRect(92, 422, 18, 16, 4);
    ctx.fill();
  }
  drawPerson(ctx, 118, 448, 1.1, '#5c6bc0', '#f2c79b', { hat: 'cap', hatColor: '#e53935' });
  if (variant === 0) {
    groundShadow(ctx, 152, 472, 30, 6);
    ctx.fillStyle = '#e53935';
    ctx.beginPath();
    ctx.roundRect(130, 438, 46, 34, 6);
    ctx.fill();
    outline(ctx, 3);
    ctx.fillStyle = '#ffd54f';
    ctx.fillRect(148, 438, 8, 34);
    ctx.strokeStyle = '#5d3a1a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(153, 438, 10, Math.PI, Math.PI * 2);
    ctx.stroke();
  }

  // Beda 9: nampan minuman <-> keranjang buah
  drawPerson(ctx, 305, 450, 1.05, '#ffb020', '#c98a5e', { hat: 'straw' });
  if (variant === 0) drawDrinkTray(ctx, 305, 428);
  else drawFruitBasket(ctx, 305, 458);

  // Beda 10: kucing tidur di bangku <-> anjing duduk di bangku
  groundShadow(ctx, 525, 466, 66, 8);
  ctx.fillStyle = '#6d4c2f';
  ctx.fillRect(462, 446, 126, 10);
  ctx.fillRect(462, 458, 126, 8);
  outline(ctx, 2);
  ctx.fillRect(472, 466, 10, 14);
  ctx.fillRect(568, 466, 10, 14);
  ctx.fillRect(462, 424, 126, 9);
  outline(ctx, 2);
  if (variant === 0) drawCatOnRoof(ctx, 525, 432);
  else drawDog(ctx, 525, 432);
}

// ---------- Adegan 6: Pasar Apung Pagi ----------

export function drawPasarApungPagi(ctx, variant) {
  const sky = ctx.createLinearGradient(0, 0, 0, 210);
  sky.addColorStop(0, '#aee3ff');
  sky.addColorStop(0.6, '#ffe9b8');
  sky.addColorStop(1, '#fff3c4');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Beda 1: matahari pagi besar <-> kecil tertutup awan
  drawMorningSun(ctx, 90, 75, variant);

  layeredCloud(ctx, 300, 48, 0.75, 'rgba(255,255,255,0.95)', 'rgba(190,205,230,0.8)');
  layeredCloud(ctx, 600, 130, 0.55, 'rgba(255,255,255,0.9)', 'rgba(190,205,230,0.75)');

  // Beda 8: camar besar terbang <-> balon merah besar
  if (variant === 0) {
    ctx.save();
    ctx.translate(520, 80);
    ctx.scale(2.1, 2.1);
    ctx.translate(-520, -80);
    drawSeagull(ctx, 520, 80, 1);
    ctx.restore();
  } else {
    drawBalloon(ctx, 520, 76, '#ff5252');
  }

  // Garis pohon jauh + jembatan kayu
  ctx.fillStyle = '#5d8a5f';
  for (let i = 0; i < 14; i++) {
    ctx.beginPath();
    ctx.arc(16 + i * 47, 196 + pseudo(900 + i) * 10, 26 + pseudo(901 + i) * 10, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#4c7a50';
  ctx.fillRect(0, 196, W, 16);
  ctx.strokeStyle = '#6d4c2f';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(120, 212);
  ctx.quadraticCurveTo(320, 186, 520, 212);
  ctx.stroke();
  ctx.lineWidth = 5;
  for (let i = 0; i < 9; i++) {
    const px = 150 + i * 42;
    const py = 206 - Math.sin((i / 8) * Math.PI) * 14;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px, py + 26);
    ctx.stroke();
  }
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(120, 196);
  ctx.quadraticCurveTo(320, 170, 520, 196);
  ctx.stroke();
  drawPerson(ctx, 392, 190, 0.5, '#e53935', '#f2c79b', { hat: 'cap', hatColor: '#ffd54f' });

  // Beda 7: papan PASAR APUNG tosca <-> papan SUNGAI krem berikan
  ctx.fillStyle = '#5d3a1a';
  ctx.fillRect(252, 194, 10, 26);
  ctx.fillRect(378, 194, 10, 26);
  ctx.fillStyle = variant === 0 ? '#00838f' : '#fdf6e3';
  ctx.beginPath();
  ctx.roundRect(224, 134, 192, 62, 9);
  ctx.fill();
  outline(ctx, 3.5);
  ctx.fillStyle = variant === 0 ? '#ffffff' : '#0d47a1';
  ctx.font = '900 23px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(variant === 0 ? 'PASAR APUNG' : 'SUNGAI', 320, variant === 0 ? 165 : 158);
  if (variant === 1) fishIcon(ctx, 320, 180, 0.75, '#0d47a1');

  // Sungai
  const river = ctx.createLinearGradient(0, 210, 0, 480);
  river.addColorStop(0, '#3fa7c4');
  river.addColorStop(1, '#1d6f8e');
  ctx.fillStyle = river;
  ctx.fillRect(0, 210, W, 270);
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  for (let row = 0; row < 7; row++) {
    const wy = 232 + row * 34;
    for (let i = 0; i < 5; i++) {
      const wx = pseudo(950 + row * 11 + i * 5) * 540 + 24;
      ctx.beginPath();
      ctx.moveTo(wx, wy);
      ctx.quadraticCurveTo(wx + 17, wy - 7, wx + 34, wy);
      ctx.stroke();
    }
  }
  ctx.fillStyle = '#57a75a';
  ctx.beginPath();
  ctx.ellipse(612, 222, 52, 14, 0, 0, Math.PI * 2);
  ctx.ellipse(24, 224, 44, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  drawPalmTree(ctx, 606, 196);

  // Beda 5: perahu kecil hijau <-> merah
  drawPerson(ctx, 85, 302, 0.8, '#ffb020', '#c98a5e', { hat: 'straw' });
  drawFruitPile(ctx, 122, 310);
  drawCanoe(ctx, 85, 306, 150, variant === 0 ? '#2eab4f' : '#e53935');

  // Beda 6: sangkar burung besar <-> tumpukan keranjang anyaman
  drawPerson(ctx, 532, 282, 0.8, '#e040fb', '#f2c79b', { hat: 'hijab', hatColor: '#ffd54f' });
  drawCanoe(ctx, 555, 284, 156, '#8a4d1f');
  if (variant === 0) drawBirdCage(ctx, 588, 268);
  else drawBasketStack(ctx, 588, 272);

  // Perahu utama depan
  ctx.fillStyle = 'rgba(10,40,60,0.35)';
  ctx.beginPath();
  ctx.ellipse(320, 452, 170, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7a3b1e';
  ctx.beginPath();
  ctx.moveTo(162, 388);
  ctx.lineTo(478, 388);
  ctx.quadraticCurveTo(468, 432, 420, 444);
  ctx.lineTo(220, 444);
  ctx.quadraticCurveTo(172, 430, 162, 388);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 3);
  ctx.fillStyle = '#a8542a';
  ctx.fillRect(162, 388, 316, 11);
  ctx.fillStyle = '#ffd54f';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(205 + i * 74, 420, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  crateStack(ctx, 402, 400);
  drinkJars(ctx, 352, 398);

  // Beda 2: tumpukan jeruk oranye <-> sayur hijau dan labu kuning
  if (variant === 0) drawFruitPile(ctx, 235, 378);
  else drawVegPile(ctx, 235, 378);

  // Beda 3: payung perahu merah-putih <-> tosca-kuning bertitik
  drawBoatUmbrella(ctx, 445, 290, variant);

  // Beda 4: topi caping kuning penjual <-> topi merah
  drawPerson(ctx, 318, 362, 1.35, '#e040fb', '#c98a5e',
    variant === 0 ? { hat: 'straw' } : { hat: 'cap', hatColor: '#e53935' });

  // Perahu pembeli bawah tengah (latar)
  drawPerson(ctx, 320, 456, 0.75, '#26a69a', '#f2c79b', { bag: '#ff5252' });
  drawCanoe(ctx, 320, 460, 120, '#5c6bc0');

  // Beda 9: keranjang mangga kuning <-> keranjang ikan
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.ellipse(95, 462, 62, 11, 0, Math.PI * 0.1, Math.PI * 0.9);
  ctx.stroke();
  ctx.fillStyle = '#b07a3f';
  ctx.beginPath();
  ctx.moveTo(42, 442);
  ctx.lineTo(148, 442);
  ctx.lineTo(136, 466);
  ctx.lineTo(54, 466);
  ctx.closePath();
  ctx.fill();
  outline(ctx, 3);
  if (variant === 0) {
    for (const [dx, dy] of [[-32, -8], [-10, -13], [12, -12], [32, -7], [0, -4]]) {
      ctx.fillStyle = '#ffd54f';
      ctx.beginPath();
      ctx.ellipse(95 + dx, 442 + dy, 12, 9, 0.3, 0, Math.PI * 2);
      ctx.fill();
      outline(ctx, 2);
    }
  } else {
    fishIcon(ctx, 72, 436, 0.85, '#90caf9');
    fishIcon(ctx, 108, 432, 0.8, '#cfd8dc');
    fishIcon(ctx, 92, 442, 0.7, '#90caf9');
  }

  // Beda 10: lampion merah bulat <-> lampion hijau tinggi
  drawPerson(ctx, 604, 444, 0.7, '#5c6bc0', '#c98a5e', { hat: 'cap', hatColor: '#ffd54f' });
  drawCanoe(ctx, 568, 448, 128, '#6d4c2f');
  ctx.strokeStyle = '#4e342e';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(560, 448);
  ctx.lineTo(560, 392);
  ctx.stroke();
  drawLantern(ctx, 560, 420, 25, variant === 0 ? '#e53935' : '#2eab4f', variant === 0 ? 'round' : 'tall');
}

export const SCENE_DRAWERS = {
  pasarMalam: drawPasarMalam,
  pelabuhanSenja: drawPelabuhanSenja,
  posJalanRaya: drawPosJalanRaya,
  kebunTehPagi: drawKebunTehPagi,
  stasiunSenja: drawStasiunSenja,
  pasarApungPagi: drawPasarApungPagi,
};

export function drawScene(ctx, sceneName, variant) {
  const drawer = SCENE_DRAWERS[sceneName] || drawPasarMalam;
  drawer(ctx, variant);
}
