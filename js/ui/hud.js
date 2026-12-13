// HUD: label hari, jam digital 24 jam, uang pemain.
import { game } from '../state.js';
import { gameMinuteAt, formatClock } from '../game-clock.js';

let lastClock = '';

export function renderHud() {
  document.getElementById('hud-day').textContent = `Hari ke - ${game.day}`;
  updateMoney();
  lastClock = '';
}

export function updateMoney(bump = 0) {
  const el = document.getElementById('hud-money');
  el.textContent = `$${game.money}`;
  if (bump) {
    el.classList.remove('bump-up', 'bump-down');
    void el.offsetWidth; // ulang animasi
    el.classList.add(bump > 0 ? 'bump-up' : 'bump-down');
  }
}

export function updateClock(now) {
  const t = formatClock(gameMinuteAt(game.dayStartTs, now));
  if (t !== lastClock) {
    document.getElementById('hud-clock').textContent = t;
    lastClock = t;
  }
}
