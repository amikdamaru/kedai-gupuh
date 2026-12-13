// Helper bersama untuk semua stasiun.
//
// Antarmuka modul stasiun:
//   id, create()                          -> state awal stasiun
//   timers(st)                            -> [{ key, slot, def }] slot yang memasak
//   render(st, now)                       -> string HTML panel stasiun
//   canDrop(st, src, zone, idx, now)      -> boolean, boleh dijatuhkan di zona ini?
//   drop(st, src, zone, idx, now)         -> { sfx } jika berhasil, atau null
//   productOf(st, src, now)               -> id produk siap saji, 'wrong' (produk jadi
//                                            tapi salah resep), atau null (bukan produk)
//   clear(st, src)                        -> kosongkan slot asal (dibuang / diserahkan)
//
// src (sumber drag): { station, kind: 'stock'|'slot', zone, idx }
//   - stock: zone = id bahan stok, idx = 0
//   - slot : zone = nama alat (grill, tray, ...), idx = nomor slot
import { trashCan } from '../art/equipment.js';

/** Fase memasak berbasis timestamp. def = { cook, burn } dalam detik. */
export function cookPhase(start, def, now) {
  const t = (now - start) / 1000;
  if (t < def.cook) return { phase: 'cooking', p: t / def.cook };
  if (def.burn == null) return { phase: 'cooked', p: 1 };
  if (t < def.cook + def.burn) return { phase: 'cooked', burnP: (t - def.cook) / def.burn };
  return { phase: 'burnt' };
}

/** state art dari fase memasak */
export function artState(phase) {
  return phase === 'cooking' ? 'raw' : phase;
}

export function stockBin(station, item, art, extraCls = '') {
  return `<div class="stock ${extraCls}" data-drag="${station}:stock:${item}:0" data-key="${station}.stock.${item}">` +
    `<div class="stock-art">${art}</div></div>`;
}

/**
 * Slot alat. content = HTML art item (atau '' jika kosong).
 * pie = true jika item punya indikator proses.
 */
export function slot(station, zone, idx, content, { pie = false, cls = '', draggable = true, under = '' } = {}) {
  const key = `${station}.${zone}.${idx}`;
  let inner = under;
  if (content) {
    inner += `<div class="item${draggable ? '' : ' fixed'}" ${draggable ? `data-drag="${station}:slot:${zone}:${idx}"` : ''} data-key="${key}">` +
      `${content}${pie ? `<div class="pie" data-pie="${key}"></div>` : ''}</div>`;
  }
  return `<div class="slot slot-${zone} ${cls}" data-drop="${station}:${zone}:${idx}">${inner}</div>`;
}

export function trash(station) {
  return `<div class="trash" data-drop="${station}:trash:0">${trashCan()}</div>`;
}

export function stationSign(icon) {
  return `<div class="station-sign">${icon}</div>`;
}
