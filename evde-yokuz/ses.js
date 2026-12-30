import { nota, his, tel, dum, tek, calici } from '../ortak/ses.js';
const adimSesi = (t, g) => { nota(150, t, 0.09, { son: 70, g }); his(t, 0.05, { f: 700, g: g * 0.5 }); };
export const ADLAR = ['dum', 'tek', 'zil', 'gelis', 'gidis', 'telefon', 'sustu', 'gorev', 'oldu', 'gurultu', 'duydular', 'gel1', 'gel2', 'gel3', 'salter', 'kapi', 'not', 'foto'];
export const ses = calici({
  dum, tek,
  zil(t) { for (const [f, d] of [[659, 0], [523, 0.42]]) { nota(f, t + d, 1.3, { g: 0.24 }); nota(f * 2.76, t + d, 0.5, { g: 0.05 }); nota(f * 2, t + d, 0.9, { g: 0.06 }); } },
  gelis(t) { for (let i = 0; i < 7; i++) adimSesi(t + i * 0.22, 0.05 + i * 0.03); },
  gidis(t) { for (let i = 0; i < 9; i++) adimSesi(t + i * 0.25, 0.26 - i * 0.026); },
  telefon(t) { for (const b of [0, 1.1]) for (let i = 0; i < 9; i++) nota(i % 2 ? 1480 : 1175, t + b + i * 0.07, 0.09, { tip: 'triangle', g: 0.16 }); },
  sustu(t) { nota(880, t, 0.12, { son: 440, g: 0.15 }); tek(t + 0.08); },
  gorev(t) { tel(494, t, 0.12); tel(587, t + 0.09, 0.12); },
  oldu(t) { [587, 740, 880].forEach((f, i) => tel(f, t + i * 0.07, 0.13)); },
  gurultu(t) { [0, 0.11, 0.2, 0.36, 0.44].forEach((d, i) => { his(t + d, 0.16, { f: 900 + i * 420, q: 4, g: 0.35 }); nota(640 + i * 170, t + d, 0.24, { tip: 'triangle', g: 0.1 }); }); },
  duydular(t) { [220, 233, 311].forEach(f => nota(f, t, 0.8, { tip: 'sawtooth', g: 0.07 })); [0.1, 0.24, 0.38].forEach(d => { nota(190, t + d, 0.12, { son: 90, g: 0.5 }); his(t + d, 0.05, { f: 500, g: 0.3 }); }); },
  gel1(t) { [523, 659].forEach((f, i) => tel(f, t + i * 0.09, 0.17)); },
  gel2(t) { [523, 659, 784, 1047].forEach((f, i) => tel(f, t + i * 0.09, 0.17)); },
  gel3(t) { [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tel(f, t + i * 0.08, 0.18)); his(t, 0.9, { f: 3800, q: 0.4, g: 0.1, at: 0.3 }); },
  salter(t) { nota(240, t, 0.07, { tip: 'square', g: 0.13, son: 90 }); his(t, 0.04, { f: 3000, g: 0.25 }); },
  kapi(t) { nota(230, t, 0.7, { tip: 'sawtooth', g: 0.05, son: 520 }); [392, 494, 587, 784, 587, 784, 988].forEach((f, i) => { tel(f, t + 0.45 + i * 0.13, 0.2); if (i % 2 === 0) dum(t + 0.45 + i * 0.13); }); his(t + 0.5, 2.4, { f: 1200, q: 0.4, g: 0.2, at: 0.4 }); },
  not(t) { his(t, 0.45, { f: 3600, q: 0.5, g: 0.22, at: 0.2 }); [440, 554, 659, 880].forEach((f, i) => tel(f, t + 0.5 + i * 0.12, 0.17)); },
  foto(t) { his(t, 0.05, { f: 4200, g: 0.35 }); his(t + 0.09, 0.07, { f: 2600, g: 0.3 }); },
});
