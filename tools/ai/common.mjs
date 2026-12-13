// Utilitas bersama untuk tools/ai-*.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchChrome } from '../lib/chrome.mjs';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const IMG = path.join(ROOT, 'assets/images');
export const AI = path.join(ROOT, 'tools/ai');

export function readSvg(rel) {
  return fs.readFileSync(path.join(IMG, rel), 'utf8');
}

export function viewBoxOf(svgText) {
  const m = svgText.match(/viewBox="([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"/);
  return [+m[3], +m[4]];
}

export async function openCanvasPage() {
  const chrome = await launchChrome();
  await chrome.evaluate(fs.readFileSync(path.join(AI, 'canvas-lib.js'), 'utf8'));
  return chrome;
}

export function writeDataUrl(file, dataUrl) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, Buffer.from(dataUrl.split(',')[1], 'base64'));
}
