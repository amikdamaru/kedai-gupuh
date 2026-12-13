// Enam model pelanggan x 2 ekspresi = 12 variasi.
// Patient = kacamata, Normal = tanpa aksesori, Impatient = topi.
// Ekspresi marah hanya mengubah alis (turun) dan mulut (cemberut).
import { svg, OUT } from './common.js';

const SKIN = '#f8cda4';

export const CUSTOMER_MODELS = {
  patient_m:   { type: 'patient',   gender: 'm', shirt: '#5b8bd9', hair: '#3b2416' },
  patient_f:   { type: 'patient',   gender: 'f', shirt: '#9b6fd0', hair: '#6b3a1f' },
  normal_m:    { type: 'normal',    gender: 'm', shirt: '#4caf6a', hair: '#2a1a10' },
  normal_f:    { type: 'normal',    gender: 'f', shirt: '#f08a5d', hair: '#3b2416' },
  impatient_m: { type: 'impatient', gender: 'm', shirt: '#e0533d', hair: '#2a1a10', cap: '#2f6fb5' },
  impatient_f: { type: 'impatient', gender: 'f', shirt: '#e8a33d', hair: '#6b3a1f', cap: '#d6477a' },
};

export function modelId(type, gender) {
  return `${type}_${gender}`;
}

/**
 * @param {string} model  id model (mis. 'patient_m')
 * @param {boolean} angry ekspresi marah
 * @param {'active'|'queue'} view  active = badan lebih utuh, queue = kepala & bahu
 */
export function customerArt(model, angry, view = 'active') {
  const m = CUSTOMER_MODELS[model];
  let s = '';

  // Rambut panjang wanita (di belakang kepala)
  if (m.gender === 'f') {
    s += `<path d="M20 52 Q18 22 50 20 Q82 22 80 52 L84 90 Q66 96 50 94 Q34 96 16 90 Z" fill="${m.hair}"/>`;
  }
  // Badan / baju
  s += `<path d="M14 124 Q14 92 34 86 H66 Q86 92 86 124 Z" fill="${m.shirt}"/>`;
  s += `<path d="M40 86 L50 98 L60 86" fill="#fff" stroke-width="2.5"/>`;
  // Leher
  s += `<rect x="43" y="74" width="14" height="14" fill="${SKIN}" stroke-width="2.5"/>`;
  // Kepala
  s += `<circle cx="50" cy="50" r="28" fill="${SKIN}"/>`;
  // Rambut atas
  if (m.gender === 'm') {
    s += `<path d="M22 46 Q20 20 50 20 Q80 20 78 46 Q70 34 58 36 Q52 28 44 34 Q32 32 22 46Z" fill="${m.hair}"/>`;
  } else {
    s += `<path d="M22 50 Q20 20 50 20 Q80 20 78 50 Q72 36 62 32 Q50 40 34 36 Q26 40 22 50Z" fill="${m.hair}"/>`;
  }
  // Pipi
  s += `<g fill="#f5a0a0" stroke="none" opacity=".7"><ellipse cx="33" cy="60" rx="5" ry="3"/><ellipse cx="67" cy="60" rx="5" ry="3"/></g>`;
  // Mata
  s += `<g fill="${OUT}" stroke="none"><ellipse cx="40" cy="52" rx="3.2" ry="4.2"/><ellipse cx="60" cy="52" rx="3.2" ry="4.2"/></g>`;
  // Alis
  if (angry) {
    s += `<path d="M32 40 L45 45 M68 40 L55 45" fill="none" stroke-width="3.2"/>`;
  } else {
    s += `<path d="M33 42 Q39 38 45 41 M55 41 Q61 38 67 42" fill="none" stroke-width="2.6"/>`;
  }
  // Mulut
  if (angry) {
    s += `<path d="M42 68 Q50 61 58 68" fill="none" stroke-width="3"/>`;
  } else {
    s += `<path d="M42 63 Q50 71 58 63" fill="none" stroke-width="3"/>`;
  }
  // Aksesori
  if (m.type === 'patient') {
    s += `<g fill="rgba(255,255,255,.25)" stroke-width="2.5"><circle cx="40" cy="52" r="8.5"/><circle cx="60" cy="52" r="8.5"/></g>` +
      `<path d="M48.5 51 Q50 49 51.5 51 M31.5 50 L23 47 M68.5 50 L77 47" fill="none" stroke-width="2.5"/>`;
  }
  if (m.type === 'impatient') {
    s += `<path d="M21 38 Q22 14 50 14 Q78 14 79 38 Z" fill="${m.cap}"/>` +
      `<path d="M50 38 Q72 36 92 42 Q90 46 76 44 Q62 42 50 42Z" fill="${m.cap}"/>` +
      `<circle cx="50" cy="15" r="3" fill="#fff"/>`;
  }

  const vb = view === 'active' ? '6 8 88 116' : '10 10 80 92';
  return svg(vb, s, 'customer-art');
}
