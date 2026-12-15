// Penggambar prosedural tiga adegan PASAR MALAM NUSANTARA (v2).
// Canvas 2D murni, tanpa aset luar. variant 0 = Gambar A, 1 = Gambar B.
// Seluruh gambar deterministik: variasi memakai pseudo(seed) saja,
// tanpa fungsi acak atau jam sistem di jalur render. A dan B identik
// kecuali tujuh perbedaan yang digambar kondisional per variant.
// v2: adegan dipadatkan (foreground besar, tekstur, outline, bayangan)
// dan tiap perbedaan berupa swap objek/bentuk/warna besar.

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

  // Kerumunan depan
  drawPerson(ctx, 92, 434, 0.95, '#ff7043', '#f2c79b', { hat: 'cap', bag: '#ffd54f' });
  drawPerson(ctx, 184, 458, 0.72, '#26a69a', '#c98a5e', { hat: 'hijab', hatColor: '#4fc3f7' });
  drawPerson(ctx, 442, 438, 0.9, '#5c6bc0', '#f2c79b', { bag: '#ff5252' });
  drawPerson(ctx, 548, 444, 0.78, '#ffb020', '#c98a5e', { hat: 'straw' });
  drawPerson(ctx, 612, 436, 0.7, '#ab47bc', '#f2c79b', {});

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
  drawPerson(ctx, 605, 440, 0.78, '#1565c0', '#c98a5e', { hat: 'cap', hatColor: '#ffd54f' });

  // Beda 7: pal KM 40 pita merah <-> 39 pita biru
  drawKmStone(ctx, 90, 402, variant === 0 ? '40' : '39');

  ctx.fillStyle = '#5d4a2f';
  for (let i = 0; i < 5; i++) ctx.fillRect(262 + i * 24, 372, 7, 32);
  ctx.fillRect(259, 380, 122, 6);
  for (let i = 0; i < 3; i++) ctx.fillRect(508 + i * 24, 398, 7, 30);
  ctx.fillRect(505, 406, 74, 6);

  drawPerson(ctx, 180, 430, 0.85, '#e53935', '#f2c79b', { bag: '#c9a86a' });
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

export const SCENE_DRAWERS = {
  pasarMalam: drawPasarMalam,
  pelabuhanSenja: drawPelabuhanSenja,
  posJalanRaya: drawPosJalanRaya,
};

export function drawScene(ctx, sceneName, variant) {
  const drawer = SCENE_DRAWERS[sceneName] || drawPasarMalam;
  drawer(ctx, variant);
}
