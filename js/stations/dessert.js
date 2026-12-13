// Stasiun Dessert (es krim): 5 dispenser rasa, cup / cone. Pengisian instan.
import { ICECREAM_FLAVORS } from '../menu.js';
import { icecream } from '../art/food.js';
import { iceDispenser, stationIcon } from '../art/equipment.js';
import { stockBin, slot, trash, stationSign } from './common.js';

const ID = 'dessert';

export default {
  id: ID,

  create() {
    return { disp: ICECREAM_FLAVORS.map(() => null) };
  },

  timers() { return []; },

  canDrop(st, src, zone, idx) {
    return src.kind === 'stock' && zone === 'disp' && !st.disp[idx];
  },

  drop(st, src, zone, idx) {
    st.disp[idx] = { container: src.zone };
    return { sfx: 'dispense' };
  },

  productOf(st, src) {
    if (src.kind !== 'slot') return null;
    const d = st.disp[src.idx];
    return d ? `icecream_${d.container}_${ICECREAM_FLAVORS[src.idx]}` : null;
  },

  clear(st, src) {
    if (src.kind === 'slot') st.disp[src.idx] = null;
  },

  render(st) {
    const disp = ICECREAM_FLAVORS.map((f, i) => {
      const d = st.disp[i];
      return `<div class="dispenser">${iceDispenser(f)}` +
        slot(ID, 'disp', i, d ? icecream(d.container, f) : '', { cls: 'disp-cell' }) + `</div>`;
    }).join('');
    return `${stationSign(stationIcon(ID))}
      <div class="eq-row grow"><div class="equip dispensers d5">${disp}</div></div>
      <div class="stock-row">
        ${stockBin(ID, 'cup', icecream('cup', null))}
        ${stockBin(ID, 'cone', icecream('cone', null))}
        ${trash(ID)}
      </div>`;
  },
};
