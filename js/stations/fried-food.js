// Stasiun Deep Fried: fryer 3 slot, tray 3 wadah (holder kentang / box).
// Asumsi: 1 slot fryer = 1 porsi (kentang 1 porsi, nugget 4 buah, ayam 1 paha).
import { CONFIG } from '../config.js';
import { FRIED_CONTAINER } from '../menu.js';
import { friedItem, friesHolder, foodBox } from '../art/food.js';
import { stationIcon } from '../art/equipment.js';
import { cookPhase, artState, stockBin, slot, trash, stationSign } from './common.js';

const ID = 'fried';
const FOODS = ['fries', 'nugget', 'chicken'];

function containerArt(c) {
  return c.container === 'holder' ? friesHolder(!!c.content) : foodBox(c.content);
}

export default {
  id: ID,

  create() {
    return { fryer: [null, null, null], tray: [null, null, null] };
  },

  timers(st) {
    return st.fryer.map((s, i) => (s ? { key: `${ID}.fryer.${i}`, slot: s, def: CONFIG.COOK[s.kind] } : null)).filter(Boolean);
  },

  canDrop(st, src, zone, idx, now) {
    if (src.kind === 'stock') {
      if (FOODS.includes(src.zone)) return zone === 'fryer' && !st.fryer[idx];
      return zone === 'tray' && !st.tray[idx]; // holder / box
    }
    if (src.zone === 'fryer') {
      const s = st.fryer[src.idx];
      const ph = cookPhase(s.start, CONFIG.COOK[s.kind], now).phase;
      if (ph === 'cooking') return zone === 'fryer' && (!st.fryer[idx] || idx === src.idx);
      if (ph === 'cooked') {
        const t = st.tray[idx];
        return zone === 'tray' && !!t && !t.content && t.container === FRIED_CONTAINER[s.kind];
      }
    }
    return false;
  },

  drop(st, src, zone, idx, now) {
    if (src.kind === 'stock') {
      if (FOODS.includes(src.zone)) { st.fryer[idx] = { kind: src.zone, start: now }; return { sfx: 'fry' }; }
      st.tray[idx] = { container: src.zone, content: null };
      return { sfx: 'place' };
    }
    const s = st.fryer[src.idx];
    const ph = cookPhase(s.start, CONFIG.COOK[s.kind], now).phase;
    st.fryer[src.idx] = null;
    if (ph === 'cooking') { st.fryer[idx] = { kind: s.kind, start: now }; return { sfx: 'fry' }; }
    st.tray[idx].content = s.kind;
    return { sfx: 'place' };
  },

  productOf(st, src) {
    if (src.kind !== 'slot' || src.zone !== 'tray') return null;
    const t = st.tray[src.idx];
    return t && t.content ? t.content : null;
  },

  clear(st, src) {
    if (src.kind === 'slot') st[src.zone][src.idx] = null;
  },

  render(st, now) {
    const fryer = st.fryer.map((s, i) => {
      if (!s) return slot(ID, 'fryer', i, '', { cls: 'basket' });
      const ph = cookPhase(s.start, CONFIG.COOK[s.kind], now).phase;
      return slot(ID, 'fryer', i, friedItem(s.kind, artState(ph)), { pie: true, cls: 'basket' });
    }).join('');
    const tray = st.tray.map((t, i) => slot(ID, 'tray', i, t ? containerArt(t) : '', { cls: 'tray-cell' })).join('');
    return `${stationSign(stationIcon(ID))}
      <div class="eq-row"><div class="equip fryer">${fryer}</div></div>
      <div class="eq-row"><div class="equip tray">${tray}</div></div>
      <div class="stock-row">
        ${stockBin(ID, 'fries', friedItem('fries', 'raw'), 'frozen')}
        ${stockBin(ID, 'nugget', friedItem('nugget', 'raw'), 'frozen')}
        ${stockBin(ID, 'chicken', friedItem('chicken', 'raw'), 'frozen')}
        ${stockBin(ID, 'holder', friesHolder(false))}
        ${stockBin(ID, 'box', foodBox(null))}
        ${trash(ID)}
      </div>`;
  },
};
