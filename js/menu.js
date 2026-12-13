// Data menu dan resep (terpisah dari rendering & logika).
// Nama produk hanya ID internal; di dalam game pesanan tampil sebagai ikon.

export const DRINK_FLAVORS = ['brown', 'pink', 'white', 'clear', 'blue', 'red', 'green', 'yellow', 'orange', 'purple'];
export const DRINK_SIZES = ['normal', 'tall'];
export const ICECREAM_FLAVORS = ['brown', 'pink', 'white', 'green', 'yellow'];
export const ICECREAM_CONTAINERS = ['cup', 'cone'];

// Urutan lapisan burger (index = posisi dalam resep)
export const BURGER_RECIPES = {
  burger_biasa:   ['bun_bottom', 'patty', 'sauce', 'bun_top'],
  burger_cheese:  ['bun_bottom', 'patty', 'cheese', 'sauce', 'bun_top'],
  burger_healthy: ['bun_bottom', 'patty', 'veg', 'sauce', 'bun_top'],
  burger_special: ['bun_bottom', 'patty', 'cheese', 'veg', 'sauce', 'bun_top'],
};

export const HOTDOG_RECIPES = {
  hotdog_biasa:   ['bun', 'sausage'],
  hotdog_special: ['bun', 'sausage', 'mustard'],
};

export const PIZZA_RECIPES = {
  pizza_pepperoni: { pep: true,  pine: false },
  pizza_nanas:     { pep: false, pine: true },
  pizza_special:   { pep: true,  pine: true },
};

// Isi wadah deep fried yang benar
export const FRIED_CONTAINER = { fries: 'holder', nugget: 'box', chicken: 'box' };

// Varian per stasiun untuk generator pesanan.
// simple = true -> varian sederhana (lebih sering di tier rendah).
export const STATION_PRODUCTS = {
  burger: [
    { id: 'burger_biasa', simple: true },
    { id: 'burger_cheese', simple: false },
    { id: 'burger_healthy', simple: false },
    { id: 'burger_special', simple: false },
  ],
  hotdog: [
    { id: 'hotdog_biasa', simple: true },
    { id: 'hotdog_special', simple: false },
  ],
  fried: [
    { id: 'fries', simple: true },
    { id: 'nugget', simple: true },
    { id: 'chicken', simple: false },
  ],
  pizza: [
    { id: 'pizza_pepperoni', simple: true },
    { id: 'pizza_nanas', simple: true },
    { id: 'pizza_special', simple: false },
  ],
  drinks: DRINK_SIZES.flatMap(s => DRINK_FLAVORS.map(f => ({ id: `drink_${s}_${f}`, simple: s === 'normal' }))),
  dessert: ICECREAM_CONTAINERS.flatMap(c => ICECREAM_FLAVORS.map(f => ({ id: `icecream_${c}_${f}`, simple: true }))),
};

export function complexityKey(productId) {
  if (productId.startsWith('drink_')) return 'drink';
  if (productId.startsWith('icecream_')) return 'icecream';
  return productId;
}
