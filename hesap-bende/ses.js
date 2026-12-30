import { nota, his, tel, dum, tek, para, calici } from '../ortak/ses.js';
const ses3 = (t, f, s, g = .1) => { nota(f, t, s, { tip: 'sawtooth', g, son: f * .82, at: .03 }); nota(f * 1.5, t, s * .8, { tip: 'triangle', g: g * .6, son: f * 1.2, at: .03 }); };
export const SESLER = {
  dum, tek, para,
  garson(t) { ses3(t, 262, .16); ses3(t + .17, 330, .34, .13); [2093, 2637].forEach((f, i) => nota(f, t + .06 + i * .02, .7, { g: .06 })); },
  eniste(t) { ses3(t, 131, .2, .13); ses3(t + .2, 165, .16, .13); ses3(t + .36, 123, .4, .14); },
  duydum(t) { [220, 207].forEach((f, i) => nota(f, t + i * .14, .18, { tip: 'square', g: .06 })); },
  don(t) { his(t, .22, { f: 1600, q: 1.2, g: .13, at: .08 }); tel(494, t + .12, .1); },
  sezdi(t) { tel(740, t, .08); tel(784, t + .07, .08); },
  el(t) { his(t, .05, { f: 900, q: 1, g: .2 }); nota(190, t, .09, { g: .16, son: 120 }); },
  tut(t) { his(t, .2, { f: 620, q: 1, g: .34, at: .03 }); },
  kart1(t) { tel(659, t); tel(880, t + .08); },
  kart2(t) { [523, 659, 880].forEach((f, i) => tel(f, t + i * .07, .18)); his(t, .1, { f: 2200, g: .18 }); },
  kart3(t) { [392, 523, 659, 784, 1047].forEach((f, i) => tel(f, t + i * .07, .2)); dum(t); dum(t + .18); his(t + .35, .5, { f: 5200, q: .5, g: .1 }); },
  tabak(t) { [1720, 2310, 3080].forEach((f, i) => nota(f, t + i * .012, .22, { g: .05 })); his(t, .03, { f: 3000, g: .14 }); },
  hesap(t) { [147, 139, 110].forEach((f, i) => ses3(t + i * .24, f, .42, .11)); [2093, 2093].forEach((f, i) => nota(f, t + i * .13, .8, { g: .09 })); },
  tik(t) { his(t, .03, { f: 3400, q: 3, g: .28 }); nota(1180, t, .05, { g: .08 }); },
  bitti(t) { nota(1568, t, 1.3, { g: .16 }); nota(2093, t, 1.1, { g: .1 }); dum(t); },
  kazandik(t) { [392, 440, 523, 587, 659, 784].forEach((f, i) => tel(f, t + i * .1, .22)); for (let i = 0; i < 6; i++) (i % 3 ? tek : dum)(t + i * .1); },
  kaybettik(t) { [330, 311, 262, 196].forEach((f, i) => ses3(t + i * .2, f, .32, .1)); },
  fis(t) { for (let i = 0; i < 9; i++) his(t + i * .075, .05, { f: 2600 + i % 2 * 700, q: 2, g: .13 }); },
};
export const ses = calici(SESLER);
