// Stasiun Burger: grill 2 patty, tray perakitan 2 burger.
import { CONFIG } from '../config.js';
import { BURGER_RECIPES } from '../menu.js';
import { burgerStack, patty, bunWhole, vegStock, cheeseStock, bottle } from '../art/food.js';
import { stationIcon } from '../art/equipment.js';
import { cookPhase, artState, stockBin, slot, trash, stationSign } from './common.js';

const ID = 'burger';
const DEF = () => CONFIG.COOK.patty;
// Bahan stok -> lapisan burger
const STOCK_LAYER = { veg: 'veg', cheese: 'cheese', sauce: 'sauce' };

function finished(t) {
  return t && t.layers[t.layers.length - 1] === 'bun_top';
}

function trayAcceptsTopping(t) {
  return t && !finished(t);
}

export default {
  id: ID,

  create() {
    return { grill: [null, null], tray: [null, null] };
  },

  timers(st) {
    return st.grill.map((s, i) => (s ? { key: `${ID}.grill.${i}`, slot: s, def: DEF() } : null)).filter(Boolean);
  },

  canDrop(st, src, zone, idx, now) {
    if (src.kind === 'stock') {
      if (src.zone === 'patty') return zone === 'grill' && !st.grill[idx];
      if (zone !== 'tray') return false;
      const t = st.tray[idx];
      if (src.zone === 'bun') return !t || trayAcceptsTopping(t);
      return trayAcceptsTopping(t);
    }
    if (src.zone === 'grill') {
      const ph = cookPhase(st.grill[src.idx].start, DEF(), now).phase;
      if (ph === 'cooking') return zone === 'grill' && (!st.grill[idx] || idx === src.idx);
      if (ph === 'cooked') return zone === 'tray' && trayAcceptsTopping(st.tray[idx]);
      return false;
    }
    return false; // burger di tray hanya ke pelanggan / tempat sampah
  },

  drop(st, src, zone, idx, now) {
    if (src.kind === 'stock') {
      if (src.zone === 'patty') { st.grill[idx] = { start: now }; return { sfx: 'grill' }; }
      if (src.zone === 'bun') {
        if (!st.tray[idx]) st.tray[idx] = { layers: ['bun_bottom'] };
        else st.tray[idx].layers.push('bun_top');
        return { sfx: 'place' };
      }
      st.tray[idx].layers.push(STOCK_LAYER[src.zone]);
      return { sfx: 'place' };
    }
    // dari grill
    const ph = cookPhase(st.grill[src.idx].start, DEF(), now).phase;
    st.grill[src.idx] = null;
    if (ph === 'cooking') { st.grill[idx] = { start: now }; return { sfx: 'grill' }; }
    st.tray[idx].layers.push('patty');
    return { sfx: 'place' };
  },

  productOf(st, src) {
    if (src.kind !== 'slot' || src.zone !== 'tray') return null;
    const t = st.tray[src.idx];
    if (!finished(t)) return null;
    for (const [id, layers] of Object.entries(BURGER_RECIPES)) {
      if (layers.length === t.layers.length && layers.every((l, i) => l === t.layers[i])) return id;
    }
    return 'wrong';
  },

  clear(st, src) {
    if (src.kind === 'slot') st[src.zone][src.idx] = null;
  },

  render(st, now) {
    const grill = st.grill.map((s, i) => {
      if (!s) return slot(ID, 'grill', i, '');
      const ph = cookPhase(s.start, DEF(), now).phase;
      return slot(ID, 'grill', i, patty(artState(ph)), { pie: true });
    }).join('');
    const tray = st.tray.map((t, i) => slot(ID, 'tray', i, t ? burgerStack(t.layers) : '', { cls: 'tray-cell' })).join('');
    return `${stationSign(stationIcon(ID))}
      <div class="eq-row"><div class="equip grill">${grill}</div></div>
      <div class="eq-row"><div class="equip tray">${tray}</div></div>
      <div class="stock-row">
        ${stockBin(ID, 'bun', bunWhole())}
        ${stockBin(ID, 'patty', patty('raw'))}
        ${stockBin(ID, 'cheese', cheeseStock())}
        ${stockBin(ID, 'veg', vegStock())}
        ${stockBin(ID, 'sauce', bottle('#d8352a', '#f5f0e6'))}
        ${trash(ID)}
      </div>`;
  },
};
