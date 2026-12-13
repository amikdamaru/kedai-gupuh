// Tangkapan layar game (tampilan CSS bawaan) sebagai referensi lembar 08-17.
import fs from 'node:fs';
import path from 'node:path';
import { launchChrome } from '../lib/chrome.mjs';
import { serve } from '../lib/serve.mjs';
import { ROOT, AI } from './common.mjs';
import { BACKGROUND_SHEETS, EQUIP_SHEETS } from './scenery-sheets.mjs';

const sleep = ms => new Promise(r => setTimeout(r, ms));
const STATIONS = ['burger', 'hotdog', 'fried', 'pizza', 'drinks', 'dessert'];

/**
 * Mengembalikan { chrome, shots } di mana shots[id] = dataURL PNG.
 * Untuk peralatan: shots[file] per alat. chrome dibiarkan terbuka (canvas-lib sudah dimuat).
 */
export async function captureReferences() {
  const server = await serve(ROOT);
  const chrome = await launchChrome();
  const shots = {};
  try {
    const open = async ([w, h], scale) => {
      await chrome.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: scale, mobile: true });
      await chrome.send('Page.navigate', { url: server.url + 'index.html' });
      for (let i = 0; i < 50; i++) {
        await sleep(150);
        try { if (await chrome.evaluate(`document.readyState === 'complete' && !!document.getElementById('btn-main')`)) break; } catch { /* masih memuat */ }
      }
      await sleep(400);
      // tampilkan versi CSS asli walaupun latar baru sudah pernah di-import
      await chrome.evaluate(`document.getElementById('scenery')?.remove(); true`);
    };
    const css = text => chrome.evaluate(`(() => { let s = document.getElementById('shot-css');
      if (!s) { s = document.createElement('style'); s.id = 'shot-css'; document.head.appendChild(s); }
      s.textContent = ${JSON.stringify(text)}; return true; })()`);
    const rect = sel => chrome.evaluate(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect();
      return { x: r.x, y: r.y, width: r.width, height: r.height }; })()`);
    const shoot = async (sel, scale) => {
      await sleep(150);
      const clip = { ...(await rect(sel)), scale };
      const r = await chrome.send('Page.captureScreenshot', { format: 'png', clip });
      return 'data:image/png;base64,' + r.result.data;
    };
    const startGame = async () => {
      await chrome.evaluate(`document.getElementById('btn-main').click(); true`);
      await sleep(500);
    };
    const showStation = (id, extra = '') => css(
      `#track { transform: translateX(-${STATIONS.indexOf(id) * 100}%) !important; transition: none !important; }\n` +
      `#fx, .overlay { display: none !important; }\n${extra}`);

    for (const b of BACKGROUND_SHEETS) {
      const [vw] = b.shot.view;
      const scale = b.size[0] / vw;
      await open(b.shot.view, 1);
      if (b.shot.menu) {
        await css('#menu > * { visibility: hidden !important; }');
        shots[b.id] = await shoot('#app', scale);
      } else if (b.shot.queue) {
        await startGame();
        await css('#queue > * { visibility: hidden !important; } #fx, .overlay { display: none !important; }');
        shots[b.id] = await shoot('#queue', scale);
      } else {
        await startGame();
        await showStation(b.shot.station, '.station > * { visibility: hidden !important; }');
        shots[b.id] = await shoot('#stage', scale);
      }
    }

    await open([390, 844], 1);
    await startGame();
    for (const s of EQUIP_SHEETS) {
      for (const c of s.cells) {
        await showStation(c.station, 'html, body, #app, #stage, .station { background: #fff !important; } .station-sign { display: none !important; }\n' +
          (c.hide ? `.st-${c.station} ${c.hide} { visibility: hidden !important; }` : ''));
        shots[c.file] = await shoot(`.st-${c.station} ${c.sel}`, 3);
      }
    }
    await chrome.evaluate(fs.readFileSync(path.join(AI, 'canvas-lib.js'), 'utf8'));
  } catch (e) {
    await chrome.close();
    throw e;
  } finally {
    await server.close();
  }
  return { chrome, shots };
}
