// Pembuatan pesanan saat pelanggan menjadi aktif + durasi kesabaran.
import { CONFIG, tierConfig } from './config.js';
import { STATION_PRODUCTS, complexityKey } from './menu.js';
import { pickWeighted } from './difficulty.js';

const STATIONS = Object.keys(STATION_PRODUCTS);

function pickProduct(day) {
  const tc = tierConfig(day);
  const station = STATIONS[Math.floor(Math.random() * STATIONS.length)];
  const list = STATION_PRODUCTS[station];
  // Varian sederhana lebih sering di tier rendah; complexBias menaikkan varian rumit.
  const weights = list.map(p => (p.simple ? 1 - tc.complexBias * 0.6 : 0.25 + tc.complexBias));
  return list[pickWeighted(weights)].id;
}

export function generateOrder(day) {
  const tc = tierConfig(day);
  const count = pickWeighted(tc.items) + 1; // 1..3
  const items = [];
  for (let i = 0; i < count; i++) items.push(pickProduct(day));
  return items;
}

/** Durasi kesabaran (ms) dari tipe, jumlah item, dan kompleksitas. */
export function patienceMs(type, items) {
  let sec = CONFIG.PATIENCE_BASE[type];
  for (const id of items) sec += CONFIG.PATIENCE_PER_COMPLEXITY * (CONFIG.COMPLEXITY[complexityKey(id)] || 1);
  return Math.round(sec * 1000);
}
