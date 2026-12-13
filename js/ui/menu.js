// Menu utama: logo/judul, tombol MAIN, info hari terakhir yang diselesaikan.
import { getLastCompletedDay } from '../storage.js';
import { logoArt } from '../art/equipment.js';

export function renderMenu(onPlay) {
  document.getElementById('menu-logo').innerHTML = logoArt();
  const last = getLastCompletedDay();
  document.getElementById('menu-progress').textContent =
    last > 0 ? `Hari terakhir diselesaikan: Hari ke - ${last}` : '';
  const btn = document.getElementById('btn-main');
  btn.onclick = onPlay;
}
