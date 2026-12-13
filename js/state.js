// Satu sumber state game.
import { STATIONS } from './stations/index.js';

export const game = {
  screen: 'menu',        // 'menu' | 'play'
  day: 1,
  phase: 'idle',         // 'playing' | 'gameover' | 'complete'
  dayStartTs: 0,         // timestamp nyata saat 09:00
  arrivals: [],          // timestamp nyata kedatangan, terurut
  nextArrival: 0,
  lanes: [[], [], []],
  served: 0,             // total pelanggan dilayani
  made: 0,               // total makanan dibuat (item yang diserahkan)
  money: 0,              // uang pemain (dolar), tidak pernah minus
  moneyStart: 0,         // uang saat hari dimulai (untuk ULANG & ringkasan hari)
  stations: {},
  stationIndex: 0,
  lostCustomerId: null,
  endTs: 0,             // waktu hari berakhir (Game Over / Selesai), untuk membekukan tampilan
  dirty: true,
  effects: [],           // [{ type: 'pop'|'shake', key }]
};

export function resetStations() {
  game.stations = {};
  for (const s of STATIONS) game.stations[s.id] = s.create();
}

export function markDirty() {
  game.dirty = true;
}
