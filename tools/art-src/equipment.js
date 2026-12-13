// Aset peralatan statis, logo, dan efek. Peralatan berbentuk wadah/slot
// (grill, tray, fryer, oven, dll.) dibangun dengan CSS di components.css.
import { svg, OUT, FLAVOR_COLORS, ICECREAM_COLORS } from './common.js';
import { burgerStack, hotdogAssembled, friesHolder, pizza, glass, icecream } from './food.js';

export function drinkDispenser(flavor) {
  const c = FLAVOR_COLORS[flavor];
  return svg('0 0 60 70',
    `<rect x="6" y="4" width="48" height="44" rx="8" fill="#e9e2d3"/>` +
    `<rect x="12" y="10" width="36" height="22" rx="5" fill="${c}" opacity="${flavor === 'clear' ? 0.8 : 1}"/>` +
    `<path d="M16 16 Q22 12 26 16" stroke="#fff" stroke-width="2.5" fill="none" opacity=".8"/>` +
    `<rect x="24" y="48" width="12" height="10" rx="2" fill="#8d8f96"/>` +
    `<circle cx="44" cy="40" r="3.5" fill="${c}" stroke-width="2"/>`, 'dispenser-art');
}

export function iceDispenser(flavor) {
  const c = ICECREAM_COLORS[flavor];
  return svg('0 0 60 70',
    `<rect x="6" y="4" width="48" height="44" rx="10" fill="#f4eee4"/>` +
    `<path d="M16 30 Q14 20 24 18 Q24 8 30 8 Q36 8 36 18 Q46 20 44 30 Z" fill="${c}"/>` +
    `<rect x="22" y="48" width="16" height="12" rx="3" fill="#8d8f96"/>` +
    `<path d="M26 60 L30 66 L34 60" fill="#8d8f96"/>`, 'dispenser-art');
}

export function trashCan() {
  return svg('0 0 100 100',
    `<rect x="18" y="20" width="64" height="10" rx="4" fill="#6f8f6a"/>` +
    `<rect x="40" y="12" width="20" height="8" rx="3" fill="#6f8f6a"/>` +
    `<path d="M24 32 H76 L70 92 H30 Z" fill="#88aa82"/>` +
    `<path d="M38 42 L40 84 M50 42 V84 M62 42 L60 84" stroke-width="2.5"/>`, 'trash-art');
}

export function sparkle(color = '#ffd23c') {
  return svg('0 0 40 40', `<path d="M20 2 L24 16 L38 20 L24 24 L20 38 L16 24 L2 20 L16 16 Z" fill="${color}" stroke-width="2"/>`);
}

export function stationIcon(id) {
  switch (id) {
    case 'burger': return burgerStack(['bun_bottom', 'patty', 'cheese', 'veg', 'sauce', 'bun_top']);
    case 'hotdog': return hotdogAssembled(['bun', 'sausage', 'mustard']);
    case 'fried': return friesHolder(true);
    case 'pizza': return pizza({ pep: true, pine: true, cooked: true });
    case 'drinks': return glass('tall', 'orange');
    case 'dessert': return icecream('cone', 'pink');
    default: return '';
  }
}

export function logoArt() {
  // Logo: topi koki + burger kecil. Teks judul dibuat dengan HTML/CSS.
  return svg('0 0 120 112',
    `<path d="M30 52 Q14 50 16 34 Q18 20 34 22 Q38 6 58 8 Q76 6 82 22 Q100 20 102 36 Q102 50 88 52 Z" fill="#fffaf0"/>` +
    `<rect x="32" y="50" width="56" height="18" rx="4" fill="#fffaf0"/>` +
    `<path d="M44 52 V66 M60 52 V66 M76 52 V66" stroke-width="2"/>` +
    `<g transform="translate(30 58) scale(0.6)">${burgerInner()}</g>`, 'logo-art');
}

function burgerInner() {
  // Burger sederhana tanpa wrapper <svg> agar dapat ditempel di logo.
  return `<path d="M14 72 H86 V80 Q86 86 78 86 H22 Q14 86 14 80 Z" fill="#eaa557" stroke="${OUT}" stroke-width="3"/>` +
    `<rect x="11" y="60" width="78" height="12" rx="6" fill="#6b3a1e" stroke="${OUT}" stroke-width="3"/>` +
    `<path d="M10 56 H90 L85 64 H15 Z" fill="#ffd23c" stroke="${OUT}" stroke-width="3"/>` +
    `<path d="M11 56 Q11 29 50 29 Q89 29 89 56 Z" fill="#eda24f" stroke="${OUT}" stroke-width="3"/>`;
}
