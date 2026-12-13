// Pelanggan: 6 model x 2 ekspresi, file di assets/images/customers/.
// "-antre" = potongan kepala & bahu untuk pelanggan di belakang antrean.
import { ASSET } from './paths.js';
import { img } from './food.js';

export function modelId(type, gender) {
  return `${type}_${gender}`;
}

export function customerArt(model, angry, view = 'active') {
  return img(ASSET.customer(model, angry, view), 'customer-art');
}
