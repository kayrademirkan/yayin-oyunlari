// Kuklalar. Ağızlar gerçek kukla animasyonundaki gibi değiştirilen parçalardır; hareket saniyede 12 pozdur.
import { THREE, V, hamur, kure, kutu3, sosis, birlestir, tasi, ag, grup, tohum } from './hamur.js';
const kis = (v, a, b) => Math.min(b, Math.max(a, v)), ara = (a, b, t) => a + (b - a) * t;
export const GOZAKI = new THREE.MeshPhysicalMaterial({ color: '#fffaf0', emissive: '#fff3d8', emissiveIntensity: 0, roughness: .16, clearcoat: 1, clearcoatRoughness: .08 });
const BEBEK = new THREE.MeshPhysicalMaterial({ color: '#0b0706', roughness: .1, clearcoat: 1 }), PARLA = new THREE.MeshBasicMaterial({ color: '#ffffff' });
const irisler = new Map(), iris = r => { if (!irisler.has(r)) irisler.set(r, new THREE.MeshPhysicalMaterial({ color: r, roughness: .25, clearcoat: 1 })); return irisler.get(r); };
function goz(r, ir, kapak, alt) {
  const g = new THREE.Group(), top = new THREE.Group(); g.add(top); top.add(ag(new THREE.SphereGeometry(r, 32, 24), GOZAKI));
  const kap = (R, a) => new THREE.SphereGeometry(R, 28, 10, 0, Math.PI * 2, 0, a).rotateX(Math.PI / 2);
  top.add(ag(kap(r * 1.012, .56), iris(ir), 0, 0, 0, { golge: false }), ag(kap(r * 1.024, .31), BEBEK, 0, 0, 0, { golge: false }));
  const p = ag(new THREE.SphereGeometry(r * .1, 10, 8), PARLA, -r * .26, r * .34, r * .93, { golge: false }); g.add(p); // ışık noktası gözle dönmez
  const kub = (R) => new THREE.SphereGeometry(R, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2);
  const ust = ag(kub(r * 1.1), kapak), alk = ag(kub(r * 1.08).rotateX(Math.PI), alt); g.add(ust, alk);  ust.material = kapak; kapak.side = alt.side = THREE.DoubleSide;
  return { g, top, ust, alk, p };
}
function agizlar(k) {
  const dudak = hamur(k.dudak ?? k.koyuTen, { puruz: .5 }), ic = new THREE.MeshStandardMaterial({ color: '#3a0d0c', roughness: .7 }), dis = hamur('#fff6e2', { iz: .4, puruz: .3, cila: .6 }), dil = hamur('#d4574f', { iz: .6 }), w = (k.agizEn ?? .26) * 1.3, kal = (k.dudakKal ?? .055) * 1.15, L = {};
  const cizgi = (a, b) => ag(sosis([V(-w, a, -.05), V(-w * .5, a * .35 + b, .015), V(0, b, .03), V(w * .5, a * .35 + b, .015), V(w, a, -.05)], t => kal * (.62 + .5 * Math.sin(t * Math.PI))), dudak);
  L.duz = grup(cizgi(0, 0)); L.gulus = grup(cizgi(.13, -.05)); L.somurt = grup(cizgi(-.09, .05)); L.yamuk = grup(cizgi(.0, .0)); L.yamuk.rotation.z = .24;
  const acik = (en, boy, dd) => { const g = new THREE.Group(); g.add(ag(kure(en, boy, .1), ic, 0, 0, -.045, { golge: false })); const h = []; for (let i = 0; i <= 20; i++) { const a = i / 20 * Math.PI * 2; h.push(V(Math.cos(a) * en, Math.sin(a) * boy, Math.abs(Math.cos(a)) * -.05 + .01)); }
    g.add(ag(sosis(h, kal * .8, { n: 40, uc: false }), dudak)); if (dd) { g.add(ag(kutu3(en * 1.25, boy * .42, .06, .03), dis, 0, boy * .62, .0, { golge: false })); g.add(ag(kure(en * .6, boy * .36, .06), dil, 0, -boy * .55, .03, { golge: false })); } return g; };
  L.o = acik(.1, .12); L.acik = acik(w * .82, .2, true); L.bagir = acik(w * .95, .34, true);
  L.dis = new THREE.Group(); L.dis.add(ag(kutu3(w * 2, .19, .12, .07), dudak), ag(kutu3(w * 1.8, .12, .1, .03), dis, 0, 0, .035)); for (let i = -3; i <= 3; i++) L.dis.add(ag(kutu3(.012, .12, .01, .004), ic, i * w * .24, 0, .086, { golge: false }));
  return L;
}
// el: avuç, dört parmak, başparmak. kivrim 0 açık, 1 yumruk
export function elYap(ten, { o = 1, kivrim = .35, uzat = false } = {}) {
  const l = [kure(.3 * o, .15 * o, .34 * o, { bic: v => { v.x *= 1 - .16 * -v.z * .5; } })];
  for (let i = 0; i < 4; i++) { const x = (-.21 + i * .14) * o, u = [.36, .43, .41, .3][i] * o, kv = uzat && i === 1 ? 0 : kivrim, a = kv * 1.5; l.push(sosis([V(x * .9, .02 * o, .2 * o), V(x * 1.06, (.05 - .05 * kv) * o, .2 * o + u * .5), V(x * 1.1, (.03 - Math.sin(a) * .8 * u / o) * o, .2 * o + u * (.55 + .5 * Math.cos(a)))], t => (.077 - t * .014) * o, { n: 10, k: 10 })); }
  l.push(sosis([V(.2 * o, 0, -.04 * o), V(.35 * o, -.01 * o, .13 * o), V((.36 - kivrim * .12) * o, -.05 * o, .31 * o)], t => (.09 - t * .018) * o, { n: 10, k: 10 }));
  return ag(birlestir(l), ten);
}
const KAFA = { // v birim küre noktası
  armut: v => { const k = 1 + .2 * kis(-v.y, 0, 1) - .12 * kis(v.y, 0, 1); v.x *= k; v.z *= .96 + .04 * k; },
  kose: v => { const s = a => Math.sign(a) * Math.pow(Math.abs(a), .82); v.x = s(v.x) * .97; v.y = s(v.y); v.z = s(v.z) * .96; if (v.y < -.2) v.x *= 1.04; },
  yuvarlak: v => { if (v.y < 0) { v.x *= 1 + .06 * v.y; v.z *= 1 + .03 * v.y; } },
  uzun: v => { if (v.y < 0) v.x *= 1 + .2 * v.y; },
};
export const TIPLER = {
  kaynana: { ten: '#eeb48e', koyuTen: '#c47a56', yanak: '#e48a6b', kafa: 'armut', o: [.94, 1, .9], ir: '#5b7d3a', dudak: '#a83248', agizEn: .2, kas: '#6d4a75', gozR: .25, burun: [.16, .2, .24], agizY: -.52,
    sac(b) { const m = hamur('#7d5688', { tel: 1, cila: .3 }), a = hamur('#93699d', { tel: 1, cila: .3 }); b.add(ag(kure(1.02, 1.0, .92, { bic: v => { if (v.z > 0 && v.y < .55) v.z *= kis((v.y + .2) * .8, -.2, .6); } }), m, 0, .14, -.14), ag(kure(.5, .42, .46), a, 0, 1.18, -.1), ag(kure(.3, .24, .3), m, 0, 1.52, -.1), ag(new THREE.TorusGeometry(.4, .07, 10, 28).rotateX(Math.PI / 2), hamur('#e0a22f', { cila: .6 }), 0, .94, -.1));
      for (const s of [-1, 1]) b.add(ag(sosis([V(s * .04, .86, .42), V(s * .46, .8, .56), V(s * .84, .44, .4), V(s * .96, 0, .12)], t => .2 - .07 * t), a)); },
    ek(b, tn) { const m = hamur('#14265e', { cila: .9, puruz: .25, iz: .4 }), z = new THREE.MeshPhysicalMaterial({ color: '#e9b64a', metalness: 1, roughness: .25 }); for (const s of [-1, 1]) { const h = []; for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI * 2, x = Math.cos(a) * s, kedi = Math.max(0, Math.cos(a - .72)) ** 6 * .17; h.push(V(s * .36 + x * (.33 + kedi), .1 + Math.sin(a) * (.27 + kedi), .98 - Math.abs(s * .36 + x * .33) ** 2 * .3)); } b.add(ag(sosis(h, .042, { n: 48, k: 8, uc: false }), m)); b.add(ag(kure(.1), hamur('#fff7ea', { cila: 1, puruz: .2, iz: .2 }), s * 1.0, -.38, .06)); const zc = []; for (let i = 0; i < 9; i++) { const t = i / 8; zc.push(tasi(new THREE.SphereGeometry(.03, 8, 6), s * (.82 + .22 * Math.sin(t * 3)), .1 - t * .9 - Math.sin(t * 3.1) * .2, .72 - t * .5)); } b.add(ag(birlestir(zc), z)); } b.add(ag(sosis([V(-.07, .13, .99), V(0, .17, 1.01), V(.07, .13, .99)], .036, { n: 8 }), m)); },
    govde(g) { const e = hamur('#6a3391'), a = [], K = hamur('#fff4e0', { cila: .9, puruz: .25, iz: .3 }); g.add(ag(kure(1.28, 1.35, .85, { bic: v => { if (v.y > .3) v.x *= 1 - (v.y - .3) * .5; } }), e, 0, -2.1, -.1)); for (let i = 0; i < 13; i++) { const t = (i / 12 - .5) * 2.5; a.push(tasi(new THREE.SphereGeometry(.095, 14, 10), Math.sin(t) * .62, -1.12 - Math.cos(t) * .2, .28 + Math.cos(t) * .42)); } g.add(ag(birlestir(a), K)); }, kol: '#6a3391' },
  eniste: { ten: '#d8966a', koyuTen: '#a35d39', yanak: '#cf7550', kafa: 'kose', o: [.98, 1.0, .9], ir: '#5a3218', dudak: '#9c4c3c', kas: '#1c110d', kasKal: .1, gozR: .25, burun: [.2, .19, .27], agizY: -.58,
    sac(b) { const m = hamur('#1f1410', { tel: 1, cila: .35 }); for (const s of [-1, 1]) b.add(ag(kure(.26, .52, .56), m, s * .86, .22, -.16), ag(kure(.2, .22, .2), m, s * .9, .6, -.02)); b.add(ag(kure(.86, .5, .3), m, 0, .1, -.72)); for (let i = 0; i < 5; i++) b.add(ag(sosis([V(-.72, .62 + i * .02, .1 - i * .13), V(-.2, 1.0, .16 - i * .15), V(.34, .99, .12 - i * .15), V(.74, .66, .0 - i * .13)], t => .034 * (1.25 - t), { n: 20, k: 8 }), m)); },
    ek(b) { const m = hamur('#1c110d', { tel: 1.2, cila: .4 }); for (const s of [-1, 1]) b.add(ag(sosis([V(s * .02, -.33, .98), V(s * .24, -.36, .96), V(s * .5, -.44, .84), V(s * .7, -.34, .7), V(s * .74, -.2, .66)], t => .035 + .135 * Math.sin(Math.min(1, t * 1.15 + .16) * Math.PI) ** .8, { n: 28, k: 14 }), m)); },
    govde(g) { const f = hamur('#f6ecd8'), y = hamur('#d9922a', { tel: .5 }); g.add(ag(kure(1.42, 1.4, .92, { bic: v => { if (v.y > .3) v.x *= 1 - (v.y - .3) * .35; } }), f, 0, -2.2, -.1)); for (const s of [-1, 1]) { g.add(ag(kure(.72, 1.2, .9), y, s * .62, -2.3, -.02)); g.add(ag(tasi(kutu3(.5, .09, .3, .04), 0, 0, 0, .7, s * .4, s * -.5), f, s * .3, -1.06, .52)); } g.add(ag(kure(.2, .26, .12), hamur('#b87250', { tel: 1.4 }), 0, -1.32, .66)); }, kol: '#f6ecd8' },
  hala: { ten: '#f2be9a', koyuTen: '#cb8560', yanak: '#ea7c66', kafa: 'yuvarlak', o: [.95, .98, .9], ir: '#2f7f74', dudak: '#d02733', dudakKal: .08, agizEn: .21, kas: '#8f3214', gozR: .27, far: '#7fb8ae', burun: [.13, .13, .18], agizY: -.5,
    sac(b) { const r = tohum(7), l = [], q = [], n = 46; for (let i = 0; i < n; i++) { const y = 1 - i / n * 1.75, a = i * 2.39996, h = Math.sqrt(1 - Math.min(1, y * y)), x = Math.cos(a) * h, z = Math.sin(a) * h; if (z > .22 && y < .62) continue; const R = .27 + r() * .13, g = tasi(kure(R, R, R, { n: 18 }), x * 1.12, y * 1.02 + .14, z * .98 - .1); (r() < .5 ? l : q).push(g); } for (const s of [-1, 1]) for (let i = 0; i < 4; i++) l.push(tasi(kure(.29 - i * .02, .29, .29, { n: 18 }), s * (1.02 + (i % 2) * .1), -.2 - i * .3, .02)); b.add(ag(birlestir(l), hamur('#e2711b', { tel: .8, cila: .3 })), ag(birlestir(q), hamur('#f08a2a', { tel: .8, cila: .3 }))); },
    ek(b) { const L = [['#1436b8', .19, 0], ['#fff6e6', .125, .055], ['#4fb5dd', .085, .09], ['#0a0f2c', .045, .118]]; for (const s of [-1, 1]) for (const [c, r, z] of L) b.add(ag(kure(r, r, .06), hamur(c, { cila: 1, puruz: .15, iz: .2 }), s * .98, -.62, .42 + z)); },
    govde(g) { const m = hamur('#13796b'), l = [], k = [], bic = v => { if (v.y > .3) v.x *= 1 - (v.y - .3) * .45; }; g.add(ag(kure(1.36, 1.4, .95, { bic }), m, 0, -2.2, -.1)); const r = tohum(3); for (let i = 0; i < 44; i++) { const v = V(r() * 2 - 1, r() * 1.8 - .9, 0); v.z = Math.sqrt(Math.max(0, 1 - v.x * v.x - v.y * v.y)); if (!v.z) continue; bic(v); l.push(tasi(kure(.085, .085, .03, { n: 12 }), v.x * 1.36, v.y * 1.4 - 2.2, v.z * .95 - .1 + .012)); k.push(tasi(kure(.035, .035, .03, { n: 8 }), v.x * 1.36, v.y * 1.4 - 2.2, v.z * .95 - .1 + .035)); } g.add(ag(birlestir(l), hamur('#fff3dc')), ag(birlestir(k), hamur('#f0a52b'))); g.add(ag(kure(.52, .3, .3), hamur('#f2be9a'), 0, -1.12, .4)); }, kol: '#13796b' },
  yegen: { ten: '#f0b98f', koyuTen: '#c47d53', yanak: '#eb8a68', kafa: 'yuvarlak', o: [.92, .9, .88], ir: '#3f7f2f', dudak: '#b5563f', kas: '#2a160d', gozR: .28, burun: [.12, .11, .15], agizY: -.46, kulak: .27,
    sac(b) { const m = hamur('#33190e', { tel: 1.1, cila: .35 }); b.add(ag(kure(1.0, .92, .98, { bic: v => { if (v.y < .32 && v.z > -.1) { v.y = Math.max(v.y, .32 + .05 * Math.sin(v.x * 9)); v.z *= 1.0; } if (v.y < -.35) v.y = -.35; } }), m, 0, .16, -.02)); b.add(ag(sosis([V(.05, 1.02, -.1), V(.1, 1.3, -.12), V(.28, 1.42, -.08)], t => .09 - .07 * t), m)); },
    ek(b, tn) { const l = []; for (const s of [-1, 1]) for (const [x, y] of [[.44, -.14], [.56, -.2], [.5, -.27], [.36, -.24], [.64, -.1]]) l.push(tasi(kure(.026, .026, .02, { n: 8 }), s * x, y, Math.sqrt(1 - x * x - y * y) * .885)); b.add(ag(birlestir(l), hamur('#b5633a'))); },
    govde(g) { for (let i = 0; i < 9; i++) { const y = .92 - i * .23, r = Math.sqrt(1 - Math.min(.92, y * y * .8)) * (y > .3 ? 1 - (y - .3) * .45 : 1); g.add(ag(new THREE.TorusGeometry(1.0 * r, .16, 12, 36).rotateX(Math.PI / 2).scale(1.12, 1, .8), hamur(i % 2 ? '#fff3dc' : '#c92f2a'), 0, -2.05 + y * 1.05, -.1)); } g.add(ag(kure(1.05, 1.1, .72), hamur('#c92f2a'), 0, -2.1, -.1)); }, kol: '#c92f2a' },
  kursat: { ten: '#dea27a', koyuTen: '#ad6c48', yanak: '#d98564', kafa: 'uzun', o: [.86, 1.04, .88], ir: '#4a2a14', dudak: '#b0604c', kas: '#1a100b', kasKal: .075, gozR: .235, burun: [.13, .2, .22], agizY: -.55, kulak: .2,
    sac(b) { const m = hamur('#1d120d', { tel: 1, cila: .4 }); b.add(ag(kure(.95, .86, .95, { bic: v => { if (v.y < .42 && v.z > -.05) v.y = .42; if (v.y < -.3) v.y = -.3; } }), m, 0, .26, -.06)); for (let i = 0; i < 7; i++) { const x = -.66 + i * .22; b.add(ag(sosis([V(x, .74, .52), V(x + .1, 1.02, .6), V(x + .3, 1.2, .42), V(x + .4, 1.16, .1)], t => .17 - .08 * t, { n: 16 }), m)); } },
    ek(b) { b.add(ag(kure(.77, .56, .8, { bic: v => { if (v.y > .1) v.y = .1; } }), hamur('#a97353', { iz: 1.6, puruz: .8 }), 0, -.5, .085)); b.remove(b.children.at(-1)); }, govde(g) { g.add(ag(kure(1.3, 1.2, .85), hamur('#1b2f7a'), 0, -2.1, -.1)); }, kol: '#1b2f7a' },
};
export function kisiYap(ad, ust = {}) {
  const k = { ...TIPLER[ad], ...ust }, ten = hamur(k.ten), g = new THREE.Group(), bas = new THREE.Group(), yuz = new THREE.Group(); g.add(bas); bas.add(yuz);
  yuz.add(ag(kure(...k.o, { n: 48, bic: KAFA[k.kafa] }), ten)); bas.add(ag(sosis([V(0, -.7, -.12), V(0, -1.3, -.16)], .34, { n: 6, k: 18 }), hamur(k.koyuTen)));
  yuz.add(ag(kure(...k.burun), hamur(k.burunRenk ?? k.ten, { isi: .45 }), 0, -.16, k.o[2] + .03));
  const yan = hamur(k.yanak, { isi: .4 }); for (const s of [-1, 1]) { yuz.add(ag(kure(.2, .15, .07), yan, s * .56, -.28, k.o[2] * .73)); const r = k.kulak ?? .2; const ku = grup(ag(kure(r * .55, r, r * .75), ten), ag(kure(r * .3, r * .6, r * .4), yan, s * r * .32, 0, .06)); ku.position.set(s * k.o[0] * 1.0, -.08, 0); yuz.add(ku); }
  k.sac(yuz); k.ek?.(yuz, ten);
  const kapM = hamur(k.far ?? k.ten).clone(), kapA = hamur(k.ten).clone(); for (const m of [kapM, kapA]) { m.onBeforeCompile = ten.onBeforeCompile; m.customProgramCacheKey = ten.customProgramCacheKey; }
  const gz = [-1, 1].map(s => { const e = goz(k.gozR, k.ir, kapM, kapA); e.g.position.set(s * .35, .12, k.o[2] * .84); e.g.rotation.y = s * .12; yuz.add(e.g); return e; });
  const kasM = hamur(k.kas, { tel: 1 }), kas = [-1, 1].map(s => { const o = ag(sosis([V(-.24, -.02, -.03), V(-.08, .045, .03), V(.1, .045, .03), V(.25, -.02, -.04)], t => (k.kasKal ?? .06) * (.55 + .55 * Math.sin(t * Math.PI))), kasM); o.position.set(s * .36, .5, k.o[2] * .87); yuz.add(o); return o; });
  const A = agizlar(k); for (const a of Object.values(A)) { a.position.set(0, k.agizY, k.o[2] * .84); a.rotation.x = .2; a.visible = false; yuz.add(a); }
  k.govde(g); const durum = { yaw: 0, pitch: 0, egil: 0, zip: 0, kirpS: Math.random() * 4 + 1 }; let son = -1; const _a = V(), _b = V(), q = new THREE.Quaternion();
  // bak: dünyada baktığı nokta. his: bos | sez | kizgin | mutlu | saskin. kare: 12 fps poz sayacı
  function poz(kare, t, { bak, kafa = .75, his = 'bos', agiz, kapali = false, tit = 0 }) {
    if (kare === son) return; son = kare; const H = { bos: [0, 0, .5], sez: [.13, .1, .2], kizgin: [-.06, -.42, .34], mutlu: [.07, .06, .3], saskin: [.17, .14, -.3] }[his];
    g.updateWorldMatrix(true, false); _a.copy(bak).applyMatrix4(q2(g)); _a.sub(bas.position); const yw = Math.atan2(_a.x, _a.z), pt = -Math.atan2(_a.y - .1, Math.hypot(_a.x, _a.z));
    const hiz = his === 'kizgin' || his === 'saskin' ? .75 : .42; durum.yaw += (kis(yw * kafa, -1.35, 1.35) - durum.yaw) * hiz; durum.pitch += (kis(pt * kafa, -.7, .6) - durum.pitch) * hiz;
    const n = Math.sin(kare * 1.7) * .012 + Math.sin(t * 1.3 + g.position.x) * .02; bas.rotation.set(durum.pitch + n, durum.yaw, Math.sin(t * .9 + g.position.x * 2) * .035 + (Math.random() - .5) * tit); bas.position.y = Math.sin(t * 1.6 + g.position.x) * .025;
    durum.kirpS -= 1 / 12; const kirp = durum.kirpS < 0; if (durum.kirpS < -.16) durum.kirpS = 1.5 + Math.random() * 4;
    for (const [i, e] of gz.entries()) { const s = i ? 1 : -1; _b.set(_a.x - s * .35, _a.y - .1, _a.z); const ey = kis(Math.atan2(_b.x, _b.z) - durum.yaw, -.62, .62), ep = kis(-Math.atan2(_b.y, Math.hypot(_b.x, _b.z)) - durum.pitch, -.5, .5); e.top.rotation.set(ep, ey, 0); const ac = kapali || (kirp && his === 'bos') ? .75 : H[2] + ep * .5 - .72; e.ust.rotation.x = ac; e.ust.rotation.z = his === 'kizgin' ? s * -.34 : 0; e.p.visible = ac < .5; e.alk.rotation.x = his === 'mutlu' ? .12 : his === 'kizgin' ? .5 : .82; }
    for (const [i, o] of kas.entries()) { const s = i ? 1 : -1; o.position.y = .5 + H[0] + (his === 'sez' && i ? .1 : 0); o.rotation.z = s * -H[1]; }
    const a = agiz ?? { bos: 'duz', sez: 'yamuk', kizgin: 'somurt', mutlu: 'gulus', saskin: 'o' }[his]; for (const [n2, m] of Object.entries(A)) m.visible = n2 === a;
  }
  const ters = new THREE.Matrix4(), q2 = o => ters.copy(o.matrixWorld).invert();
  return { g, bas, yuz, poz, durum, k, ten };
}
// omuzdan masaya uzanan sabit kol
export function kolYap(k, omuz, dirsek, bilek, { r = .3, el = {}, donus = 0, egim = 0 } = {}) {
  const G = grup(ag(sosis([omuz, dirsek, bilek], t => r * (1.05 - t * .3), { n: 20, k: 16 }), hamur(k.kol))), y = bilek.clone().sub(dirsek).normalize(), e = elYap(hamur(k.ten), el); G.add(ag(new THREE.TorusGeometry(r * .74, .07, 10, 24).lookAt(y).translate(bilek.x, bilek.y, bilek.z), hamur(k.kol)));
  e.position.copy(bilek).addScaledVector(y, .26); e.rotation.set(egim, Math.atan2(y.x, y.z) + donus, 0); G.add(e); return G;
}
