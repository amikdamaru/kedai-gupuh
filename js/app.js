// Titik masuk aplikasi: menghubungkan state, loop waktu, input, dan UI.
import { game } from './state.js';
import { startDay, startNextDay, tick, on } from './day.js';
import { initDragDrop, refreshDrag, cancelDrag } from './drag-drop.js';
import { startAudio } from './audio.js';
import { renderMenu } from './ui/menu.js';
import { renderQueue, updateBars } from './ui/queue-view.js';
import { buildTrack, renderStations, updatePies } from './ui/stations-view.js';
import { renderHud, updateClock, updateMoney } from './ui/hud.js';
import { initStationNavigation, applyStationPosition } from './ui/station-navigation.js';
import { showGameOver, showDayComplete, showDayIntro, hideDialog } from './ui/dialogs.js';
import { getLastCompletedDay } from './storage.js';
import { sparkleAt, leaveAnim, clearFx, moneyFloat } from './ui/fx.js';
import { IMAGE_FILES } from './art/asset-list.js';
import { applyScenery } from './art/scenery.js';

// Muat semua gambar di awal agar tidak berkedip saat tampilan dirender ulang.
const preloaded = IMAGE_FILES.map(src => { const i = new Image(); i.src = src; return i; });
window.__kedaiImages = preloaded;
applyScenery();

const menuEl = document.getElementById('menu');
const playEl = document.getElementById('play');

function showPlay() {
  menuEl.classList.add('hidden');
  playEl.classList.remove('hidden');
  hideDialog();
  clearFx();
  applyStationPosition(false);
  renderHud();
  game.dirty = true;
}

function play(day) {
  if (day == null) startNextDay(); else startDay(day);
  showPlay();
  frame();
}

// --- Event hari -------------------------------------------------------
on('sparkle', laneIdx => sparkleAt(laneIdx));
on('leave', laneIdx => leaveAnim(laneIdx));
on('money', (applied, delta, where) => {
  updateMoney(applied);
  moneyFloat(delta, where); // tetap tampil "-$1" walau uang sudah $0
});
on('gameover', () => {
  cancelDrag();
  render();
  // ULANG: hari yang sama, skenario baru (didahului modal "Hari ke - N")
  showGameOver(() => showDayIntro(game.day, () => play(game.day)));
});
on('complete', () => {
  cancelDrag();
  render();
  // LANJUT: hari berikutnya (didahului modal "Hari ke - N")
  showDayComplete(() => showDayIntro(getLastCompletedDay() + 1, () => play()));
});

// --- Render & loop ----------------------------------------------------
function viewNow(now) {
  return game.phase === 'playing' ? now : game.endTs;
}

function render() {
  const now = viewNow(Date.now());
  renderQueue();
  renderStations(now);
  game.dirty = false;
  refreshDrag();
  updateBars(now);
  updatePies(now);
}

function frame() {
  if (game.screen !== 'play') return;
  const now = Date.now();
  tick(now);
  if (game.dirty) render();
  const v = viewNow(now);
  updateBars(v);
  updatePies(v);
  updateClock(v);
}

function loop() {
  frame();
  requestAnimationFrame(loop);
}

// Saat kembali dari background: hitung ulang semua berdasarkan timestamp.
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) frame();
});
// Cadangan bila requestAnimationFrame diperlambat browser.
setInterval(frame, 500);
window.addEventListener('resize', () => { game.dirty = true; });

// --- Inisialisasi -----------------------------------------------------
buildTrack();
initDragDrop(playEl);
initStationNavigation(document.getElementById('stage'));
renderMenu(() => {
  startAudio(); // BGM mulai setelah interaksi tombol MAIN
  showDayIntro(getLastCompletedDay() + 1, () => play());
});
requestAnimationFrame(loop);

// Cegah gestur bawaan browser (zoom/scroll) di area game.
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('gesturestart', e => e.preventDefault());

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js').catch(() => {});
  });
}
