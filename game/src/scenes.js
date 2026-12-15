// Penggambar prosedural tiga adegan. Semua digambar dengan Canvas 2D,
// tanpa gambar luar. variant 0 = Gambar A, variant 1 = Gambar B.
// Perbedaan digambar kondisional menurut variant; sisanya identik.

function pseudo(i) {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
}

export function drawStarField(ctx, count, maxY, seed) {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const x = pseudo(seed + i * 3) * 640;
    const y = pseudo(seed + i * 3 + 1) * maxY;
    const r = 1 + pseudo(seed + i * 3 + 2) * 1.8;
    ctx.globalAlpha = 0.45 + pseudo(seed + i * 7) * 0.55;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawSparkleStar(ctx, x, y, r, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y);
  ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y, r * 0.22, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.restore();
}

export function drawMoonFull(ctx, x, y, r) {
  ctx.save();
  const glow = ctx.createRadialGradient(x, y, r * 0.4, x, y, r * 2.1);
  glow.addColorStop(0, 'rgba(255,244,180,0.55)');
  glow.addColorStop(1, 'rgba(255,244,180,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, r * 2.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fdf3b8';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(210,190,120,0.5)';
  ctx.beginPath();
  ctx.arc(x - r * 0.35, y - r * 0.2, r * 0.16, 0, Math.PI * 2);
  ctx.arc(x + r * 0.25, y + r * 0.3, r * 0.12, 0, Math.PI * 2);
  ctx.arc(x + r * 0.4, y - r * 0.35, r * 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawMoonCrescent(ctx, x, y, r) {
  ctx.save();
  const glow = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 1.9);
  glow.addColorStop(0, 'rgba(255,244,180,0.4)');
  glow.addColorStop(1, 'rgba(255,244,180,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, r * 1.9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fdf3b8';
  ctx.beginPath();
  ctx.arc(x, y, r, Math.PI * 0.5, Math.PI * 1.5, false);
  ctx.arc(x + r * 0.45, y, r * 0.82, Math.PI * 1.5, Math.PI * 0.5, true);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawLantern(ctx, x, y, r, color) {
  ctx.save();
  const glow = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 2.4);
  glow.addColorStop(0, 'rgba(255,220,120,0.5)');
  glow.addColorStop(1, 'rgba(255,220,120,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, r * 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2b2118';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, y - r - 26);
  ctx.lineTo(x, y - r * 0.85);
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, r, r * 0.82, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (const t of [-0.55, -0.25, 0, 0.25, 0.55]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(2, r * Math.abs(t) + 2), r * 0.82, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#f7c948';
  ctx.fillRect(x - r * 0.3, y - r * 0.95, r * 0.6, 7);
  ctx.fillRect(x - r * 0.3, y + r * 0.82, r * 0.6, 7);
  ctx.strokeStyle = '#f7c948';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, y + r * 0.9);
  ctx.lineTo(x, y + r * 1.35);
  ctx.stroke();
  ctx.restore();
}

export function drawFerrisWheel(ctx, cx, cy, radius, topCabinColor) {
  ctx.save();
  // Penyangga
  ctx.strokeStyle = '#39406e';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx - radius * 0.55, cy + radius * 1.25);
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + radius * 0.55, cy + radius * 1.25);
  ctx.stroke();
  // Lingkaran dan jari-jari
  ctx.strokeStyle = '#8fa3ff';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.62, 0, Math.PI * 2);
  ctx.stroke();
  const cabinColors = ['#ffb020', '#37c978', '#ff6b9d', '#4fc3f7', '#b388ff', '#ff8a65', '#81c784'];
  ctx.lineWidth = 3;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    const px = cx + Math.cos(a) * radius;
    const py = cy + Math.sin(a) * radius;
    ctx.strokeStyle = '#8fa3ff';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(px, py);
    ctx.stroke();
    const isTop = i === 0;
    ctx.fillStyle = isTop ? topCabinColor : cabinColors[(i - 1 + cabinColors.length) % cabinColors.length];
    ctx.strokeStyle = 'rgba(0,0,0,0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(px - 17, py - 6, 34, 28, 7);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fff8d6';
    ctx.fillRect(px - 10, py + 2, 20, 10);
  }
  ctx.fillStyle = '#ffd54f';
  ctx.beginPath();
  ctx.arc(cx, cy, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawBalloon(ctx, x, y, color) {
  ctx.save();
  const glow = ctx.createRadialGradient(x, y, 4, x, y, 60);
  glow.addColorStop(0, 'rgba(255,240,160,0.35)');
  glow.addColorStop(1, 'rgba(255,240,160,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, 60, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, 30, 38, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.beginPath();
  ctx.ellipse(x - 11, y - 14, 9, 15, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - 6, y + 36);
  ctx.lineTo(x + 6, y + 36);
  ctx.lineTo(x, y + 46);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#e8e8e8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y + 46);
  ctx.quadraticCurveTo(x + 12, y + 80, x + 4, y + 118);
  ctx.stroke();
  ctx.restore();
}

export function drawCatOnRoof(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = '#1c1c26';
  // Badan duduk
  ctx.beginPath();
  ctx.ellipse(x, y, 22, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  // Kepala
  ctx.beginPath();
  ctx.arc(x + 12, y - 18, 13, 0, Math.PI * 2);
  ctx.fill();
  // Telinga
  ctx.beginPath();
  ctx.moveTo(x + 3, y - 27);
  ctx.lineTo(x + 5, y - 38);
  ctx.lineTo(x + 11, y - 29);
  ctx.moveTo(x + 14, y - 29);
  ctx.lineTo(x + 20, y - 38);
  ctx.lineTo(x + 22, y - 26);
  ctx.closePath();
  ctx.fill();
  // Ekor melengkung
  ctx.strokeStyle = '#1c1c26';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 18, y + 6);
  ctx.quadraticCurveTo(x - 34, y - 2, x - 30, y - 22);
  ctx.stroke();
  // Mata menyala
  ctx.fillStyle = '#ffe082';
  ctx.beginPath();
  ctx.arc(x + 8, y - 19, 2.2, 0, Math.PI * 2);
  ctx.arc(x + 16, y - 19, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawPerson(ctx, x, y, scale, shirt, skin) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.arc(0, -52, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#241a12';
  ctx.beginPath();
  ctx.arc(0, -58, 14, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = shirt;
  ctx.beginPath();
  ctx.roundRect(-17, -40, 34, 44, 10);
  ctx.fill();
  ctx.fillStyle = '#2e3448';
  ctx.fillRect(-15, 4, 12, 30);
  ctx.fillRect(3, 4, 12, 30);
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.roundRect(-26, -36, 9, 30, 4);
  ctx.roundRect(17, -36, 9, 30, 4);
  ctx.fill();
  ctx.restore();
}

export function drawSignBoard(ctx, x, y, w, h, text, boardColor, textColor, fontPx) {
  ctx.save();
  ctx.fillStyle = boardColor;
  ctx.strokeStyle = 'rgba(0,0,0,0.45)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - h / 2, w, h, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = textColor;
  ctx.font = `900 ${fontPx}px Arial, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 1);
  ctx.restore();
}

export function drawLighthouse(ctx, x, baseY, lampOn) {
  ctx.save();
  // Berkas cahaya
  if (lampOn) {
    const beam = ctx.createLinearGradient(x, baseY - 195, x + 330, baseY - 150);
    beam.addColorStop(0, 'rgba(255,240,160,0.55)');
    beam.addColorStop(1, 'rgba(255,240,160,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(x + 8, baseY - 198);
    ctx.lineTo(x + 340, baseY - 235);
    ctx.lineTo(x + 340, baseY - 120);
    ctx.lineTo(x + 8, baseY - 178);
    ctx.closePath();
    ctx.fill();
  }
  // Badan menara belang
  const topY = baseY - 175;
  for (let i = 0; i < 4; i++) {
    const y0 = topY + i * 44;
    const wTop = 34 - i * 2;
    const wBot = 34 - (i + 1) * 2 + 4;
    ctx.fillStyle = i % 2 === 0 ? '#f5f5f5' : '#d63b2f';
    ctx.beginPath();
    ctx.moveTo(x - wTop / 2, y0);
    ctx.lineTo(x + wTop / 2, y0);
    ctx.lineTo(x + wBot / 2, y0 + 44);
    ctx.lineTo(x - wBot / 2, y0 + 44);
    ctx.closePath();
    ctx.fill();
  }
  // Ruang lampu
  ctx.fillStyle = lampOn ? '#ffe66d' : '#3a3f4a';
  ctx.strokeStyle = '#20242e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(x - 17, baseY - 205, 34, 30, 4);
  ctx.fill();
  ctx.stroke();
  if (lampOn) {
    const glow = ctx.createRadialGradient(x, baseY - 190, 4, x, baseY - 190, 55);
    glow.addColorStop(0, 'rgba(255,240,160,0.8)');
    glow.addColorStop(1, 'rgba(255,240,160,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, baseY - 190, 55, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#20242e';
  ctx.beginPath();
  ctx.moveTo(x - 22, baseY - 205);
  ctx.lineTo(x, baseY - 226);
  ctx.lineTo(x + 22, baseY - 205);
  ctx.closePath();
  ctx.fill();
  // Pintu
  ctx.fillStyle = '#26304a';
  ctx.beginPath();
  ctx.roundRect(x - 8, baseY - 34, 16, 34, 6);
  ctx.fill();
  ctx.restore();
}

export function drawSailboat(ctx, x, y, sailColor) {
  ctx.save();
  // Layar besar
  ctx.fillStyle = sailColor;
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y - 120);
  ctx.lineTo(x, y - 8);
  ctx.lineTo(x + 78, y - 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Layar depan kecil
  ctx.fillStyle = '#fdf6e3';
  ctx.beginPath();
  ctx.moveTo(x - 4, y - 105);
  ctx.lineTo(x - 4, y - 8);
  ctx.lineTo(x - 52, y - 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Tiang
  ctx.strokeStyle = '#5d3a1a';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x, y - 128);
  ctx.lineTo(x, y + 6);
  ctx.stroke();
  // Bendera kecil di tiang
  ctx.fillStyle = '#e53935';
  ctx.beginPath();
  ctx.moveTo(x, y - 128);
  ctx.lineTo(x + 26, y - 120);
  ctx.lineTo(x, y - 112);
  ctx.closePath();
  ctx.fill();
  // Lambung
  ctx.fillStyle = '#7a3b1e';
  ctx.beginPath();
  ctx.moveTo(x - 85, y);
  ctx.lineTo(x + 95, y);
  ctx.lineTo(x + 70, y + 34);
  ctx.lineTo(x - 55, y + 34);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#a8542a';
  ctx.fillRect(x - 85, y, 180, 9);
  ctx.restore();
}

export function drawSeagull(ctx, x, y, s) {
  ctx.save();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 22 * s, y);
  ctx.quadraticCurveTo(x - 10 * s, y - 11 * s, x, y - 2 * s);
  ctx.quadraticCurveTo(x + 10 * s, y - 11 * s, x + 22 * s, y);
  ctx.stroke();
  ctx.restore();
}

export function drawAnchor(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = '#263238';
  ctx.fillStyle = '#37474f';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x, y - 26, 9, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, y - 17);
  ctx.lineTo(x, y + 26);
  ctx.moveTo(x - 18, y - 6);
  ctx.lineTo(x + 18, y - 6);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 30, y + 8);
  ctx.quadraticCurveTo(x - 28, y + 28, x, y + 28);
  ctx.quadraticCurveTo(x + 28, y + 28, x + 30, y + 8);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 38, y + 16);
  ctx.lineTo(x - 29, y + 2);
  ctx.lineTo(x - 22, y + 18);
  ctx.closePath();
  ctx.moveTo(x + 38, y + 16);
  ctx.lineTo(x + 29, y + 2);
  ctx.lineTo(x + 22, y + 18);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawFlag(ctx, x, y, color) {
  ctx.save();
  ctx.strokeStyle = '#4e342e';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x, y + 90);
  ctx.lineTo(x, y - 30);
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y - 30);
  ctx.quadraticCurveTo(x + 28, y - 22, x + 52, y - 28);
  ctx.quadraticCurveTo(x + 28, y - 6, x, y + 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

export function drawSignpost(ctx, x, y, text) {
  ctx.save();
  ctx.fillStyle = '#5d3a1a';
  ctx.fillRect(x - 6, y - 10, 12, 150);
  ctx.fillStyle = '#fdf6e3';
  ctx.strokeStyle = '#5d3a1a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x - 105, y - 28);
  ctx.lineTo(x + 80, y - 28);
  ctx.lineTo(x + 105, y - 4);
  ctx.lineTo(x + 80, y + 20);
  ctx.lineTo(x - 105, y + 20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#26304a';
  ctx.font = '900 20px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y - 3);
  ctx.restore();
}

export function drawBigTree(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = '#4e342e';
  ctx.beginPath();
  ctx.moveTo(x - 9, y + 95);
  ctx.lineTo(x - 5, y + 10);
  ctx.lineTo(x + 5, y + 10);
  ctx.lineTo(x + 9, y + 95);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#4e342e';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x, y + 25);
  ctx.lineTo(x - 26, y - 5);
  ctx.moveTo(x, y + 20);
  ctx.lineTo(x + 24, y - 8);
  ctx.stroke();
  ctx.fillStyle = '#1e6b3a';
  for (const [dx, dy, r] of [[0, -38, 46], [-34, -12, 32], [34, -12, 32], [-16, -52, 30], [18, -54, 28]]) {
    ctx.beginPath();
    ctx.arc(x + dx, y + dy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#2e8b4f';
  for (const [dx, dy, r] of [[-10, -44, 22], [16, -30, 18], [-30, -18, 15]]) {
    ctx.beginPath();
    ctx.arc(x + dx, y + dy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawKmStone(ctx, x, y, text) {
  ctx.save();
  ctx.fillStyle = '#cfd4da';
  ctx.strokeStyle = '#5b6572';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(x - 30, y - 42, 60, 84, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#26304a';
  ctx.font = '900 36px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y - 6);
  ctx.font = '700 15px Arial, sans-serif';
  ctx.fillText('KM', x, y + 22);
  ctx.restore();
}

export function drawHorseCart(ctx, x, y, withMailSack) {
  ctx.save();
  // Kuda (siluet besar menghadap kanan)
  ctx.fillStyle = '#3a2a1c';
  ctx.beginPath();
  ctx.ellipse(x + 95, y - 28, 52, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 128, y - 42);
  ctx.lineTo(x + 162, y - 66);
  ctx.lineTo(x + 178, y - 56);
  ctx.lineTo(x + 146, y - 26);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 158, y - 70);
  ctx.lineTo(x + 164, y - 84);
  ctx.lineTo(x + 170, y - 70);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(x + 58, y - 14, 10, 44);
  ctx.fillRect(x + 78, y - 14, 10, 44);
  ctx.fillRect(x + 112, y - 14, 10, 44);
  ctx.fillRect(x + 130, y - 14, 10, 44);
  ctx.strokeStyle = '#3a2a1c';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 46, y - 38);
  ctx.quadraticCurveTo(x + 30, y - 16, x + 36, y + 8);
  ctx.stroke();
  // Gerobak
  ctx.fillStyle = '#7a4a22';
  ctx.fillRect(x - 90, y - 22, 130, 34);
  ctx.fillStyle = '#96602e';
  ctx.fillRect(x - 90, y - 22, 130, 8);
  ctx.strokeStyle = '#4e342e';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x + 40, y - 6);
  ctx.lineTo(x + 78, y - 24);
  ctx.stroke();
  // Roda besar
  for (const wx of [x - 62, x + 8]) {
    ctx.strokeStyle = '#3a2a1c';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(wx, y + 28, 24, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI;
      ctx.beginPath();
      ctx.moveTo(wx - Math.cos(a) * 22, y + 28 - Math.sin(a) * 22);
      ctx.lineTo(wx + Math.cos(a) * 22, y + 28 + Math.sin(a) * 22);
      ctx.stroke();
    }
  }
  // Karung surat
  if (withMailSack) {
    ctx.fillStyle = '#c9a86a';
    ctx.strokeStyle = '#7a5c2e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(x - 25, y - 42, 30, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#5d4318';
    ctx.font = '900 17px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('POS', x - 25, y - 42);
  }
  ctx.restore();
}

// ---------- Adegan 1: Pasar Malam ----------
export function drawPasarMalam(ctx, variant) {
  const sky = ctx.createLinearGradient(0, 0, 0, 480);
  sky.addColorStop(0, '#141b4d');
  sky.addColorStop(0.55, '#2c2a72');
  sky.addColorStop(1, '#5b2a6e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 640, 480);
  drawStarField(ctx, 70, 240, 11);
  // Perbedaan 1: bulan penuh -> sabit
  if (variant === 0) drawMoonFull(ctx, 560, 70, 30);
  else drawMoonCrescent(ctx, 560, 70, 30);
  // Perbedaan 2: kabin atas bianglala merah -> biru
  drawFerrisWheel(ctx, 170, 200, 105, variant === 0 ? '#e53935' : '#1e88e5');
  // Rentetan lampu kecil
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(250, 40);
  ctx.quadraticCurveTo(400, 85, 620, 30);
  ctx.stroke();
  const bulbColors = ['#ffd54f', '#ff8a65', '#81d4fa', '#a5d6a7', '#f48fb1'];
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const bx = 250 + t * 370;
    const by = 40 + Math.sin(t * Math.PI) * 32 - t * 10;
    ctx.fillStyle = bulbColors[i % bulbColors.length];
    ctx.beginPath();
    ctx.arc(bx, by, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  // Perbedaan 3: lampion besar merah -> hijau
  drawLantern(ctx, 430, 110, 30, variant === 0 ? '#e53935' : '#2eab4f');
  drawLantern(ctx, 520, 150, 18, '#ffb020');
  // Perbedaan 4: balon kuning hilang di Gambar B
  if (variant === 0) drawBalloon(ctx, 330, 175, '#ffd91a');
  // Tanah
  ctx.fillStyle = '#241a3d';
  ctx.fillRect(0, 380, 640, 100);
  ctx.fillStyle = '#312254';
  ctx.fillRect(0, 380, 640, 10);
  // Warung kiri dengan papan (perbedaan 6)
  ctx.fillStyle = '#6d3b16';
  ctx.fillRect(45, 300, 215, 95);
  ctx.fillStyle = '#8a4d1f';
  ctx.fillRect(45, 300, 215, 12);
  ctx.fillStyle = '#c62828';
  ctx.beginPath();
  ctx.moveTo(32, 302);
  ctx.lineTo(152, 262);
  ctx.lineTo(273, 302);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#fff3c4';
  ctx.fillRect(65, 330, 52, 34);
  ctx.fillRect(190, 330, 52, 34);
  drawSignBoard(ctx, 150, 355, 190, 54, variant === 0 ? 'SATE' : 'BAKSO', '#fff3c4', '#b71c1c', 32);
  // Warung kanan + kucing di atap (perbedaan 5)
  ctx.fillStyle = '#54401f';
  ctx.fillRect(385, 330, 215, 65);
  ctx.fillStyle = '#1565c0';
  ctx.beginPath();
  ctx.moveTo(372, 332);
  ctx.lineTo(492, 296);
  ctx.lineTo(613, 332);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  ctx.fillRect(405, 348, 46, 30);
  ctx.fillRect(535, 348, 46, 30);
  ctx.fillStyle = '#6d4c1d';
  ctx.fillRect(385, 386, 215, 9);
  if (variant === 0) drawCatOnRoof(ctx, 475, 312);
  // Orang-orang besar di depan
  drawPerson(ctx, 300, 395, 0.95, '#ff7043', '#f2c79b');
  drawPerson(ctx, 355, 400, 0.8, '#26a69a', '#c98a5e');
  drawPerson(ctx, 608, 408, 0.85, '#5c6bc0', '#f2c79b');
  // Tenda depan bawah (perbedaan 7: garis tengah merah -> ungu)
  const stripeColors = ['#f5f5f5', '#ffb020', '#f5f5f5', variant === 0 ? '#e53935' : '#8e24aa', '#f5f5f5', '#26a69a', '#f5f5f5'];
  const stripeW = 640 / stripeColors.length;
  for (let i = 0; i < stripeColors.length; i++) {
    ctx.fillStyle = stripeColors[i];
    ctx.beginPath();
    ctx.moveTo(i * stripeW, 418);
    ctx.lineTo((i + 1) * stripeW, 418);
    ctx.lineTo((i + 1) * stripeW, 452);
    ctx.arc(i * stripeW + stripeW / 2, 452, stripeW / 2, 0, Math.PI, false);
    ctx.lineTo(i * stripeW, 418);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#1b1230';
  ctx.fillRect(0, 462, 640, 18);
}

// ---------- Adegan 2: Pelabuhan Senja ----------
export function drawPelabuhanSenja(ctx, variant) {
  const sky = ctx.createLinearGradient(0, 0, 0, 260);
  sky.addColorStop(0, '#3d2b6e');
  sky.addColorStop(0.5, '#c94f6d');
  sky.addColorStop(1, '#ffb347');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 640, 260);
  // Perbedaan 1: matahari besar -> kecil
  const sunR = variant === 0 ? 48 : 22;
  const sunGlow = ctx.createRadialGradient(320, 150, 6, 320, 150, sunR * 2.6);
  sunGlow.addColorStop(0, 'rgba(255,220,130,0.75)');
  sunGlow.addColorStop(1, 'rgba(255,220,130,0)');
  ctx.fillStyle = sunGlow;
  ctx.beginPath();
  ctx.arc(320, 150, sunR * 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffd54f';
  ctx.beginPath();
  ctx.arc(320, 150, sunR, 0, Math.PI * 2);
  ctx.fill();
  // Awan
  ctx.fillStyle = 'rgba(255,200,180,0.75)';
  for (const [cx, cy, s] of [[130, 80, 1], [470, 55, 0.8], [540, 130, 0.65]]) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, 55 * s, 15 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 32 * s, cy + 5 * s, 38 * s, 12 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Camar (perbedaan 4: satu hilang)
  drawSeagull(ctx, 180, 110, 1);
  drawSeagull(ctx, 420, 70, 0.8);
  if (variant === 0) drawSeagull(ctx, 485, 90, 1.35);
  // Laut
  const sea = ctx.createLinearGradient(0, 240, 0, 480);
  sea.addColorStop(0, '#2a7f9e');
  sea.addColorStop(1, '#123a5c');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 240, 640, 240);
  ctx.fillStyle = 'rgba(255,190,90,0.5)';
  ctx.fillRect(295, 245, 50, 150);
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i = 0; i < 14; i++) {
    const wy = 265 + i * 15;
    const wx = pseudo(90 + i * 5) * 560 + 20;
    ctx.beginPath();
    ctx.moveTo(wx, wy);
    ctx.lineTo(wx + 34, wy);
    ctx.stroke();
  }
  // Karang + mercusuar (perbedaan 2)
  ctx.fillStyle = '#3c3f4a';
  ctx.beginPath();
  ctx.moveTo(15, 345);
  ctx.lineTo(60, 315);
  ctx.lineTo(120, 320);
  ctx.lineTo(165, 345);
  ctx.closePath();
  ctx.fill();
  drawLighthouse(ctx, 90, 330, variant === 0);
  // Perahu layar (perbedaan 3)
  drawSailboat(ctx, 305, 345, variant === 0 ? '#ffffff' : '#e53935');
  // Dermaga kanan
  ctx.fillStyle = '#6d4c2f';
  ctx.fillRect(425, 368, 215, 14);
  ctx.fillStyle = '#54381f';
  for (const px of [445, 500, 555, 610]) ctx.fillRect(px, 382, 12, 48);
  ctx.fillStyle = '#8a6238';
  for (let i = 0; i < 6; i++) ctx.fillRect(430 + i * 36, 368, 4, 14);
  // Perbedaan 5: bendera hijau -> kuning
  drawFlag(ctx, 560, 275, variant === 0 ? '#2eab4f' : '#ffd91a');
  // Perbedaan 7: jangkar hilang
  if (variant === 0) drawAnchor(ctx, 475, 398);
  // Peti dan tong
  ctx.fillStyle = '#a8763e';
  ctx.fillRect(590, 330, 38, 38);
  ctx.strokeStyle = '#6d4c2f';
  ctx.lineWidth = 3;
  ctx.strokeRect(590, 330, 38, 38);
  ctx.fillStyle = '#7a4a22';
  ctx.beginPath();
  ctx.ellipse(618, 420, 18, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  // Papan ikan dua baris (perbedaan 6)
  ctx.fillStyle = '#4e342e';
  ctx.fillRect(100, 420, 12, 42);
  ctx.fillRect(190, 420, 12, 42);
  ctx.fillStyle = '#fdf6e3';
  ctx.strokeStyle = 'rgba(0,0,0,0.45)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(75, 352, 150, 76, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#0d47a1';
  ctx.font = '900 27px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('IKAN', 150, 376);
  ctx.fillText(variant === 0 ? 'SEGAR' : 'ASIN', 150, 406);
  drawPerson(ctx, 272, 415, 0.85, '#ffb020', '#c98a5e');
}

// ---------- Adegan 3: Pos Jalan Raya ----------
export function drawPosJalanRaya(ctx, variant) {
  const sky = ctx.createLinearGradient(0, 0, 0, 480);
  sky.addColorStop(0, '#0d1440');
  sky.addColorStop(0.6, '#1d2a63');
  sky.addColorStop(1, '#2e3a6e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 640, 480);
  drawStarField(ctx, 85, 220, 41);
  drawMoonCrescent(ctx, 95, 62, 24);
  // Perbedaan 1: bintang besar hilang
  if (variant === 0) drawSparkleStar(ctx, 520, 70, 34, '#ffe082');
  // Bukit jauh
  ctx.fillStyle = '#1c2752';
  ctx.beginPath();
  ctx.moveTo(0, 300);
  ctx.quadraticCurveTo(160, 240, 330, 295);
  ctx.quadraticCurveTo(500, 245, 640, 300);
  ctx.lineTo(640, 480);
  ctx.lineTo(0, 480);
  ctx.closePath();
  ctx.fill();
  // Tanah dan jalan raya pos
  ctx.fillStyle = '#24351f';
  ctx.fillRect(0, 345, 640, 135);
  ctx.fillStyle = '#4a4038';
  ctx.beginPath();
  ctx.moveTo(230, 480);
  ctx.lineTo(310, 350);
  ctx.lineTo(380, 350);
  ctx.lineTo(500, 480);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#f5e6b8';
  ctx.lineWidth = 6;
  ctx.setLineDash([22, 20]);
  ctx.beginPath();
  ctx.moveTo(360, 480);
  ctx.lineTo(345, 355);
  ctx.stroke();
  ctx.setLineDash([]);
  // Rumah pos (perbedaan 2: jendela menyala -> gelap)
  ctx.fillStyle = '#e8dcc3';
  ctx.fillRect(70, 230, 185, 125);
  ctx.fillStyle = '#8a3324';
  ctx.beginPath();
  ctx.moveTo(52, 232);
  ctx.lineTo(162, 178);
  ctx.lineTo(273, 232);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#5d3a1a';
  ctx.fillRect(205, 278, 36, 77);
  ctx.fillStyle = variant === 0 ? '#ffd54f' : '#232936';
  ctx.strokeStyle = '#5d3a1a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(128, 232, 64, 56, 5);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(160, 232);
  ctx.lineTo(160, 288);
  ctx.moveTo(128, 260);
  ctx.lineTo(192, 260);
  ctx.stroke();
  if (variant === 0) {
    const glow = ctx.createRadialGradient(160, 260, 6, 160, 260, 70);
    glow.addColorStop(0, 'rgba(255,213,79,0.45)');
    glow.addColorStop(1, 'rgba(255,213,79,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(160, 260, 70, 0, Math.PI * 2);
    ctx.fill();
  }
  drawSignBoard(ctx, 162, 210, 110, 30, 'POS', '#26304a', '#ffd54f', 21);
  // Perbedaan 5: lampion pos kuning -> merah
  ctx.strokeStyle = '#2b2118';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(250, 330);
  ctx.lineTo(250, 128);
  ctx.lineTo(272, 128);
  ctx.stroke();
  drawLantern(ctx, 250, 150, 22, variant === 0 ? '#ffd91a' : '#e53935');
  // Perbedaan 3: papan penunjuk ANYER -> PANARUKAN
  drawSignpost(ctx, 350, 225, variant === 0 ? 'ANYER' : 'PANARUKAN');
  // Perbedaan 6: pohon besar hilang
  if (variant === 0) drawBigTree(ctx, 565, 280);
  // Gerobak kuda (perbedaan 4: karung surat hilang)
  drawHorseCart(ctx, 460, 345, variant === 0);
  // Perbedaan 7: pal kilometer 40 -> 39
  drawKmStone(ctx, 90, 400, variant === 0 ? '40' : '39');
  // Pagar kecil
  ctx.fillStyle = '#5d4a2f';
  for (let i = 0; i < 5; i++) ctx.fillRect(270 + i * 24, 368, 7, 30);
  ctx.fillRect(267, 376, 118, 6);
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
