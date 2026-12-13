// Stasiun Drinks: 10 dispenser rasa, masing-masing 1 gelas. Pengisian instan.
import { DRINK_FLAVORS } from '../menu.js';
import { glass } from '../art/food.js';
import { drinkDispenser, stationIcon } from '../art/equipment.js';
import { stockBin, slot, trash, stationSign } from './common.js';

const ID = 'drinks';

export default {
  id: ID,

  create() {
    return { disp: DRINK_FLAVORS.map(() => null) };
  },

  timers() { return []; },

  canDrop(st, src, zone, idx) {
    return src.kind === 'stock' && zone === 'disp' && !st.disp[idx];
  },

  drop(st, src, zone, idx) {
    st.disp[idx] = { size: src.zone === 'glass_tall' ? 'tall' : 'normal' };
    return { sfx: 'dispense' };
  },

  productOf(st, src) {
    if (src.kind !== 'slot') return null;
    const g = st.disp[src.idx];
    return g ? `drink_${g.size}_${DRINK_FLAVORS[src.idx]}` : null;
  },

  clear(st, src) {
    if (src.kind === 'slot') st.disp[src.idx] = null;
  },

  render(st) {
    const disp = DRINK_FLAVORS.map((f, i) => {
      const g = st.disp[i];
      return `<div class="dispenser">${drinkDispenser(f)}` +
        slot(ID, 'disp', i, g ? glass(g.size, f) : '', { cls: 'disp-cell' }) + `</div>`;
    }).join('');
    return `${stationSign(stationIcon(ID))}
      <div class="eq-row grow"><div class="equip dispensers d10">${disp}</div></div>
      <div class="stock-row">
        ${stockBin(ID, 'glass_normal', glass('normal', null))}
        ${stockBin(ID, 'glass_tall', glass('tall', null))}
        ${trash(ID)}
      </div>`;
  },
};
