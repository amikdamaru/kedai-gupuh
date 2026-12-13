// Navigasi stasiun hanya dengan swipe kiri/kanan (satu swipe = satu stasiun).
// Animasi slide otomatis (tidak mengikuti posisi jari). Nonaktif saat drag.
import { CONFIG } from '../config.js';
import { game } from '../state.js';
import { STATIONS } from '../stations/index.js';
import { isDragging } from '../drag-drop.js';
import { renderHud } from './hud.js';

let start = null;

export function applyStationPosition(animate) {
  const track = document.getElementById('track');
  track.style.transition = animate ? `transform ${CONFIG.STATION_SLIDE_MS}ms ease-out` : 'none';
  track.style.transform = `translate3d(${-game.stationIndex * 100}%, 0, 0)`;
}

function go(delta) {
  const next = game.stationIndex + delta;
  if (next < 0 || next >= STATIONS.length) return; // tidak melakukan apa-apa
  game.stationIndex = next;
  applyStationPosition(true);
  renderHud();
}

export function initStationNavigation(stage) {
  stage.addEventListener('pointerdown', e => {
    if (isDragging() || e.target.closest('[data-drag]')) { start = null; return; }
    start = { id: e.pointerId, x: e.clientX, y: e.clientY };
  });
  stage.addEventListener('pointerup', e => {
    if (!start || e.pointerId !== start.id) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    start = null;
    if (game.screen !== 'play' || game.phase !== 'playing' || isDragging()) return;
    if (Math.abs(dx) >= CONFIG.SWIPE_MIN_PX && Math.abs(dx) > Math.abs(dy) * 1.2) {
      go(dx < 0 ? 1 : -1);
    }
  });
  stage.addEventListener('pointercancel', () => { start = null; });
}
