// Aset makanan: memuat file gambar dari assets/images/ (lihat paths.js).
import { ASSET } from './paths.js';
import { BURGER_RECIPES, HOTDOG_RECIPES, PIZZA_RECIPES } from '../menu.js';
import { IMAGE_FILES } from './asset-list.js';

export const IMG_ROOT = 'assets/images/';
const AVAILABLE = new Set(IMAGE_FILES);

/** Pakai versi .webp (hasil tools/ai-import.mjs) jika ada, selain itu SVG bawaan. */
export function resolve(rel) {
  const webp = rel.replace(/\.svg$/, '.webp');
  return IMG_ROOT + (AVAILABLE.has(IMG_ROOT + webp) ? webp : rel);
}

export function img(rel, cls = '') {
  return `<img class="art ${cls}" src="${resolve(rel)}" alt="" draggable="false">`;
}

// ------------------------------------------------------------------ BURGER
// Burger disusun lapis demi lapis dari file assets/images/burger/lapis-*.svg.
// Tiap file lapisan digambar dengan dasar di y = 90 (kanvas 100 x 100).
const LAYER_BASE = 90;
const LAYER_H = { bun_bottom: 14, patty: 12, cheese: 5, veg: 7, sauce: 4, bun_top: 24 };

export function burgerStack(layers) {
  const total = layers.reduce((s, l) => s + (LAYER_H[l] || 0), 0);
  let y = Math.min(94, 50 + total / 2 + 2);
  let out = '';
  for (const l of layers) {
    out += `<image href="${resolve(ASSET.burgerLayer(l))}" x="0" y="${y - LAYER_BASE}" width="100" height="100"/>`;
    y -= LAYER_H[l] || 0;
  }
  return `<svg class="art" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${out}</svg>`;
}

export const patty = s => img(ASSET.patty(s));
export const bunWhole = () => img(ASSET.stock('burger', 'bun'));
export const vegStock = () => img(ASSET.stock('burger', 'veg'));
export const cheeseStock = () => img(ASSET.stock('burger', 'cheese'));
export const sauceStock = () => img(ASSET.stock('burger', 'sauce'));

// ------------------------------------------------------------------ HOTDOG
export const hotBun = s => img(ASSET.hotBun(s));
export const sausage = s => img(ASSET.sausage(s));
export const mustardStock = () => img(ASSET.stock('hotdog', 'mustard'));
export const hotdogAssembled = layers => img(ASSET.hotdog(layers.includes('sausage'), layers.includes('mustard')));

// ------------------------------------------------------------- DEEP FRIED
export const friedItem = (kind, s) => img(ASSET.fried(kind, s));
export const friesHolder = filled => img(ASSET.holder(filled));
export const foodBox = content => img(ASSET.box(content));

// ------------------------------------------------------------------ PIZZA
export const pizza = ({ pep = false, pine = false, cooked = false } = {}) => img(ASSET.pizza(pep, pine, cooked));
export const doughBall = () => img(ASSET.stock('pizza', 'dough'));
export const pepperoniStock = () => img(ASSET.stock('pizza', 'pepperoni'));
export const pineappleStock = () => img(ASSET.stock('pizza', 'pineapple'));

// ------------------------------------------------------- MINUMAN & DESSERT
export const glass = (size, flavor) => img(ASSET.glass(size, flavor));
export const icecream = (container, flavor) => img(ASSET.icecream(container, flavor));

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
