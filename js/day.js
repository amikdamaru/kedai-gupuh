// Siklus hari: mulai, tick berbasis timestamp, Game Over, Hari Selesai,
// dan penyerahan produk ke pelanggan.
import { game, resetStations, markDirty } from './state.js';
import { generateArrivalMinutes } from './difficulty.js';
import { tsForGameMinute, isClosed } from './game-clock.js';
import { createCustomer, pickLane, activateFront, deadline, isAngry } from './queue.js';
import { STATIONS } from './stations/index.js';
import { cookPhase } from './stations/common.js';
import { getLastCompletedDay, setLastCompletedDay, getMoney, setMoney } from './storage.js';
import { CONFIG } from './config.js';
import { randInt } from './difficulty.js';
import { sfx } from './audio.js';

const listeners = { gameover: [], complete: [], leave: [], sparkle: [], money: [] };
export function on(evt, fn) { listeners[evt].push(fn); }
function emit(evt, ...a) { listeners[evt].forEach(fn => fn(...a)); }

export function startDay(day) {
  const now = Date.now();
  game.screen = 'play';
  game.day = day;
  game.phase = 'playing';
  game.dayStartTs = now;
  game.arrivals = generateArrivalMinutes(day).map(m => tsForGameMinute(now, m));
  game.nextArrival = 0;
  game.lanes = [[], [], []];
  game.served = 0;
  game.made = 0;
  game.lostCustomerId = null;
  game.money = getMoney();
  game.moneyStart = game.money;
  game.stationIndex = 0;
  game.effects = [];
  resetStations();
  markDirty();
}

export function startNextDay() {
  startDay(getLastCompletedDay() + 1);
}

/** Perbarui seluruh state berdasarkan waktu nyata. Aman dipanggil kapan saja. */
export function tick(now) {
  if (game.screen !== 'play' || game.phase !== 'playing') return;

  // 0) Jangan biarkan kedai kosong lama: kalau tidak ada pelanggan sama sekali,
  //    majukan jadwal sisa hari agar pelanggan berikutnya segera datang.
  if (game.nextArrival < game.arrivals.length && game.lanes.every(l => l.length === 0)) {
    const wait = game.arrivals[game.nextArrival] - now;
    if (wait > CONFIG.EMPTY_MAX_WAIT_MS) {
      const shift = wait - CONFIG.EMPTY_MAX_WAIT_MS;
      for (let i = game.nextArrival; i < game.arrivals.length; i++) game.arrivals[i] -= shift;
    }
  }

  // 1) Kedatangan pelanggan (diproses pada timestamp aslinya, termasuk
  //    yang terlewat saat tab di background).
  let newOrders = 0;
  while (game.nextArrival < game.arrivals.length && game.arrivals[game.nextArrival] <= now) {
    const ts = game.arrivals[game.nextArrival++];
    // Sebelum menambah pelanggan, cek apakah ada yang sudah habis kesabarannya
    // sebelum waktu kedatangan ini (urutan kejadian tetap benar).
    if (checkGameOver(ts)) return;
    const c = createCustomer(game.day);
    const lane = game.lanes[pickLane(game.lanes)];
    lane.push(c);
    if (activateFront(lane, game.day, ts)) newOrders++;
    markDirty();
  }
  if (newOrders) sfx('order');

  // 2) Game Over jika kesabaran habis
  if (checkGameOver(now)) return;

  // 3) Ekspresi marah
  for (const lane of game.lanes) {
    const c = lane[0];
    if (c && c.active) {
      const a = isAngry(c, now);
      if (a !== c._angry) { c._angry = a; markDirty(); }
    }
  }

  // 4) Perubahan fase memasak (matang / gosong)
  for (const s of STATIONS) {
    for (const t of s.timers(game.stations[s.id])) {
      const ph = cookPhase(t.slot.start, t.def, now).phase;
      if (t.slot._ph !== ph) {
        // Pizza yang gosong di oven langsung hilang (terbakar habis), uang -$1.
        if (ph === 'burnt' && s.burnRemoves) {
          s.burnRemoves(game.stations[s.id], t);
          changeMoney(-CONFIG.MONEY_PENALTY, { key: t.key });
          sfx('burn');
          markDirty();
          continue;
        }
        if (t.slot._ph && t.slot._start === t.slot.start) {
          if (ph === 'cooked') game.effects.push({ type: 'pop', key: t.key });
          if (ph === 'burnt') game.effects.push({ type: 'shake', key: t.key });
        }
        t.slot._ph = ph;
        t.slot._start = t.slot.start;
        markDirty();
      }
    }
  }

  // 5) Hari selesai: sudah tutup, semua pelanggan datang & dilayani
  if (isClosed(game.dayStartTs, now) && game.nextArrival >= game.arrivals.length &&
      game.lanes.every(l => l.length === 0)) {
    game.phase = 'complete';
    game.endTs = now;
    setLastCompletedDay(game.day);
    setMoney(game.money);
    sfx('complete');
    markDirty();
    emit('complete');
  }
}

function checkGameOver(at) {
  for (const lane of game.lanes) {
    const c = lane[0];
    if (c && c.active && at >= deadline(c)) {
      game.phase = 'gameover';
      game.lostCustomerId = c.id;
      game.endTs = at;
      c._angry = true;
      sfx('gameover');
      markDirty();
      emit('gameover');
      return true;
    }
  }
  return false;
}

/**
 * Serahkan produk ke pelanggan aktif di lajur `laneIdx`.
 * @returns {boolean} true jika diterima.
 */
export function serve(laneIdx, productId, now) {
  const lane = game.lanes[laneIdx];
  const c = lane && lane[0];
  if (!c || !c.active || game.phase !== 'playing') return false;
  const i = c.order.indexOf(productId);
  if (i < 0) return false;
  c.order.splice(i, 1);
  game.made++;
  emit('sparkle', laneIdx);
  changeMoney(randInt(...CONFIG.MONEY_PER_ITEM), { lane: laneIdx });
  sfx('coin');
  if (c.order.length === 0) {
    emit('leave', laneIdx, c);
    lane.shift();
    game.served++;
    sfx('served');
    if (activateFront(lane, game.day, now)) sfx('order');
  } else {
    sfx('place');
  }
  markDirty();
  return true;
}

/**
 * Ubah uang (tidak bisa kurang dari $0). where = { lane } / { key } / { el }
 * untuk posisi animasi "+$3" / "-$1".
 */
export function changeMoney(delta, where = {}) {
  const before = game.money;
  game.money = Math.max(0, game.money + delta);
  emit('money', game.money - before, delta, where);
}
