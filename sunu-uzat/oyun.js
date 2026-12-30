import { yuz, yuzOku } from '../ortak/yuz.js';
import { mik, mikOku } from '../ortak/mikrofon.js';
import { duz, kirli, kademe } from '../ortak/canli.js';
import { $, panelKur, basmaKur } from '../ortak/panel.js';
import { ses } from './ses.js';
import * as C from '../ortak/cizim.js';
import { K, kagit, etiket, baslik, hediyeSeridi } from '../ortak/kagit.js';
import { kur, REF, YARI, N, KOYUN, AYAKTA } from './sahne3.js';
const { kis, ara, yazi } = C;
const tuval = $('c'), g = tuval.getContext('2d'); C.baglam(g);
await Promise.all(['90px Afis', '700 40px Rubik'].map(f => document.fonts.load(f, 'AşığİÂ“'))); const Z = kur($('c3')); // tabelalar tuvale yazıldığı için yazı tipi önce gelir
const rast = (a, b) => a + Math.random() * (b - a), sec = d => d[Math.floor(Math.random() * d.length)], tl = n => Math.round(n).toLocaleString('tr') + ' TL';

const SURE = 90, HIZ = 17, FREN = 15; // saniye, birim/sn, birim/sn²
const UCRET = 25, BAHSIS = 10, CUK = 20, KACIR = 25, KACIRKISI = 15, HELAL = 100, CEZA = 250;
const PARA = [0, 20, 60, 200]; // hediyenin kasaya getirdiği
const HOP = .5, TESLIM = .5, CEKIL = .95; // paranın elden ele geçiş süreleri
export const HAT = [{ ad: 'Sahil hattı', hedef: 1000 }, { ad: 'Çarşı hattı', hedef: 1100 }, { ad: 'Gece hattı', hedef: 1200 }];
const POLIS = { dur: 3.2, bak: 4.5, gec: 6.1, son: 7.6 }, DAYAN = 3; // çevirmenin saniyeleri; ayaktakiler 3 sn çömelik kalır
const LAF = ['Kaptan klima var mı?', 'Kaptan müziği aç!', 'Biraz ilerleyelim beyler', 'Arkada yer var arkada', 'Kim itiyor ya?', 'Kaptan Kadıköy’den geçer mi?', 'Ben binerken boştu burası', 'Pardon, ayağım', 'Koyuna yer verin'];
const KIZGIN = ['Kaptan, inecektik!', 'Kaptan durak geçti!', 'Alo, kaptan!', 'Eve gidecektim ben!'], SAGOL = ['Hayırlı işler kaptan', 'Eyvallah kaptan', 'Eline sağlık kaptan'];
const ARKA = ['Sollama, ben de geç kaldım', 'Bas gaza dediler, bastım', 'Param yok ama kornam var', 'Yavaş git, çayım dökülür', 'Kalbim dolu, arkada yer var', 'Hatalıysam bozuk para at', 'Rüzgârım arkadan gelsin'];
const ADLAR = ['zeyno', 'kaptan61', 'mervem', 'baran', 'selinay', 'uykusuz', 'cemo', 'ece', 'yigit06', 'naz', 'tarık', 'büşra', 'okan', 'dilo', 'ipek', 'ferdi', 'şule', 'çağla', 'umut', 'gizem', 'özgür', 'sıla', 'ilayda', 'koray', 'nehir', 'poyraz'];

let D;
function yeni() { D = { an: 'bekle', s: 0, t: D?.t ?? 0, hat: 0, rekor: 0, sefer: 0, arka: { ad: '', yazi: ARKA[0], s: 9 }, arkaS: [] }; sifirla(); }
function sifirla() {
  Object.assign(D, { kalan: SURE, kasa: 0, goster: 0, artis: 0, yol: 0, v: 0, ivme: 0, fren: false, gaz: 0, kapi: 0, binen: 0, durak: null, durakNo: 0, sonuc: null, polis: null, polisAn: [rast(56, 64), rast(19, 26)], comel: 0, comelCd: 0, bagir: 0,
    yolcu: Array.from({ length: N }, () => ({ ad: '', son: -9, inecek: false, zip: 1 })), paralar: [], kuyruk: [], kutla: 0, kutlaAd: '', hava: 'bos', havaS: 0, soz: null, sozCd: 2, uzatan: new Map(), kisiler: new Map(), vur: [0, 0, 0], pat: 0, tik: 11, kazandi: false, gizliAd: false, havaT: 0, cezaS: 9, sars: 0, uyari: 0 });
}
const gec = an => { D.an = an; D.s = 0; };
function durakKur(uzak) { D.durak = { yer: D.yol + uzak, kisi: 2 + Math.floor(Math.random() * 3), no: D.durakNo++, iyi: false, s: 0 }; }
yeni();
function turBasla() { sifirla(); gec('kalkis'); ses('korna', .3); }
const kisi = ad => { if (!D.kisiler.has(ad)) D.kisiler.set(ad, { son: -9 }); return D.kisiler.get(ad); };
const his = (h, s) => { D.hava = h; D.havaS = s; };
function soyle(i, metin, ad = '', oncelik = 0) { if (D.soz && D.soz.s < 1.4 && D.soz.oncelik > oncelik) return; D.soz = { i, metin, ad, s: 0, oncelik }; }
function sonucYaz(metin, alt, renk) { D.sonuc = { metin, alt, renk, s: 0 }; }
function kasaya(n) { const o = D.kasa; D.kasa = Math.max(0, D.kasa + n); D.artis = Math.sign(D.kasa - o); }

// --- Yolcular: her izleyici bir kuklanın adını alır ---
function yerVer(ad) {
  let i = D.yolcu.findIndex(y => y.ad === ad); if (i >= 0) { D.yolcu[i].son = D.t; return i; }
  const bos = [...D.yolcu.keys()].filter(k => k !== KOYUN && !D.yolcu[k].inecek && !D.paralar.some(p => p.yol[0] === k)); if (!bos.length) return Math.floor(Math.random() * KOYUN);
  bos.sort((a, b) => (D.yolcu[a].ad ? 1 : 0) - (D.yolcu[b].ad ? 1 : 0) || D.yolcu[a].son - D.yolcu[b].son || Math.random() - .5); i = bos[0]; D.yolcu[i] = { ad, son: D.t, inecek: false, zip: 0 }; return i;
}
export const inecekler = () => D.yolcu.map((y, i) => y.inecek ? i : -1).filter(i => i >= 0);

// --- Durak ---
const hata = () => D.durak.yer - D.yol - REF; // artı: kutuya daha var
function binis() {
  const e = Math.abs(hata()), cuk = e < 1.3, L = inecekler(), n = D.durak.kisi, top = n * UCRET + L.length * BAHSIS + (cuk ? CUK : 0);
  D.kapi = 1.9; D.binen = n; D.v = 0; kasaya(top); his('mutlu', 1.8); ses('kapi'); ses(cuk ? 'cuk' : 'bin', .25); ses('para', .5);
  sonucYaz(cuk ? 'Cuk oturdu!' : 'Tam durak!', `+${tl(top)}`, K.altin); if (L.length) soyle(L[0], sec(SAGOL), D.yolcu[L[0]].ad, 2);
  L.forEach(i => { D.yolcu[i] = { ad: '', son: D.t, inecek: false, zip: -.5 - Math.random() * .4 }; }); let k = n; for (const y of D.yolcu) if (k && !y.ad && y.zip >= 1) { y.zip = -.7 - Math.random() * .6; k--; }
}
function kacir() {
  const L = inecekler(), c = KACIR + Math.min(5, L.length) * KACIRKISI, once = D.kasa; kasaya(-c); his('kizgin', 2.4); ses('kacti'); D.sars = .5; Z.S.D.sars = Math.max(Z.S.D.sars, .5);
  sonucYaz('Durağı kaçırdın!', once ? `-${tl(once - D.kasa)}` : 'Yolcu yaya kaldı', '#ff6a4d'); const i = L[0] ?? Math.floor(Math.random() * KOYUN); soyle(i, sec(KIZGIN), D.yolcu[i].ad, 2);
  L.forEach(i => { D.yolcu[i].inecek = false; }); D.durak.gecti = true; D.durak.gs = 0;
}
// --- Çevirme ---
function comel() {
  const p = D.polis; if (!p || p.s > POLIS.gec || p.yandi || D.comel > 0 || D.comelCd > 0) return; D.comel = DAYAN; D.bagir = 1; D.kutla = 0; Z.S.D.sars = .6; ses('comel'); D.soz = null;
}
function polisAdim(dt) {
  const p = D.polis, o = p.s; p.s += dt; D.v = p.s < POLIS.dur ? p.v0 * (1 - p.s / POLIS.dur) : 0; if (p.s > POLIS.son) { D.polis = null; D.comel = 0; durakKur(110); return; }
  for (const k of [3, 2, 1]) if (o < POLIS.bak - k * .8 && p.s >= POLIS.bak - k * .8) ses('tik');
  if (!p.yandi && p.s > POLIS.bak + .15 && p.s < POLIS.gec && D.comel <= 0) { p.yandi = true; const e = D.kasa; kasaya(-CEZA); D.cezaS = 0; ses('duduk'); ses('ceza', .3); his('saskin', 2.6); sonucYaz('Ceza yedin!', e ? `-${tl(e - D.kasa)}` : 'Kasa zaten boş', '#ff6a4d'); D.sars = .7; Z.S.D.sars = .7; }
  if (!p.yandi && o < POLIS.gec && p.s >= POLIS.gec) { p.temiz = true; kasaya(HELAL); ses('temiz'); his('mutlu', 2); sonucYaz('Çakmadı!', `+${tl(HELAL)}`, K.altin); D.comel = Math.min(D.comel, .25); soyle(1, 'Helal olsun kaptan!', D.yolcu[1].ad, 2); }
}

// --- İzleyici ---
export function yorum(ad, metin) {
  const m = duz(metin); if (!m || kirli(m)) return; ad = ad.slice(0, 14);
  if (D.an === 'sonuc' || D.an === 'karar') { if (m.length > 2 && !/^[\d\W]+$/.test(m)) { D.arkaS.push({ ad, yazi: metin.trim().slice(0, 40) }); D.arkaS = D.arkaS.slice(-6); } return; }
  if (D.an !== 'yolda') return; const K0 = kisi(ad); if (D.t - K0.son < 1.2) return; K0.son = D.t;
  if (/m[üu]sait|inecek|inecem|ineyim|inece[gğ]im|inerim|inebilir|sa[gğ]da ineyim/.test(m)) { const i = yerVer(ad); if (D.yolcu[i].ad !== ad) return; if (!D.yolcu[i].inecek && inecekler().length < 5) { D.yolcu[i].inecek = true; ses('zil'); soyle(i, metin.trim().slice(0, 40), ad, 1); } return; }
  const i = D.yolcu.findIndex(y => y.ad === ad); soyle(i >= 0 ? i : yerVer(ad), metin.trim().slice(0, 60), ad);
}
export function begeni(ad, n) {
  if (D.an !== 'yolda') return; kisi(ad); Z.kalpSac(Math.ceil(n / 12)); const o = D.gaz; D.gaz = kis(D.gaz + Math.min(n, 60) * .0042); if (Math.floor(o * 4) < Math.floor(D.gaz * 4)) ses('gaz'); if (o < .7 && D.gaz >= .7) { soyle(sec([0, 2, 4]), 'Kaptan yavaş!', '', 1); his('saskin', 1.5); }
}
export function hediye(ad, jeton) {
  if (D.an !== 'yolda') return; ad = ad.slice(0, 14); kisi(ad); const k = kademe(jeton), n = PARA[k]; D.vur[k - 1] = 1; D.uzatan.set(ad, (D.uzatan.get(ad) ?? 0) + n);
  const b = D.kuyruk.find(p => p.ad === ad && p.k === k); if (b) b.n += n; else D.kuyruk.push({ ad, k, n });
}
function paraAdim(dt) {
  if (D.kuyruk.length && D.paralar.length < 4 && !(D.polis && D.polis.s > .5) && !D.paralar.some(p => p.s < .55)) {
    const q = D.kuyruk.shift(), i = yerVer(q.ad), yol = [i, ...[0, 1, 2, 3, 4, 5, 6, 7].filter(x => x !== i).sort(() => Math.random() - .5).slice(0, 2).sort((a, b) => Z.yakin(a) - Z.yakin(b))];
    D.paralar.push({ ...q, yol, s: 0, hop: -1, hz: D.kuyruk.length > 2 ? 1.7 : 1 }); ses('uzat'); soyle(i, q.k === 3 ? 'Dolmuşu kapatıyorum!' : q.k === 2 ? 'Herkesinki benden!' : sec(['Şunu uzatır mısın?', 'Bir kişi uzatır mısın?', 'Şunu öne verir misin?']), q.ad, 1);
  }
  for (const p of D.paralar) {
    p.s += dt * p.hz; const h = Math.floor(p.s / HOP), son = p.yol.length * HOP; if (h !== p.hop && h > 0 && h <= p.yol.length) { p.hop = h; ses('hop'); } p.on = p.s - son; // on > 0: para öne geldi, Kürşat'ın yanındaki elde
    if (!p.vardi && p.on >= TESLIM) { p.vardi = true; kasaya(p.n); p.pat = 0; ses('tepsi' + p.k); if (p.k === 3) { D.kutla = 6.5; D.kutlaAd = p.ad; D.havaT = 0; his('mutlu', 6.5); Z.S.D.sars = .5; } }
    if (p.vardi) p.pat += dt;
  }
  D.paralar = D.paralar.filter(p => p.on < CEKIL + .5);
}

// --- Yayıncı ve bot ---
let sahteCene = 0, bagirdi = false;
const mikrofonBagirma = () => { if (!mik.acik) return; if (mik.seviye > .78 && !bagirdi) { bagirdi = true; comel(); } else if (mik.seviye < .45) bagirdi = false; };
function bas(v) { if (D.polis) { D.fren = false; if (v) comel(); return; } if (v && !D.fren && D.v > 4) ses('fren'); D.fren = v; }
export const botAyar = { sapma: 3.1, gec: .3 };
function botOyna() {
  if (!$('bot').checked || D.an !== 'yolda') return; const p = D.polis;
  if (p) { p.bot ??= POLIS.bak - rast(.3, 1.9) + (Math.random() < botAyar.gec ? 1 : 0) * 1.2; if (p.s > p.bot && !p.botOldu) { p.botOldu = true; comel(); } return; }
  const d = D.durak; if (!d || d.gecti || D.kapi > 0) { if (D.fren) bas(false); return; } d.bot ??= (Math.random() + Math.random() + Math.random() - 1.5) * 2 * botAyar.sapma; const e = hata(), dm = D.v * D.v / (2 * FREN);
  if (!D.fren && D.v > 3 && e - dm < d.bot) bas(true); else if (D.fren && D.v < .4 && e > YARI) { bas(false); d.bot = 0; } else if (!D.fren && D.v <= 6 && e - dm < 1) bas(true); else if (e < -YARI && D.fren) bas(false);
}
let sahteY = 0, sahteB = 0, sahteH = 3;
export const sahteAyar = { yorum: 1, begeni: 1, hediye: 1 };
function sahteSohbet(dt) {
  if (!$('sahte').checked) return; const ad = () => sec(ADLAR).replace(/\d+$/, '') + (Math.random() < .45 ? Math.floor(rast(1, 82)) : '');
  if (D.an === 'sonuc' && D.s > 1.5 && (sahteY -= dt * sahteAyar.yorum) <= 0) { sahteY = rast(1.8, 2.6); yorum(ad(), sec(ARKA)); } if (D.an !== 'yolda') return;
  if ((sahteY -= dt * sahteAyar.yorum) <= 0) { sahteY = rast(1.6, 3.6); yorum(ad(), Math.random() < .55 ? sec(['müsait bir yerde', 'müsait bir yerde kaptan', 'inecek var!', 'durakta inecek var', 'sağda ineyim ben']) : sec(LAF)); }
  if ((sahteB -= dt * sahteAyar.begeni) <= 0) { sahteB = rast(.5, 1.6); begeni(ad(), Math.round(rast(5, 30))); }
  if ((sahteH -= dt * sahteAyar.hediye) <= 0) { sahteH = rast(5, 10); const r = Math.random(); hediye(ad(), r < .75 ? 1 : r < .95 ? 30 : 300); }
}

function adim(dt) {
  D.t += dt; D.s += dt; D.vur = D.vur.map(v => Math.max(0, v - dt * .8)); D.sars = Math.max(0, D.sars - dt * 1.8); D.bagir = Math.max(0, D.bagir - dt); D.cezaS += dt; D.arka.s += dt; mikOku(dt); mikrofonBagirma(); sahteSohbet(dt); botOyna();
  sahteCene += ((D.bagir > .2 ? 1 : 0) - sahteCene) * Math.min(1, dt * 14); const v0 = D.v;
  if (D.an === 'kalkis' && D.s >= 2.9) { gec('yolda'); D.v = 15; durakKur(130); }
  if (D.an === 'yolda') yolda(dt);
  if (D.an === 'karar') { D.v = Math.max(D.kazandi ? 8 : 0, D.v - dt * (D.kazandi ? 6 : 7)); if (D.s > 2.3) { gec('sonuc'); D.sefer++; D.arkaS = []; ses(D.kazandi ? 'kazandik' : 'kaybettik'); } }
  if (D.an === 'sonuc') { D.v = D.kazandi ? 12 : .9; if (D.arkaS.length && D.arka.s > 1.5) { D.arka = { ...D.arkaS.shift(), s: 0 }; ses('yaz'); } if (D.s > 13) { D.hat = (D.hat + 1) % HAT.length; turBasla(); } }
  if (D.an === 'kalkis') D.v = 6 + D.s * 3; if (D.an === 'bekle') D.v = 9;
  D.yol += D.v * dt; D.ivme += (kis((D.v - v0) / dt, -16, 10) - D.ivme) * Math.min(1, dt * 7); D.goster += (D.kasa - D.goster) * Math.min(1, dt * 7); if (Math.abs(D.kasa - D.goster) < .6) { D.goster = D.kasa; }
  for (const y of D.yolcu) y.zip = Math.min(1, y.zip + dt * 2.6); if ((D.havaS -= dt) <= 0) D.hava = 'bos'; if (D.sonuc && (D.sonuc.s += dt) > 1.9) D.sonuc = null; if (D.soz && (D.soz.s += dt) > 2.6) D.soz = null;
  if (D.v > .5 && (D.pat -= dt) <= 0) { D.pat = 1 / (5 + D.v * .42); if (D.an !== 'bekle') ses('pat'); }
}
function yolda(dt) {
  D.kalan -= dt; D.gaz = Math.max(0, D.gaz - dt * .075); if (D.comel > 0 && (D.comel -= dt) <= 0) { D.comel = 0; D.comelCd = .8; if (D.polis && !D.polis.temiz && !D.polis.yandi) { soyle(5, 'Dizlerim tutuldu!', '', 2); ses('kalk'); } } D.comelCd = Math.max(0, D.comelCd - dt); paraAdim(dt);
  if (D.kutla > 0) { D.kutla -= dt; if ((D.havaT -= dt) <= 0 && D.kutla > .8) { D.havaT = 1.2; ses('hava'); } }
  if (D.polis) polisAdim(dt);
  else {
    if (D.kapi > 0) { D.kapi -= dt; D.v = 0; if (D.kapi <= 0) { D.kapi = 0; durakKur(rast(92, 118)); } }
    else {
      const h = HIZ * (1 + .5 * D.gaz); if (D.fren) D.v = Math.max(0, D.v - FREN * dt); else D.v += kis(h - D.v, -5 * dt, 9 * dt);
      const d = D.durak; if (d) { const e = hata(); d.s += dt; d.iyi = !d.gecti && Math.abs(e - D.v * D.v / (2 * FREN)) < YARI * .85;
        if (d.gecti) { d.gs += dt; if (d.gs > 1.1) durakKur(rast(80, 104)); } else if (D.v < .5 && Math.abs(e) <= YARI) binis(); else if (e < -YARI) kacir(); else if (D.v < .5 && e < 26 && !D.soz) soyle(3, 'Kaptan, az daha ileri!', D.yolcu[3].ad, 1); }
    }
    const pa = D.polisAn[0]; if (pa && D.kalan <= pa && D.kapi <= 0 && (!D.durak || D.durak.gecti || hata() > 55) && D.v > 11) { D.polisAn.shift(); D.durak = null; D.fren = false; D.polis = { s: 0, v0: D.v, yer: D.yol + REF + D.v * POLIS.dur / 2 }; ses('siren'); soyle(1, 'Eyvah, çevirme var!', D.yolcu[1].ad, 2); D.kutla = 0; }
  }
  if ((D.sozCd -= dt) <= 0) { D.sozCd = rast(5, 8); if (!D.soz && !D.polis) { if (Math.random() < .3) { soyle(KOYUN, 'Meee!'); ses('mee'); } else soyle(Math.floor(Math.random() * KOYUN), sec(LAF)); } }
  if (D.kalan < D.tik - 1 && D.kalan > 0) { D.tik = Math.ceil(D.kalan); ses('tik'); }
  if (D.kalan <= 0) { D.kalan = 0; for (const p of D.paralar) if (!p.vardi) kasaya(p.n); for (const p of D.kuyruk) kasaya(p.n); D.paralar = []; D.kuyruk = []; D.kazandi = D.kasa >= HAT[D.hat].hedef; D.rekor = Math.max(D.rekor, D.kasa); D.soz = null; D.sonuc = null; D.polis = null; D.comel = 0; D.fren = false; D.durak = null; his(D.kazandi ? 'mutlu' : 'saskin', 9); D.kutla = 0; ses(D.kazandi ? 'kazandik' : 'tekle'); gec('karar'); }
}

// --- Çizim ---
const HEDIYE = [['gul', '1 jeton', 'Ücret uzat'], ['donut', '20+ jeton', 'Herkes benden'], ['corgi', '200+ jeton', 'Dolmuşu kapat']];
const yay = s => { const k = kis(s * 3.2); return 1 + Math.sin(k * Math.PI) * .22 * (1 - k) - Math.pow(1 - k, 3); }, adi = a => D.gizliAd ? 'izleyici' : a;
function ciz(dt = 0) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1080, 1920); const yol = D.an === 'yolda', H = HAT[D.hat].hedef;
  Z.ciz(D, dt, { oran: kis(D.goster / H, 0, 1.15), cene: yuz.acik ? yuz.cene : sahteCene, POLIS });
  if (D.an === 'sonuc') return sonuc(); if (D.an === 'kalkis') { baslik(HAT[D.hat].ad, 540, 300, 122, { ust: K.altin, buyu: yay(D.s) }); etiket(`Mazot parası ${tl(H)}`, 540, 420, 54, { aci: -.015, buyu: yay(D.s - .25) }); etiket('90 saniyede çıkar', 540, 506, 42, { zemin: K.altin, aci: .012, buyu: yay(D.s - .45) }); return; }
  if (yol) { for (const i of inecekler()) { const p = Z.yolcuYer(i); if (p) etiket(`${adi(D.yolcu[i].ad)} inecek`, kis(p.x, 150, 930), kis(p.y, 330, 640), 28, { zemin: K.altin, en: 240, aci: (i % 2 ? 1 : -1) * .03 }); }
    durakYazi(); paraYazi(); }
  konusma(); ust(H); if (!yol) return; ortaYazi(); if (D.polis && D.polis.s < POLIS.gec) polisYazi(); else ipucu();
  dugme(40, 'MÜSAİT BİR YERDE yaz', 'ilk durakta inersin', K.kir, inecekler().length / 5, 'balon'); dugme(548, 'BEĞEN', 'gaza bas', K.mavi, D.gaz, 'kalp'); hediyeSeridi(Z.ik, HEDIYE, 40, 1416, 1000, { vur: D.vur });
}
function durakYazi() { const d = D.durak; if (!d || d.gecti || D.kapi > 0 || D.sonuc || D.kutla > 4) return; const p = Z.durakYer(), n = inecekler().length, m = Math.max(0, Math.round(hata())); if (!p || m > 92) return; etiket(n ? `${n} inecek, ${d.kisi} binecek` : `${d.kisi} yolcu`, kis(p.x, 420, 840), kis(p.y, 830, 1000), ara(42, 30, m / 92), { zemin: d.iyi ? K.yesil : K.altin, renk: d.iyi ? '#fff' : K.mur, aci: .02 }); }
function paraYazi() { for (const p of D.paralar) { if (p.pat !== undefined) { const a = kis(1.4 - p.pat * 1.2); g.globalAlpha = a; baslik(`+${p.n}`, 900, 1130 - p.pat * 70, 76, { ust: K.altin, buyu: yay(p.pat + .1) }); g.globalAlpha = 1; } else if (p.ek) etiket(`${adi(p.ad)} ${p.n} TL`, kis(p.ek.x, 170, 910), p.ek.y, 32, { zemin: ['', K.krem, K.altin, K.kir][p.k], renk: p.k === 3 ? '#fff' : K.mur, en: 280, aci: -.02 }); } }
function konusma() { // aynanın altından yukarıyı gösteren kâğıt
  const s = D.soz; if (!s) return; const p = Z.yolcuYer(s.i, true), a = kis(Math.min(s.s * 9, (2.6 - s.s) * 5)); g.font = '700 36px Rubik'; const ad = s.ad ? `@${adi(s.ad)}` : '', w = Math.min(560, Math.max(g.measureText(s.metin).width, ad ? g.measureText(ad).width * .75 : 0)) + 52, h = ad ? 104 : 66, u = kis(p?.x ?? 540, 90, 990), x = kis(u - w / 2, 24, 1056 - w), y = 676 + (1 - a) * 14; g.save(); g.globalAlpha = a; g.fillStyle = K.krem; g.beginPath(); g.moveTo(kis(u, x + 40, x + w - 40) - 24, y + 8); g.lineTo(u, y - 30); g.lineTo(kis(u, x + 40, x + w - 40) + 24, y + 8); g.fill(); kagit(x, y, w, h, K.krem, { aci: -.008 }); yazi(s.metin, x + w / 2, y + 36, 36, K.mur, { f: 'Rubik', en: w - 40 }); if (ad) yazi(ad, x + w / 2, y + 78, 27, K.mavi, { f: 'Rubik', en: w - 40 }); g.restore();
}
function ust(H) {
  if (D.an === 'bekle') { baslik('Şunu Uzatır mısın?', 540, 205, 104, { ust: K.altin, en: 1000 }); return; }
  if (D.an === 'karar') { baslik(D.kazandi ? 'Mazot çıktı!' : 'Mazot bitti!', 540, 225, 138, { ust: D.kazandi ? K.altin : '#ff6a4d', alt: D.kazandi ? '#8c1f16' : K.mur, buyu: 1 + 1.4 * Math.pow(1 - kis(D.s * 4), 2) }); return; }
  const f = Math.abs(D.kasa - D.goster), tam = D.kasa >= H, sn = Math.ceil(D.kalan), acil = D.kalan < 10; baslik(tl(D.goster), 60, 196, 118, { sol: true, ust: f > 1 ? D.artis > 0 ? K.altin : '#ff6a4d' : '#fff', alt: tam ? '#2f6a16' : '#8c1f16', buyu: 1, en: 620 });
  const x = 60, y = 258, w = 640; kagit(x, y, w, 40, K.mur, { golge: 6 }); g.fillStyle = tam ? '#6fbf35' : K.altin; g.fillRect(x + 6, y + 6, (w - 12) * kis(D.goster / H), 28); yazi(tam ? 'Mazot parası çıktı, üstü kâr' : `Mazot parası ${tl(H)}`, x + w / 2, y + 21, 27, '#fff', { f: 'Rubik', cizgi: K.mur, kal: 7, en: w - 30 });
  baslik(String(sn), 890, 218, 140, { ust: acil ? '#ff5340' : '#fff', alt: acil ? '#5c0d0a' : K.gece, buyu: acil ? 1 + .16 * (D.kalan % 1) : 1 });
}
function ortaYazi() {
  const r = D.sonuc; if (r) { const a = kis((1.9 - r.s) * 5); g.globalAlpha = a; const iyi = r.renk === K.altin; baslik(r.metin, iyi ? 505 : 620, 860, 92, { ust: r.renk, alt: r.renk === K.altin ? '#8c1f16' : K.mur, buyu: yay(r.s + .06), aci: -.02, en: iyi ? 470 : 760 }); etiket(r.alt, iyi ? 505 : 620, 944, 50, { zemin: r.renk === K.altin ? K.krem : K.kir, renk: r.renk === K.altin ? K.mur : '#fff', aci: .015 }); g.globalAlpha = 1; return; }
  if (D.kutla > 4) { const s = 6.5 - D.kutla; baslik(`@${adi(D.kutlaAd)}`, 560, 870, 92, { ust: '#fff', alt: K.gece, buyu: yay(s), en: 760 }); baslik('dolmuşu kapattı!', 560, 962, 84, { ust: K.altin, buyu: yay(s - .15), en: 760 }); }
}
function polisYazi() {
  const p = D.polis, n = (POLIS.bak - p.s) / .8; if (D.bagir > 0) { baslik('ÇÖMELİN!', 560, 870, 150, { ust: K.altin, alt: '#b3140f', aci: -.06, buyu: yay(1.1 - D.bagir), en: 860 }); return; } if (p.yandi) return;
  if (D.comel > 0) { etiket('Çaktırma...', 430, 1040, 50, { zemin: K.mur, renk: '#fff' }); return; }
  if (n > 3) { baslik('Çevirme var!', 560, 850, 112, { ust: '#ff6a4d', alt: K.gece, buyu: 1 + .04 * Math.sin(D.t * 14), en: 820 }); etiket(`${AYAKTA} kişi ayakta, saklanmaları lazım`, 560, 940, 38, { en: 760 }); } else if (n > 0) baslik(String(Math.ceil(n)), 330, 880, 190, { ust: '#ff6a4d', alt: K.gece, buyu: 1 + .35 * (n % 1) });
  etiket($('bot').checked || mik.acik ? '“ÇÖMELİN!” diye bağır' : 'Bas: “ÇÖMELİN!”', 430, 1040, 48, { zemin: K.kir, renk: '#fff', aci: -.02, buyu: 1 + .05 * Math.sin(D.t * 12) });
}
function ipucu() { const d = D.durak; if (!d || D.sonuc || D.kapi > 0 || d.gecti || D.kutla > 4) return; const e = hata(); if (e > 50 && D.kalan > SURE - 9) etiket('Sarı kutuda dur, yolcu al', 560, 1030, 46, { aci: -.012 }); else if (d.no < 2 && d.iyi && !D.fren) baslik('BAS!', 560, 1000, 130, { ust: '#b8f06a', alt: '#2f6a16', buyu: 1.08 }); else if (D.fren && d.iyi) etiket('Basılı tut!', 560, 1030, 50, { zemin: K.yesil, renk: '#fff' }); }
function dugme(x, buyuk, kucuk, renk, dolu, ik) {
  const y = 1300, w = 492, h = 96; kagit(x, y, w, h, K.mur); g.save(); g.beginPath(); g.rect(x + 6, y + 6, w - 12, h - 12); g.clip(); g.fillStyle = renk; g.globalAlpha = .55; g.fillRect(x, y, w, h); g.globalAlpha = 1; g.fillRect(x, y, w * kis(dolu, .04), h); g.fillStyle = 'rgba(255,255,255,.14)'; for (let i = -2; i < 14; i++) { g.save(); g.translate(x + i * 44 + (D.t * 22 % 44), y); g.transform(1, 0, -.6, 1, 0, 0); g.fillRect(0, 0, 18, h); g.restore(); } g.restore();
  g.drawImage(Z.ik[ik], x + 2, y - 6, 106, 106); yazi(buyuk, x + 112, y + 36, 46, '#fff', { f: 'Rubik', al: 'left', cizgi: K.mur, kal: 9, en: 366 }); yazi(kucuk, x + 112, y + 74, 30, '#fff', { f: 'Rubik', al: 'left', cizgi: K.mur, kal: 7, en: 360 });
}
function sonuc() {
  const w = D.kazandi, s = D.s, L = D.liste?.s === D.sefer ? D.liste.l : (D.liste = { s: D.sefer, l: [...D.uzatan].sort((a, b) => b[1] - a[1]).slice(0, 3) }).l; baslik(w ? 'Mazot çıktı!' : 'İtin hadi, mazot bitti!', 540, 225, w ? 134 : 104, { ust: w ? K.altin : '#ff6a4d', alt: w ? '#8c1f16' : K.mur, buyu: yay(s) });
  if (s > .5) { const h = 108 + (L.length ? 106 : 44); g.save(); g.translate(540, 306 + h / 2); g.scale(yay(s - .5), yay(s - .5)); kagit(-400, -h / 2, 800, h, '#fffaf0', { aci: -.01, golge: 18 }); yazi('Hasılat', -360, -h / 2 + 56, 50, K.mur, { al: 'left' }); yazi(tl(D.kasa), 360, -h / 2 + 58, 76, w ? K.mavi : K.kir, { al: 'right', en: 420 });
    yazi(L.length ? 'En çok uzatanlar' : `Mazot ${tl(HAT[D.hat].hedef)}`, -360, -h / 2 + 122, 34, '#a0522d', { f: 'Rubik', al: 'left' }); yazi(`Rekor ${tl(D.rekor)}`, 360, -h / 2 + 122, 34, '#a0522d', { f: 'Rubik', al: 'right' }); if (L.length) yazi(L.map(([a], i) => `${i + 1}. ${adi(a)}`).join('    '), 0, -h / 2 + 174, 42, K.mavi, { f: 'Rubik', en: 740 }); g.restore(); }
  if (s > 1.2) { etiket('Arka yazıyı sen yaz', 540, 1520, 60, { zemin: K.kir, renk: '#fff', aci: -.012, buyu: yay(s - 1.2) * (1 + .02 * Math.sin(D.t * 6)) }); if (D.arka.ad) etiket(`@${adi(D.arka.ad)} yazdı`, 540, 1068, 38, { zemin: K.altin, aci: .01 }); }
}

const canli = panelKur({
  baslik: 'Şunu Uzatır mısın?', baslaYazi: 'Kontağı çevir', ipucu: 'müsait bir yerde', mikrofon: true,
  nasil: 'Mazot parasını çıkar. Durağa gelince boşluk tuşunu basılı tut, sarı kutuda dur. Çevirmede “Çömelin!” diye bağır ya da boşluğa bas.',
  basla() { yeni(); turBasla(); }, sil() { D.soz = null; D.gizliAd = true; D.arkaS = []; D.arka = { ad: '', yazi: ARKA[0], s: 0 }; }, canli: { yorum, begeni, hediye },
  dugmeler: [['Hızlı geçiş', [['Çevirme çıkar', () => { if (D.an === 'yolda' && !D.polis) D.polisAn.unshift(D.kalan); }], ['Sonraki hat', () => { D.hat = (D.hat + 1) % HAT.length; turBasla(); }]]]],
});
basmaKur(tuval, bas);
let once = 0;
function dongu(z) { const dt = Math.min(.05, Math.max(.001, (z - once) / 1000)); once = z; yuzOku(z); adim(dt); ciz(dt); requestAnimationFrame(dongu); }
export const oyun = { Z, get D() { return D; }, adim, ciz, yorum, begeni, hediye, gec, turBasla, yeni, bas, comel, sahteAyar, botAyar, HAT, mik, yuz }; window.canli = canli;
Z.hazirla(); window.oyun = oyun; requestAnimationFrame(z => { once = z; dongu(z); });
