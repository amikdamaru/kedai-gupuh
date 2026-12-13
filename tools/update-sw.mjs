// Perbarui daftar PRECACHE dan CACHE_VERSION di service-worker.js.
// Versi dihitung dari isi semua file, jadi setiap perubahan file otomatis
// membuat versi baru dan HP pemain mengambil versi terbaru.
//
//   node tools/update-sw.mjs
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const walk = dir => fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap(d =>
  d.isDirectory() ? walk(`${dir}/${d.name}`) : [`${dir}/${d.name}`]);

// Daftar gambar untuk preload di game (js/art/asset-list.js)
const images = walk('assets/images').sort();
fs.writeFileSync(path.join(ROOT, 'js/art/asset-list.js'),
  '// DIBUAT OTOMATIS oleh tools/update-sw.mjs - jangan diedit manual.\n' +
  `export const IMAGE_FILES = ${JSON.stringify(images, null, 2)};\n`);

const files = ['index.html', 'manifest.json', ...['css', 'js', 'assets/images', 'assets/fonts', 'assets/audio'].flatMap(walk).sort()];
const hash = crypto.createHash('sha1');
for (const f of files) hash.update(f).update(fs.readFileSync(path.join(ROOT, f)));
// kode service worker sendiri juga ikut (tanpa baris versi & daftar file)
hash.update(fs.readFileSync(path.join(ROOT, 'service-worker.js'), 'utf8')
  .replace(/const CACHE_VERSION = '[^']*';/, '').replace(/const PRECACHE = \[[\s\S]*?\n\];/, ''));
const version = `kedai-gupuh-${hash.digest('hex').slice(0, 10)}`;

const swPath = path.join(ROOT, 'service-worker.js');
let sw = fs.readFileSync(swPath, 'utf8');
sw = sw.replace(/const CACHE_VERSION = '[^']*';/, `const CACHE_VERSION = '${version}';`);
sw = sw.replace(/const PRECACHE = \[[\s\S]*?\n\];/, `const PRECACHE = [\n  './',\n${files.map(f => `  '${f}',`).join('\n')}\n];`);
fs.writeFileSync(swPath, sw);
console.log(`service-worker.js: ${version}, ${files.length + 1} file di-cache`);
