// Tampilan antrean tiga lajur + pelanggan aktif (balon pesanan, bar kesabaran).
import { game } from '../state.js';
import { customerArt } from '../art/customers.js';
import { productArt } from '../art/food.js';
import { patienceLeft } from '../queue.js';
import { CONFIG } from '../config.js';

const queueEl = () => document.getElementById('queue');

// Pelanggan yang menunggu digambar di BELAKANG pelanggan terdepan, bergeser
// ke kiri seperti orang yang bertumpuk. Maksimal MAX_BEHIND terlihat; sisanya
// ditampilkan sebagai angka "+N".
const MAX_BEHIND = 3;

export function renderQueue() {
  const el = queueEl();
  el.innerHTML = game.lanes.map((lane, i) => {
    const front = lane[0] && lane[0].active ? lane[0] : null;
    const waiting = lane.slice(front ? 1 : 0);
    const shown = waiting.slice(0, MAX_BEHIND);
    const behind = shown.map((c, k) =>
      `<div class="wait-cust" style="--k:${k + (front ? 1 : 0)};z-index:${MAX_BEHIND - k}">${customerArt(c.model, false, 'active')}</div>`).join('');
    const more = waiting.length > shown.length ? `<div class="wait-more">+${waiting.length - shown.length}</div>` : '';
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
        <div class="front"><div class="behind">${behind}</div>${act}${more}</div>
      </div>`;
  }).join('');
  // Lapisan antrean menempati area yang sama dengan badan pelanggan terdepan.
  const ref = el.querySelector('.cust-body');
  if (ref) {
    const top = ref.offsetTop, h = ref.offsetHeight;
    el.querySelectorAll('.behind').forEach(b => { b.style.top = `${top}px`; b.style.height = `${h}px`; });
  }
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
