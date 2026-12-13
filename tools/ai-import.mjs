// Import hasil ChatGPT dari tools/ai/hasil/ ke assets/images/*.webp
//   node tools/ai-import.mjs            -> semua lembar yang hasilnya ada
//   node tools/ai-import.mjs 01 05      -> hanya lembar tertentu
import fs from 'node:fs';
import path from 'node:path';
import { SHEETS } from './ai/sheets.mjs';
import { BACKGROUND_SHEETS, EQUIP_SHEETS } from './ai/scenery-sheets.mjs';
import { IMG, AI, readSvg, viewBoxOf, openCanvasPage, writeDataUrl } from './ai/common.mjs';

const only = process.argv.slice(2);
const MIME = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp' };

function findResult(id) {
  for (const ext of Object.keys(MIME)) {
    const f = path.join(AI, 'hasil', id + ext);
    if (fs.existsSync(f)) return f;
  }
  return null;
}

const pick = list => list.filter(s => (!only.length || only.some(o => s.id.startsWith(o))) && findResult(s.id));
const todo = pick(SHEETS);
const todoBg = pick(BACKGROUND_SHEETS);
const todoEq = pick(EQUIP_SHEETS);
const logoFile = (!only.length || only.includes('logo')) ? findResult('logo') : null;
if (!todo.length && !todoBg.length && !todoEq.length && !logoFile) {
  console.log('Belum ada hasil di tools/ai/hasil/. Lihat tools/ai/PROMPT.md.');
  process.exit(0);
}

const webp = rel => rel.replace(/\.svg$/, '.webp');
const chrome = await openCanvasPage();
let problems = 0;
try {
  for (const s of todo) {
    const file = findResult(s.id);
    const src = `data:${MIME[path.extname(file).toLowerCase()]};base64,${fs.readFileSync(file).toString('base64')}`;
    const cells = [];
    for (const c of s.cells) {
      if (!c) { cells.push(null); continue; }
      const svg = readSvg(c.out);
      const vb = viewBoxOf(svg);
      const box = await chrome.evaluate(`KG.svgBox(${JSON.stringify(svg)}, ${vb[0]}, ${vb[1]})`);
      cells.push({ main: { vb, box }, derive: c.derive.map(d => ({ crop: d.crop, recolor: d.recolor })) });
    }
    const r = await chrome.evaluate(`KG.processSheet(${JSON.stringify({ src, cols: s.cols, rows: s.rows, cells })})`);
    const written = [];
    const missing = [];
    r.results.forEach((res, i) => {
      const c = s.cells[i];
      if (!c) { if (res && res.extra) console.log(`  ! sel ${i + 1} seharusnya kosong tapi berisi objek (diabaikan)`); return; }
      if (!res) { missing.push(`sel ${i + 1} (${c.out})`); return; }
      writeDataUrl(path.join(IMG, webp(c.out)), res.main);
      written.push(res.main);
      c.derive.forEach((d, j) => {
        writeDataUrl(path.join(IMG, webp(d.path)), res.derive[j]);
        written.push(res.derive[j]);
      });
    });
    const prev = await chrome.evaluate(`KG.preview(${JSON.stringify(written)})`);
    writeDataUrl(path.join(AI, 'preview', `${s.id}.png`), prev);
    console.log(`${s.id}: ${written.length} file ditulis${r.bgRemoved ? ' (latar dihapus otomatis)' : ''} -> pratinjau tools/ai/preview/${s.id}.png`);
    if (missing.length) {
      problems++;
      console.log(`  ! objek tidak ditemukan (tetap memakai SVG lama): ${missing.join(', ')}`);
    }
  }

  // ---- Latar (08-15): dipotong pas ukuran, bagian bawah (meja) selalu utuh
  for (const b of todoBg) {
    const file = findResult(b.id);
    const src = `data:${MIME[path.extname(file).toLowerCase()]};base64,${fs.readFileSync(file).toString('base64')}`;
    const anchor = b.id === '08-latar-menu' ? 'center' : 'bottom';
    const r = await chrome.evaluate(`KG.coverCrop(${JSON.stringify({ src, width: b.size[0], height: b.size[1], anchor })})`);
    writeDataUrl(path.join(IMG, b.file), r.url);
    const want = b.size[0] / b.size[1], got = r.ratio[0] / r.ratio[1];
    const note = Math.abs(want - got) > 0.05 ? ` (rasio gambar ${r.ratio.join('x')} berbeda, dipotong otomatis)` : '';
    console.log(`${b.id}: -> assets/images/${b.file}${note}`);
  }

  // ---- Peralatan (16-17): tiap objek direntangkan pas ke kotak alat
  for (const s of todoEq) {
    const file = findResult(s.id);
    const src = `data:${MIME[path.extname(file).toLowerCase()]};base64,${fs.readFileSync(file).toString('base64')}`;
    const cells = s.cells.map(c => ({ stretch: [c.size[0] * 3, c.size[1] * 3], derive: [] }));
    const r = await chrome.evaluate(`KG.processSheet(${JSON.stringify({ src, cols: s.cols, rows: s.rows, cells })})`);
    const written = [], missing = [];
    r.results.forEach((res, i) => {
      if (!res) { missing.push(`sel ${i + 1} (${s.cells[i].file})`); return; }
      writeDataUrl(path.join(IMG, s.cells[i].file), res.main);
      written.push(res.main);
    });
    const prev = await chrome.evaluate(`KG.preview(${JSON.stringify(written)})`);
    writeDataUrl(path.join(AI, 'preview', `${s.id}.png`), prev);
    console.log(`${s.id}: ${written.length} file ditulis${r.bgRemoved ? ' (latar dihapus otomatis)' : ''} -> pratinjau tools/ai/preview/${s.id}.png`);
    if (missing.length) {
      problems++;
      console.log(`  ! objek tidak ditemukan (tetap memakai tampilan lama): ${missing.join(', ')}`);
    }
  }

  // ---- Logo judul menu (hasil/logo.png): menggantikan tulisan judul di menu utama
  if (logoFile) {
    const src = `data:${MIME[path.extname(logoFile).toLowerCase()]};base64,${fs.readFileSync(logoFile).toString('base64')}`;
    const url = await chrome.evaluate(`KG.cutout(${JSON.stringify({ src, maxW: 960 })})`);
    writeDataUrl(path.join(IMG, 'branding/logo-judul.webp'), url);
    console.log('logo: -> assets/images/branding/logo-judul.webp');
  }
} finally {
  await chrome.close();
}

await import('./update-sw.mjs');
if (problems) console.log('\nAda objek yang tidak terdeteksi. Pastikan objek tidak saling menempel dan mengikuti grid referensi.');
