// Tampilan enam stasiun dalam satu track geser + indikator pie memasak.
import { game } from '../state.js';
import { STATIONS } from '../stations/index.js';
import { cookPhase } from '../stations/common.js';

export function buildTrack() {
  const track = document.getElementById('track');
  track.innerHTML = STATIONS.map(s => `<div class="station st-${s.id}" data-station="${s.id}"></div>`).join('');
}

export function renderStations(now) {
  for (const s of STATIONS) {
    const el = document.querySelector(`.station[data-station="${s.id}"]`);
    el.innerHTML = s.render(game.stations[s.id], now);
  }
  // Efek matang (membesar sebentar) & gosong (bergetar sekali)
  for (const fx of game.effects) {
    const el = document.querySelector(`[data-key="${fx.key}"]`);
    if (el) el.classList.add(fx.type === 'pop' ? 'fx-pop' : 'fx-shake');
  }
  game.effects = [];
}

const GREEN = '#3cb043';
const RED = '#e0352b';
const EMPTY = 'rgba(255,255,255,.9)';

/** Pembaruan tiap frame untuk indikator pie. */
export function updatePies(now) {
  for (const s of STATIONS) {
    for (const t of s.timers(game.stations[s.id])) {
      const el = document.querySelector(`[data-pie="${t.key}"]`);
      if (!el) continue;
      const r = cookPhase(t.slot.start, t.def, now);
      if (r.phase === 'cooking') {
        const p = (r.p * 100).toFixed(1);
        el.style.background = `conic-gradient(${GREEN} 0 ${p}%, ${EMPTY} ${p}% 100%)`;
        el.style.display = '';
      } else if (r.phase === 'cooked' && r.burnP != null) {
        // Bagian merah = sisa waktu, berkurang searah jarum jam
        const e = (r.burnP * 100).toFixed(1);
        el.style.background = `conic-gradient(${EMPTY} 0 ${e}%, ${RED} ${e}% 100%)`;
        el.style.display = '';
      } else {
        el.style.display = 'none';
      }
    }
  }
}
