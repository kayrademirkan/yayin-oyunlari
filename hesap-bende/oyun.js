import { yuz, yuzOku } from '../ortak/yuz.js';
import { mik, mikOku } from '../ortak/mikrofon.js';
import { duz, kirli, kademe } from '../ortak/canli.js';
import { $, panelKur, basmaKur } from '../ortak/panel.js';
import { ses } from './ses.js';
import * as C from '../ortak/cizim.js';
import { K, kagit, etiket, baslik, hediyeSeridi, soz } from '../ortak/kagit.js';
import { MEKAN, MENU, YEMEK } from './yemekler.js';
import { kur } from './sahne3.js';
const { kis, ara, yazi, TAU } = C;
const tuval = $('c'), g = tuval.getContext('2d'); C.baglam(g); const Z = kur($('c3'));
const rast = (a, b) => a + Math.random() * (b - a), sec = d => d[Math.floor(Math.random() * d.length)];

const SURE = 45, SIPARIS = 15, BEKLEME = 8; // saniye. Kavga süresi hiçbir şeyle uzamaz.
const YETIS = .3; // garsonun döndüğü taraf bundan fazla gerideyse tepsi oraya yetişmez
const TAVAN = { yorum: .12, hediye: .24 }; // bir kişinin bir turdaki en fazla katkısı
const ITIS = [0, .05, .1, .17];
const ENISTE = ['Olmaz öyle şey!', 'Bırak evladım, bende!', 'Vallahi küserim', 'Senin paran burada geçmez', 'Geçen sefer siz ödediniz', 'Büyüğünüz dururken mi?', 'Elini cebine atma!'];
const LAF = ['enişte zengin mi oldu', 'tatlı da söyleseydik', 'garson hep bize baksın', 'kürşat bağır biraz', 'bu ne biçim hesap', 'çaylar şirketten mi', 'enişteyi tutun', 'cüzdanı evde unuttum'];
const ADLAR = ['zeyno', 'kaptan61', 'mervem', 'baran', 'selinay', 'uykusuz', 'cemo', 'ece', 'yigit06', 'naz', 'tarık', 'büşra', 'okan', 'dilo', 'ipek', 'ferdi', 'şule', 'çağla', 'umut', 'gizem', 'özgür', 'sıla', 'ilayda', 'koray', 'nehir', 'poyraz'];
const KOLR = ['#d8402c', '#17867c', '#7a3f9d', '#e8883a', '#2f6fd0', '#7fa63a', '#c23a72', '#3a4a5e'], TENR = ['#f0bd98', '#d99a70', '#eeb48c', '#b9774f', '#f3c3a0'], KARTR = ['', '#2f6fd0', '#c4202f', '#1d1216'];
const YER = { length: 8 };

let D;
function yeni() { D = { an: 'bekle', s: 0, t: D?.t ?? 0, mekan: 0, skor: 0, oynanan: 0 }; sifirla(); }
function sifirla() {
  Object.assign(D, { kalan: SURE, biz: .3, eni: .3, tut: 0, masada: [], toplam: 0, sayim: {}, eller: [], kisiler: new Map(), sozler: [], tutanlar: [], cd: 0, cagri: 0, nefes: 0, eniCd: rast(4, 7), eniSon: rast(1.3, 5.2), uzak: 0, sars: 0, tik: 11, haber: null, gizliAd: false, liste: undefined, bizde: false, plan: null, vur: [0, 0, 0],
    G: { yon: 0, bakis: 0, hedef: 0, sonra: null, tel: 0, kal: 2, tut: 2 } });
}
yeni();
const gec = an => { D.an = an; D.s = 0; };
function turBasla() { sifirla(); gec('siparis'); ses('tabak'); }
function kisi(ad) { if (!D.kisiler.has(ad)) D.kisiler.set(ad, { yorum: 0, hediye: 0, son: -9 }); return D.kisiler.get(ad); }
function soyle(kim, metin, ad) { D.sozler = D.sozler.filter(s => s.kim !== kim); D.sozler.push({ kim, metin, ad, s: 0 }); }

// --- Garson: önce gözü, sonra başı döner; sıradaki yön hep önceden görünür ---
function donecek(yon, tel, tut) { const G = D.G; if (G.hedef === yon && G.sonra === null) { G.kal = Math.max(G.kal, tut); return; } G.sonra = yon; G.tel = tel; G.tut = tut; ses('sezdi'); }
function garsonAdim(dt) {
  const G = D.G;
  if (G.sonra !== null) { G.tel -= dt; if (G.tel <= 0) { G.hedef = G.sonra; G.sonra = null; G.kal = G.tut; ses('don'); } }
  else if ((G.kal -= dt) <= 0) { // eli öne geçen tarafa bakma ihtimali daha yüksek
    const y = Math.random() < kis(.5 + (D.biz - D.eni) * 1.1, .2, .8) ? -1 : 1; if (y === G.hedef) G.kal = rast(1.5, 2.6); else donecek(y, 1.15, rast(2.4, 4));
  }
}
const uzak = y => D.uzak === y; // adim() içinde pay bırakılarak güncellenir, yazı sınırda titremesin
export const kazanan = () => { const y = D.G.hedef || (D.biz >= D.eni ? -1 : 1); return uzak(y) ? -y : y; };
function garsonCagir() { // Kürşat'ın bağırması
  if (D.an !== 'kavga') return;
  if (D.cd > 0) { if (D.cd < BEKLEME - .8) { D.cd = Math.min(BEKLEME, D.cd + 1.5); soyle('garson', 'Duydum abi, duydum.'); ses('duydum'); } return; }
  D.cd = BEKLEME; D.cagri = 1.1; D.sars = .5; Z.S.D.sars = .75; soyle('kursat', 'Garson!'); ses('garson'); donecek(-1, .45, rast(2.8, 3.6));
}

// --- İzleyici ---
function elEkle(ad, k) {
  const eski = D.eller.find(x => x.ad === ad); if (eski) { eski.k = Math.max(k, eski.s < 6 ? eski.k : 0); eski.s = .1; return; } // bir kişi tek el
  const dolu = D.eller.length >= 5; const e = { ad, k, s: 0, renk: sec(KOLR), ten: sec(TENR) }; if (!dolu) { e.yer = [0, 1, 2, 3, 4].find(i => !D.eller.some(x => x.yer === i)); D.eller.push(e); } else { const aday = D.eller.filter(x => !(x.k && x.s < 5)), es = (aday.length ? aday : D.eller).reduce((a, b) => a.s > b.s ? a : b); e.yer = es.yer; D.eller[D.eller.indexOf(es)] = e; } }
const sade = s => s.replace(/[çğıöşü]/g, c => 'cgiosu'['çğıöşü'.indexOf(c)]); // Türkçe klavyesiz yazanlar da sipariş verebilsin
export function yorum(ad, metin) {
  const m = duz(metin); if (!m || kirli(m)) return; ad = ad.slice(0, 14);
  if (D.an === 'siparis') {
    const y = Object.keys(YEMEK).find(k => [k, YEMEK[k].ek].some(w => w && sade(m).includes(sade(w))));
    if (y) { if (!MENU[D.mekan].includes(y) && y !== 'çay') { soyle('garson', `${y[0].toLocaleUpperCase('tr') + y.slice(1)} yok, menüye bak.`); return; }
      const K = kisi(ad); if (D.t - K.son < 2) return; K.son = D.t; D.sayim[y] = (D.sayim[y] ?? 0) + 1; D.toplam += YEMEK[y].f; ses('tabak');
      if (D.masada.length < YER.length) D.masada.push({ y, s: 0, n: 1, ad }); else { const v = D.masada.find(x => x.y === y); if (v) { v.n++; v.s = .2; v.ad = ad; } } return; }
  }
  if (D.an === 'kavga' && /bende|benden|olmaz|öderim|oderim|ödüyorum|oduyorum/.test(m)) {
    const K = kisi(ad); if (D.t - K.son < 1.5) return; K.son = D.t; const e = Math.min(.03, TAVAN.yorum - K.yorum); K.yorum += e; D.biz = kis(D.biz + e); elEkle(ad, 0); ses('el'); return;
  }
  if (D.an === 'kavga' || D.an === 'siparis') soyle('masa', metin.trim(), ad);
}
export function begeni(ad, n) {
  if (D.an !== 'kavga') return; Z.kalpSac(Math.ceil(n / 12)); kisi(ad); const once = D.tut; D.tut = kis(D.tut + Math.min(n, 60) * .0042);
  D.tutanlar = [...D.tutanlar.filter(x => x !== ad), ad].slice(-3); if (Math.floor(once * 5) < Math.floor(D.tut * 5)) ses('tut');
}
export function hediye(ad, jeton) {
  if (D.an === 'siparis') { kisi(ad); D.haber = { ad, ne: 'garsona teşekkür etti', s: 0 }; ses('para'); return; } if (D.an !== 'kavga') return;
  D.vur[kademe(jeton) - 1] = 1; Z.S.D.sars = Math.max(Z.S.D.sars, kademe(jeton) * .22); const k = kademe(jeton), K = kisi(ad), e = Math.min(ITIS[k], TAVAN.hediye - K.hediye); if (e > 0) { K.hediye += e; D.biz = kis(D.biz + e); }
  elEkle(ad, k); D.sars = Math.max(D.sars, k * .3); D.haber = { ad, ne: ['', 'kartını uzattı', 'masaya abandı', 'desteyi bastı'][k], s: 0 }; ses('kart' + k); if (k === 3) soyle('eniste', 'Dur evladım, dur!');
}

// --- Yayıncı ve bot ---
let sahteCene = 0, bagirdi = false;
const mikrofonBagirma = () => { if (!mik.acik) return; if (mik.seviye > .78 && !bagirdi) { bagirdi = true; garsonCagir(); } else if (mik.seviye < .45) bagirdi = false; };
function botOyna() {
  if (!$('bot').checked || D.an !== 'kavga' || D.cd > 0) return;
  if (D.botAn === undefined || D.botTur !== D.oynanan) { D.botTur = D.oynanan; D.botAn = null; D.botSon = rast(.7, 4.2); }
  if (D.kalan < 10.5 && D.kalan > D.botSon) return; // son çağrıyı sakla
  if (D.kalan <= D.botSon) return garsonCagir();
  if (kazanan() > 0 && D.G.sonra === null) { if (D.botAn === null) D.botAn = D.t + rast(.4, 2.2); else if (D.t > D.botAn) { D.botAn = null; garsonCagir(); } } else D.botAn = null;
}
let sahteY = 0, sahteB = 0, sahteH = 0, ritim = 0, vurus = 0;
export const sahteAyar = { yorum: 1, begeni: 1, hediye: 1 };
function sahteSohbet(dt) {
  if (!$('sahte').checked || !['siparis', 'kavga'].includes(D.an)) return; const ad = () => sec(ADLAR).replace(/\d+$/, '') + (Math.random() < .45 ? Math.floor(rast(1, 82)) : '');
  if ((sahteY -= dt * sahteAyar.yorum) <= 0) { sahteY = rast(.35, 1.1); const r = Math.random(); yorum(ad(), D.an === 'siparis' ? (r < .8 ? sec(MENU[D.mekan]) : sec(LAF)) : r < .82 ? sec(['bende', 'olmaz', 'ben öderim', 'bende bende']) : sec(LAF)); }
  if ((sahteB -= dt * sahteAyar.begeni) <= 0) { sahteB = rast(.5, 1.6); begeni(ad(), Math.round(rast(5, 30))); }
  if (D.an === 'kavga' && (sahteH -= dt * sahteAyar.hediye) <= 0) { sahteH = rast(5, 11); const r = Math.random(); hediye(ad(), r < .75 ? 1 : r < .95 ? 30 : 300); }
}

function adim(dt) {
  D.t += dt; D.s += dt; D.vur = D.vur.map(v => Math.max(0, v - dt * .8)); D.sars = Math.max(0, D.sars - dt * 1.8); D.cd = Math.max(0, D.cd - dt); D.cagri = Math.max(0, D.cagri - dt); mikOku(dt); mikrofonBagirma(); sahteSohbet(dt); botOyna();
  sahteCene += ((D.cagri > .2 ? 1 : 0) - sahteCene) * Math.min(1, dt * 14);
  if (D.an === 'siparis' && D.s >= SIPARIS) { if (!D.masada.length) { const y = MENU[D.mekan][0]; D.masada.push({ y, s: 1, n: 1 }); D.sayim[y] = 1; D.toplam = YEMEK[y].f; } D.sozler = []; ses('hesap'); gec('geldi'); soyle('eniste', 'Hesap bende gençler.'); }
  if (D.an === 'geldi' && D.s >= 3.2) { D.sozler = []; D.G.hedef = 0; D.G.kal = .6; gec('kavga'); }
  if (D.an === 'kavga') {
    D.kalan -= dt; garsonAdim(dt);
    D.biz = kis(D.biz - .045 * D.biz * dt); // eller yavaş yavaş kayar
    D.tut = Math.max(0, D.tut - dt * .085);
    const ger = D.biz - D.eni; if (ger < -YETIS) D.uzak = -1; else if (ger > YETIS) D.uzak = 1; else if (Math.abs(ger) < YETIS - .07) D.uzak = 0;
    // Lastik yalnızca eniştede; izleyicinin etkisine dokunmaz. Sohbet susarsa enişte arayı açar ve tepsi bize yetişmez,
    // sohbet coşarsa bizi yakından izler. Beğeni onu geri tutar.
    const yer = .335 + .595 * D.biz + Math.sin(D.t * .9) * .04 - .17 * D.tut; D.eni = kis(D.eni + (yer - D.eni) * Math.min(1, dt * .8), .05, 1);
    const son = D.eniSon !== null && D.kalan <= D.eniSon; D.eniCd -= dt;
    if (D.nefes > 0) { if ((D.nefes -= dt) <= 0) { soyle('eniste', 'Evladım, bakar mısın!'); ses('eniste'); donecek(1, .75, rast(2.2, 3)); } }
    else if (son || (D.eniCd <= 0 && D.kalan > 8)) { if (son) D.eniSon = null; D.eniCd = rast(7.5, 11); D.nefes = .7; }
    else if (Math.random() < dt * .16 && !D.sozler.some(s => s.kim === 'eniste')) soyle('eniste', sec(ENISTE));
    ritim -= dt; if (ritim <= 0) { ritim = ara(.46, .2, 1 - D.kalan / SURE); ses([1, 0, 0, 1, 0, 1, 0, 0][vurus++ % 8] ? 'dum' : 'tek'); }
    if (D.kalan < D.tik - 1 && D.kalan > 0) { D.tik = Math.ceil(D.kalan); ses('tik'); }
    if (D.kalan <= 0) { D.kalan = 0; D.bizde = kazanan() < 0; D.oynanan++; if (D.bizde) D.skor++; D.sozler = []; ses('bitti'); ses(D.bizde ? 'kazandik' : 'kaybettik', .45); ses('fis', 1); gec('karar'); }
  }
  if (D.an === 'karar' && D.s > 1.8) gec('sonuc');
  if (D.an === 'sonuc' && D.s > 8.5) { D.mekan = (D.mekan + 1) % 3; if (D.mekan === 0) { D.skor = 0; D.oynanan = 0; } turBasla(); }
  const G = D.G; G.yon += (G.hedef - G.yon) * Math.min(1, dt * 11); G.bakis += ((G.sonra ?? G.hedef) - G.bakis) * Math.min(1, dt * 12);
  for (const e of D.eller) e.s += dt; for (const y of D.masada) y.s += dt; for (const s of D.sozler) s.s += dt; D.sozler = D.sozler.filter(s => s.s < (s.kim === 'kursat' ? 1.1 : 2.8)); if (D.haber && (D.haber.s += dt) > 2.8) D.haber = null;
}

const HEDIYE = [['gul', '1 jeton', 'Kart uzat'], ['donut', '20+ jeton', 'Masaya aban'], ['corgi', '200+ jeton', 'Deste bas']];
const yay = s => { const k = kis(s * 3.2); return 1 + Math.sin(k * Math.PI) * .22 * (1 - k) - Math.pow(1 - k, 3); };
function ciz(dt = 0) {
  const t = D.t, G = D.G, geldi = D.an === 'geldi', kav = D.an === 'kavga', son = D.an === 'karar' || D.an === 'sonuc', kim = kav ? (G.hedef || D.kalan < SURE - 2 ? kazanan() : 0) : son ? (D.bizde ? -1 : 1) : 0;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1080, 1920);
  Z.ciz(D, dt, { kim, cene: yuz.acik ? yuz.cene : sahteCene, gulme: son && D.bizde ? .9 : 0, tutar: Math.round(D.toplam * (geldi ? kis(D.s / 1.4) : 1)).toLocaleString('tr'), garsonKonus: D.sozler.some(s => s.kim === 'garson' && s.s < 1.5) });
  if (D.an === 'sonuc') return sonuc(t);
  if (kav && !D.gizliAd) for (const e of [...D.eller].sort((a, b) => a.p?.z - b.p?.z)) if (e.p && e.s > .15) { const p = Z.ekran(V3.set(e.p.x - .95, e.p.y + .1, e.p.z)); g.font = '700 30px Rubik'; const w = Math.min(190, g.measureText(e.ad).width) + 26; etiket(e.ad, Math.max(w / 2 + 14, p.x), p.y, 30, { aci: (e.yer % 2 ? 1 : -1) * .025, en: 190, zemin: e.k ? K.altin : K.krem }); }
  if (D.an === 'siparis') D.masada.forEach((m, i) => { if (m.n > 1 && m.s > .3) { const p = Z.yemekYer(i); etiket('x' + m.n, kis(p.x, 60, 1020), p.y - 20, 34, { zemin: K.kir, renk: '#fff', aci: .08, buyu: yay(m.s) }); } });
  if (kav && D.tut > .06 && D.tutanlar.length && !D.gizliAd) { const p = Z.tutYer(); etiket(`${D.tutanlar.at(-1)} tutuyor`, 868, kis(p.y + 125, 980, 1050), 32, { zemin: K.mavi, renk: '#fff', aci: -.03, en: 330 }); }
  konusmalar(); ust(t, kim);
  if (kav) { bagirHakki(t); sure(t); }
  if (kav || geldi) { eylem(40, 'BENDE yaz', 'elin uzansın', K.kir, D.biz, 'balon'); eylem(548, 'BEĞEN', 'enişteyi tut', K.mavi, D.tut, 'kalp'); hediyeSeridi(Z.ik, HEDIYE, 40, 1416, 1000, { vur: D.vur }); }
  if (D.an === 'siparis' || D.an === 'bekle') menu(t);
  if (D.haber && (kav || D.an === 'siparis')) { const a = kis(Math.min(D.haber.s * 7, (2.8 - D.haber.s) * 4)); g.globalAlpha = a; etiket(`@${D.gizliAd ? 'izleyici' : D.haber.ad} ${D.haber.ne}`, 540, 328 - a * 10, 50, { zemin: K.altin, aci: -.014, buyu: .8 + a * .2 }); g.globalAlpha = 1; }
}
const V3 = Z.ayna.g.position.clone();
function konusmalar() {
  for (const s of D.sozler) { const a = kis(Math.min(s.s * 9, (2.8 - s.s) * 5));
    if (s.kim === 'eniste') { const p = Z.eniste(); soz(s.metin, '', 1056, D.an === 'siparis' ? 560 : 512, { sol: false, alfa: a, en: 300, uc: kis(p.x, 760, 980) }); }
    else if (s.kim === 'garson') { const p = Z.garson(); soz(s.metin, '', p.x + 60, Math.max(400, p.y + 20), { sol: true, alfa: a, en: 320 }); }
    else if (s.kim === 'kursat') { const p = Z.aynaKonum(); baslik('GARSON!', kis(p.x + 40, 300, 760), p.y + p.h * .32, 124, { ust: K.altin, alt: '#b3140f', aci: -.08, buyu: yay(s.s + .1), en: 520 }); }
    else if (D.an === 'siparis') soz(s.metin, s.ad, 30, 900, { sol: true, alfa: a, en: 280, uc: 60 }); else soz(s.metin, s.ad, 1056, 1256, { sol: false, alfa: a, en: 230, uc: 1030 }); }
}
function ust(t, kim) {
  if (D.an === 'bekle') { baslik('Hesap Bende!', 540, 215, 128, { ust: K.altin }); etiket('Enişteye hesap ödetme', 540, 330, 48, { aci: -.015 }); return; }
  if (D.an === 'siparis') { baslik('Ne yiyoruz?', 540, 205, 112); etiket(`${MEKAN[D.mekan].ad}, ${Math.max(0, Math.ceil(SIPARIS - D.s))} sn`, 540, 308, 44, { zemin: K.altin, aci: -.015 }); return; }
  if (D.an === 'geldi') { baslik('Hesap geldi!', 540, 230, 134, { ust: K.altin, buyu: 1 + .04 * Math.sin(t * 12) }); return; }
  if (D.an === 'karar') { baslik(D.bizde ? 'Hesap bizde!' : 'Enişte ödedi!', 540, 235, 146, { ust: D.bizde ? K.altin : '#ff6a4d', alt: D.bizde ? '#8c1f16' : K.mur, buyu: 1 + 1.4 * Math.pow(1 - kis(D.s * 4), 2) }); return; }
  if (D.kim !== kim) { D.kim = kim; D.kimT = t; } const z = 1 + .2 * Math.pow(1 - kis((t - D.kimT) * 4), 2), biz = kim < 0;
  baslik(!kim ? 'Elini uzat!' : biz ? 'Şu an bizde' : 'Şu an eniştede', 540, 208, 112, { ust: kim > 0 ? '#ff6a4d' : K.altin, alt: kim > 0 ? K.mur : '#8c1f16', buyu: z, en: 900 });
  const gerideyiz = D.uzak === -1 && D.G.hedef < 0; if (!D.haber && (gerideyiz || D.kalan > SURE - 7)) etiket(gerideyiz ? 'Garson bizde ama elimiz yetişmiyor' : 'Garson kime dönükse o öder', 540, 312, 42, { zemin: gerideyiz ? K.kir : K.krem, renk: gerideyiz ? '#fff' : K.mur, aci: -.012 });
}
function bagirHakki(t) { // ses hakkı aynanın altında dolar
  const p = Z.aynaKonum(), d = 1 - D.cd / BEKLEME, x = kis(p.x, 190, 400), y = p.y + p.h / 2 + 14; if (d >= 1) etiket('“GARSON!” diye bağır', x, y, 34, { zemin: K.altin, aci: -.03, buyu: 1 + .05 * Math.sin(t * 10) });
  else { kagit(x - 130, y - 20, 260, 40, K.mur, { aci: -.02, golge: 6 }); g.fillStyle = K.kir; g.fillRect(x - 118, y - 9, 236 * d, 18); }
}
function sure() { const sn = Math.ceil(D.kalan), acil = D.kalan < 10, z = acil ? 1 + .16 * (D.kalan % 1) : 1; baslik(String(sn), 655, 1212, 150, { ust: acil ? '#ff5340' : '#fff', alt: acil ? '#5c0d0a' : K.gece, buyu: z }); }
function eylem(x, buyuk, kucuk, renk, dolu, ik) { // kâğıt düğme: doldukça açılır
  const y = 1300, w = 492, h = 96; kagit(x, y, w, h, K.mur); g.save(); g.beginPath(); g.rect(x + 6, y + 6, w - 12, h - 12); g.clip(); g.fillStyle = renk; g.globalAlpha = .55; g.fillRect(x, y, w, h); g.globalAlpha = 1; g.fillRect(x, y, w * kis(dolu, .04), h); g.fillStyle = 'rgba(255,255,255,.14)'; for (let i = -2; i < 14; i++) { g.save(); g.translate(x + i * 44 + (D.t * 22 % 44), y); g.transform(1, 0, -.6, 1, 0, 0); g.fillRect(0, 0, 18, h); g.restore(); } g.restore();
  g.drawImage(Z.ik[ik], x + 2, y - 6, 106, 106); yazi(buyuk, x + 112, y + 36, 46, '#fff', { f: 'Rubik', al: 'left', cizgi: K.mur, kal: 9, en: 360 }); yazi(kucuk, x + 112, y + 74, 30, '#fff', { f: 'Rubik', al: 'left', cizgi: K.mur, kal: 7, en: 360 });
}
function menu(t) { // kâğıt menü: yemeğin adını yazan masaya getirtir
  const L = MENU[D.mekan], x = 40, y = 1352, w = 1000, h = 212; kagit(x, y, w, h, K.krem, { aci: -.006, golge: 20 }); etiket('Yemeğin adını yaz, masaya gelsin', 540, y - 6, 42, { zemin: K.kir, renk: '#fff', aci: .01 });
  L.forEach((ad, i) => { const X = x + 128 + i * 248, son = D.masada?.find(m => m.y === ad), z = son && son.s < .5 ? 1.18 : 1; g.save(); g.translate(X, y + 86 + Math.sin(t * 3 + i) * 3); g.scale(z, z); g.drawImage(Z.ik[ad], -60, -74, 122, 122); g.restore(); yazi(ad.toLocaleUpperCase('tr'), X, y + 154, 38, K.mur, { f: 'Rubik', en: 230 }); yazi(`${YEMEK[ad].f} TL`, X, y + 189, 27, '#a0522d', { f: 'Rubik' }); });
  if (D.an === 'siparis') baslik(`${D.toplam.toLocaleString('tr')} TL`, 826, 440, 104, { ust: '#fff', alt: K.gece, en: 440 });
}
function sonuc(t) {
  const e = 1 - Math.pow(1 - kis(D.s * 1.6), 3), L = Object.entries(D.sayim).map(([ad, n]) => [ad, n, n * YEMEK[ad].f]).sort((a, b) => b[2] - a[2]);
  adisyon(e, L, D.gizliAd ? ['Masadakiler'] : D.liste ??= listele());
  if (D.s > 1.4) { const p = Z.eniste(); soz(D.bizde ? 'Bir dahakine bende, söz verin.' : 'Ben size demiştim, bende!', '', 30, 1500, { sol: true, alfa: kis((D.s - 1.4) * 5), en: 330, uc: 380 }); }
}
function adisyon(e, kalem, adlar) { // kesme kâğıt fiş
  const W = 860, H = 950, x = -W / 2, y = -H / 2, mur = K.mur; g.save(); g.translate(540, ara(-700, 650, e)); g.rotate(ara(.3, -.02, e)); const p = new Path2D(); p.moveTo(x, y); for (let i = 0; i < 20; i++) { p.lineTo(x + (i + .5) * W / 20, y - 18); p.lineTo(x + (i + 1) * W / 20, y); } p.lineTo(x + W, y + H); for (let i = 20; i > 0; i--) { p.lineTo(x + (i - .5) * W / 20, y + H + 18); p.lineTo(x + (i - 1) * W / 20, y + H); } p.closePath(); g.shadowColor = 'rgba(20,6,4,.6)'; g.shadowBlur = 40; g.shadowOffsetY = 20; g.fillStyle = '#fffaf0'; g.fill(p); g.shadowColor = 'transparent';
  const cz = yy => { g.save(); g.setLineDash([12, 12]); g.lineWidth = 4; g.strokeStyle = mur; g.beginPath(); g.moveTo(x + 44, yy); g.lineTo(x + W - 44, yy); g.stroke(); g.restore(); };
  g.letterSpacing = '3px'; yazi(MEKAN[D.mekan].ad, 0, y + 72, 64, mur, { en: W - 90 }); g.letterSpacing = '0px'; cz(y + 124); const Q = kalem.slice(0, 4); Q.forEach(([ad, n, f], i) => { const yy = y + 166 + i * 52; yazi(`${n} ${ad}`, x + 50, yy, 40, mur, { f: 'Rubik', al: 'left' }); yazi(`${f.toLocaleString('tr')} TL`, x + W - 50, yy, 40, mur, { f: 'Rubik', al: 'right' }); });
  const y2 = y + 166 + Q.length * 52; cz(y2); yazi('Toplam', x + 50, y2 + 60, 60, mur, { al: 'left' }); yazi(`${D.toplam.toLocaleString('tr')} TL`, x + W - 50, y2 + 60, 78, D.bizde ? K.mavi : K.kir, { al: 'right' }); cz(y2 + 116);
  yazi(D.bizde ? 'Hesap bizde, ödeyenler:' : 'Enişte ödedi. El uzatanlar:', 0, y2 + 162, 46, mur, { en: W - 90 });
  const by = y2 + 220, yer = y + H - 90 - by; let b = 42, S; const dizi = f => { g.font = `700 ${f}px Rubik`; const o = ['']; for (const a of adlar) { const q = (o.at(-1) ? o.at(-1) + '   ' : '') + a; if (g.measureText(q).width > W - 100 && o.at(-1)) o.push(a); else o[o.length - 1] = q; } return o; };
  while ((S = dizi(b)).length * b * 1.35 > yer && b > 32) b -= 2; const sig = Math.max(1, Math.floor(yer / (b * 1.35))), sf = Math.ceil(S.length / sig), no = Math.floor(D.s / 1.8) % sf; S.slice(no * sig, no * sig + sig).forEach((l, i) => yazi(l, 0, by + i * b * 1.35, b, K.mavi, { f: 'Rubik', en: W - 90 }));
  yazi(`Bu gece ${D.oynanan} mekânda ${D.skor} hesap bizde`, 0, y + H - 44, 36, mur, { f: 'Rubik', en: W - 90 });
  const mz = kis((D.s - .9) * 5), z = ara(2.4, 1, mz), mr = D.bizde ? K.mavi : K.kir; g.globalAlpha = mz * .92; g.translate(30, y + 236); g.rotate(-.2); g.scale(z, z); g.lineWidth = 10; g.strokeStyle = mr; g.beginPath(); g.roundRect(-140, -56, 280, 112, 14); g.stroke(); yazi(D.bizde ? 'ÖDENDİ' : 'ENİŞTE', 0, 4, 62, mr, { en: 244 }); g.restore();
}
const listele = () => { const a = [...D.kisiler.keys()].sort((x, y) => x.localeCompare(y, 'tr')); return a.length ? a : ['Kürşat']; };

const canli = panelKur({
  baslik: 'Hesap Bende', baslaYazi: 'Masaya otur', ipucu: 'bende, olmaz ya da yemek adı', mikrofon: true,
  nasil: 'Süre bitince garson kime bakıyorsa hesabı o öder. Mikrofona “Garson!” diye bağır ya da boşluğa bas: sana döner. Çubuk dolmadan bağırırsan işe yaramaz.',
  basla() { yeni(); turBasla(); }, sil() { D.sozler = []; D.gizliAd = true; D.haber = null; }, canli: { yorum, begeni, hediye },
  dugmeler: [['Hızlı geçiş', [['Hesabı getir', () => { if (D.an === 'siparis') D.s = SIPARIS; }], ['Sonraki mekân', () => { D.mekan = (D.mekan + 1) % 3; turBasla(); }]]]],
});
basmaKur(tuval, v => { if (v) garsonCagir(); });
let once = 0;
function dongu(z) { const dt = Math.min(.05, (z - once) / 1000); once = z; yuzOku(z); adim(dt); ciz(dt); requestAnimationFrame(dongu); }
export const oyun = { Z, get D() { return D; }, adim, ciz, yorum, begeni, hediye, gec, turBasla, yeni, garsonCagir, kazanan, sahteAyar, mik, yuz }; window.oyun = oyun; window.canli = canli;
Promise.all(['90px Afis', '700 40px Rubik'].map(f => document.fonts.load(f, 'AşığİÂ“'))).then(() => { C.baglam(g); requestAnimationFrame(z => { once = z; dongu(z); }); });
