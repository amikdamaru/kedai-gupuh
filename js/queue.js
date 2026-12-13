// Antrean tiga lajur: kedatangan, aktivasi, kesabaran, dan pelayanan.
import { CONFIG } from './config.js';
import { pickCustomerType } from './difficulty.js';
import { generateOrder, patienceMs } from './orders.js';
import { modelId } from './art/customers.js';

let nextCustomerId = 1;

export function createCustomer(day) {
  const type = pickCustomerType(day);
  const gender = Math.random() < 0.5 ? 'm' : 'f';
  return {
    id: nextCustomerId++,
    type,
    model: modelId(type, gender),
    active: false,
    order: null,      // dibuat saat aktif
    activatedAt: 0,
    patience: 0,      // ms
  };
}

/** Lajur dengan antrean paling sedikit; seri dipilih acak. */
export function pickLane(lanes) {
  const min = Math.min(...lanes.map(l => l.length));
  const cands = lanes.map((l, i) => (l.length === min ? i : -1)).filter(i => i >= 0);
  return cands[Math.floor(Math.random() * cands.length)];
}

/** Aktifkan pelanggan terdepan pada lajur (jika belum aktif). Return pelanggan yang baru aktif. */
export function activateFront(lane, day, ts) {
  const c = lane[0];
  if (!c || c.active) return null;
  c.active = true;
  c.order = generateOrder(day);
  c.activatedAt = ts;
  c.patience = patienceMs(c.type, c.order);
  return c;
}

/** Sisa kesabaran 0..1 */
export function patienceLeft(c, now) {
  if (!c.active) return 1;
  return Math.max(0, 1 - (now - c.activatedAt) / c.patience);
}

export function isAngry(c, now) {
  return c.active && patienceLeft(c, now) < CONFIG.ANGRY_THRESHOLD;
}

export function deadline(c) {
  return c.activatedAt + c.patience;
}
