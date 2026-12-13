// Drag-and-drop berbasis Pointer Events (sentuh & mouse).
// - Objek mengikuti jari, sedikit membesar dengan shadow lebih kuat.
// - Zona drop valid berubah warna.
// - Drop tidak valid / ditolak: objek kembali ke posisi asal dengan animasi singkat.
import { CONFIG } from './config.js';
import { game, markDirty } from './state.js';
import { STATION_BY_ID } from './stations/index.js';
import { serve, changeMoney } from './day.js';
import { sfx } from './audio.js';

let drag = null;

export function isDragging() {
  return !!drag;
}

function parseSrc(str) {
  const [station, kind, zone, idx] = str.split(':');
  return { station, kind, zone, idx: +idx };
}

function parseDrop(str) {
  const [owner, zone, idx] = str.split(':');
  return { owner, zone, idx: +idx };
}

function srcCtx() {
  const s = drag.src;
  return { s, mod: STATION_BY_ID[s.station], st: game.stations[s.station] };
}

function sourceExists() {
  const { s, st } = srcCtx();
  return s.kind === 'stock' || !!st[s.zone][s.idx];
}

function isValid(dropStr, now) {
  if (!sourceExists()) return false;
  const t = parseDrop(dropStr);
  const { s, mod, st } = srcCtx();
  if (t.zone === 'trash') return t.owner === s.station;
  if (t.owner === 'lane') {
    const c = game.lanes[t.idx] && game.lanes[t.idx][0];
    return !!(c && c.active) && mod.productOf(st, s, now) != null;
  }
  if (t.owner !== s.station) return false;
  return mod.canDrop(st, s, t.zone, t.idx, now);
}

/** Hitung ulang sorotan zona valid (dipanggil saat mulai drag & setelah render ulang). */
export function refreshDrag() {
  if (!drag) return;
  const now = Date.now();
  document.querySelectorAll('[data-drop]').forEach(z => {
    z.classList.toggle('drop-ok', isValid(z.dataset.drop, now));
  });
  // Sembunyikan item asal (slot) selama di-drag, termasuk setelah render ulang.
  if (drag.src.kind === 'slot') {
    const el = document.querySelector(`[data-key="${drag.key}"]`);
    if (el) el.classList.add('drag-src');
  }
  hoverAt(drag.x, drag.y);
}

function clearHighlights() {
  document.querySelectorAll('.drop-ok, .drop-hover').forEach(z => z.classList.remove('drop-ok', 'drop-hover'));
}

function zoneAt(x, y) {
  const el = document.elementFromPoint(x, y);
  return el ? el.closest('[data-drop]') : null;
}

function hoverAt(x, y) {
  const z = zoneAt(x, y);
  if (drag.hover && drag.hover !== z) drag.hover.classList.remove('drop-hover');
  drag.hover = z;
  if (z && z.classList.contains('drop-ok')) z.classList.add('drop-hover');
}

function placeGhost() {
  drag.ghost.style.transform = `translate3d(${drag.x - drag.offX}px, ${drag.y - drag.offY}px, 0)`;
}

export function initDragDrop(root) {
  root.addEventListener('pointerdown', e => {
    if (drag || game.screen !== 'play' || game.phase !== 'playing') return;
    if (e.button !== undefined && e.button > 0) return;
    const el = e.target.closest('[data-drag]');
    if (!el) return;
    e.preventDefault();
    // Dari stok, yang terangkat hanya gambar bahannya (bukan kotak stok).
    const artEl = el.classList.contains('stock') ? el.querySelector('.stock-art') : el;
    const r = artEl.getBoundingClientRect();
    const ghost = document.createElement('div');
    ghost.className = 'drag-ghost';
    ghost.style.width = `${r.width}px`;
    ghost.style.height = `${r.height}px`;
    const copy = artEl.cloneNode(true);
    copy.querySelectorAll('.pie').forEach(p => p.remove());
    copy.classList.remove('fx-pop', 'fx-shake', 'drag-src');
    copy.removeAttribute('data-key');
    copy.removeAttribute('data-drag');
    ghost.appendChild(copy);
    document.body.appendChild(ghost);
    drag = {
      pointerId: e.pointerId,
      src: parseSrc(el.dataset.drag),
      key: el.dataset.key,
      origin: r,
      offX: e.clientX - r.left,
      offY: e.clientY - r.top,
      x: e.clientX,
      y: e.clientY,
      ghost,
      hover: null,
    };
    try { root.setPointerCapture(e.pointerId); } catch { /* abaikan */ }
    placeGhost();
    requestAnimationFrame(() => ghost.classList.add('lifted'));
    refreshDrag();
  });

  root.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.pointerId) return;
    e.preventDefault();
    drag.x = e.clientX;
    drag.y = e.clientY;
    placeGhost();
    hoverAt(drag.x, drag.y);
  });

  const finish = (e, cancelled) => {
    if (!drag || e.pointerId !== drag.pointerId) return;
    const now = Date.now();
    const z = cancelled ? null : zoneAt(e.clientX, e.clientY);
    let ok = false;
    if (z && game.phase === 'playing' && isValid(z.dataset.drop, now)) {
      ok = performDrop(parseDrop(z.dataset.drop), now);
    }
    clearHighlights();
    const d = drag;
    drag = null;
    if (ok) {
      d.ghost.remove();
      markDirty();
    } else {
      returnGhost(d);
    }
  };
  root.addEventListener('pointerup', e => finish(e, false));
  root.addEventListener('pointercancel', e => finish(e, true));
}

function performDrop(t, now) {
  const { s, mod, st } = srcCtx();
  if (t.zone === 'trash') {
    if (s.kind === 'slot') mod.clear(st, s);
    changeMoney(-CONFIG.MONEY_PENALTY, { el: `[data-drop="${s.station}:trash:0"]` });
    sfx('trash');
    return true;
  }
  if (t.owner === 'lane') {
    const pid = mod.productOf(st, s, now);
    if (serve(t.idx, pid, now)) {
      mod.clear(st, s);
      return true;
    }
    sfx('reject');
    return false; // pelanggan menolak -> kembali ke posisi asal
  }
  const res = mod.drop(st, s, t.zone, t.idx, now);
  if (res) sfx(res.sfx);
  return !!res;
}

function returnGhost(d) {
  const g = d.ghost;
  g.classList.remove('lifted');
  g.style.transition = `transform ${CONFIG.RETURN_ANIM_MS}ms ease-out`;
  g.style.transform = `translate3d(${d.origin.left}px, ${d.origin.top}px, 0)`;
  setTimeout(() => {
    g.remove();
    const el = d.key && document.querySelector(`[data-key="${d.key}"]`);
    if (el) el.classList.remove('drag-src');
  }, CONFIG.RETURN_ANIM_MS);
}

/** Batalkan drag (mis. saat Game Over). */
export function cancelDrag() {
  if (!drag) return;
  clearHighlights();
  const d = drag;
  drag = null;
  returnGhost(d);
}
