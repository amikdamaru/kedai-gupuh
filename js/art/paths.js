// Peta ID internal -> path file gambar (relatif terhadap assets/images/).
// Satu sumber yang dipakai oleh game DAN oleh tools/export-assets.mjs.
// Untuk mengganti gambar, cukup timpa file di path tersebut (SVG atau PNG
// dengan nama yang sama; jika memakai PNG, ubah ekstensi di sini).

const FLAVOR_ID = {
  brown: 'cokelat', pink: 'pink', white: 'putih', clear: 'bening', blue: 'biru',
  red: 'merah', green: 'hijau', yellow: 'kuning', orange: 'oranye', purple: 'ungu',
};
const COOK_ID = { raw: 'mentah', cooked: 'matang', burnt: 'gosong', toasted: 'panggang' };
const MODEL_ID = {
  patient_m: 'sabar-pria', patient_f: 'sabar-wanita',
  normal_m: 'normal-pria', normal_f: 'normal-wanita',
  impatient_m: 'tidaksabar-pria', impatient_f: 'tidaksabar-wanita',
};
const BURGER_LAYER_ID = {
  bun_bottom: 'roti-bawah', patty: 'patty', cheese: 'keju', veg: 'sayur', sauce: 'saus', bun_top: 'roti-atas',
};
const STOCK_ID = {
  burger: { bun: 'roti', veg: 'sayur', cheese: 'keju', sauce: 'saus' },
  hotdog: { mustard: 'mustard' },
  pizza: { dough: 'adonan', pepperoni: 'pepperoni', pineapple: 'nanas' },
};
const FRIED_ID = { fries: 'kentang', nugget: 'nugget', chicken: 'ayam' };

export const ASSET = {
  customer: (model, angry, view) =>
    `customers/${MODEL_ID[model]}-${angry ? 'marah' : 'normal'}${view === 'queue' ? '-antre' : ''}.svg`,

  burgerLayer: l => `burger/lapis-${BURGER_LAYER_ID[l]}.svg`,
  patty: s => `burger/patty-${COOK_ID[s]}.svg`,
  stock: (station, item) => `${station === 'pizza' ? 'pizza' : station}/stok-${STOCK_ID[station][item]}.svg`,

  hotBun: s => `hotdog/roti-${COOK_ID[s]}.svg`,
  sausage: s => `hotdog/sosis-${COOK_ID[s]}.svg`,
  hotdog: (sausage, mustard) => `hotdog/hotdog-roti${sausage ? '-sosis' : ''}${mustard ? '-mustard' : ''}.svg`,

  fried: (kind, s) => `fried-food/${FRIED_ID[kind]}-${s === 'raw' ? 'beku' : COOK_ID[s]}.svg`,
  holder: filled => `fried-food/holder-${filled ? 'kentang' : 'kosong'}.svg`,
  box: content => `fried-food/box-${content ? FRIED_ID[content] : 'kosong'}.svg`,

  pizza: (pep, pine, cooked) =>
    `pizza/pizza-${pep && pine ? 'special' : pep ? 'pepperoni' : pine ? 'nanas' : 'polos'}-${cooked ? 'matang' : 'mentah'}.svg`,

  glass: (size, flavor) => `drinks/gelas-${size}-${flavor ? FLAVOR_ID[flavor] : 'kosong'}.svg`,
  drinkDispenser: f => `drinks/dispenser-${FLAVOR_ID[f]}.svg`,

  icecream: (container, flavor) => `dessert/${container}-${flavor ? FLAVOR_ID[flavor] : 'kosong'}.svg`,
  iceDispenser: f => `dessert/dispenser-${FLAVOR_ID[f]}.svg`,

  trash: () => 'ui/tempat-sampah.svg',
  sparkle: i => `ui/sparkle-${i + 1}.svg`,
  logo: () => 'branding/logo.svg',
};
