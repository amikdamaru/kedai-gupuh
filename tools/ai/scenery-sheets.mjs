// Lembar 08-17: latar dan peralatan (lanjutan dari sheets.mjs).
// Referensinya diambil dari tangkapan layar game asli (tampilan CSS),
// lihat tools/ai-referensi.mjs.

// Ukuran keluaran latar. Lebar layar game maks 480px; x2-3 untuk layar HP yang tajam.
const PORTRAIT = [1024, 1536];
const LANDSCAPE = [1536, 1024];

const STATION_BG = (id, station, theme) => ({
  id, file: `latar/stasiun-${station.file}.webp`, size: PORTRAIT,
  shot: { view: [390, 900], station: station.id },
  title: `Latar stasiun ${station.file}`,
  desc:
    `Background for the ${station.name} station screen of a mobile cooking game, portrait 2:3. A kitchen wall ` +
    `seen straight from the front (flat, no perspective): ${theme}. Across the bottom 26% of the image runs the ` +
    'front of a wooden serving counter; its top edge is a straight horizontal line at 74% of the image height. ' +
    'NO equipment, NO food, NO people, NO shelves or objects in the middle - kitchen equipment will be placed ' +
    'on top of the middle area later. Keep the wall pattern soft and slightly muted so the foreground stands out. ' +
    'Use the same colors as the reference.',
});

export const BACKGROUND_SHEETS = [
  {
    id: '08-latar-menu', file: 'latar/menu.webp', size: PORTRAIT, title: 'Latar menu utama',
    shot: { view: [390, 585], menu: true },
    desc:
      'Title-screen background for a cute mobile cooking game about a small Indonesian food stall, portrait 2:3. ' +
      'A cozy warm food-stall interior or storefront scene with soft bokeh-like depth. Keep the CENTER area calm ' +
      'and simple: a logo and a big PLAY button will be placed in the middle. Warm cream and orange colors like ' +
      'the reference.',
  },
  {
    id: '09-latar-antrean', file: 'latar/antrean.webp', size: LANDSCAPE, title: 'Latar antrean pelanggan',
    shot: { view: [390, 1040], queue: true },
    desc:
      'Background strip for the customer-queue area at the top of a mobile cooking game screen, landscape 3:2. ' +
      'Front view of a warm food-stall dining area wall, flat, no perspective. Across the bottom 13% runs a ' +
      'wooden counter edge (top edge is a straight horizontal line at 87% of the height). Customers will stand ' +
      'in front of it, so NO people, NO furniture in front, NO text. The top third may be cropped on some phones, ' +
      'so keep it simple. Same colors as the reference.',
  },
  STATION_BG('10-latar-burger', { id: 'burger', file: 'burger', name: 'burger' },
    'warm orange and cream checkerboard tiles'),
  STATION_BG('11-latar-hotdog', { id: 'hotdog', file: 'hotdog', name: 'hotdog' },
    'soft yellow vertical striped wallpaper'),
  STATION_BG('12-latar-gorengan', { id: 'fried', file: 'gorengan', name: 'deep-fried food' },
    'tan and beige checkerboard tiles'),
  STATION_BG('13-latar-pizza', { id: 'pizza', file: 'pizza', name: 'pizza' },
    'warm terracotta-pink brick wall'),
  STATION_BG('14-latar-minuman', { id: 'drinks', file: 'minuman', name: 'drinks' },
    'light cream checkerboard tiles'),
  STATION_BG('15-latar-dessert', { id: 'dessert', file: 'dessert', name: 'ice-cream dessert' },
    'pastel pink wall with small polka dots'),
];

// Peralatan: size = ukuran kotak alat di layar HP 390px (px CSS); keluaran x3.
// shot.sel = elemen yang difoto sebagai referensi (tampilan CSS lama, slot kosong).
export const EQUIP_SHEETS = [
  {
    id: '16-peralatan-1', title: 'Peralatan 1 (grill, nampan, penggorengan, toaster)', cols: 3, rows: 2,
    cells: [
      { file: 'peralatan/grill-burger.webp', station: 'burger', sel: '.grill', size: [280, 197] },
      { file: 'peralatan/nampan-2.webp', station: 'burger', sel: '.tray', size: [280, 197] },
      { file: 'peralatan/penggorengan.webp', station: 'fried', sel: '.fryer', size: [280, 197] },
      { file: 'peralatan/nampan-3.webp', station: 'fried', sel: '.tray', size: [280, 197] },
      { file: 'peralatan/grill-sosis.webp', station: 'hotdog', sel: '.grill', size: [172, 197] },
      { file: 'peralatan/pemanggang-roti.webp', station: 'hotdog', sel: '.toaster', size: [172, 197] },
    ],
    notes:
      'Kitchen equipment seen exactly from the top (flat, no perspective). Row 1: a flat-top burger grill plate ' +
      'with 2 square cooking spots; a wooden serving tray with 2 square spots; a deep fryer with 3 wire baskets ' +
      'filled with golden oil. Row 2: a wooden serving tray with 3 square spots; a small sausage grill with 2 tall ' +
      'cooking spots side by side; a bread toaster with 2 wide slots stacked vertically.',
  },
  {
    id: '17-peralatan-2', title: 'Peralatan 2 (oven, papan pizza, panel dispenser)', cols: 2, rows: 2,
    cells: [
      { file: 'peralatan/oven.webp', station: 'pizza', sel: '.oven', size: [222, 197] },
      { file: 'peralatan/papan-pizza.webp', station: 'pizza', sel: '.prep', size: [222, 197] },
      { file: 'peralatan/panel-minuman.webp', station: 'drinks', sel: '.dispensers', size: [337, 406], hide: '.dispenser' },
      { file: 'peralatan/panel-dessert.webp', station: 'dessert', sel: '.dispensers', size: [337, 292], hide: '.dispenser' },
    ],
    notes:
      'Flat front/top view, no perspective. Row 1: a brick pizza oven front with a vent strip at the top and one ' +
      'big glowing oven opening; an oval wooden pizza preparation board filling its whole frame. Row 2: a plain light-blue tiled ' +
      'backsplash panel with a metal frame (drink machines will be mounted on it later, keep it empty); a plain ' +
      'pastel-pink tiled backsplash panel with a metal frame (keep it empty).',
  },
];

export const EQUIP_RULES = sheet =>
  `Keep EXACTLY the same ${sheet.cells.length} objects in the same order and the same ${sheet.cols}x${sheet.rows} ` +
  'grid positions as the reference. Each object must keep the SAME width-to-height proportions as in the ' +
  'reference, and every slot, spot, basket or opening must be at the SAME position and size as in the reference ' +
  '(food will be placed exactly there). Leave those spots empty. Every object is fully separate with generous ' +
  'empty space around it - nothing touches or overlaps. No text, no labels, no food, no ground shadows. ' +
  'Landscape 3:2 image, transparent background (PNG).';
