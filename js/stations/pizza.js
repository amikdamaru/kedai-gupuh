// Stasiun Pizza: area persiapan 1 pizza, oven 1 pizza. Pizza yang gosong di
// oven langsung hilang (lihat burnRemoves & day.js).
import { CONFIG } from '../config.js';
import { PIZZA_RECIPES } from '../menu.js';
import { pizza, doughBall, pepperoniStock, pineappleStock } from '../art/food.js';
import { stationIcon } from '../art/equipment.js';
import { cookPhase, stockBin, slot, trash, stationSign } from './common.js';

const ID = 'pizza';
const DEF = () => CONFIG.COOK.pizza;

export default {
  id: ID,

  create() {
    return { prep: [null], oven: [null] };
  },

  /** Dipanggil day.js saat pizza di oven gosong: pizza hilang. */
  burnRemoves(st) {
    st.oven[0] = null;
  },

  timers(st) {
    return st.oven[0] ? [{ key: `${ID}.oven.0`, slot: st.oven[0], def: DEF() }] : [];
  },

  canDrop(st, src, zone, idx, now) {
    const p = st.prep[0];
    if (src.kind === 'stock') {
      if (zone !== 'prep') return false;
      if (src.zone === 'dough') return !p;
      if (src.zone === 'pepperoni') return !!p && !p.pep;
      if (src.zone === 'pineapple') return !!p && !p.pine;
      return false;
    }
    if (src.zone === 'prep') return zone === 'oven' && !st.oven[0] && (p.pep || p.pine);
    if (src.zone === 'oven') {
      // Pizza diambil sebelum matang -> hanya bisa dimasukkan ulang ke oven (mulai dari nol).
      return zone === 'oven' && cookPhase(st.oven[0].start, DEF(), now).phase === 'cooking';
    }
    return false;
  },

  drop(st, src, zone, idx, now) {
    if (src.kind === 'stock') {
      if (src.zone === 'dough') st.prep[0] = { pep: false, pine: false };
      if (src.zone === 'pepperoni') st.prep[0].pep = true;
      if (src.zone === 'pineapple') st.prep[0].pine = true;
      return { sfx: 'place' };
    }
    if (src.zone === 'prep') {
      st.oven[0] = { ...st.prep[0], start: now };
      st.prep[0] = null;
      return { sfx: 'place' };
    }
    st.oven[0].start = now;
    return { sfx: 'place' };
  },

  productOf(st, src, now) {
    if (src.kind !== 'slot' || src.zone !== 'oven') return null;
    const o = st.oven[0];
    if (!o || cookPhase(o.start, DEF(), now).phase !== 'cooked') return null;
    for (const [id, r] of Object.entries(PIZZA_RECIPES)) {
      if (r.pep === o.pep && r.pine === o.pine) return id;
    }
    return 'wrong';
  },

  clear(st, src) {
    if (src.kind === 'slot') st[src.zone][src.idx] = null;
  },

  render(st, now) {
    const o = st.oven[0];
    let ovenContent = '';
    let cooked = false;
    if (o) {
      cooked = cookPhase(o.start, DEF(), now).phase === 'cooked';
      ovenContent = pizza({ pep: o.pep, pine: o.pine, cooked });
    }
    const p = st.prep[0];
    return `${stationSign(stationIcon(ID))}
      <div class="eq-row"><div class="equip oven">
        <div class="oven-top"></div>
        ${slot(ID, 'oven', 0, ovenContent, { pie: !!o, cls: 'oven-cell' })}
      </div></div>
      <div class="eq-row"><div class="equip prep">
        ${slot(ID, 'prep', 0, p ? pizza({ pep: p.pep, pine: p.pine }) : '', { cls: 'prep-cell' })}
      </div></div>
      <div class="stock-row">
        ${stockBin(ID, 'dough', doughBall())}
        ${stockBin(ID, 'pepperoni', pepperoniStock())}
        ${stockBin(ID, 'pineapple', pineappleStock())}
        ${trash(ID)}
      </div>`;
  },
};
