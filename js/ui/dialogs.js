// Dialog Game Over & Hari Selesai (di atas game yang masih terlihat).
import { game } from '../state.js';

const dlg = () => document.getElementById('dialog');

export function showGameOver(onRetry) {
  const el = dlg();
  el.innerHTML = `<div class="dialog-box">
      <p class="dlg-day">Hari ke - ${game.day}</p>
      <p class="dlg-text">Anda baru saja kehilangan pelanggan.</p>
      <button class="btn btn-red" id="btn-retry">ULANG</button>
    </div>`;
  el.classList.remove('hidden');
  el.querySelector('#btn-retry').addEventListener('click', onRetry, { once: true });
}

export function showDayComplete(onNext) {
  const el = dlg();
  el.innerHTML = `<div class="dialog-box big">
      <p class="dlg-title">Hari ke - ${game.day} Selesai</p>
      <div class="stats">
        <div class="stat"><span>Pelanggan dilayani</span><b>${game.served}</b></div>
        <div class="stat"><span>Makanan dibuat</span><b>${game.made}</b></div>
        <div class="stat"><span>Uang hari ini</span><b>${game.money - game.moneyStart >= 0 ? '+' : '-'}$${Math.abs(game.money - game.moneyStart)}</b></div>
        <div class="stat"><span>Total uang</span><b>$${game.money}</b></div>
      </div>
      <button class="btn btn-green" id="btn-next">LANJUT</button>
    </div>`;
  el.classList.remove('hidden');
  el.querySelector('#btn-next').addEventListener('click', onNext, { once: true });
}

export function hideDialog() {
  const el = dlg();
  el.classList.add('hidden');
  el.innerHTML = '';
}
