// Menu utama: logo/judul, tombol MAIN, info hari terakhir yang diselesaikan.
import { getLastCompletedDay } from '../storage.js';
import { logoArt } from '../art/equipment.js';
import { IMAGE_FILES } from '../art/asset-list.js';

// Logo judul hasil tools/ai-import.mjs (tools/ai/hasil/logo.png). Jika ada,
// menggantikan logo kecil + tulisan judul.
const TITLE_LOGO = 'assets/images/branding/logo-judul.webp';

export function renderMenu(onPlay) {
  const logo = document.getElementById('menu-logo');
  if (IMAGE_FILES.includes(TITLE_LOGO)) {
    logo.innerHTML = `<img class="art" src="${TITLE_LOGO}" alt="Kedai Gupuh bu Diah" draggable="false">`;
    logo.classList.add('title-logo');
    document.querySelector('#menu .title').hidden = true;
  } else {
    logo.innerHTML = logoArt();
  }
  const last = getLastCompletedDay();
  document.getElementById('menu-progress').textContent =
    last > 0 ? `Hari terakhir diselesaikan: Hari ke - ${last}` : '';
  const btn = document.getElementById('btn-main');
  btn.onclick = onPlay;
}
