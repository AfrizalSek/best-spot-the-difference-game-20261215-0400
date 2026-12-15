// Bunyi prosedural WebAudio. Tanpa file audio, tanpa jaringan.
// Semua bunyi dibuat dari osilator agar game tetap ringan dan luring.

let audioContext = null;

function getContext() {
  if (typeof window === 'undefined') return null;
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return null;
  if (!audioContext) audioContext = new Ctor();
  if (audioContext.state === 'suspended') audioContext.resume();
  return audioContext;
}

function playTone(frequency, startOffset, duration, type, volume) {
  const ctx = getContext();
  if (!ctx) return;
  const t0 = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(volume, t0 + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.05);
}

export function playFoundChime() {
  playTone(880, 0, 0.18, 'sine', 0.18);
  playTone(1318.5, 0.09, 0.26, 'sine', 0.16);
}

export function playMissBuzz() {
  playTone(160, 0, 0.22, 'sawtooth', 0.08);
  playTone(120, 0.05, 0.2, 'sawtooth', 0.06);
}

export function playHintTone() {
  playTone(659.25, 0, 0.16, 'triangle', 0.12);
  playTone(783.99, 0.1, 0.2, 'triangle', 0.12);
}

export function playWinFanfare() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, i) => playTone(freq, i * 0.13, 0.32, 'triangle', 0.16));
  playTone(1318.5, 0.56, 0.5, 'sine', 0.14);
}
