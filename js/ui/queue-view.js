// Tampilan antrean tiga lajur + pelanggan aktif (balon pesanan, bar kesabaran).
import { game } from '../state.js';
import { customerArt } from '../art/customers.js';
import { productArt } from '../art/food.js';
import { patienceLeft } from '../queue.js';
import { CONFIG } from '../config.js';

const queueEl = () => document.getElementById('queue');

/** Ukuran kotak terbesar agar n kepala muat di area w x h tanpa scroll. */
function fitSize(n, w, h) {
  if (n <= 0) return 0;
  for (let s = Math.floor(h); s >= 4; s--) {
    if (Math.floor(w / s) * Math.floor(h / s) >= n) return s;
  }
  return 4;
}

export function renderQueue() {
  const el = queueEl();
  el.innerHTML = game.lanes.map((lane, i) => {
    const front = lane[0] && lane[0].active ? lane[0] : null;
    const waiting = lane.slice(front ? 1 : 0);
    const heads = waiting.map(c => `<div class="head">${customerArt(c.model, false, 'queue')}</div>`).join('');
    let act = '';
    if (front) {
      const icons = front.order.map(id => `<div class="order-icon">${productArt(id)}</div>`).join('');
      act = `<div class="active-cust" data-cust="${front.id}">
          <div class="balloon n${Math.min(3, front.order.length)}">${icons}</div>
          <div class="pbar"><div class="pfill" data-bar="${front.id}"></div></div>
          <div class="cust-body">${customerArt(front.model, !!front._angry, 'active')}</div>
        </div>`;
    }
    return `<div class="lane" data-drop="lane:lane:${i}">
        <div class="waiting">${heads}</div>
        <div class="front">${act}</div>
      </div>`;
  }).join('');
  // Kepala antrean mengecil otomatis agar semua muat tanpa scroll.
  el.querySelectorAll('.waiting').forEach(w => {
    const s = Math.min(fitSize(w.children.length, w.clientWidth, w.clientHeight), 40);
    for (const h of w.children) { h.style.width = `${s}px`; h.style.height = `${s}px`; }
  });
}

/** Pembaruan tiap frame: lebar & warna bar kesabaran. */
export function updateBars(now) {
  for (const lane of game.lanes) {
    const c = lane[0];
    if (!c || !c.active) continue;
    const el = document.querySelector(`[data-bar="${c.id}"]`);
    if (!el) continue;
    const left = game.lostCustomerId === c.id ? 0 : patienceLeft(c, now);
    el.style.width = `${(left * 100).toFixed(2)}%`;
    el.classList.toggle('low', left < CONFIG.ANGRY_THRESHOLD);
  }
}
