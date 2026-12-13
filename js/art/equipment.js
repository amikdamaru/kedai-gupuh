// Peralatan statis, logo, dan efek. File di assets/images/{drinks,dessert,ui,branding}/.
// Peralatan berbentuk wadah/slot (grill, tray, fryer, oven, dll.) dibangun dengan CSS.
import { ASSET } from './paths.js';
import { img, burgerStack, hotdogAssembled, friesHolder, pizza, glass, icecream } from './food.js';

export const drinkDispenser = f => img(ASSET.drinkDispenser(f), 'dispenser-art');
export const iceDispenser = f => img(ASSET.iceDispenser(f), 'dispenser-art');
export const trashCan = () => img(ASSET.trash());
export const sparkle = i => img(ASSET.sparkle(i));
export const logoArt = () => img(ASSET.logo());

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
