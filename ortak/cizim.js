// Ortak çizim dili: üç oyun da bunu kullanır. Bütün görseller kodla çizilir. Palet: kiremit duvar, nazar mavisi, dantel kremi, şerbet altını.
export const R = { duvar: '#c5432a', duvar2: '#b23821', koyu: '#3a1410', mavi: '#1a3fc4', lacivert: '#0f1f66', acik: '#7fd0ee', krem: '#fbf1dc', altin: '#f0a52b', bakir: '#c8743a', yesil: '#7fa63a', ten: '#eeb48c' };
export const TAU = Math.PI * 2;
export const kis = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ara = (a, b, t) => a + (b - a) * t;
export let g; export const baglam = c => { g = c; }; // canlı bağ: içe aktaran dosya aynı g'yi görür
export function daire(x, y, r, renk) { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.fillStyle = renk; g.fill(); }
export function elips(x, y, rx, ry, renk, a = 0) { g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); g.fillStyle = renk; g.fill(); }
export function kutu(x, y, w, h, r, renk) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = renk; g.fill(); }
export function yol(d, renk, kalem, kal = 6) { const p = new Path2D(d); if (renk) { g.fillStyle = renk; g.fill(p); } if (kalem) { g.strokeStyle = kalem; g.lineWidth = kal; g.lineCap = g.lineJoin = 'round'; g.stroke(p); } }
export function yazi(s, x, y, b, renk, { f = 'Afis', al = 'center', cizgi, kal = 12, en } = {}) {
  g.font = `${f === 'Rubik' ? '700 ' : ''}${b}px ${f}`; 
  if (en) { const w = g.measureText(s).width; if (w > en) g.font = `${f === 'Rubik' ? '700 ' : ''}${b * en / w}px ${f}`; }
  g.textAlign = al; g.textBaseline = 'middle';
  if (cizgi) { g.strokeStyle = cizgi; g.lineWidth = kal; g.lineJoin = 'round'; g.strokeText(s, x, y); }
  g.fillStyle = renk; g.fillText(s, x, y);
}
export function satirlar(s, en, b, f = 'Rubik') {
  g.font = `${f === 'Rubik' ? '700 ' : ''}${b}px ${f}`;
  const out = ['']; for (const k of s.split(' ')) { const d = (out.at(-1) + ' ' + k).trim(); if (g.measureText(d).width > en && out.at(-1)) out.push(k); else out[out.length - 1] = d; } return out;
}

// Nazar boncuğu: her izleyici bir göz.
export function boncuk(x, y, r, acik, hx, hy) {
  g.save(); g.translate(x, y);
  daire(0, r * .12, r * 1.04, 'rgba(58,20,16,.35)');
  daire(0, 0, r, R.mavi);
  g.beginPath(); g.arc(0, 0, r, 0, TAU); g.clip();
  if (acik > .02) {
    g.save(); g.beginPath(); g.ellipse(0, 0, r * .72, r * .72 * acik, 0, 0, TAU); g.clip();
    daire(0, 0, r * .72, R.krem);
    const a = Math.atan2(hy - y, hx - x), px = Math.cos(a) * r * .2, py = Math.sin(a) * r * .2;
    daire(px, py, r * .44, R.acik); daire(px * 1.2, py * 1.2, r * .23, '#0a1238'); daire(px * 1.2 - r * .08, py * 1.2 - r * .1, r * .07, '#fff');
    g.restore();
  }
  if (acik < .9) { g.beginPath(); g.ellipse(0, 0, r * .68, r * .68 * Math.max(acik, .28), 0, .12, Math.PI - .12); g.strokeStyle = R.lacivert; g.lineWidth = r * .1; g.lineCap = 'round'; g.stroke(); }
  g.beginPath(); g.ellipse(-r * .3, -r * .78, r * .3, r * .09, -.35, 0, TAU); g.fillStyle = 'rgba(255,255,255,.4)'; g.fill();
  g.restore();
}

export function goz(x, y, r, acik, hx, hy, kapak) {
  g.save(); g.beginPath(); g.ellipse(x, y, r, r * kis(acik, .04, 1.15), 0, 0, TAU); g.fillStyle = '#fffaf0'; g.fill(); g.clip();
  const a = Math.atan2(hy - y, hx - x); const px = x + Math.cos(a) * r * .42, py = y + Math.sin(a) * r * .42;
  daire(px, py, r * .52, R.mavi); daire(px, py, r * .28, '#0a1238'); daire(px - r * .14, py - r * .16, r * .1, '#fff'); g.restore();
  g.beginPath(); g.ellipse(x, y, r, r * kis(acik, .04, 1.15), 0, Math.PI, TAU); g.strokeStyle = kapak; g.lineWidth = r * .22; g.lineCap = 'round'; g.stroke();
}

const KISI = {
  kaynana: { ten: '#f0bd98', gl: '#d18e68', kas: '#6b4a6e',
    arka() { daire(0, -128, 62, '#75517c'); daire(-20, -142, 34, '#8a6391'); elips(0, -28, 134, 128, '#75517c'); },
    govde() { yol('M-190 330 C-190 170 -110 120 0 118 C110 120 190 170 190 330Z', '#5b2a78'); yol('M-58 124 L0 210 L58 124Z', '#f0bd98'); for (let i = -4; i <= 4; i++) daire(i * 17, 152 - i * i * 1.9 + 26, 10, '#fffaf0'); daire(104, 196, 19, R.altin); daire(104, 196, 9, R.mavi); },
    ust(k) { yol(`M${-112} -46 C-96 -118 -24 -128 6 -98 C44 -128 102 -108 112 -46 C76 -78 30 -84 4 -76 C-34 -84 -76 -80 -112 -46Z`, '#8a6391'); g.save(); g.translate(k, 0); for (const s of [-1, 1]) yol(`M${s * 12} -14 C${s * 16} -46 ${s * 74} -50 ${s * 98} -44 C${s * 92} 10 ${s * 70} 32 ${s * 46} 32 C${s * 22} 32 ${s * 12} 12 ${s * 12} -14Z`, null, '#0f1f66', 9); yol('M-12 -14 Q0 -22 12 -14', null, '#0f1f66', 9); g.restore(); },
    agiz(b) { yol(b ? 'M-24 74 Q0 60 24 74' : 'M-22 68 Q0 76 22 68', null, '#a52c3c', 10); } },
  eniste: { ten: '#d99a70', gl: '#b5744c', kas: '#1f1412',
    arka() { yol('M-118 10 C-130 -70 -106 -112 -70 -118 L70 -118 C106 -112 130 -70 118 10Z', '#1f1412'); },
    govde() { yol('M-200 330 C-200 176 -120 124 0 122 C120 124 200 176 200 330Z', '#fbf1dc'); yol('M-128 330 L-108 142 Q-60 128 -44 132 L0 226 L44 132 Q60 128 108 142 L128 330Z', '#e0982a'); for (let i = 0; i < 3; i++) yol(`M-118 ${246 + i * 34} L0 ${270 + i * 34} L118 ${246 + i * 34}`, null, '#9c4a1c', 9); yol('M-50 118 L0 178 L-34 196 L-74 134Z M50 118 L0 178 L34 196 L74 134Z', '#fffaf0'); },
    ust() { yol('M-104 -58 C-92 -116 -48 -124 -20 -120 C-46 -104 -62 -88 -70 -64Z M104 -58 C92 -116 48 -124 20 -120 C46 -104 62 -88 70 -64Z', '#1f1412'); },
    agiz(b) { if (b) elips(0, 78, 13, 9, '#5a1c16'); yol('M0 40 C-22 28 -66 36 -84 70 C-56 78 -20 74 0 58 C20 74 56 78 84 70 C66 36 22 28 0 40Z', '#1f1412'); } },
  hala: { ten: '#f3c3a0', gl: '#d9926c', kas: '#7c2413',
    arka() { for (const [x, y, r] of [[-108, -30, 62], [108, -30, 62], [-118, 46, 54], [118, 46, 54], [-70, -104, 64], [70, -104, 64], [0, -126, 66], [-94, 100, 40], [94, 100, 40]]) daire(x, y, r, '#e07a1f'); },
    govde() { yol('M-230 1000 L-190 330 C-190 180 -110 126 0 124 C110 126 190 180 190 330 L230 1000Z', '#1c7a6d'); yol('M-70 130 Q0 236 70 130Z', '#f3c3a0'); for (const [x, y] of [[-120, 210], [-60, 270], [30, 280], [110, 220], [-140, 290], [150, 296], [-90, 370], [70, 380], [-20, 440], [150, 450], [-130, 490], [60, 530], [-50, 580], [140, 610], [20, 680], [-120, 700], [120, 740], [-50, 790], [60, 850]]) { daire(x, y, 15, '#fbf1dc'); daire(x, y, 6, R.altin); } },
    ust() { for (const [x, y, r] of [[-66, -78, 38], [-14, -94, 42], [44, -84, 40], [86, -56, 28], [-96, -48, 28]]) daire(x, y, r, '#ee8d2f'); for (const s of [-1, 1]) { daire(s * 116, 62, 24, R.mavi); daire(s * 116, 62, 15, R.krem); daire(s * 116, 62, 8, R.lacivert); } },
    agiz(b) { yol(b ? 'M-24 72 Q0 50 24 72 Q0 92 -24 72Z' : 'M-30 64 Q-12 54 0 62 Q12 54 30 64 Q0 92 -30 64Z', '#c4202f'); } },
  yegen: { ten: '#f2be97', gl: '#d58e67', kas: '#2d1a12',
    arka() { for (const s of [-1, 1]) daire(s * 112, 10, 28, '#e5a67c'); elips(0, -34, 116, 100, '#2d1a12'); },
    govde() { g.save(); const p = new Path2D('M-196 1000 L-158 330 C-158 180 -90 122 0 120 C90 122 158 180 158 330 L196 1000Z'); g.fillStyle = '#fbf1dc'; g.fill(p); g.clip(p); for (let i = 0; i < 19; i++) kutu(-200, 146 + i * 46, 400, 23, 0, R.mavi); g.restore(); },
    ust() { yol('M-112 -22 C-116 -112 -54 -138 0 -138 C54 -138 116 -112 112 -22 C80 -40 40 -44 0 -42 C-40 -44 -80 -40 -112 -22Z', '#2d1a12'); for (const [x, y] of [[-66, 46], [-50, 56], [-78, 58], [66, 46], [50, 56], [78, 58]]) daire(x, y, 4.5, '#c9784f'); },
    agiz(b) { if (b) { elips(0, 74, 20, 17, '#5a1c16'); kutu(-11, 57, 10, 11, 2, '#fff'); kutu(1, 57, 10, 11, 2, '#fff'); } else yol('M-20 68 Q4 80 24 62', null, '#8a3a28', 8); } },
};
// durum: bak 0..1 (gözler hedefe kilitli), sez 0..1 (kaş kalkar)
export function akraba(ad, x, y, o, { bak, sez, kirp, t, hx, hy, bx, by, kapali }) {
  const k = KISI[ad]; g.save(); g.translate(x, y + Math.sin(t * 1.6 + x) * 3); g.scale(o, o);
  k.govde(); kutu(-34, 78, 68, 66, 26, k.gl); k.arka();
  const tx = ara(bx, hx, bak), ty = ara(by, hy, bak), ux = (tx - x) / o, uy = (ty - y) / o, d = Math.hypot(ux, uy) || 1, kx = ux / d * 15, ky = uy / d * 9;
  yol('M-106 -34 C-106 -104 -58 -118 0 -118 C58 -118 106 -104 106 -34 C106 52 62 108 0 110 C-62 108 -106 52 -106 -34Z', k.ten);
  g.save(); g.translate(kx, ky); elips(-62, 42, 24, 15, 'rgba(216,84,58,.28)'); elips(62, 42, 24, 15, 'rgba(216,84,58,.28)');
  const ac = kapali ? .04 : kirp ? .05 : ara(.62, 1.08, Math.max(bak, sez * .8));
  goz(-44, -10, 31, ac, ux - kx, uy - ky, k.kas); goz(44, -10, 31, ac, ux - kx, uy - ky, k.kas);
  const ks = -52 - sez * 16 + bak * 9, eg = bak * 13;
  yol(`M-76 ${ks} Q-48 ${ks - 15} -18 ${ks + eg}`, null, k.kas, 13); yol(`M76 ${ks} Q48 ${ks - 15} 18 ${ks + eg}`, null, k.kas, 13);
  yol('M-4 10 Q-16 38 6 38', null, k.gl, 8); k.agiz(bak > .5); g.restore(); k.ust(kx * .8);
  g.restore();
}

// Kameralı yüz: çıkartma gibi kesilmiş; çerçevesi şüpheyle dolar.
export function yuzCiz(yz, { supheli = 0, cene, gulme, t, x = 540, y = 494, rx = 158, ry = 186, hx = 560, hy = 480 }) {
  const o = ry / 186;
  elips(x, y + 10, rx + 26, ry + 26, 'rgba(58,20,16,.4)'); elips(x, y, rx + 22, ry + 22, '#fffaf0');
  if (supheli > .01) { g.beginPath(); g.ellipse(x, y, rx + 11, ry + 11, 0, Math.PI / 2 - Math.PI * supheli, Math.PI / 2 + Math.PI * supheli); g.strokeStyle = '#e0201b'; g.lineWidth = 22; g.lineCap = 'butt'; g.stroke(); }
  g.save(); g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.clip();
  if (yz.video && yz.video.videoWidth) {
    const v = yz.video, k = yz.kutu || { x: v.videoWidth / 2, y: v.videoHeight / 2, h: v.videoHeight * .5 }, s = (ry * 2) / (k.h * 1.42);
    g.translate(x, y); g.scale(-s, s); g.drawImage(v, -k.x, -k.y + k.h * .08);
  } else {
    g.fillStyle = '#f5b942'; g.fillRect(x - rx, y - ry, rx * 2, ry * 2);
    g.translate(x, y + 14 * o); g.scale(o, o); for (const s of [-1, 1]) daire(s * 116, 14, 25, '#dc9b72');
    yol('M-112 -30 C-112 -108 -60 -126 0 -126 C60 -126 112 -108 112 -30 C112 66 66 134 0 136 C-66 134 -112 66 -112 -30Z', R.ten);
    yol('M-116 -6 C-138 -120 -76 -172 10 -166 C96 -166 136 -102 116 -6 C104 -48 92 -68 60 -78 C10 -62 -50 -70 -84 -82 C-100 -60 -108 -40 -116 -6Z', '#23150f');
    const b = t % 3.4 < .12 ? .06 : .92, dx = (hx - x) / o, dy = (hy - y) / o; goz(-46, 2, 27, b, dx, dy, '#23150f'); goz(46, 2, 27, b, dx, dy, '#23150f');
    yol('M-76 -40 Q-48 -56 -20 -42 M76 -40 Q48 -56 20 -42', null, '#23150f', 13); yol('M-3 20 Q-14 46 6 46', null, '#c98459', 8);
    if (cene > .15) elips(0, 86, 30, 8 + cene * 34, '#5a1c16'); else yol(`M-34 ${80 - gulme * 8} Q0 ${80 + gulme * 46} 34 ${80 - gulme * 8}`, null, '#8a3a28', 9);
  }
  g.restore();
}
export function isin(x, y, hx, hy, guc, kesin) { // bakış konisi: telefonda bile okunur
  const a = Math.atan2(hy - y, hx - x), u = Math.hypot(hx - x, hy - y) + 40, w = kesin ? .17 : .06;
  const q = g.createLinearGradient(x, y, hx, hy); q.addColorStop(0, `rgba(255,236,150,${.75 * guc})`); q.addColorStop(1, `rgba(255,236,150,${.28 * guc})`);
  g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a - w) * u, y + Math.sin(a - w) * u); g.lineTo(x + Math.cos(a + w) * u, y + Math.sin(a + w) * u); g.closePath(); g.fillStyle = q; g.fill();
}
export function balon(s, ad, x, y, sol, alfa) {
  const L = satirlar(s, 270, 32).slice(0, 3), h = L.length * 39 + 62; g.save(); g.globalAlpha = alfa;
  kutu(x, y - h, 326, h, 22, '#fffaf0'); const k = sol ? x + 120 : x + 206; yol(`M${k - 22} ${y - 4} L${k} ${y + 30} L${k + 22} ${y - 4}Z`, '#fffaf0');
  L.forEach((l, i) => yazi(l, x + 24, y - h + 36 + i * 39, 32, R.koyu, { f: 'Rubik', al: 'left' })); yazi('@' + ad, x + 24, y - 24, 24, R.mavi, { f: 'Rubik', al: 'left', en: 280 }); g.restore();
}
