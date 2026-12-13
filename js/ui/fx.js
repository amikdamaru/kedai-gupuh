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
  for (let i = 0; i < 7; i++) {
    const s = document.createElement('div');
    s.className = 'sparkle';
    const a = (Math.PI * 2 * i) / 7 + Math.random() * 0.4;
    const d = 28 + Math.random() * 22;
    s.style.left = `${cx}px`;
    s.style.top = `${cy}px`;
    s.style.setProperty('--dx', `${Math.cos(a) * d}px`);
    s.style.setProperty('--dy', `${Math.sin(a) * d}px`);
    s.innerHTML = sparkle(i % 3);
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

/** Teks uang melayang: "+$3" (hijau) atau "-$1" (merah). */
export function moneyFloat(delta, where) {
  if (!delta) return;
  let el = null;
  if (where.lane != null) el = laneFront(where.lane);
  else if (where.key) el = document.querySelector(`[data-drop="${where.key.replace(/\./g, ':')}"]`);
  else if (where.el) el = document.querySelector(where.el);
  if (!el) el = document.getElementById('hud-money');
  const r = relRect(el);
  const t = document.createElement('div');
  t.className = `money-float ${delta > 0 ? 'up' : 'down'}`;
  t.textContent = `${delta > 0 ? '+' : '-'}$${Math.abs(delta)}`;
  t.style.left = `${r.x + r.w / 2}px`;
  t.style.top = `${r.y + r.h * (where.lane != null ? 0.45 : 0.3)}px`;
  fxLayer().appendChild(t);
  setTimeout(() => t.remove(), 1000);
}
