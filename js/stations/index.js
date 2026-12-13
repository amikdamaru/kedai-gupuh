import burger from './burger.js';
import hotdog from './hotdog.js';
import fried from './fried-food.js';
import pizza from './pizza.js';
import drinks from './drinks.js';
import dessert from './dessert.js';

// Urutan stasiun = urutan swipe
export const STATIONS = [burger, hotdog, fried, pizza, drinks, dessert];
export const STATION_BY_ID = Object.fromEntries(STATIONS.map(s => [s.id, s]));
