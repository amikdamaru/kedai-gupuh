// Efek: sparkle saat item diserahkan, pelanggan mengecil lalu hilang.
import { sparkle } from '../art/equipment.js';

const fxLayer = () => document.getElementById('fx');

function laneFront(laneIdx) {
  const lane = document.querySelectorAll('#queue .lane')[laneIdx];
  return lane && lane.querySelector('.active-cust');
}

function relRect(el) {
  const r = el.getBoundingClientRect();
  const p = fxLayer().getBoundingClientRect();
  return { x: r.left - p.left, y: r.top - p.top, w: r.width, h: r.height };
}

export function sparkleAt(laneIdx) {
  const el = laneFront(laneIdx);
  if (!el) return;
  const r = relRect(el);
  const cx = r.x + r.w / 2;
  const cy = r.y + r.h * 0.55;
  const colors = ['#ffd23c', '#fff6c2', '#ffb03c'];
  for (let i = 0; i < 7; i++) {
    const s = document.createElement('div');
    s.className = 'sparkle';
    const a = (Math.PI * 2 * i) / 7 + Math.random() * 0.4;
    const d = 28 + Math.random() * 22;
    s.style.left = `${cx}px`;
    s.style.top = `${cy}px`;
    s.style.setProperty('--dx', `${Math.cos(a) * d}px`);
    s.style.setProperty('--dy', `${Math.sin(a) * d}px`);
    s.innerHTML = sparkle(colors[i % 3]);
    fxLayer().appendChild(s);
    setTimeout(() => s.remove(), 600);
  }
}

/** Salin tampilan pelanggan yang selesai, lalu animasikan mengecil & hilang. */
export function leaveAnim(laneIdx) {
  const el = laneFront(laneIdx);
  if (!el) return;
  const r = relRect(el);
  const clone = document.createElement('div');
  clone.className = 'leaving';
  clone.style.cssText = `left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px`;
  const body = el.querySelector('.cust-body');
  if (body) {
    const br = relRect(body);
    clone.innerHTML = `<div class="cust-body" style="position:absolute;left:${br.x - r.x}px;top:${br.y - r.y}px;width:${br.w}px;height:${br.h}px">${body.innerHTML}</div>`;
  }
  fxLayer().appendChild(clone);
  setTimeout(() => clone.remove(), 400);
}

export function clearFx() {
  fxLayer().innerHTML = '';
}
