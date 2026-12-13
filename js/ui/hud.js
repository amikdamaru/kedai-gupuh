// HUD: label hari, jam digital 24 jam, enam titik indikator stasiun.
import { game } from '../state.js';
import { gameMinuteAt, formatClock } from '../game-clock.js';
import { STATIONS } from '../stations/index.js';

let lastClock = '';

export function renderHud() {
  document.getElementById('hud-day').textContent = `Hari ke - ${game.day}`;
  document.getElementById('hud-dots').innerHTML = STATIONS
    .map((s, i) => `<span class="dot${i === game.stationIndex ? ' on' : ''}"></span>`).join('');
  lastClock = '';
}

export function updateClock(now) {
  const t = formatClock(gameMinuteAt(game.dayStartTs, now));
  if (t !== lastClock) {
    document.getElementById('hud-clock').textContent = t;
    lastClock = t;
  }
}
