import { nota, his, tel, dum, tek, para, calici } from '../ortak/ses.js';
const ses3 = (t, f, s, g = .1) => { nota(f, t, s, { tip: 'sawtooth', g, son: f * .82, at: .03 }); nota(f * 1.5, t, s * .8, { tip: 'triangle', g: g * .6, son: f * 1.2, at: .03 }); };
export const SESLER = {
  dum, tek, para,
  salla(t) { his(t, .07, { f: 520, q: 1, g: .22 }); nota(105, t, .12, { g: .2, son: 70 }); },
  fiyat(t) { his(t, .03, { f: 2400, q: 2, g: .13 }); nota(880, t, .06, { g: .05 }); },
  esya(t) { dum(t); his(t + .02, .12, { f: 900, g: .2 }); tel(392, t + .14, .1); },
  geldi(t) { [262, 330].forEach((f, i) => ses3(t + i * .13, f, .13, .07)); },
  cay(t) { [2637, 3136, 2637, 3136].forEach((f, i) => nota(f, t + i * .09, .16, { g: .05 })); },
  amca(t) { ses3(t, 123, .22, .13); ses3(t + .22, 147, .16, .12); ses3(t + .38, 110, .38, .13); dum(t); },
  ikinci(t) { [392, 523, 659, 784, 1047].forEach((f, i) => tel(f, t + i * .06, .2)); dum(t); dum(t + .16); dum(t + .32); },
  gidiyor(t) { ses3(t, 247, .12, .09); ses3(t + .14, 208, .22, .1); },
  blof(t) { tel(587, t, .1); tel(740, t + .08, .1); },
  sat(t) { dum(t); [523, 659, 784, 1047].forEach((f, i) => tel(f, t + .05 + i * .06, .22)); para(t + .3); para(t + .5); his(t + .05, .5, { f: 5200, q: .5, g: .1 }); },
  kacti(t) { his(t, .25, { f: 700, q: 1, g: .3, at: .02 }); [330, 294, 247, 185].forEach((f, i) => ses3(t + .12 + i * .16, f, .24, .09)); },
  tik(t) { his(t, .03, { f: 3400, q: 3, g: .28 }); nota(1180, t, .05, { g: .08 }); },
  kazandik(t) { [392, 440, 523, 587, 659, 784].forEach((f, i) => tel(f, t + i * .1, .22)); for (let i = 0; i < 6; i++) (i % 3 ? tek : dum)(t + i * .1); },
  kaybettik(t) { [330, 311, 262, 196].forEach((f, i) => ses3(t + i * .22, f, .34, .1)); dum(t + .95); },
};
export const ses = calici(SESLER);
