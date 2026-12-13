// Ekspor semua aset SVG menjadi file terpisah di assets/images/.
//
//   node tools/export-assets.mjs           -> hanya menulis file yang BELUM ada
//   node tools/export-assets.mjs --force   -> menimpa semua file (hasil edit hilang!)
//
// Setelah itu daftar aset untuk preload & service worker diperbarui otomatis.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as F from './art-src/food.js';
import { customerArt, CUSTOMER_MODELS } from './art-src/customers.js';
import * as E from './art-src/equipment.js';
import { ASSET } from '../js/art/paths.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const IMG = path.join(ROOT, 'assets/images');
const force = process.argv.includes('--force');

const DRINK_FLAVORS = ['brown', 'pink', 'white', 'clear', 'blue', 'red', 'green', 'yellow', 'orange', 'purple'];
const ICE_FLAVORS = ['brown', 'pink', 'white', 'green', 'yellow'];

const items = []; // [relPath, svgString]
const add = (p, s) => items.push([p, s]);

// Pelanggan
for (const model of Object.keys(CUSTOMER_MODELS)) {
  for (const angry of [false, true]) {
    add(ASSET.customer(model, angry, 'active'), customerArt(model, angry, 'active'));
    add(ASSET.customer(model, angry, 'queue'), customerArt(model, angry, 'queue'));
  }
}
// Burger
for (const l of ['bun_bottom', 'patty', 'cheese', 'veg', 'sauce', 'bun_top']) add(ASSET.burgerLayer(l), F.burgerLayerArt(l));
for (const s of ['raw', 'cooked', 'burnt']) add(ASSET.patty(s), F.patty(s));
add(ASSET.stock('burger', 'bun'), F.bunWhole());
add(ASSET.stock('burger', 'veg'), F.vegStock());
add(ASSET.stock('burger', 'cheese'), F.cheeseStock());
add(ASSET.stock('burger', 'sauce'), F.bottle('#d8352a', '#f5f0e6'));
// Hotdog
for (const s of ['raw', 'toasted', 'burnt']) add(ASSET.hotBun(s), F.hotBun(s));
for (const s of ['raw', 'cooked', 'burnt']) add(ASSET.sausage(s), F.sausage(s));
add(ASSET.stock('hotdog', 'mustard'), F.bottle('#f2c21a', '#f5f0e6'));
for (const sa of [false, true]) for (const mu of [false, true]) {
  add(ASSET.hotdog(sa, mu), F.hotdogAssembled(['bun', ...(sa ? ['sausage'] : []), ...(mu ? ['mustard'] : [])]));
}
// Deep fried
for (const k of ['fries', 'nugget', 'chicken']) for (const s of ['raw', 'cooked', 'burnt']) add(ASSET.fried(k, s), F.friedItem(k, s));
add(ASSET.holder(false), F.friesHolder(false));
add(ASSET.holder(true), F.friesHolder(true));
for (const c of [null, 'nugget', 'chicken']) add(ASSET.box(c), F.foodBox(c));
// Pizza
add(ASSET.stock('pizza', 'dough'), F.doughBall());
add(ASSET.stock('pizza', 'pepperoni'), F.pepperoniStock());
add(ASSET.stock('pizza', 'pineapple'), F.pineappleStock());
for (const pep of [false, true]) for (const pine of [false, true]) for (const cooked of [false, true]) {
  add(ASSET.pizza(pep, pine, cooked), F.pizza({ pep, pine, cooked }));
}
// Minuman
for (const size of ['normal', 'tall']) {
  add(ASSET.glass(size, null), F.glass(size, null));
  for (const f of DRINK_FLAVORS) add(ASSET.glass(size, f), F.glass(size, f));
}
for (const f of DRINK_FLAVORS) add(ASSET.drinkDispenser(f), E.drinkDispenser(f));
// Dessert
for (const c of ['cup', 'cone']) {
  add(ASSET.icecream(c, null), F.icecream(c, null));
  for (const f of ICE_FLAVORS) add(ASSET.icecream(c, f), F.icecream(c, f));
}
for (const f of ICE_FLAVORS) add(ASSET.iceDispenser(f), E.iceDispenser(f));
// UI & branding
add(ASSET.trash(), E.trashCan());
['#ffd23c', '#fff6c2', '#ffb03c'].forEach((c, i) => add(ASSET.sparkle(i), E.sparkle(c)));
add(ASSET.logo(), E.logoArt());

// Jadikan file SVG mandiri: buang class, tambahkan width/height dari viewBox.
function standalone(s) {
  return '<?xml version="1.0" encoding="UTF-8"?>\n' + s
    .replace(/ class="[^"]*"/, '')
    .replace(/ aria-hidden="true"/, '')
    .replace(/viewBox="([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"/, (m, x, y, w, h) => `width="${w}" height="${h}" ${m}`) + '\n';
}

let written = 0, skipped = 0;
for (const [rel, s] of items) {
  const file = path.join(IMG, rel);
  if (!force && fs.existsSync(file)) { skipped++; continue; }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, standalone(s));
  written++;
}

// Daftar seluruh file di assets/images (termasuk yang kamu tambahkan sendiri)
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(d =>
    d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]);
}
const imgs = walk(IMG).map(f => path.relative(ROOT, f).split(path.sep).join('/')).sort();
fs.writeFileSync(path.join(ROOT, 'js/art/asset-list.js'),
  '// DIBUAT OTOMATIS oleh tools/export-assets.mjs - jangan diedit manual.\n' +
  `export const IMAGE_FILES = ${JSON.stringify(imgs, null, 2)};\n`);

console.log(`aset: ${items.length} total, ${written} ditulis, ${skipped} dilewati (sudah ada). File gambar terdaftar: ${imgs.length}`);

// Perbarui daftar cache service worker
await import('./update-sw.mjs');
