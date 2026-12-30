// Tezgâhtaki saçma eşyalar. Hepsinin tabanı y=0, yüzü +z yönünde.
import { THREE, V, hamur, kure, kutu3, sosis, birlestir, tasi, ag, grup, doku, tohum } from '../ortak/3b/hamur.js';
import { pirinc, gumus } from '../ortak/3b/esya.js';
const TAU = Math.PI * 2, L2 = a => a.map(p => new THREE.Vector2(...p)), cift = { side: THREE.DoubleSide };
export const URUN = {
  terlik: { ad: 'Tek terlik', f: 600, laf: 'Sağ teki. Solu gurbette.', son: 'Öbür ayağım zaten üşümüyor.' },
  tavla: { ad: 'Yarım tavla', f: 1200, laf: 'Tek kişilik. Yenilmek yok.', son: 'Sonunda kendimi yeneceğim.' },
  caydanlik: { ad: 'Kulpsuz çaydanlık', f: 900, laf: 'Kulpu yok, cesaret ister.', son: 'Elim yanar ama değer.' },
  takvim: { ad: '2009 takvimi', f: 500, laf: 'Az kullanılmış. Bir sene.', son: '2009 güzeldi, baştan yaşarım.' },
  kumanda: { ad: 'Televizyonsuz kumanda', f: 800, laf: 'Ne basarsan bas, kavga çıkmaz.', son: 'Artık kumanda bende.' },
  semsiye: { ad: 'Ters dönmüş şemsiye', f: 700, laf: 'Yağmuru biriktirir.', son: 'Islanırım ama havam olur.' },
  saat: { ad: 'Akrepsiz saat', f: 1000, laf: 'Acelesi olmayana.', son: 'Artık hiçbir yere geç kalmam.' },
  kova: { ad: 'Delik kova', f: 400, laf: 'Kendi kendini boşaltır.', son: 'Çiçekleri yolda sularım.' },
};
export const YAP = {
  terlik() {
    const g = new THREE.Group(), t = new THREE.Group(), p = hamur('#ff6fa8', { iz: 1.8, puruz: .85 }), sek = v => { v.x *= .82 + .22 * v.z * v.z + (v.z > 0 ? .1 : 0); }, r = tohum(6), l = [];
    t.add(ag(kure(.62, .13, 1.15, { n: 40, bic: sek }), hamur('#fff4de'), 0, .1, 0), ag(kure(.57, .1, 1.08, { n: 40, bic: sek }), hamur('#f9b3cf', { iz: 1.6, puruz: .9 }), 0, .22, 0));
    t.add(ag(kure(.7, .62, .66, { bic: v => { if (v.y < 0) v.y *= .1; if (v.z < -.35) v.z = -.35; } }), p, 0, .16, .5)); for (let i = 0; i < 46; i++) { const v = V(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).normalize(); l.push(tasi(kure(.1 + r() * .04, .1, .1, { n: 8 }), v.x * .24, .86 + v.y * .2, .52 + v.z * .24)); } t.add(ag(birlestir(l), hamur('#fffaf0', { iz: 1.4, puruz: .9 })));
    t.rotation.set(.42, .55, 0); t.position.y = .5; g.add(t); return g;
  },
  tavla() {
    const g = new THREE.Group(), t = new THREE.Group(), k = hamur('#7a3d1a', { tel: .7, cila: .6 }), a = [], b = [], c = [], d = []; t.add(ag(kutu3(2.1, 1.7, .22, .06), k), ag(kutu3(1.84, 1.44, .06, .02), hamur('#e9c58a', { tel: .3 }), 0, 0, .1));
    for (const [w, h, x, y] of [[2.1, .13, 0, .79], [2.1, .13, 0, -.79], [.13, 1.7, .99, 0], [.13, 1.7, -.99, 0]]) t.add(ag(kutu3(w, h, .24, .04), k, x, y, .16));
    for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const u = new THREE.Shape(); u.moveTo(-.13, 0); u.lineTo(.13, 0); u.lineTo(0, .6); (i % 2 === (s > 0 ? 0 : 1) ? a : b).push(tasi(new THREE.ExtrudeGeometry(u, { depth: .02, bevelEnabled: false }).rotateZ(s > 0 ? Math.PI : 0), -.75 + i * .3, s * .7, .13)); }
    t.add(ag(birlestir(a), hamur('#c4202f')), ag(birlestir(b), hamur('#24386f'))); const pul = (x, y) => new THREE.CylinderGeometry(.125, .125, .09, 22).rotateX(Math.PI / 2).translate(x, y, .19);
    for (const [x, n, y, s] of [[-.75, 3, -.56, 1], [.45, 2, -.56, 1], [.15, 2, .56, -1]]) for (let i = 0; i < n; i++) c.push(pul(x, y + s * i * .25)); for (const [x, n, y, s] of [[.75, 3, .56, -1], [-.15, 1, .56, -1], [-.45, 2, .56, -1]]) for (let i = 0; i < n; i++) d.push(pul(x, y + s * i * .25)); t.add(ag(birlestir(c), hamur('#fff4de', { cila: .8 })), ag(birlestir(d), hamur('#1d1216', { cila: .8 })));
    for (const y of [-.45, .45]) t.add(ag(kutu3(.24, .22, .05, .02), pirinc, -1.08, y, .1), ag(new THREE.CylinderGeometry(.05, .05, .26, 12), pirinc, -1.18, y, .1)); // boşta kalan menteşe
    t.rotation.set(-.42, .3, .02); t.position.y = .92; g.add(t); return g;
  },
  caydanlik() {
    const g = new THREE.Group(), m = hamur('#d62a24', { cila: 1, puruz: .22 }), ak = hamur('#fff4de', { cila: .8 }), l = [], r = tohum(9); g.add(ag(kure(.82, .66, .82, { bic: v => { if (v.y < -.75) v.y = -.75; } }), m, 0, .52, 0), ag(kure(.5, .2, .5), m, 0, 1.13, 0), ag(kure(.13), pirinc, 0, 1.38, 0), ag(new THREE.TorusGeometry(.5, .045, 10, 36).rotateX(Math.PI / 2), ak, 0, 1.1, 0));
    g.add(ag(sosis([V(.6, .4, .1), V(1.0, .6, .16), V(1.18, 1.0, .2), V(1.36, 1.12, .22)], t => .2 - .09 * t, { n: 20 }), m)); for (let i = 0; i < 26; i++) { const a = i * 2.4, y = -.45 + r() * 1.1, h = Math.sqrt(1 - Math.min(.98, y * y)); l.push(tasi(kure(.075, .075, .04, { n: 10 }), 0, 0, .81).rotateX(-Math.asin(y * .8)).rotateY(a).translate(0, .52, 0)); } g.add(ag(birlestir(l), ak));
    for (const y of [.86, .32]) g.add(ag(sosis([V(-.68, y, .05), V(-.92, y + .05, .06)], t => .12 - t * .03, { n: 5 }), hamur('#1d1216')), ag(kure(.05, .1, .1), hamur('#8a7a70', { iz: 2 }), -.96, y + .05, .06)); g.rotation.y = .25; return g;
  },
  takvim() {
    const d = doku(512, 640, (c, w, h) => { c.fillStyle = '#fffaf0'; c.fillRect(0, 0, w, h); c.fillStyle = '#d62a24'; c.fillRect(0, 0, w, 190); c.fillStyle = '#fffaf0'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '150px Afis'; c.fillText('2009', w / 2, 104); c.fillStyle = '#2a1511'; c.font = '270px Afis'; c.fillText('17', w / 2, 355); c.font = '66px Afis'; c.fillText('Cumartesi', w / 2, 540); });
    const g = new THREE.Group(), t = new THREE.Group(), y = []; t.add(ag(kutu3(1.6, 2.0, .1, .05), hamur('#b5803f', { tel: .6 }))); for (let i = 0; i < 6; i++) y.push(tasi(kutu3(1.34, 1.66, .035, .01, 2), (i % 3 - 1) * .015, -.04 - i * .012, .08 + i * .035, 0, 0, (i % 2 ? 1 : -1) * .012)); t.add(ag(birlestir(y), hamur('#efe0bd')));
    const pg = new THREE.PlaneGeometry(1.32, 1.65, 8, 10), p = pg.attributes.position; for (let i = 0; i < p.count; i++) { const k = Math.max(0, p.getX(i) - .2) * Math.max(0, -p.getY(i) - .3); p.setZ(i, k * .9); } pg.computeVertexNormals(); t.add(ag(pg, new THREE.MeshPhysicalMaterial({ map: d, roughness: .8, side: THREE.DoubleSide }), 0, -.05, .32), ag(kutu3(1.4, .14, .34, .04), pirinc, 0, .82, .16)); t.rotation.set(-.24, .28, -.03); t.position.y = 1.0; g.add(t); return g;
  },
  kumanda() {
    const g = new THREE.Group(), t = new THREE.Group(), l = [[], [], [], []]; t.add(ag(kutu3(.86, 2.1, .3, .14), hamur('#2a2f3c', { cila: .7, puruz: .35 }))); l[0].push(tasi(new THREE.CylinderGeometry(.12, .12, .1, 20).rotateX(Math.PI / 2), .22, .82, .16)); for (let y = 0; y < 4; y++) for (let x = 0; x < 3; x++) l[1].push(tasi(kutu3(.17, .13, .1, .04, 2), -.24 + x * .24, .46 - y * .2, .16)); for (const s of [-1, 1]) for (const y of [-.44, -.64]) l[s > 0 ? 2 : 3].push(tasi(kutu3(.26, .16, .1, .05, 2), s * .2, y, .16));
    ['#e8352b', '#fff4de', '#ffb928', '#36a3d8'].forEach((c, i) => t.add(ag(birlestir(l[i]), hamur(c, { cila: .5 })))); t.add(ag(kutu3(.94, .3, .36, .06), hamur('#e8dcb8', { iz: 1.4, ek: { transparent: true, opacity: .86 } }), 0, -.86, 0)); t.rotation.set(-.5, .3, .28); t.position.y = 1.02; g.add(t); return g;
  },
  semsiye() { // rüzgârda içi dışına dönmüş
    const g = new THREE.Group(), t = new THREE.Group(), r = [[], []], s = [], Y = h => .55 + h * h * .62; for (let i = 0; i < 8; i++) { const n = new THREE.PlaneGeometry(1, 1, 8, 8), p = n.attributes.position; for (let j = 0; j < p.count; j++) { const u = p.getX(j) + .5, v = p.getY(j) + .5, a = (i + u) / 8 * TAU, h = v * (1.25 - .13 * Math.sin(u * Math.PI)); p.setXYZ(j, Math.cos(a) * h, Y(h) + Math.sin(u * Math.PI) * v * .07, Math.sin(a) * h); } n.computeVertexNormals(); r[i % 2].push(n); const a = i / 8 * TAU, k = i === 2 || i === 5 ? 1.75 : 1.28; s.push(sosis([0.1, .5, .9, k].map((h, q) => V(Math.cos(a) * h, Y(Math.min(h, 1.3)) - .03 + (q === 3 && k > 1.5 ? .5 : 0), Math.sin(a) * h)), .026, { n: 10, k: 6 })); }
    t.add(ag(birlestir(r[0]), hamur('#1a3fc4', { cila: .5, ek: cift })), ag(birlestir(r[1]), hamur('#ffb928', { cila: .5, ek: cift })), ag(birlestir(s), gumus), ag(kure(.09, .16, .09), gumus, 0, .62, 0)); t.add(ag(sosis([V(0, .55, 0), V(0, -.2, 0), V(0, -.7, 0)], .05, { n: 6 }), gumus), ag(sosis([V(0, -.6, 0), V(0, -.92, 0), V(.17, -1.08, 0), V(.34, -.9, 0)], .1, { n: 16 }), hamur('#7a3d1a', { cila: .8 })));
    t.rotation.set(.5, .2, -.2); t.position.set(0, 1.05, 0); g.add(t); return g;
  },
  saat() {
    const g = new THREE.Group(), t = new THREE.Group(), s = hamur('#ffb928', { cila: .9, puruz: .25 }), n = []; t.add(ag(new THREE.CylinderGeometry(.86, .86, .5, 48).rotateX(Math.PI / 2), s), ag(new THREE.TorusGeometry(.84, .1, 14, 56), s, 0, 0, .25), ag(new THREE.CylinderGeometry(.76, .76, .04, 48).rotateX(Math.PI / 2), hamur('#fffaf0', { cila: .5 }), 0, 0, .25)); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, b = i % 3 === 0; n.push(tasi(kutu3(b ? .09 : .05, b ? .2 : .11, .04, .015, 2), 0, .6, .29).rotateZ(a)); } t.add(ag(birlestir(n), hamur('#2a1511')), ag(kure(.08, .08, .05), hamur('#d62a24', { cila: .8 }), 0, 0, .3));
    for (const k of [-1, 1]) { const z = ag(kure(.36, .28, .36, { bic: v => { if (v.y < -.1) v.y = -.1; } }), pirinc, k * .5, .9, 0); z.rotation.z = -k * .5; t.add(z, ag(sosis([V(k * .45, -.7, 0), V(k * .68, -1.02, .05)], .1, { n: 5 }), s)); } t.add(ag(sosis([V(-.2, 1.05, 0), V(0, 1.32, 0), V(.2, 1.05, 0)], .05, { n: 12 }), gumus)); t.rotation.set(-.12, .28, 0); t.position.y = 1.08; g.add(t); return g;
  },
  kova() {
    const g = new THREE.Group(), d = []; g.add(ag(new THREE.LatheGeometry(L2([[0, 0], [.56, 0], [.6, .04], [.84, 1.3], [.9, 1.36], [.84, 1.42], [.78, 1.34], [.55, .1], [0, .08]]), 48), hamur('#22a39a', { cila: .8, puruz: .3, ek: cift }))); g.add(ag(new THREE.TorusGeometry(.72, .04, 8, 48).rotateX(Math.PI / 2), hamur('#17807a'), 0, .72, 0)); g.add(ag(sosis([V(-.84, 1.34, 0), V(-.7, .95, .72), V(0, .72, 1.02), V(.7, .95, .72), V(.84, 1.34, 0)], .035, { n: 30 }), gumus));
    for (const [a, y, r] of [[-.45, .95, .15], [.3, .45, .12], [.62, .98, .1], [-.12, .28, .09]]) { const R = .6 + y * .19; d.push(tasi(kure(r, r, .02, { n: 16 }), 0, y, R + .012).rotateY(a)); } g.add(ag(birlestir(d), new THREE.MeshBasicMaterial({ color: '#062b2a' }))); const b = [tasi(kutu3(.42, .13, .04, .02), 0, 0, 0, 0, 0, .7), tasi(kutu3(.42, .13, .04, .02), 0, 0, 0, 0, 0, -.7)], y = ag(birlestir(b), hamur('#f2c79a')); y.position.set(.1, .98, .82); y.rotation.x = .18; g.add(y); const s = hamur('#5cc3f0', { cila: 1, puruz: .1 }); g.add(ag(kure(.07, .12, .07), s, .22, .24, .72), ag(kure(.05, .08, .05), s, -.36, .66, .74), ag(kure(.5, .02, .3), s, .15, .01, .95)); return g;
  },
};
