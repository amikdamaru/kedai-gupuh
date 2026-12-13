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

/** Jadwal kedatangan (menit game, terurut) untuk satu hari. */
export function generateArrivalMinutes(day) {
  const tc = tierConfig(day);
  const n = randInt(tc.customers[0], tc.customers[1]);
  const periods = CONFIG.ARRIVAL_PERIODS;
  const weights = periods.map(p => p.weight * (p.to - p.from));
  const mins = [];
  for (let i = 0; i < n; i++) {
    const p = periods[pickWeighted(weights)];
    mins.push(p.from + Math.random() * (p.to - p.from));
  }
  mins.sort((a, b) => a - b);
  // Pelanggan pertama datang tak lama setelah buka agar hari tidak kosong lama.
  if (mins.length) mins[0] = Math.min(mins[0], CONFIG.OPEN_MINUTE + 5);
  for (let i = 1; i < mins.length; i++) {
    if (mins[i] < mins[i - 1] + CONFIG.MIN_ARRIVAL_GAP) mins[i] = mins[i - 1] + CONFIG.MIN_ARRIVAL_GAP;
  }
  return mins.filter(m => m < CONFIG.CLOSE_MINUTE);
}

export function pickCustomerType(day) {
  const tc = tierConfig(day);
  return ['patient', 'normal', 'impatient'][pickWeighted(tc.types)];
}
