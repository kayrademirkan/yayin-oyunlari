import { nota, his, tel, dum, tek, para, calici } from '../ortak/ses.js';
const ses3 = (t, f, s, g = .1, k = .82) => { nota(f, t, s, { tip: 'sawtooth', g, son: f * k, at: .03 }); nota(f * 1.5, t, s * .8, { tip: 'triangle', g: g * .6, son: f * 1.2, at: .03 }); };
const korna = (t, f, s) => { for (const o of [1, 1.26]) nota(f * o, t, s, { tip: 'square', g: .05, at: .015 }); };
export const SESLER = {
  dum, tek, para,
  pat(t) { nota(62, t, .09, { tip: 'triangle', g: .2, son: 44 }); his(t, .05, { f: 190, q: 1.2, g: .16 }); },
  fren(t) { nota(1900, t, .5, { tip: 'sawtooth', g: .018, son: 1250, at: .08 }); his(t, .5, { f: 2100, q: 5, g: .1, at: .06 }); },
  kapi(t) { his(t, .35, { f: 3100, q: .8, g: .16, at: .05 }); his(t + .34, .07, { f: 320, q: 1, g: .4 }); },
  bin(t) { [523, 659].forEach((f, i) => tel(f, t + i * .08)); }, cuk(t) { [659, 784, 1047].forEach((f, i) => tel(f, t + i * .07, .18)); },
  kacti(t) { ses3(t, 233, .22, .12); ses3(t + .2, 185, .4, .13); korna(t + .1, 311, .3); },
  zil(t) { for (const i of [0, .16]) { nota(1318, t + i, .3, { g: .11 }); nota(2636, t + i, .15, { g: .05 }); } },
  uzat(t) { his(t, .07, { f: 1500, q: 1, g: .13 }); tel(587, t, .09); }, hop(t) { his(t, .05, { f: 1900, q: 1, g: .1 }); nota(330, t, .07, { g: .07, son: 420 }); },
  tepsi1(t) { para(t); [3100, 3900].forEach((f, i) => nota(f, t + .03 + i * .05, .2, { g: .05 })); }, tepsi2(t) { para(t); para(t + .12); tel(784, t + .1); }, tepsi3(t) { for (let i = 0; i < 6; i++) para(t + i * .08); [392, 523, 659, 784].forEach((f, i) => tel(f, t + i * .08, .2)); },
  gaz(t) { nota(95, t, .5, { tip: 'sawtooth', g: .1, son: 180, at: .08 }); },
  siren(t) { for (let i = 0; i < 3; i++) { nota(620, t + i * .5, .26, { tip: 'triangle', g: .13, son: 930 }); nota(930, t + i * .5 + .25, .26, { tip: 'triangle', g: .13, son: 620 }); } },
  comel(t) { ses3(t, 294, .14, .14); ses3(t + .13, 392, .16, .14); ses3(t + .28, 330, .42, .16); his(t + .32, .16, { f: 260, q: 1, g: .5 }); }, kalk(t) { [262, 311, 370].forEach((f, i) => nota(f, t + i * .06, .12, { tip: 'triangle', g: .12 })); },
  tik(t) { his(t, .03, { f: 3400, q: 3, g: .28 }); nota(1180, t, .05, { g: .08 }); }, duduk(t) { for (let i = 0; i < 7; i++) nota(i % 2 ? 2350 : 2480, t + i * .05, .05, { tip: 'square', g: .05 }); },
  temiz(t) { [523, 659, 784, 1047].forEach((f, i) => tel(f, t + i * .08, .2)); }, ceza(t) { [330, 311, 262, 196].forEach((f, i) => ses3(t + i * .17, f, .3, .11)); for (let i = 0; i < 5; i++) his(t + .3 + i * .06, .04, { f: 2600, q: 2, g: .13 }); },
  // dolmuş kapanınca çalan sekizlik oyun havası
  hava(t) { const m = [440, 494, 523, 587, 523, 494, 440, 392]; m.forEach((f, i) => { nota(f, t + i * .15, .17, { tip: 'sawtooth', g: .055 }); nota(f * 2, t + i * .15, .12, { tip: 'square', g: .018 }); (i % 3 ? tek : dum)(t + i * .15); }); },
  mee(t) { for (let i = 0; i < 6; i++) nota(i % 2 ? 345 : 385, t + i * .075, .085, { tip: 'sawtooth', g: .075 }); },
  bitti(t) { nota(1568, t, 1.3, { g: .16 }); dum(t); }, tekle(t) { for (let i = 0; i < 6; i++) { const u = t + i * (.13 + i * .035); nota(70 - i * 5, u, .1, { tip: 'triangle', g: .32, son: 38 }); his(u, .07, { f: 210, q: 1, g: .28 }); } nota(140, t + 1.75, .5, { tip: 'sawtooth', g: .1, son: 45 }); },
  kazandik(t) { korna(t, 392, .12); korna(t + .18, 392, .12); korna(t + .36, 523, .5); [392, 440, 523, 587, 659, 784].forEach((f, i) => tel(f, t + .7 + i * .1, .22)); }, kaybettik(t) { [330, 311, 262, 196].forEach((f, i) => ses3(t + i * .24, f, .36, .1)); },
  yaz(t) { his(t, .09, { f: 4200, q: 2, g: .09, at: .03 }); his(t + .1, .08, { f: 3600, q: 2, g: .08, at: .03 }); }, korna(t) { korna(t, 392, .14); korna(t + .2, 392, .3); },
};
export const ses = calici(SESLER);
