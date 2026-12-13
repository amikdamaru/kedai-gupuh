// Jam game berbasis timestamp (Date.now), bukan akumulasi setInterval,
// sehingga tetap akurat walau tab ditangguhkan di background.
import { CONFIG } from './config.js';

/** Menit game (sejak 00:00) pada timestamp nyata `now`. Tidak melewati jam tutup. */
export function gameMinuteAt(dayStartTs, now) {
  const m = CONFIG.OPEN_MINUTE + (now - dayStartTs) / CONFIG.REAL_MS_PER_GAME_MINUTE;
  return Math.min(m, CONFIG.CLOSE_MINUTE);
}

/** Timestamp nyata saat jam game menunjukkan menit `minute`. */
export function tsForGameMinute(dayStartTs, minute) {
  return dayStartTs + (minute - CONFIG.OPEN_MINUTE) * CONFIG.REAL_MS_PER_GAME_MINUTE;
}

export function isClosed(dayStartTs, now) {
  return now >= tsForGameMinute(dayStartTs, CONFIG.CLOSE_MINUTE);
}

export function formatClock(minute) {
  const m = Math.floor(minute);
  const h = Math.floor(m / 60);
  const mm = m % 60;
  return `${String(h).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}
