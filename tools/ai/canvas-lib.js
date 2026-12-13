// Dijalankan DI DALAM Chrome headless (lihat tools/lib/chrome.mjs).
// Semua pengolahan gambar memakai <canvas> agar tidak perlu library tambahan.
window.KG = (() => {
  const OUT_MAX = 320; // sisi terpanjang gambar keluaran (px)

  function load(src) {
    return new Promise((res, rej) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = () => rej(new Error('gagal memuat gambar'));
      i.src = src;
    });
  }

  function canvas(w, h) {
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w));
    c.height = Math.max(1, Math.round(h));
    return c;
  }

  function alphaBox(c) {
    const { width: w, height: h } = c;
    const d = c.getContext('2d').getImageData(0, 0, w, h).data;
    let x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (d[(y * w + x) * 4 + 3] > 12) {
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      }
    }
    return x1 < 0 ? null : [x0, y0, x1 - x0 + 1, y1 - y0 + 1];
  }

  /** Kotak isi (bukan transparan) dari SVG asli, dalam satuan viewBox. */
  async function svgBox(svgText, vbW, vbH) {
    const s = 4;
    const img = await load('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgText));
    const c = canvas(vbW * s, vbH * s);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    const b = alphaBox(c);
    return b ? b.map(v => v / s) : [0, 0, vbW, vbH];
  }

  /** Lembar referensi: tiap SVG digambar di tengah selnya, latar putih polos. */
  async function makeReference({ width, height, cols, rows, svgs }) {
    const c = canvas(width, height);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    const cw = width / cols, ch = height / rows;
    for (let i = 0; i < svgs.length; i++) {
      if (!svgs[i]) continue;
      const src = svgs[i].startsWith('data:') ? svgs[i] : 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgs[i]);
      const img = await load(src);
      const k = Math.min((cw * 0.8) / img.width, (ch * 0.8) / img.height);
      const w = img.width * k, h = img.height * k;
      const x = (i % cols) * cw + (cw - w) / 2, y = Math.floor(i / cols) * ch + (ch - h) / 2;
      ctx.drawImage(img, x, y, w, h);
    }
    return c.toDataURL('image/png');
  }

  // --------------------------------------------------- penghapusan latar
  function removeBackground(data, w, h) {
    const d = data.data;
    let transparentBorder = 0, border = 0;
    const borderIdx = [];
    for (let x = 0; x < w; x++) { borderIdx.push(x, (h - 1) * w + x); }
    for (let y = 0; y < h; y++) { borderIdx.push(y * w, y * w + w - 1); }
    for (const i of borderIdx) { border++; if (d[i * 4 + 3] < 20) transparentBorder++; }
    if (transparentBorder / border > 0.6) return false; // sudah transparan

    // Warna latar = median warna tepi
    const ch = k => borderIdx.map(i => d[i * 4 + k]).sort((a, b) => a - b)[borderIdx.length >> 1];
    const bg = [ch(0), ch(1), ch(2)];
    const dist = i => Math.hypot(d[i * 4] - bg[0], d[i * 4 + 1] - bg[1], d[i * 4 + 2] - bg[2]);
    const TOL = 48;
    const seen = new Uint8Array(w * h);
    const stack = [];
    for (const i of borderIdx) if (!seen[i] && dist(i) < TOL) { seen[i] = 1; stack.push(i); }
    while (stack.length) {
      const i = stack.pop();
      d[i * 4 + 3] = 0;
      const x = i % w, y = (i / w) | 0;
      const nb = [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, y > 0 ? i - w : -1, y < h - 1 ? i + w : -1];
      for (const n of nb) if (n >= 0 && !seen[n] && dist(n) < TOL) { seen[n] = 1; stack.push(n); }
    }
    // Haluskan tepi: piksel di samping latar yang warnanya mirip latar dibuat semi-transparan
    for (let i = 0; i < w * h; i++) {
      if (d[i * 4 + 3] === 0) continue;
      const x = i % w, y = (i / w) | 0;
      const nearBg = (x > 0 && d[(i - 1) * 4 + 3] === 0) || (x < w - 1 && d[(i + 1) * 4 + 3] === 0) ||
        (y > 0 && d[(i - w) * 4 + 3] === 0) || (y < h - 1 && d[(i + w) * 4 + 3] === 0);
      if (nearBg) {
        const t = Math.min(1, Math.max(0, (dist(i) - TOL) / 70));
        d[i * 4 + 3] = Math.round(d[i * 4 + 3] * Math.max(t, 0.35));
      }
    }
    return true;
  }

  // ---------------------------------------- komponen terhubung -> sel grid
  function splitCells(data, w, h, cols, rows) {
    const d = data.data;
    const label = new Int32Array(w * h).fill(-1);
    const comps = [];
    const stack = [];
    for (let s = 0; s < w * h; s++) {
      if (label[s] !== -1 || d[s * 4 + 3] <= 40) continue;
      const id = comps.length;
      const c = { area: 0, sx: 0, sy: 0 };
      label[s] = id; stack.push(s);
      while (stack.length) {
        const i = stack.pop();
        const x = i % w, y = (i / w) | 0;
        c.area++; c.sx += x; c.sy += y;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          const n = ny * w + nx;
          if (label[n] === -1 && d[n * 4 + 3] > 40) { label[n] = id; stack.push(n); }
        }
      }
      comps.push(c);
    }
    const cw = w / cols, chh = h / rows;
    const compCell = comps.map(c => {
      if (c.area < 25) return -1; // noise
      const col = Math.min(cols - 1, Math.floor(c.sx / c.area / cw));
      const row = Math.min(rows - 1, Math.floor(c.sy / c.area / chh));
      return row * cols + col;
    });
    // Kumpulkan piksel per sel (piksel semi-transparan di tepi ikut sel terdekat)
    const boxes = Array.from({ length: cols * rows }, () => null);
    const owner = new Int32Array(w * h).fill(-1);
    for (let i = 0; i < w * h; i++) {
      if (d[i * 4 + 3] === 0) continue;
      let cell = label[i] >= 0 ? compCell[label[i]] : -1;
      if (cell < 0 && label[i] === -1) {
        const x = i % w, y = (i / w) | 0;
        cell = Math.min(rows - 1, Math.floor(y / chh)) * cols + Math.min(cols - 1, Math.floor(x / cw));
        // piksel tepi tipis: hanya ikut jika bersebelahan dengan komponen sel itu
        let ok = false;
        for (let dy = -2; dy <= 2 && !ok; dy++) for (let dx = -2; dx <= 2 && !ok; dx++) {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          const l = label[ny * w + nx];
          if (l >= 0 && compCell[l] === cell) ok = true;
        }
        if (!ok) continue;
      }
      if (cell < 0) continue;
      owner[i] = cell;
      const x = i % w, y = (i / w) | 0;
      const b = boxes[cell] || (boxes[cell] = [x, y, x, y]);
      if (x < b[0]) b[0] = x; if (y < b[1]) b[1] = y; if (x > b[2]) b[2] = x; if (y > b[3]) b[3] = y;
    }
    return boxes.map((b, cell) => {
      if (!b) return null;
      const bw = b[2] - b[0] + 1, bh = b[3] - b[1] + 1;
      if (bw < 8 || bh < 8) return null;
      const c = canvas(bw, bh);
      const ctx = c.getContext('2d');
      const out = ctx.createImageData(bw, bh);
      for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
        const si = (b[1] + y) * w + (b[0] + x);
        if (owner[si] !== cell) continue;
        const di = (y * bw + x) * 4;
        out.data[di] = d[si * 4]; out.data[di + 1] = d[si * 4 + 1];
        out.data[di + 2] = d[si * 4 + 2]; out.data[di + 3] = d[si * 4 + 3];
      }
      ctx.putImageData(out, 0, 0);
      return c;
    });
  }

  // ----------------------------------------------------------- warna
  function rgb2hsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    const l = (max + min) / 2;
    if (max === min) return [0, 0, l];
    const dd = max - min;
    const s = l > 0.5 ? dd / (2 - max - min) : dd / (max + min);
    let h;
    if (max === r) h = (g - b) / dd + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / dd + 2;
    else h = (r - g) / dd + 4;
    return [h * 60, s, l];
  }
  function hsl2rgb(h, s, l) {
    h /= 360;
    if (s === 0) return [l * 255, l * 255, l * 255];
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    const f = t => {
      if (t < 0) t += 1; if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    return [f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255];
  }
  function hex2rgb(hex) {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  /** Warnai ulang piksel dengan hue di rentang tertentu ke warna target (bayangan dipertahankan). */
  function recolor(src, { hue, color, alpha }) {
    const c = canvas(src.width, src.height);
    const ctx = c.getContext('2d');
    ctx.drawImage(src, 0, 0);
    const img = ctx.getImageData(0, 0, c.width, c.height);
    const d = img.data;
    const inRange = h => h >= hue[0] && h <= hue[1];
    let sumL = 0, n = 0;
    const hsl = new Float32Array((d.length / 4) * 3);
    for (let i = 0; i < d.length / 4; i++) {
      if (d[i * 4 + 3] < 10) continue;
      const [h, s, l] = rgb2hsl(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]);
      hsl[i * 3] = h; hsl[i * 3 + 1] = s; hsl[i * 3 + 2] = l;
      if (s > 0.22 && inRange(h)) { sumL += l; n++; }
    }
    if (!n) return c;
    const meanL = sumL / n;
    const [th, ts, tl] = rgb2hsl(...hex2rgb(color));
    for (let i = 0; i < d.length / 4; i++) {
      if (d[i * 4 + 3] < 10) continue;
      const h = hsl[i * 3], s = hsl[i * 3 + 1], l = hsl[i * 3 + 2];
      if (!(s > 0.22 && inRange(h))) continue;
      const nl = Math.min(0.97, Math.max(0.04, tl + (l - meanL) * 0.85));
      const [r, g, b] = hsl2rgb(th, ts, nl);
      d[i * 4] = r; d[i * 4 + 1] = g; d[i * 4 + 2] = b;
      d[i * 4 + 3] = Math.round(d[i * 4 + 3] * alpha);
    }
    ctx.putImageData(img, 0, 0);
    return c;
  }

  // ------------------------------------------------------- proses lembar
  /**
   * cells[i] = null | { main: { vb:[w,h], box:[x,y,w,h] }, derive:[{ crop?, recolor? }] }
   * Mengembalikan per sel: null (objek tidak ditemukan) | { main: dataURL, derive: [dataURL] }
   */
  async function processSheet({ src, cols, rows, cells }) {
    const img = await load(src);
    const w = img.naturalWidth, h = img.naturalHeight;
    const base = canvas(w, h);
    const bctx = base.getContext('2d');
    bctx.drawImage(img, 0, 0);
    const data = bctx.getImageData(0, 0, w, h);
    const bgRemoved = removeBackground(data, w, h);
    const parts = splitCells(data, w, h, cols, rows);

    const results = cells.map((cell, i) => {
      if (!cell) return parts[i] ? { extra: true } : null;
      const part = parts[i];
      if (!part) return null;
      if (cell.stretch) {
        // peralatan: direntangkan pas ke ukuran kotak alat di game
        const out = canvas(cell.stretch[0], cell.stretch[1]);
        const ctx = out.getContext('2d');
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(part, 0, 0, out.width, out.height);
        return { main: out.toDataURL('image/webp', 0.88), derive: [] };
      }
      const [vw, vh] = cell.main.vb;
      const S = OUT_MAX / Math.max(vw, vh);
      const out = canvas(vw * S, vh * S);
      const [bx, by, bw, bh] = cell.main.box;
      const k = Math.min((bw * S) / part.width, (bh * S) / part.height);
      const dw = part.width * k, dh = part.height * k;
      const ctx = out.getContext('2d');
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(part, bx * S + (bw * S - dw) / 2, by * S + bh * S - dh, dw, dh);
      const derive = cell.derive.map(dv => {
        if (dv.crop) {
          const [cx, cy, cw, chh] = dv.crop.map(v => v * S);
          const c = canvas(cw, chh);
          c.getContext('2d').drawImage(out, cx, cy, cw, chh, 0, 0, cw, chh);
          return c.toDataURL('image/webp', 0.9);
        }
        return recolor(out, dv.recolor).toDataURL('image/webp', 0.9);
      });
      return { main: out.toDataURL('image/webp', 0.9), derive };
    });
    return { bgRemoved, size: [w, h], results };
  }

  /** Latar: potong (cover) ke ukuran tujuan. anchor 'bottom' = bagian bawah selalu utuh. */
  async function coverCrop({ src, width, height, anchor }) {
    const img = await load(src);
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const k = Math.max(width / iw, height / ih);
    const sw = width / k, sh = height / k;
    const sx = (iw - sw) / 2;
    const sy = anchor === 'bottom' ? ih - sh : (ih - sh) / 2;
    const c = canvas(width, height);
    const ctx = c.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, width, height);
    return { url: c.toDataURL('image/webp', 0.85), ratio: [iw, ih] };
  }

  /** Satu gambar utuh (mis. logo judul): hapus latar polos, potong ke isi, skala ke lebar maks. */
  async function cutout({ src, maxW }) {
    const img = await load(src);
    const w = img.naturalWidth, h = img.naturalHeight;
    const base = canvas(w, h);
    const bctx = base.getContext('2d');
    bctx.drawImage(img, 0, 0);
    const data = bctx.getImageData(0, 0, w, h);
    removeBackground(data, w, h);
    bctx.putImageData(data, 0, 0);
    const [x, y, bw, bh] = alphaBox(base) || [0, 0, w, h];
    const k = Math.min(1, maxW / bw);
    const out = canvas(bw * k, bh * k);
    const ctx = out.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(base, x, y, bw, bh, 0, 0, out.width, out.height);
    return out.toDataURL('image/webp', 0.9);
  }

  /** Lembar pratinjau hasil import di atas latar kotak-kotak. */
  async function preview(urls) {
    const T = 150, cols = Math.min(8, urls.length), rows = Math.ceil(urls.length / cols);
    const c = canvas(cols * T, rows * T);
    const ctx = c.getContext('2d');
    for (let y = 0; y < c.height; y += 15) for (let x = 0; x < c.width; x += 15) {
      ctx.fillStyle = ((x + y) / 15) % 2 ? '#e8e8e8' : '#ffffff';
      ctx.fillRect(x, y, 15, 15);
    }
    for (let i = 0; i < urls.length; i++) {
      const img = await load(urls[i]);
      const k = Math.min((T - 10) / img.width, (T - 10) / img.height);
      const ww = img.width * k, hh = img.height * k;
      ctx.drawImage(img, (i % cols) * T + (T - ww) / 2, Math.floor(i / cols) * T + (T - hh) / 2, ww, hh);
    }
    return c.toDataURL('image/png');
  }

  return { svgBox, makeReference, processSheet, coverCrop, cutout, preview };
})();
