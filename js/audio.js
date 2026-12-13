// Audio: BGM dari file lokal yang disediakan pengembang, SFX disintesis
// dengan Web Audio API (tanpa aset berlisensi).
//
// Letakkan BGM bebas hak cipta di: assets/audio/bgm.mp3
// Jika file belum ada, game tetap berjalan tanpa BGM.

const BGM_SRC = 'assets/audio/bgm.mp3';
let ctx = null;
let bgm = null;

function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

/** Dipanggil dari interaksi tombol MAIN (mematuhi autoplay policy). */
export function startAudio() {
  ac();
  if (!bgm) {
    bgm = new Audio(BGM_SRC);
    bgm.loop = true;
    bgm.addEventListener('error', () => { /* BGM belum disediakan */ });
  }
  if (bgm.paused) bgm.play().catch(() => {});
}

function tone(c, { freq, type = 'sine', start = 0, dur = 0.12, vol = 0.2, slide = 0 }) {
  const t = c.currentTime + start;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

function noise(c, { start = 0, dur = 0.3, vol = 0.15, freq = 3000 }) {
  const t = c.currentTime + start;
  const len = Math.floor(c.sampleRate * dur);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = c.createBufferSource();
  src.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.value = freq;
  const g = c.createGain();
  g.gain.value = vol;
  src.connect(f).connect(g).connect(c.destination);
  src.start(t);
}

const SFX = {
  // 1. Fry / grill: bunyi desis sesaat saat item diletakkan
  grill: c => noise(c, { dur: 0.35, vol: 0.25, freq: 4500 }),
  fry: c => { noise(c, { dur: 0.45, vol: 0.3, freq: 2500 }); noise(c, { start: 0.05, dur: 0.3, vol: 0.15, freq: 6000 }); },
  // 2. Penempatan objek
  place: c => tone(c, { freq: 520, type: 'triangle', dur: 0.08, vol: 0.18, slide: -200 }),
  // 3. Dispenser
  dispense: c => { tone(c, { freq: 300, type: 'sine', dur: 0.25, vol: 0.18, slide: 500 }); noise(c, { dur: 0.25, vol: 0.08, freq: 1200 }); },
  // 4. Pelanggan aktif / pesanan muncul
  order: c => { tone(c, { freq: 880, dur: 0.1, vol: 0.15 }); tone(c, { freq: 1175, start: 0.1, dur: 0.14, vol: 0.15 }); },
  // 5. Pelanggan berhasil dilayani
  served: c => [523, 659, 784].forEach((f, i) => tone(c, { freq: f, type: 'triangle', start: i * 0.08, dur: 0.16, vol: 0.2 })),
  // 6. Game Over
  gameover: c => [392, 330, 262].forEach((f, i) => tone(c, { freq: f, type: 'sawtooth', start: i * 0.22, dur: 0.3, vol: 0.12 })),
  // 7. Hari Selesai
  complete: c => [523, 659, 784, 1047].forEach((f, i) => tone(c, { freq: f, type: 'triangle', start: i * 0.12, dur: 0.3, vol: 0.2 })),
  // 8. Uang masuk (tiap item diterima pembeli): "cring" dua nada tinggi
  coin: c => {
    tone(c, { freq: 1568, type: 'square', dur: 0.07, vol: 0.07 });
    tone(c, { freq: 2093, type: 'square', start: 0.07, dur: 0.22, vol: 0.07 });
    tone(c, { freq: 4186, type: 'sine', start: 0.07, dur: 0.18, vol: 0.05 });
  },
  // Buang ke tempat sampah
  trash: c => { noise(c, { dur: 0.18, vol: 0.18, freq: 900 }); tone(c, { freq: 180, type: 'triangle', dur: 0.12, vol: 0.12, slide: -60 }); },
  // Pizza gosong terbakar habis di oven
  burn: c => { noise(c, { dur: 0.6, vol: 0.3, freq: 1500 }); tone(c, { freq: 300, type: 'sawtooth', dur: 0.35, vol: 0.06, slide: -180 }); },
  // Penolakan (pelanggan menolak produk salah) - memakai suara penempatan rendah
  reject: c => tone(c, { freq: 200, type: 'square', dur: 0.15, vol: 0.08, slide: -60 }),
};

export function sfx(name) {
  const c = ctx; // hanya bunyi jika audio sudah diaktifkan lewat tombol
  if (!c || !SFX[name]) return;
  if (c.state === 'suspended') c.resume().catch(() => {});
  try { SFX[name](c); } catch { /* abaikan */ }
}
