// Membuat lembar referensi PNG + panduan prompt untuk ChatGPT.
//   node tools/ai-referensi.mjs
// Hasil: tools/ai/referensi/*.png dan tools/ai/PROMPT.md
import fs from 'node:fs';
import path from 'node:path';
import { SHEETS, STYLE, layoutRules } from './ai/sheets.mjs';
import { AI, readSvg, openCanvasPage, writeDataUrl } from './ai/common.mjs';

const W = 1536, H = 1024; // ukuran landscape yang didukung ChatGPT

const chrome = await openCanvasPage();
try {
  for (const s of SHEETS) {
    const svgs = s.cells.map(c => (c ? readSvg(c.out) : null));
    const url = await chrome.evaluate(`KG.makeReference(${JSON.stringify({ width: W, height: H, cols: s.cols, rows: s.rows, svgs })})`);
    writeDataUrl(path.join(AI, 'referensi', `${s.id}.png`), url);
    console.log(`referensi/${s.id}.png`);
  }
} finally {
  await chrome.close();
}

// ---------------------------------------------------------------- PROMPT.md
const anchor = 'hasil/01-burger.png';
let md = `# Panduan membuat aset dengan ChatGPT (7 prompt)

Dibuat otomatis oleh \`node tools/ai-referensi.mjs\`.

## Cara kerja

1. Kerjakan lembar **sesuai urutan**. Lembar 01 (burger) menjadi **acuan gaya**
   untuk semua lembar berikutnya, jadi ulangi lembar 01 sampai kamu benar-benar suka.
2. Untuk tiap lembar: buka **chat baru** di ChatGPT, upload gambar yang disebutkan,
   lalu tempel prompt-nya (teks dalam kotak).
3. Download hasilnya, lalu simpan ke \`tools/ai/hasil/\` dengan nama yang disebutkan
   (format PNG/JPG/WebP boleh).
4. Setelah satu atau beberapa lembar tersimpan, jalankan:

   \`\`\`
   node tools/ai-import.mjs
   \`\`\`

   Skrip ini memotong tiap objek, menyimpannya ke \`assets/images/\` sebagai \`.webp\`,
   dan membuat pratinjau di \`tools/ai/preview/\`. Game langsung memakai gambar baru;
   gambar yang belum diganti tetap memakai SVG lama.
5. Kalau ada objek yang kurang bagus, ulangi prompt lembar itu (atau minta ChatGPT
   memperbaiki objek tertentu), simpan ulang, lalu jalankan import lagi.

## Tips

- Kalau latar hasilnya tidak transparan, tidak apa-apa **asalkan latarnya polos satu warna**.
  Skrip akan menghapusnya otomatis.
- Pastikan setiap objek **tidak saling menempel** dan posisinya mengikuti grid referensi.
  Itu yang dipakai skrip untuk memotong.
- Kalau ChatGPT menambah atau menghilangkan objek, minta: *"Keep exactly the same objects and grid as the reference, redo."*
- ChatGPT punya batas jumlah gambar per beberapa jam. Kalau kena batas, lanjutkan nanti.

`;
SHEETS.forEach((s, i) => {
  const ref = `referensi/${s.id}.png`;
  let uploads, prompt;
  if (s.edit) {
    uploads = ['`tools/ai/hasil/06-pelanggan-normal.png` (hasilmu dari lembar 06)'];
    prompt = 'Edit this image: make all six characters look ANGRY by changing ONLY their eyebrows (angled down ' +
      'toward the nose) and their mouths (a frown). Change nothing else - same characters, faces, hair, ' +
      'accessories, clothes, colors, poses, sizes and positions. Keep the landscape 3:2 format and transparent background (PNG). ' +
      'No text, no extra effects, no anger symbols.';
  } else if (i === 0) {
    uploads = [`\`tools/ai/${ref}\``];
    prompt = `Redraw every object in this reference sheet as ${STYLE}. ${s.notes} ${layoutRules(s)}`;
  } else {
    uploads = [`\`tools/ai/${ref}\` (layout)`, `\`tools/ai/${anchor}\` (acuan gaya, hasilmu dari lembar 01)`];
    prompt = `Image 1 is the layout reference, image 2 is the art-style reference. Redraw every object of image 1 ` +
      `in exactly the same art style as image 2: ${STYLE}. ${s.notes} ${layoutRules(s)}`;
  }
  md += `---\n\n## Prompt ${i + 1} — ${s.title}\n\n**Upload:** ${uploads.join(' + ')}\n\n` +
    `**Prompt:**\n\n\`\`\`\n${prompt}\n\`\`\`\n\n**Simpan hasil sebagai:** \`tools/ai/hasil/${s.id}.png\`\n\n`;
});
fs.writeFileSync(path.join(AI, 'PROMPT.md'), md);
console.log('PROMPT.md');
