// Aset makanan: bahan, state memasak, produk jadi, dan ikon pesanan.
import { svg, OUT, FLAVOR_COLORS, ICECREAM_COLORS } from './common.js';
import { BURGER_RECIPES, HOTDOG_RECIPES, PIZZA_RECIPES } from '../../js/menu.js';

// ------------------------------------------------------------------ BURGER
const BURGER_LAYER_H = { bun_bottom: 14, patty: 12, cheese: 5, veg: 7, sauce: 4, bun_top: 24 };

function burgerLayer(type, y) {
  switch (type) {
    case 'bun_bottom':
      return `<path d="M14 ${y - 14} H86 V${y - 6} Q86 ${y} 78 ${y} H22 Q14 ${y} 14 ${y - 6} Z" fill="#eaa557"/>`;
    case 'patty':
      return `<rect x="11" y="${y - 12}" width="78" height="12" rx="6" fill="#6b3a1e"/>` +
        `<path d="M24 ${y - 6} h8 M44 ${y - 6} h8 M64 ${y - 6} h8" stroke="#a8683c" stroke-width="2"/>`;
    case 'cheese':
      return `<path d="M10 ${y - 5} H90 L85 ${y + 3} L80 ${y} H34 L27 ${y + 5} L21 ${y} H10 Z" fill="#ffd23c"/>`;
    case 'veg':
      return `<path d="M9 ${y - 4} Q15 ${y - 10} 21 ${y - 5} Q27 ${y - 11} 33 ${y - 5} Q39 ${y - 11} 45 ${y - 5} Q51 ${y - 11} 57 ${y - 5} Q63 ${y - 11} 69 ${y - 5} Q75 ${y - 11} 81 ${y - 5} Q87 ${y - 10} 91 ${y - 4} L88 ${y} H12 Z" fill="#6cc04a"/>`;
    case 'sauce':
      return `<path d="M15 ${y - 4} H85 Q87 ${y} 82 ${y + 2} Q77 ${y - 1} 70 ${y + 1} H34 Q26 ${y + 4} 20 ${y} Q14 ${y} 15 ${y - 4} Z" fill="#d8352a"/>`;
    case 'bun_top':
      return `<path d="M11 ${y} Q11 ${y - 27} 50 ${y - 27} Q89 ${y - 27} 89 ${y} Z" fill="#eda24f"/>` +
        `<g fill="#fff6dc" stroke-width="1.5"><ellipse cx="36" cy="${y - 17}" rx="3" ry="1.8"/><ellipse cx="52" cy="${y - 21}" rx="3" ry="1.8"/><ellipse cx="66" cy="${y - 14}" rx="3" ry="1.8"/><ellipse cx="45" cy="${y - 10}" rx="3" ry="1.8"/></g>`;
    default:
      return '';
  }
}

export function burgerStack(layers) {
  const total = layers.reduce((s, l) => s + (BURGER_LAYER_H[l] || 0), 0);
  let y = Math.min(94, 50 + total / 2 + 2);
  let out = '';
  for (const l of layers) {
    out += burgerLayer(l, y);
    y -= BURGER_LAYER_H[l] || 0;
  }
  return svg('0 0 100 100', out);
}

export function patty(state) {
  const fill = { raw: '#e98a8a', cooked: '#6b3a1e', burnt: '#251510' }[state];
  let marks = '';
  if (state === 'raw') marks = `<g fill="#f6c0c0" stroke="none"><circle cx="38" cy="48" r="3"/><circle cx="60" cy="56" r="3"/><circle cx="52" cy="42" r="2.5"/><circle cx="44" cy="62" r="2.5"/></g>`;
  if (state === 'cooked') marks = `<path d="M30 40 L44 66 M46 36 L60 66 M62 38 L72 58" stroke="#3a1d0c" stroke-width="3"/>`;
  if (state === 'burnt') marks = `<path d="M34 44 l6 4 M56 40 l-4 6 M60 60 l6 -2" stroke="#555" stroke-width="2"/>`;
  return svg('0 0 100 100', `<ellipse cx="50" cy="52" rx="38" ry="24" fill="${fill}"/>${marks}`);
}

export function bunWhole() {
  return svg('0 0 100 100', burgerLayer('bun_bottom', 80) + burgerLayer('bun_top', 63));
}

export function vegStock() {
  return svg('0 0 100 100',
    `<path d="M14 60 Q20 30 50 26 Q80 30 86 60 Q70 74 50 70 Q30 74 14 60Z" fill="#6cc04a"/>` +
    `<path d="M50 30 V66 M50 46 L36 38 M50 52 L66 42" stroke="#3f8a2a" stroke-width="2"/>` +
    `<circle cx="70" cy="70" r="16" fill="#e8453a"/><circle cx="70" cy="70" r="9" fill="#f5776c" stroke-width="2"/>`);
}

export function cheeseStock() {
  return svg('0 0 100 100',
    `<path d="M18 30 H82 V76 H18 Z" fill="#ffd23c" transform="rotate(-6 50 53)"/>` +
    `<g fill="#f0b81f" stroke-width="2"><circle cx="36" cy="44" r="5"/><circle cx="62" cy="58" r="6"/><circle cx="44" cy="66" r="3.5"/></g>`);
}

export function bottle(color, capColor) {
  return svg('0 0 100 100',
    `<path d="M44 8 H56 L58 22 H42 Z" fill="${capColor}"/>` +
    `<path d="M34 24 H66 Q72 24 72 32 V86 Q72 94 64 94 H36 Q28 94 28 86 V32 Q28 24 34 24Z" fill="${color}"/>` +
    `<rect x="36" y="44" width="28" height="22" rx="4" fill="#fff6dc" stroke-width="2"/>`);
}

// ------------------------------------------------------------------ HOTDOG
const HOTBUN = { raw: '#f2cf8e', toasted: '#d8913c', burnt: '#3a2416' };
const SAUSAGE = { raw: '#eb9a86', cooked: '#b5442a', burnt: '#2b1610' };

export function hotBun(state) {
  const marks = state === 'toasted' ? `<path d="M30 46 l6 6 M48 44 l6 6 M66 46 l6 6" stroke="#9c5a1c" stroke-width="2.5"/>` : '';
  return svg('0 0 100 100',
    `<path d="M8 56 Q8 38 28 38 H72 Q92 38 92 56 Q92 70 76 70 H24 Q8 70 8 56Z" fill="${HOTBUN[state]}"/>` +
    `<path d="M20 54 Q50 62 80 54" fill="none" stroke-width="2.5"/>${marks}`);
}

export function sausage(state) {
  const marks = state === 'cooked' ? `<path d="M30 44 l6 12 M46 44 l6 12 M62 44 l6 12" stroke="#6e2414" stroke-width="2.5"/>` : '';
  return svg('0 0 100 100', `<rect x="8" y="40" width="84" height="20" rx="10" fill="${SAUSAGE[state]}"/>${marks}`);
}

export function hotdogAssembled(layers) {
  let out = '';
  // roti belakang
  out += `<path d="M8 54 Q8 34 28 36 H72 Q92 34 92 54 Z" fill="${HOTBUN.toasted}"/>`;
  if (layers.includes('sausage')) out += `<rect x="4" y="44" width="92" height="16" rx="8" fill="${SAUSAGE.cooked}"/>`;
  // roti depan
  out += `<path d="M8 54 Q8 72 26 72 H74 Q92 72 92 54 Q50 66 8 54Z" fill="#e2a050"/>`;
  if (layers.includes('mustard')) {
    out += `<path d="M14 50 L22 44 L30 52 L38 44 L46 52 L54 44 L62 52 L70 44 L78 52 L86 46" fill="none" stroke="#f2c21a" stroke-width="4"/>`;
  }
  return svg('0 0 100 100', out);
}

// ------------------------------------------------------------- DEEP FRIED
const FRY_COL = {
  fries: { raw: '#f6ecc4', cooked: '#f5b72e', burnt: '#3b2414' },
  nugget: { raw: '#f2e6cc', cooked: '#dc9a3a', burnt: '#36200f' },
  chicken: { raw: '#f3d3c0', cooked: '#c8742c', burnt: '#2e1a0c' },
};

function friesSticks(col, frost) {
  let s = '';
  const xs = [26, 36, 46, 56, 66, 74];
  xs.forEach((x, i) => {
    const top = 24 + (i % 3) * 6;
    s += `<rect x="${x - 4}" y="${top}" width="9" height="${56 - (i % 2) * 6}" rx="2" fill="${col}" transform="rotate(${(i - 2.5) * 5} ${x} 70)"/>`;
  });
  if (frost) s += `<g fill="#bfe6ff" stroke="none"><circle cx="32" cy="40" r="2.5"/><circle cx="58" cy="34" r="2.5"/><circle cx="70" cy="52" r="2"/></g>`;
  return s;
}

function nuggets(col, frost, n = 4) {
  const pos = [[32, 44], [66, 42], [34, 70], [66, 68]].slice(0, n);
  let s = pos.map(([x, y]) => `<path d="M${x - 14} ${y} Q${x - 14} ${y - 12} ${x} ${y - 11} Q${x + 15} ${y - 12} ${x + 13} ${y + 1} Q${x + 12} ${y + 12} ${x - 1} ${y + 11} Q${x - 15} ${y + 11} ${x - 14} ${y}Z" fill="${col}"/>`).join('');
  if (frost) s += `<g fill="#bfe6ff" stroke="none"><circle cx="28" cy="40" r="2.5"/><circle cx="70" cy="66" r="2.5"/></g>`;
  return s;
}

function drumstick(col, frost) {
  let s = `<path d="M60 58 L80 80" stroke-width="10" stroke="${OUT}"/><path d="M60 58 L80 80" stroke-width="5" stroke="#fff6e8"/>` +
    `<circle cx="82" cy="78" r="5" fill="#fff6e8"/><circle cx="78" cy="84" r="5" fill="#fff6e8"/>` +
    `<path d="M24 34 Q40 14 62 30 Q76 44 64 60 Q50 72 34 62 Q16 50 24 34Z" fill="${col}"/>`;
  if (frost) s += `<g fill="#bfe6ff" stroke="none"><circle cx="38" cy="36" r="3"/><circle cx="52" cy="50" r="2.5"/></g>`;
  return s;
}

export function friedItem(kind, state) {
  const col = FRY_COL[kind][state];
  const frost = state === 'raw';
  if (kind === 'fries') return svg('0 0 100 100', friesSticks(col, frost));
  if (kind === 'nugget') return svg('0 0 100 100', nuggets(col, frost));
  return svg('0 0 100 100', drumstick(col, frost));
}

export function friesHolder(filled) {
  let s = '';
  if (filled) s += friesSticks(FRY_COL.fries.cooked, false).replace(/rotate\(([-\d.]+) (\d+) 70\)/g, (m, a, x) => `rotate(${a} ${x} 70) translate(0 -6)`);
  s += `<path d="M22 46 H78 L70 92 H30 Z" fill="#d8352a"/><path d="M26 60 H74" stroke="#fff6dc" stroke-width="4"/>` +
    `<circle cx="50" cy="76" r="7" fill="#ffd23c" stroke-width="2"/>`;
  return svg('0 0 100 100', s);
}

export function foodBox(content) {
  let s = `<path d="M14 40 L26 18 H74 L86 40 Z" fill="#c98c4e"/>`; // tutup belakang
  if (content === 'nugget') s += `<g transform="translate(10 4) scale(0.8)">${nuggets(FRY_COL.nugget.cooked, false)}</g>`;
  if (content === 'chicken') s += `<g transform="translate(14 6) scale(0.72)">${drumstick(FRY_COL.chicken.cooked, false)}</g>`;
  s += `<path d="M12 50 H88 L80 90 H20 Z" fill="#e0a35e"/><path d="M28 62 H72" stroke="#b5743a" stroke-width="3"/>` +
    `<circle cx="50" cy="74" r="6" fill="#d8352a" stroke-width="2"/>`;
  return svg('0 0 100 100', s);
}

// ------------------------------------------------------------------ PIZZA
const PEP_POS = [1, 3, 5, 7, 9];
const PINE_POS = [2, 4, 6, 8];
function gridPos(n) {
  const i = n - 1;
  return [50 + ((i % 3) - 1) * 22, 50 + (Math.floor(i / 3) - 1) * 22];
}
function pepperoniAt(x, y) {
  return `<circle cx="${x}" cy="${y}" r="8" fill="#c62d2d" stroke-width="2"/><g fill="#8e1c1c" stroke="none"><circle cx="${x - 3}" cy="${y - 2}" r="1.5"/><circle cx="${x + 3}" cy="${y + 2}" r="1.5"/></g>`;
}
function pineAt(x, y) {
  return `<path d="M${x - 7} ${y + 6} L${x} ${y - 8} L${x + 7} ${y + 6} Z" fill="#ffd23c" stroke-width="2"/><path d="M${x - 3} ${y + 2} h6" stroke="#d9a90c" stroke-width="1.5"/>`;
}

export function pizza({ pep = false, pine = false, cooked = false } = {}) {
  let s = `<circle cx="50" cy="50" r="45" fill="${cooked ? '#e2a248' : '#f3dcae'}"/>` +
    `<circle cx="50" cy="50" r="36" fill="${cooked ? '#e0532f' : '#e66a4b'}" stroke-width="2"/>` +
    `<circle cx="50" cy="50" r="33" fill="${cooked ? '#ffd56a' : '#fff1c9'}" stroke="none" opacity="${cooked ? 0.9 : 0.7}"/>`;
  if (pep) PEP_POS.forEach(n => { const [x, y] = gridPos(n); s += pepperoniAt(x, y); });
  if (pine) PINE_POS.forEach(n => { const [x, y] = gridPos(n); s += pineAt(x, y); });
  if (cooked) s += `<g fill="#b5651d" stroke="none" opacity=".5"><circle cx="20" cy="40" r="2"/><circle cx="78" cy="64" r="2"/><circle cx="60" cy="16" r="2"/></g>`;
  return svg('0 0 100 100', s);
}

export function doughBall() {
  return svg('0 0 100 100', `<ellipse cx="50" cy="58" rx="36" ry="28" fill="#f5e2b8"/><path d="M30 50 Q40 40 52 42" fill="none" stroke="#fffaf0" stroke-width="4"/>`);
}

function bowl(inner) {
  return svg('0 0 100 100', `${inner}<path d="M10 52 H90 Q88 88 50 88 Q12 88 10 52Z" fill="#7fb7d9"/><path d="M18 64 H82" stroke="#cfe8f6" stroke-width="3"/>`);
}
export function pepperoniStock() {
  return bowl(pepperoniAt(32, 46) + pepperoniAt(50, 40) + pepperoniAt(68, 46));
}
export function pineappleStock() {
  return bowl(pineAt(32, 44) + pineAt(50, 38) + pineAt(68, 44));
}

// ------------------------------------------------------------------ DRINKS
export function glass(size, flavor) {
  const top = size === 'tall' ? 12 : 40;
  const wTop = size === 'tall' ? 22 : 24;
  let s = '';
  if (flavor) {
    const col = FLAVOR_COLORS[flavor];
    s += `<path d="M${36} ${top - 8} L46 ${top - 22}" stroke-width="5" stroke="${OUT}"/><path d="M36 ${top - 8} L46 ${top - 22}" stroke-width="2.5" stroke="#ff6b6b"/>`;
    s += `<path d="M${30 - wTop + 3} ${top + 6} H${30 + wTop - 3} L${30 + 14} 90 H${30 - 14} Z" fill="${col}" stroke="none" opacity="${flavor === 'clear' ? 0.75 : 1}"/>`;
    s += `<path d="M36 ${top - 8} L33 ${top + 12}" stroke-width="2.5" stroke="#ff6b6b"/>`;
  }
  s += `<path d="M${30 - wTop} ${top} H${30 + wTop} L${30 + 16} 94 H${30 - 16} Z" fill="rgba(235,248,255,.35)"/>`;
  s += `<path d="M${30 - wTop + 6} ${top + 8} L${30 - 12} 86" stroke="#fff" stroke-width="2.5" opacity=".8"/>`;
  return svg('0 -14 60 114', s); // ruang ekstra di atas untuk sedotan gelas tall
}

// ---------------------------------------------------------------- DESSERT
export function icecream(container, flavor) {
  let s = '';
  if (container === 'cone') {
    s += `<path d="M14 52 H46 L30 96 Z" fill="#e0a35e"/><path d="M20 62 L38 78 M40 62 L24 80 M26 52 L34 60" stroke="#b5743a" stroke-width="2"/>`;
  } else {
    s += `<path d="M10 56 H50 L44 92 H16 Z" fill="#7fc6e8"/><path d="M22 56 L20 92 M38 56 L40 92" stroke="#fff" stroke-width="3"/>`;
  }
  if (flavor) {
    const c = ICECREAM_COLORS[flavor];
    const base = container === 'cone' ? 52 : 56;
    s += `<path d="M8 ${base} Q6 ${base - 14} 18 ${base - 16} Q16 ${base - 30} 30 ${base - 30} Q44 ${base - 30} 42 ${base - 16} Q54 ${base - 14} 52 ${base} Z" fill="${c}"/>` +
      `<path d="M30 ${base - 30} Q34 ${base - 40} 28 ${base - 44}" fill="none" stroke-width="4" stroke="${OUT}"/><path d="M30 ${base - 30} Q34 ${base - 40} 28 ${base - 44}" fill="none" stroke-width="1.5" stroke="${c}"/>` +
      `<path d="M16 ${base - 10} Q30 ${base - 4} 44 ${base - 10}" fill="none" stroke-width="2"/>`;
  }
  return svg('0 0 60 100', s);
}

// ------------------------------------------------------- PRODUK / IKON
export function productArt(id) {
  if (BURGER_RECIPES[id]) return burgerStack(BURGER_RECIPES[id]);
  if (HOTDOG_RECIPES[id]) return hotdogAssembled(HOTDOG_RECIPES[id]);
  if (PIZZA_RECIPES[id]) return pizza({ ...PIZZA_RECIPES[id], cooked: true });
  if (id === 'fries') return friesHolder(true);
  if (id === 'nugget') return foodBox('nugget');
  if (id === 'chicken') return foodBox('chicken');
  if (id.startsWith('drink_')) { const [, size, f] = id.split('_'); return glass(size, f); }
  if (id.startsWith('icecream_')) { const [, c, f] = id.split('_'); return icecream(c, f); }
  return '';
}

// Satu lapisan burger, digambar dengan dasar di y = BURGER_LAYER_BASE.
// Dipakai untuk menyusun burger lapis demi lapis di dalam game.
export const BURGER_LAYER_BASE = 90;
export function burgerLayerArt(type) {
  return svg('0 0 100 100', burgerLayer(type, BURGER_LAYER_BASE));
}
