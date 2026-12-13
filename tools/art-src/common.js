// Palet & helper SVG bersama. Semua aset digambar lokal sebagai SVG
// (gaya kartun, outline cokelat tegas) sehingga game bisa offline.

export const OUT = '#4a2a16';      // warna outline
export const SW = 3;               // tebal outline standar

export function svg(viewBox, inner, cls = '') {
  return `<svg class="art ${cls}" viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">` +
    `<g stroke="${OUT}" stroke-width="${SW}" stroke-linejoin="round" stroke-linecap="round">${inner}</g></svg>`;
}

export const FLAVOR_COLORS = {
  brown: '#7b4a2c',
  pink: '#f59bbf',
  white: '#fbf6ea',
  clear: '#cdeeff',
  blue: '#3d8be0',
  red: '#e03a3a',
  green: '#5cc24f',
  yellow: '#ffd632',
  orange: '#f78b23',
  purple: '#8c52cc',
};

export const ICECREAM_COLORS = {
  brown: '#8a5434',
  pink: '#f7a1c4',
  white: '#fbf6ea',
  green: '#a6dc7f',
  yellow: '#ffe36a',
};
