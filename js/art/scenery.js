// Gambar latar & peralatan (hasil tools/ai-import.mjs, lembar 08-17).
// Kalau file .webp-nya belum ada, tampilan CSS bawaan tetap dipakai.
import { IMAGE_FILES } from './asset-list.js';

const ROOT = 'assets/images/';

/** Latar: digambar penuh (cover), menempel ke bawah agar meja selalu terlihat. */
export const BACKGROUNDS = [
  { file: 'latar/menu.webp', sel: '#menu', pos: 'center center' },
  { file: 'latar/antrean.webp', sel: '#queue', pos: 'center bottom' },
  { file: 'latar/stasiun-burger.webp', sel: '.st-burger', pos: 'center bottom' },
  { file: 'latar/stasiun-hotdog.webp', sel: '.st-hotdog', pos: 'center bottom' },
  { file: 'latar/stasiun-gorengan.webp', sel: '.st-fried', pos: 'center bottom' },
  { file: 'latar/stasiun-pizza.webp', sel: '.st-pizza', pos: 'center bottom' },
  { file: 'latar/stasiun-minuman.webp', sel: '.st-drinks', pos: 'center bottom' },
  { file: 'latar/stasiun-dessert.webp', sel: '.st-dessert', pos: 'center bottom' },
];

/** Peralatan: gambar direntangkan pas ke kotak alat; slot jadi transparan. */
export const EQUIPMENT = [
  { file: 'peralatan/grill-burger.webp', sel: '.st-burger .grill' },
  { file: 'peralatan/nampan-2.webp', sel: '.st-burger .tray, .st-hotdog .tray' },
  { file: 'peralatan/grill-sosis.webp', sel: '.st-hotdog .grill' },
  { file: 'peralatan/pemanggang-roti.webp', sel: '.st-hotdog .toaster' },
  { file: 'peralatan/penggorengan.webp', sel: '.st-fried .fryer' },
  { file: 'peralatan/nampan-3.webp', sel: '.st-fried .tray' },
  { file: 'peralatan/oven.webp', sel: '.st-pizza .oven' },
  { file: 'peralatan/papan-pizza.webp', sel: '.st-pizza .prep' },
  { file: 'peralatan/panel-minuman.webp', sel: '.st-drinks .dispensers' },
  { file: 'peralatan/panel-dessert.webp', sel: '.st-dessert .dispensers' },
];

const each = (sel, suffix) => sel.split(',').map(s => s.trim() + suffix).join(', ');

/** Pasang aturan CSS untuk gambar yang sudah tersedia. */
export function applyScenery() {
  const have = new Set(IMAGE_FILES);
  let css = '';
  for (const b of BACKGROUNDS) {
    if (!have.has(ROOT + b.file)) continue;
    css += `${b.sel} { background: url("${ROOT + b.file}") ${b.pos} / cover no-repeat, #f4d7a0; }\n`;
  }
  for (const e of EQUIPMENT) {
    if (!have.has(ROOT + e.file)) continue;
    css += `${e.sel} { background: url("${ROOT + e.file}") 0 0 / 100% 100% no-repeat; background-origin: border-box; ` +
      'border-color: transparent; border-radius: 0; box-shadow: none; }\n';
    css += `${each(e.sel, ' .slot:not(.disp-cell)')}, ${each(e.sel, ' .oven-top')} ` +
      '{ background: transparent; border-color: transparent; box-shadow: none; }\n';
  }
  if (!css) return;
  const style = document.createElement('style');
  style.id = 'scenery';
  style.textContent = css;
  document.head.appendChild(style);
}
