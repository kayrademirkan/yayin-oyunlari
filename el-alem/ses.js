import { nota, his, tel, dum, tek, calici } from '../ortak/ses.js';
export const ses = calici({
  dum, tek,
  sezdi(t) { tel(587, t, 0.13); tel(622, t + 0.08, 0.13); },
  bakti(t) { [147, 156, 220].forEach(f => nota(f, t, 0.55, { tip: 'sawtooth', g: 0.05 })); },
  yakalandi(t) { [98, 104, 147, 208].forEach(f => nota(f, t, 1.3, { tip: 'sawtooth', g: 0.11, son: f * 0.7 })); his(t, 0.5, { f: 3200, g: 0.25 }); },
  kapti(t) { [440, 554, 659].forEach((f, i) => tel(f, t + i * 0.07)); },
  yedi(t) { [0, 0.16, 0.32].forEach(d => his(t + d, 0.09, { f: 1500, q: 2, g: 0.35 })); [440, 466, 554, 587, 659, 880].forEach((f, i) => tel(f, t + 0.5 + i * 0.1, 0.2)); },
  gol(t) { his(t, 3, { f: 900, q: 0.5, g: 0.35, at: 0.3 }); his(t, 3, { f: 1900, q: 0.6, g: 0.16, at: 0.5 }); },
  elektrik(t) { nota(160, t, 0.7, { tip: 'square', g: 0.14, son: 32 }); his(t, 0.06, { f: 2500, g: 0.35 }); },
  elalem(t) { [110, 116.5, 165, 233].forEach((f, i) => nota(f, t + i * 0.05, 2.6, { tip: 'sawtooth', g: 0.055, at: 0.6 })); },
  soru(t) { [330, 311, 294, 277].forEach((f, i) => tel(f, t + i * 0.13, 0.18)); },
  gazete(t) { his(t, 0.35, { f: 3500, q: 0.5, g: 0.25, at: 0.1 }); dum(t + 0.3); },
  ikram(t) { [523, 659, 784].forEach((f, i) => tel(f, t + i * 0.08, 0.16)); },
});
