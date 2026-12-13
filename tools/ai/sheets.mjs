// Definisi 7 lembar (sheet) untuk dibuat ulang dengan ChatGPT.
// Setiap sel grid = satu objek. Satu sel bisa menghasilkan beberapa file
// (pewarnaan ulang rasa, potongan antrean pelanggan, dll.).
import { ASSET } from '../../js/art/paths.js';
import { FLAVOR_COLORS, ICECREAM_COLORS } from '../art-src/common.js';

const DRINK_FLAVORS = Object.keys(FLAVOR_COLORS);
const ICE_FLAVORS = Object.keys(ICECREAM_COLORS);
const GREEN = [60, 175]; // rentang hue (derajat) warna kunci hijau

// Sel sederhana: satu file keluaran
const one = out => ({ out, derive: [] });

// Sel hijau -> semua rasa (hijau disimpan apa adanya, rasa lain diwarnai ulang)
function flavorCell(pathFn, flavors, colors) {
  return {
    out: pathFn('green'),
    derive: flavors.filter(f => f !== 'green').map(f => ({
      path: pathFn(f),
      recolor: { hue: GREEN, color: colors[f], alpha: f === 'clear' ? 0.7 : 1 },
    })),
  };
}

// Pelanggan aktif -> juga potongan kepala & bahu untuk antrean.
// Koordinat dalam satuan viewBox gambar aktif (6 8 88 116) -> antre (10 10 80 92).
function customerCell(model, angry) {
  return {
    out: ASSET.customer(model, angry, 'active'),
    derive: [{ path: ASSET.customer(model, angry, 'queue'), crop: [4, 2, 80, 92] }],
  };
}

const MODELS = ['patient_m', 'patient_f', 'normal_m', 'normal_f', 'impatient_m', 'impatient_f'];

export const STYLE =
  'polished 2D casual mobile cooking-game art, cute chibi cartoon proportions, soft painted shading ' +
  'with gentle highlights and subtle surface texture, warm appetizing colors (cream, orange, golden brown, ' +
  'brick red), clean dark-brown hand-inked outline with slightly varying thickness';

export function layoutRules(sheet) {
  const n = sheet.cells.filter(Boolean).length;
  return `Keep EXACTLY the same ${n} objects in the same order and the same ${sheet.cols}x${sheet.rows} grid ` +
    'positions as the reference sheet; empty grid spots must stay empty. Every object is fully separate with ' +
    'generous empty space around it - nothing touches or overlaps. Same viewing angle and proportions as the ' +
    'reference. No text, no labels, no frames, no ground shadows. Landscape 3:2 image, transparent background (PNG).';
}

export const SHEETS = [
  {
    id: '01-burger',
    title: 'Burger (acuan gaya untuk lembar lain)',
    cols: 5, rows: 3,
    cells: [
      one(ASSET.burgerLayer('bun_bottom')), one(ASSET.burgerLayer('patty')), one(ASSET.burgerLayer('cheese')),
      one(ASSET.burgerLayer('veg')), one(ASSET.burgerLayer('sauce')),
      one(ASSET.burgerLayer('bun_top')), one(ASSET.patty('raw')), one(ASSET.patty('cooked')),
      one(ASSET.patty('burnt')), one(ASSET.stock('burger', 'bun')),
      one(ASSET.stock('burger', 'veg')), one(ASSET.stock('burger', 'cheese')), one(ASSET.stock('burger', 'sauce')),
      null, null,
    ],
    notes:
      'Row 1 plus the first object of row 2 are horizontal SIDE-VIEW slices of one burger, drawn flat and wide with ' +
      'the same width so they can be stacked: bottom bun, beef patty, cheese slice with drips, wavy lettuce, thin ' +
      'ketchup layer, top bun with sesame seeds. Then three patties seen from above at an angle: raw (pink with fat ' +
      'specks), cooked (brown with grill marks), burnt (charred black). Then: whole burger bun, lettuce leaf with a ' +
      'tomato slice, cheese slice, red ketchup bottle.',
  },
  {
    id: '02-hotdog',
    title: 'Hotdog',
    cols: 4, rows: 3,
    cells: [
      one(ASSET.hotBun('raw')), one(ASSET.hotBun('toasted')), one(ASSET.hotBun('burnt')), one(ASSET.stock('hotdog', 'mustard')),
      one(ASSET.sausage('raw')), one(ASSET.sausage('cooked')), one(ASSET.sausage('burnt')), null,
      one(ASSET.hotdog(false, false)), one(ASSET.hotdog(true, false)), one(ASSET.hotdog(false, true)), one(ASSET.hotdog(true, true)),
    ],
    notes:
      'Row 1: long hotdog bun plain, toasted golden, burnt black; yellow mustard bottle. Row 2: sausage raw pink, ' +
      'grilled with grill marks, burnt black. Row 3: assembled hotdogs in a toasted bun: bun only, bun with ' +
      'sausage, bun with mustard zigzag only, bun with sausage and mustard zigzag.',
  },
  {
    id: '03-gorengan',
    title: 'Deep fried',
    cols: 5, rows: 3,
    cells: [
      one(ASSET.fried('fries', 'raw')), one(ASSET.fried('fries', 'cooked')), one(ASSET.fried('fries', 'burnt')),
      one(ASSET.holder(false)), one(ASSET.holder(true)),
      one(ASSET.fried('nugget', 'raw')), one(ASSET.fried('nugget', 'cooked')), one(ASSET.fried('nugget', 'burnt')),
      one(ASSET.box(null)), one(ASSET.box('nugget')),
      one(ASSET.fried('chicken', 'raw')), one(ASSET.fried('chicken', 'cooked')), one(ASSET.fried('chicken', 'burnt')),
      one(ASSET.box('chicken')), null,
    ],
    notes:
      'Row 1: french fries frozen (pale with frost), fried golden, burnt; red paper fries holder empty, and filled ' +
      'with golden fries. Row 2: exactly 4 chicken nuggets frozen, fried golden, burnt; open kraft-paper food box ' +
      'empty, and with 4 golden nuggets. Row 3: one chicken drumstick frozen, fried golden-brown, burnt; open food ' +
      'box with one fried drumstick.',
  },
  {
    id: '04-pizza',
    title: 'Pizza',
    cols: 4, rows: 3,
    cells: [
      one(ASSET.stock('pizza', 'dough')), one(ASSET.stock('pizza', 'pepperoni')), one(ASSET.stock('pizza', 'pineapple')), null,
      one(ASSET.pizza(false, false, false)), one(ASSET.pizza(true, false, false)),
      one(ASSET.pizza(false, true, false)), one(ASSET.pizza(true, true, false)),
      one(ASSET.pizza(false, false, true)), one(ASSET.pizza(true, false, true)),
      one(ASSET.pizza(false, true, true)), one(ASSET.pizza(true, true, true)),
    ],
    notes:
      'Pizzas seen exactly from the top. Row 1: raw dough ball, blue bowl of pepperoni slices, blue bowl of ' +
      'pineapple chunks. Row 2: unbaked pizzas (pale dough, tomato sauce, white mozzarella): plain, with 5 ' +
      'pepperoni (4 corners + center of a 3x3 grid), with 4 pineapple pieces (middle of each edge), with both. ' +
      'Row 3: the same four pizzas baked (golden crust, melted bubbly cheese). Topping counts and positions must ' +
      'match the reference exactly.',
  },
  {
    id: '05-minuman-dessert',
    title: 'Minuman, es krim, UI',
    cols: 5, rows: 3,
    cells: [
      one(ASSET.glass('normal', null)), one(ASSET.glass('tall', null)),
      flavorCell(f => ASSET.glass('normal', f), DRINK_FLAVORS, FLAVOR_COLORS),
      flavorCell(f => ASSET.glass('tall', f), DRINK_FLAVORS, FLAVOR_COLORS),
      flavorCell(f => ASSET.drinkDispenser(f), DRINK_FLAVORS, FLAVOR_COLORS),
      one(ASSET.icecream('cup', null)), one(ASSET.icecream('cone', null)),
      flavorCell(f => ASSET.icecream('cup', f), ICE_FLAVORS, ICECREAM_COLORS),
      flavorCell(f => ASSET.icecream('cone', f), ICE_FLAVORS, ICECREAM_COLORS),
      flavorCell(f => ASSET.iceDispenser(f), ICE_FLAVORS, ICECREAM_COLORS),
      one(ASSET.trash()),
      {
        out: ASSET.sparkle(0),
        derive: [
          { path: ASSET.sparkle(1), recolor: { hue: [25, 75], color: '#fff6c2', alpha: 1 } },
          { path: ASSET.sparkle(2), recolor: { hue: [25, 75], color: '#ffb03c', alpha: 1 } },
        ],
      },
      one(ASSET.logo()), null, null,
    ],
    notes:
      'IMPORTANT: every drink liquid, ice-cream scoop and dispenser color panel must be BRIGHT PURE GREEN (it ' +
      'will be recolored automatically); nothing else may be green except the trash bin. Row 1: empty short ' +
      'glass, empty tall glass, short glass of green drink with a red straw, tall glass of green drink with a red ' +
      'straw (clearly taller and holding more), drink dispenser machine with a green panel. Row 2: empty paper cup ' +
      'with light-blue stripes, empty waffle cone, cup with green soft-serve, cone with green soft-serve, ' +
      'soft-serve machine with a green swirl on top. Row 3: grey-green trash bin with lid, yellow four-point ' +
      'sparkle star, logo: white chef hat above a small burger.',
  },
  {
    id: '06-pelanggan-normal',
    title: 'Pelanggan (ekspresi normal)',
    cols: 3, rows: 2,
    cells: MODELS.map(m => customerCell(m, false)),
    notes:
      'Six restaurant customers, bust view (head, shoulders and upper chest), facing forward, friendly smile, big ' +
      'head (about half of the height), simple readable faces at small size. Top row: man with glasses in a blue ' +
      'shirt; woman with glasses and long hair in a purple shirt; man without accessories in a green shirt. ' +
      'Bottom row: woman without accessories in an orange shirt; man with a blue baseball cap in a red shirt; ' +
      'woman with a pink baseball cap and long hair in a yellow-orange shirt.',
  },
  {
    id: '07-pelanggan-marah',
    title: 'Pelanggan (ekspresi marah) - edit dari hasil lembar 06',
    cols: 3, rows: 2,
    cells: MODELS.map(m => customerCell(m, true)),
    edit: true,
    notes: '',
  },
];
