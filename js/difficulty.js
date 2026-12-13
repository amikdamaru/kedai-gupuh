// Pembuatan skenario hari: jadwal kedatangan & tipe pelanggan per tier.
import { CONFIG, tierConfig } from './config.js';

export function randInt(a, b) {
  return a + Math.floor(Math.random() * (b - a + 1));
}

export function pickWeighted(weights) {
  const total = weights.reduce((s, w) => s + w, 0);
  let r = Math.random() * total;
  for (let i = 0; i < weights.length; i++) {
    r -= weights[i];
    if (r < 0) return i;
  }
  return weights.length - 1;
}

/**
 * Jadwal kedatangan (menit game, terurut) untuk satu hari. Pelanggan datang
 * sepanjang hari dengan jarak acak di sekitar rata-rata tier; di jam makan
 * siang/malam jaraknya lebih rapat.
 */
export function generateArrivalMinutes(day) {
  const tc = tierConfig(day);
  const weightAt = m => (CONFIG.ARRIVAL_PERIODS.find(p => m >= p.from && m < p.to) || { weight: 1 }).weight;
  const last = CONFIG.ARRIVAL_PERIODS[CONFIG.ARRIVAL_PERIODS.length - 1].to;
  const mins = [];
  let m = CONFIG.OPEN_MINUTE + 2; // pelanggan pertama langsung datang
  while (m < last && m < CONFIG.CLOSE_MINUTE) {
    mins.push(m);
    const gap = (tc.gap / weightAt(m)) * (0.6 + Math.random() * 0.8);
    m += Math.min(CONFIG.MAX_ARRIVAL_GAP, Math.max(CONFIG.MIN_ARRIVAL_GAP, gap));
  }
  return mins;
}

export function pickCustomerType(day) {
  const tc = tierConfig(day);
  return ['patient', 'normal', 'impatient'][pickWeighted(tc.types)];
}
