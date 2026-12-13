// Stasiun Hotdog: grill sosis 2, toaster roti 2, tray perakitan 2.
import { CONFIG } from '../config.js';
import { HOTDOG_RECIPES } from '../menu.js';
import { hotBun, sausage, hotdogAssembled, bottle } from '../art/food.js';
import { stationIcon } from '../art/equipment.js';
import { cookPhase, artState, stockBin, slot, trash, stationSign } from './common.js';

const ID = 'hotdog';
const DEFS = { grill: () => CONFIG.COOK.sausage, toaster: () => CONFIG.COOK.hotbun };

export default {
  id: ID,

  create() {
    return { grill: [null, null], toaster: [null, null], tray: [null, null] };
  },

  timers(st) {
    const out = [];
    for (const z of ['grill', 'toaster']) {
      st[z].forEach((s, i) => { if (s) out.push({ key: `${ID}.${z}.${i}`, slot: s, def: DEFS[z]() }); });
    }
    return out;
  },

  canDrop(st, src, zone, idx, now) {
    const t = zone === 'tray' ? st.tray[idx] : null;
    if (src.kind === 'stock') {
      if (src.zone === 'hotbun') return zone === 'toaster' && !st.toaster[idx];
      if (src.zone === 'sausage') return zone === 'grill' && !st.grill[idx];
      if (src.zone === 'mustard') return zone === 'tray' && !!t && !t.layers.includes('mustard');
      return false;
    }
    if (src.zone === 'grill' || src.zone === 'toaster') {
      const ph = cookPhase(st[src.zone][src.idx].start, DEFS[src.zone](), now).phase;
      if (ph === 'cooking') return zone === src.zone && (!st[zone][idx] || idx === src.idx);
      if (ph !== 'cooked' || zone !== 'tray') return false;
      if (src.zone === 'toaster') return !t;
      return !!t && !t.layers.includes('sausage');
    }
    return false;
  },

  drop(st, src, zone, idx, now) {
    if (src.kind === 'stock') {
      if (src.zone === 'mustard') { st.tray[idx].layers.push('mustard'); return { sfx: 'place' }; }
      st[zone][idx] = { start: now };
      return { sfx: 'grill' };
    }
    const ph = cookPhase(st[src.zone][src.idx].start, DEFS[src.zone](), now).phase;
    const from = src.zone;
    st[from][src.idx] = null;
    if (ph === 'cooking') { st[zone][idx] = { start: now }; return { sfx: 'grill' }; }
    if (from === 'toaster') st.tray[idx] = { layers: ['bun'] };
    else st.tray[idx].layers.push('sausage');
    return { sfx: 'place' };
  },

  productOf(st, src) {
    if (src.kind !== 'slot' || src.zone !== 'tray') return null;
    const t = st.tray[src.idx];
    if (!t || !t.layers.includes('sausage')) return null; // belum lengkap
    for (const [id, layers] of Object.entries(HOTDOG_RECIPES)) {
      if (layers.length === t.layers.length && layers.every((l, i) => l === t.layers[i])) return id;
    }
    return 'wrong';
  },

  clear(st, src) {
    if (src.kind === 'slot') st[src.zone][src.idx] = null;
  },

  render(st, now) {
    const cookSlots = (zone, artFn) => st[zone].map((s, i) => {
      if (!s) return slot(ID, zone, i, '');
      const ph = cookPhase(s.start, DEFS[zone](), now).phase;
      const state = ph === 'cooked' && zone === 'toaster' ? 'toasted' : (ph === 'cooked' ? 'cooked' : artState(ph));
      return slot(ID, zone, i, artFn(state), { pie: true });
    }).join('');
    const tray = st.tray.map((t, i) => slot(ID, 'tray', i, t ? hotdogAssembled(t.layers) : '', { cls: 'tray-cell' })).join('');
    return `${stationSign(stationIcon(ID))}
      <div class="eq-row two">
        <div class="equip grill">${cookSlots('grill', sausage)}</div>
        <div class="equip toaster">${cookSlots('toaster', hotBun)}</div>
      </div>
      <div class="eq-row"><div class="equip tray">${tray}</div></div>
      <div class="stock-row">
        ${stockBin(ID, 'hotbun', hotBun('raw'))}
        ${stockBin(ID, 'sausage', sausage('raw'))}
        ${stockBin(ID, 'mustard', bottle('#f2c21a', '#f5f0e6'))}
        ${trash(ID)}
      </div>`;
  },
};
