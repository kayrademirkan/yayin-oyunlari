import { yuz, yuzOku } from '../ortak/yuz.js';
import { kirli, duz, kademe } from '../ortak/canli.js';
import { $, panelKur, basmaKur } from '../ortak/panel.js';
import { ses } from './ses.js';
import * as C from '../ortak/cizim.js';
import { K, kagit, etiket, baslik, hediyeSeridi, soz } from '../ortak/kagit.js';
import { kur } from './sahne3.js';
const { R, kis, ara, yazi, TAU } = C;
const tuval = $('c'), g = tuval.getContext('2d'); C.baglam(g);
const c3 = $('c3'), Z = kur(c3);
const rast = (a, b) => a + Math.random() * (b - a), sec = d => d[Math.floor(Math.random() * d.length)];

const YEMEKLER = [
  { ad: 'baklava', neyi: 'Son baklavayı', soru: 'Ev sahibi “al al” dedi ama gözü tabaktaydı.', },
  { ad: 'sarma', neyi: 'Son sarmayı', soru: 'Sarmayı saran kaynana daha bir tane bile yememişti.' },
  { ad: 'kofte', neyi: 'Son içli köfteyi', soru: 'Kimse almadı, soğuyup çöpe gidecekti.' },
];
const KIM = [ // bos3: boş zamanda baktığı yer
  { ad: 'kaynana', x: 200, bx: -1, bos3: [-1.9, .5, 3] }, { ad: 'eniste', x: 900, bx: 2, bos3: [5, 3, 5] },
  { ad: 'hala', x: 120, bx: -2, bos3: [2.5, 1.9, 1] }, { ad: 'yegen', x: 980, bx: 2, bos3: [-2.2, 2.2, 3] },
];
const LAF = ['maaşın kaç oldu senin', 'evlilik ne zaman', 'komşunun oğlu doktor oldu', 'sen kilo mu aldın', 'biz senin yaşındayken çalışıyorduk', 'yok yok sen ye biz tokuz', 'bu çocuk niye terliyor', 'aç mı bıraktılar seni', 'elin niye masada senin', 'tabakta bir tane vardı sanki', 'üniversite bitti mi hâlâ', 'kiracı mısın ev mi aldın'];
const ADLAR = ['zeyno', 'kaptan61', 'mervem', 'baran', 'selinay', 'uykusuz', 'cemo', 'ece', 'yigit06', 'naz', 'tarık', 'busra', 'okan', 'dilo', 'ipek', 'ferdi'];

let D; // oyun durumu
function yeni() {
  D = { an: 'bekle', s: 0, t: D?.t ?? 0, tur: 0, itibar: 3, ilerle: 0, sure: 60, suphe: 0, cek: 0, halat: 0, olay: null, sozler: [], laflar: [], oy: [0, 0], kare: null, son: null, sars: 0, kazanc: 0, durakBot: 0, yemekte: 0, hak: {}, aktif: [],
    kisi: KIM.map(k => ({ ...k, bak: 0, sez: 0, mod: 'bos', k: 0, kirp: rast(1, 5) })), sira: 2.4, vur: [0, 0, 0], kolonya: 0, foto: 0, kalp: 0, oyVur: 0, boncuk: Z.B.map((_, i) => ({ a: 0, ist: 0, kal: 0, ad: '' })) };
}
yeni();
const gec = an => { D.an = an; D.s = 0; };
function turBasla() { D.hak = {}; D.ilerle = 0; D.sure = 60; D.suphe = 0; D.olay = null; D.halat = 0; D.sira = 2.2; D.yemekte = 0; D.kisi.forEach(k => { k.mod = 'bos'; k.k = 0; }); gec('giris'); }

// --- Sohbet ---
export function yorum(ad, metin) {
  const m = duz(metin); if (!m || kirli(m)) return;
  ad = ad.slice(0, 14); D.aktif = [ad, ...D.aktif.filter(a => a !== ad)].slice(0, 12); // son yazanlar bakışlara adını verir
  if (D.an === 'oylama') { if (/ay[ıi]p/.test(m)) { D.oy[0]++; return; } if (/hakk/.test(m)) { D.oy[1]++; return; } }
  const ayip = /ay[ıi]p/.test(m), masal = /ma[sş]allah/.test(m);
  const b = sec(D.boncuk.filter(b => b.kal <= 0).length ? D.boncuk.filter(b => b.kal <= 0) : D.boncuk);
  b.ad = ad; b.kal = 3.5; b.ist = masal ? .02 : 1;
  if (ayip || masal) { if (D.an === 'oyna' && !D.olay) { D.halat = kis(D.halat + (ayip ? -.075 : .075), -1, 1); D.oyVur = ayip ? -1 : 1; if (D.halat <= -1) olay('elalem', ad); if (D.halat >= 1) olay(sec(['elektrik', 'gol']), ad); } }
  else { D.laflar.push({ ad, metin: metin.trim() }); if (D.laflar.length > 4) D.laflar.shift(); D.son = { ad, metin: metin.trim() }; }
}
const OLAY = { elektrik: ['Elektrikler gitti', 3.6], gol: ['Gooool!', 3.8], elalem: ['El âlem bakıyor', 3.2], soru: ['Akraba sorusu', 4.2] };
export function olay(ad, kim) {
  if (D.an !== 'oyna' || D.olay) return;
  D.olay = { ad, kim, s: 0, kal: OLAY[ad][1] }; D.halat = 0; ses(ad);
  D.kisi.forEach(k => { k.mod = 'bos'; k.k = 0; });
  if (ad === 'soru') { const l = { ad: kim, metin: sec(LAF) + '?' }; D.son = l; soyle(l, sec(D.kisi)); }
}
// Beğeni sofrayı uzatır (çay tazelenir). Hediye atan sofraya ikram getirir; küçük, orta ve büyük ikramın etkisi farklıdır.
export function begeni(ad, n) { Z.kalpSac(Math.ceil(n / 12)); D.kalp = 1; if (D.an !== 'oyna') return; D.cayi = (D.cayi ?? 0) + n; while (D.cayi >= 150) { D.cayi -= 150; D.sure = Math.min(75, D.sure + 6); D.ikram = { ad, ne: 'çayları tazeledi', s: 0 }; ses('ikram'); } }
export function hediye(ad, jeton) {
  D.vur[kademe(jeton) - 1] = 1;
  // Bir kişinin hediyesi turu tek başına çevirmesin: kişi başı tur içinde iki etki, sonrası teşekkür.
  const say = D.hak[ad] = (D.hak[ad] ?? 0) + 1, k = kademe(jeton); ses('ikram');
  if (say > 2) { D.ikram = { ad, s: 0, ne: 'eline sağlık' }; return; }
  D.ikram = { ad, s: 0, ne: ['', 'kolonya tuttu', 'lafa tuttu, sofra oyalandı', 'elektriği kesti'][k] };
  if (D.an !== 'oyna') return;
  if (k === 1) { D.kolonya = 2.4; D.suphe = Math.max(0, D.suphe - .35); D.kisi.forEach(x => { x.mod = 'bos'; }); D.sira = Math.max(D.sira, 2); }
  else if (k === 2) { D.sure = Math.min(75, D.sure + 8); D.olay = null; olay('gol', ad); }
  else { D.itibar = Math.min(3, D.itibar + 1); D.olay = null; olay('elektrik', ad); }
}
function soyle(l, k) { D.sozler = D.sozler.filter(s => s.k !== k); D.sozler.push({ ...l, k, s: 0, komik: Math.random() < .22 }); }

// --- Yayıncının eli ve yüzü ---
let basili = false, sahte = { cene: 0, gulme: 0 };
const bot = () => $('bot').checked, F = () => yuz.acik ? { cene: yuz.cene, gulme: yuz.gulme } : sahte;
const gulEsik = () => ara(.75, .25, $('hassas').value / 100);
function botOyna(dt) {
  if (!bot()) { sahte.gulme = Math.max(0, sahte.gulme - dt); if (!yuz.acik) sahte.cene = D.an === 'agiz' && basili ? .8 : 0; return; }
  const tehlike = D.kisi.some(k => k.mod !== 'bos') || (D.olay && ['elalem', 'soru'].includes(D.olay.ad));
  if (tehlike && !D.bt) { D.bt = true; D.bg = Math.random() < .12 ? rast(.95, 1.4) : rast(.2, .6); } if (!tehlike) D.bt = false;
  D.bg = (D.bg ?? 0) - dt; basili = D.an === 'oyna' && (tehlike ? D.bg > 0 : D.bg < -.25);
  const gul = D.an === 'oyna' && D.sozler.some(s => s.komik && s.s > .6 && s.s < 1.9);
  sahte.gulme += ((gul ? .8 : 0) - sahte.gulme) * dt * 5; sahte.cene += ((D.an === 'agiz' && !tehlike && D.s > 1.2 ? .9 : 0) - sahte.cene) * dt * 9;
}
const mola = document.createElement('canvas'); mola.width = 360; mola.height = 420;
function fotograf() { D.foto = 1; }
function fotoCek() { // aynadaki yüzü al, gazete baskısına çevir
  D.foto = 0; const m = mola.getContext('2d', { willReadFrequently: true }), q = Z.yuzKirp(), o = c3.width / 1080; m.drawImage(c3, q.x * o, q.y * o, q.w * o, q.h * o, 0, 0, 360, 420);
  const im = m.getImageData(0, 0, 360, 420), d = im.data, P = []; for (let i = 0; i < d.length; i += 404) P.push(d[i] * .4 + d[i + 1] * .5 + d[i + 2] * .1); P.sort((a, b) => a - b); const enc = Math.max(40, P[P.length * .93 | 0]); m.fillStyle = '#e9dcbd'; m.fillRect(0, 0, 360, 420); m.fillStyle = '#241612';
  for (let y = 3; y < 420; y += 6) for (let x = (y % 12 ? 3 : 6); x < 360; x += 6) { const i = (y * 360 + x) * 4, k = 1 - Math.min(1, ((d[i] * .4 + d[i + 1] * .5 + d[i + 2] * .1) / enc) ** .8); m.beginPath(); m.arc(x, y, 4.3 * Math.sqrt(kis(k * 1.05)), 0, TAU); m.fill(); }
}
function yakalandi(neden, kim) { D.gorenIzleyici = D.olay?.kim ?? D.kisi.find(k => k.mod === 'bak')?.goren; D.neden = neden; D.yakalayan = kim; D.itibar--; D.sars = 1; D.cek = 1; Z.S.D.sars = 1; ses('yakalandi'); D.cekilsin = true; gec('ayip'); }

// Gerilim yönetmeni: sonuç belirsiz kaldıkça izlenir. Kürşat öne geçtikçe bakışlar sıklaşır.
const baski = () => kis(.5 + D.tur * .14 + D.ilerle * .28 + (D.itibar - 2) * .16 - (1 - D.sure / 60) * .2 + (D.an === 'agiz' ? .1 : 0), .1, 1);
function bakislar(dt) {
  D.sira -= dt;
  if (D.sira <= 0 && !D.olay && D.kisi.every(k => k.mod === 'bos')) {
    const k = sec(D.kisi); k.mod = 'sez'; k.k = rast(.55, .8); k.bos = Math.random() < [.2, .42, .3][D.tur]; k.goren = D.aktif.length ? sec(D.aktif) : null; ses('sezdi');
    if (D.tur === 2 && Math.random() < .4) { const j = sec(D.kisi.filter(x => x !== k)); j.mod = 'sez'; j.k = k.k + rast(.5, 1.1); j.bos = k.bos; j.goren = k.goren; }
    if (D.laflar.length && Math.random() < .75) soyle(D.laflar.shift(), k);
  }
  for (const k of D.kisi) if (k.mod !== 'bos') {
    k.k -= dt;
    if (k.k <= 0) { if (k.mod === 'sez' && !k.bos) { k.mod = 'bak'; k.k = rast(1.1, 2.2); k.taze = .28; ses('bakti'); } else { k.mod = 'bos'; D.sira = ara(3.3, 1.1, baski()) * rast(.75, 1.25); } }
    if (k.mod === 'bak') k.taze -= dt;
  }
}
function izlenen() {
  if (D.olay) { if (D.olay.ad === 'elalem' || D.olay.ad === 'soru') return D.olay.s > .75 ? (D.olay.ad === 'soru' ? 'Bütün sofra' : 'El âlem') : null; return null; }
  const k = D.kisi.find(k => k.mod === 'bak' && k.taze <= 0); return k ? { kaynana: 'Kaynana', eniste: 'Enişte', hala: 'Hala', yegen: 'Yeğen' }[k.ad] : null;
}

let ritim = 0, vurus = 0, sahteSay = 0;
function adim(dt) {
  D.t += dt; D.s += dt; D.kolonya = Math.max(0, D.kolonya - dt); D.kalp = Math.max(0, D.kalp - dt * 3); D.oyVur *= 1 - Math.min(1, dt * 5); D.vur = D.vur.map(v => Math.max(0, v - dt * .8)); D.sars = Math.max(0, D.sars - dt * 1.6); botOyna(dt);
  const f = F();
  if ($('sahte').checked && D.an !== 'bekle') { sahteSay -= dt; if (sahteSay <= 0) { sahteSay = rast(.18, .6); yorum(sec(ADLAR), D.an === 'oylama' ? sec(['ayıp', 'hakkı']) : Math.random() < .2 ? sec(LAF) : Math.random() < .5 + D.halat * .12 ? 'ayıp' : 'maşallah'); } }
  if (D.an === 'giris' && D.s > 2.4) gec('oyna');
  if (D.an === 'oyna' || D.an === 'agiz') {
    if (D.olay) { D.olay.s += dt; if (D.olay.s > D.olay.kal) { D.olay = null; D.sira = rast(1, 2); } } else bakislar(dt);
    const goren = izlenen();
    if (D.an === 'oyna') {
      D.sure -= dt;
      if (basili) { D.ilerle += dt / 11 * (D.ilerle > .8 ? .5 : 1) * (D.olay?.ad === 'elektrik' ? 1.8 : 1); if (goren) return yakalandi('el', goren); }
      if (D.sure <= 0) return yakalandi('sure', 'Kaynana');
      if (D.ilerle >= 1) { D.ilerle = 1; ses('kapti'); D.sira = 1.2; gec('agiz'); }
    } else {
      D.yemekte = kis(D.yemekte + dt * 1.3);
      if (D.yemekte >= 1 && f.cene > .45) { if (goren) return yakalandi('agiz', goren); D.kazanc++; ses('yedi'); Z.kirintiSac(); fotograf(); return gec('yedi'); }
      if (D.s > 14) return yakalandi('dondu', 'Hala');
    }
    const kotu = f.gulme > gulEsik() || (D.an === 'oyna' && f.cene > .5);
    D.suphe = kis(D.suphe + dt * (goren ? (kotu ? .85 : D.ilerle * .08) : -.3));
    if (D.suphe >= 1) return yakalandi('gulme', goren);
    ritim -= dt; if (ritim <= 0) { const h = D.an === 'agiz' ? 1 : D.ilerle; ritim = ara(.5, .19, h); ses([1, 0, 0, 1, 0, 0, 1, 0][vurus++ % 8] ? 'dum' : 'tek'); }
  }
  if (D.an === 'ayip') {
    if (D.cekilsin && D.s > .35) { D.cekilsin = false; fotograf(); }
    if (D.s > 1.1) { D.ilerle = Math.max(0, D.ilerle - dt * 1.2); D.yemekte = 0; }
    if (D.s > 2.8) { if (D.itibar <= 0) { ses('gazete'); gec('gazete'); } else { D.suphe = 0; D.sure = Math.max(D.sure, 25); D.sira = 1.8; D.olay = null; D.kisi.forEach(k => k.mod = 'bos'); gec('oyna'); } }
  }
  if (D.an === 'yedi' && D.s > 2.6) { D.oy = [0, 0]; gec('oylama'); }
  if (D.an === 'oylama' && D.s > 11) { D.tur++; if (D.tur >= YEMEKLER.length) { D.tur--; ses('gazete'); gec('gazete'); } else turBasla(); }
  if (D.an === 'gazete' && D.s > 10) { yeni(); turBasla(); }
  const gecis = Math.min(1, dt * 11), hepsi = D.an === 'ayip' || (D.olay && ['elalem', 'soru'].includes(D.olay.ad));
  for (const k of D.kisi) { k.bak += ((hepsi || k.mod === 'bak' ? 1 : 0) - k.bak) * gecis; k.sez += ((k.mod === 'sez' ? 1 : 0) - k.sez) * gecis; k.kirp -= dt; if (k.kirp < -.12) k.kirp = rast(2, 6); }
  for (const b of D.boncuk) { b.kal -= dt; if (b.kal <= 0) { b.ad = ''; b.ist = 0; } b.a += ((hepsi ? 1 : b.ist) - b.a) * gecis; }
  if (D.ikram && (D.ikram.s += dt) > 3) D.ikram = null;
  D.sozler.forEach(s => s.s += dt); D.sozler = D.sozler.filter(s => s.s < 3.4);
}

function ciz(dt = 0) {
  const t = D.t, Y = YEMEKLER[D.tur], f = F(), oynar = D.an === 'oyna' || D.an === 'agiz' || D.an === 'giris'; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1080, 1920);
  Z.ciz(D, dt, { yemek: Y.ad, kizar: D.suphe, kolonya: D.kolonya, cene: f.cene, gulme: f.gulme }); if (D.foto) fotoCek();
  if (D.an === 'gazete') return gazete(Y);
  const o0 = D.olay || D.an === 'oylama' || D.an === 'ayip';
  // boncuğun altında onu açan izleyicinin adı
  D.boncuk.forEach((b, i) => { if (b.ad && b.kal > .4 && b.a > .3 && !o0) { const p = Z.ekran(C3v.set(Z.B[i].x, Z.B[i].y - .87, -5.1)); if (p.x > 60 && p.x < 1020 && (p.y > 280 || Math.abs(p.x - 540) < 260)) etiket(b.ad, p.x, p.y, 21, { aci: (i % 3 - 1) * .05, en: 150 }); } });
  for (const s of D.sozler) { const p = Z.kisiYer(s.k.ad), sol = s.k.x < 540, a = kis(Math.min(s.s * 8, (3.4 - s.s) * 4)); soz(s.metin, s.ad, sol ? 24 : 1056, Math.max(560, p.y - 10), { sol, alfa: a, uc: kis(p.x, 90, 990) }); }
  // başlık
  const o = D.olay, hata = D.an === 'ayip', B = hata ? null : o ? OLAY[o.ad][0] : D.an === 'agiz' ? (D.yemekte < 1 ? 'Aldı! Aldı!' : 'Ağzını aç!') : D.an === 'yedi' ? 'Yedi!' : D.an === 'oylama' ? null : D.an === 'bekle' ? 'El Âlem Ne Der?' : null;
  if (B) { baslik(B, 540, 215, 118, { ust: K.altin, buyu: 1 + .03 * Math.sin(t * 9) }); if (o?.kim) etiket(`@${o.kim} yüzünden`, 540, 312, 38, { aci: -.015 }); }
  else if (D.an === 'giris') { baslik(Y.neyi, 540, 215, 112, { buyu: ara(1.6, 1, kis(D.s * 4)) }); etiket('kimseye çaktırmadan al', 540, 318, 46, { zemin: K.altin, aci: -.018 }); }
  if (oynar) {
    const bak = D.kisi.find(k => k.mod === 'bak'), sez = D.kisi.find(k => k.mod === 'sez');
    if (bak && !o) { const p = Z.kisiYer(bak.ad), sol = p.x < 540; baslik('BAKIYOR!', kis(p.x, 300, 760), 985, 100, { ust: '#fff', alt: '#d3201a', aci: sol ? -.07 : .07, buyu: 1 + .08 * Math.sin(t * 22) }); } else if (sez && !o) { const p = Z.kisiYer(sez.ad); baslik('?', kis(p.x, 90, 990), p.y - 30, 130, { ust: K.altin, alt: K.mur, aci: Math.sin(t * 14) * .14 }); }
    // kalan mesafe: ekranın tek dev sayısı
    if (D.an !== 'agiz') { const cm = Math.max(1, Math.ceil((1 - D.ilerle) * 40)), son = cm < 9; baslik(`${cm} cm`, 222, 1222, son ? 118 + Math.sin(t * 16) * 5 : 108, { ust: son ? '#ff5340' : '#fff', alt: son ? '#5c0d0a' : K.gece }); }
    if (D.an !== 'agiz') { halat(); alt(); }
  }
  if (D.an === 'giris') etiket(['Baktıklarında kıpırdama', 'Bakacakmış gibi yapıyorlar', 'Artık ikisi birden bakıyor'][D.tur], 540, 1010, 54, { zemin: K.mavi, renk: '#fff', aci: -.02, buyu: ara(1.5, 1, kis(D.s * 5)) });
  if (hata) { const z = 1 + 2.4 * Math.pow(1 - kis(D.s * 5), 2); baslik('AYIP!', 540, 1240, 320, { ust: '#ff3b2a', alt: '#fff4de', kal: .05, aci: -.09, buyu: z });
    const N = { el: `${D.yakalayan} elini gördü`, gulme: `${D.yakalayan} güldüğünü gördü`, agiz: `${D.yakalayan} tam lokmada yakaladı`, sure: 'Kaynana sofrayı kaldırdı', dondu: 'Lokma elinde dondu kaldı' }[D.neden]; baslik(N, 540, 200, 84); if (D.gorenIzleyici && D.neden !== 'sure' && D.neden !== 'dondu') etiket(`Gören göz: @${D.gorenIzleyici}`, 540, 296, 40, { zemin: K.altin, aci: .015 }); }
  if (D.an === 'oylama') oylama(Y);
  if (D.an === 'bekle') { etiket('Son dilimi kimseye çaktırmadan al', 540, 318, 46, { aci: -.012 }); hediyeSeridi(Z.ik, HEDIYE, 40, 1408, 1000); }
}
const C3v = Z.T.clone(), HEDIYE = [['gul', '1 jeton', 'Kolonya tut'], ['donut', '20+ jeton', 'Gol attır'], ['corgi', '200+ jeton', 'Işığı kes']];
function halat() { // iki kelime çekişir: yorum yazan tarafını çeker
  const x = 60, w = 960, y = 1306, h = 76, m = x + w / 2 + D.halat * w / 2, v = D.oyVur; kagit(x - 6, y - 6, w + 12, h + 12, K.mur); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = K.yesil; g.fillRect(x, y, w, h); g.fillStyle = K.kir; g.fillRect(m, y, x + w - m, h); g.fillStyle = 'rgba(255,255,255,.14)'; for (let i = -2; i < 26; i++) { g.save(); g.translate(x + i * 44 + (D.t * 22 % 44), y); g.transform(1, 0, -.6, 1, 0, 0); g.fillRect(0, 0, 18, h); g.restore(); } g.restore();
  yazi('MAŞALLAH yaz, dağıt', x + 24, y + 39, 34 + Math.max(0, v) * 9, '#fff', { f: 'Rubik', al: 'left', cizgi: '#2c4a12', kal: 8 }); yazi('AYIP yaz, baktır', x + w - 24, y + 39, 34 + Math.max(0, -v) * 9, '#fff', { f: 'Rubik', al: 'right', cizgi: '#6d0f0b', kal: 8 }); kagit(m - 13, y - 16, 26, h + 32, K.altin, { aci: D.halat * .1 + v * .08 });
}
function alt() {
  hediyeSeridi(Z.ik, HEDIYE, 40, 1408, 1000, { vur: D.vur });
  const u = 226, az = D.sure < 11; if (!D.olay && D.an !== 'giris') { etiket(`${Math.ceil(D.sure)} sn`, 128, u, 44, { zemin: az ? K.kir : K.krem, renk: az ? '#fff' : K.mur, aci: -.04, buyu: az ? 1 + .06 * Math.sin(D.t * 14) : 1 });
  kagit(800, u - 42, 246, 84, K.krem, { aci: .025 }); for (let i = 0; i < 3; i++) { g.globalAlpha = i < D.itibar ? 1 : .35; C.boncuk(851 + i * 72, u, 29, i < D.itibar ? 1 : 0, 540, 1000); } g.globalAlpha = 1; }
  if (D.ikram) { const a = kis(Math.min(D.ikram.s * 6, (3 - D.ikram.s) * 4)); g.globalAlpha = a; etiket(`@${D.ikram.ad} ${D.ikram.ne}`, 600, 1100 - a * 20, 46, { zemin: K.altin, aci: .014, buyu: .8 + a * .2 }); g.globalAlpha = 1; }
  const p = (D.cayi ?? 0) / 150; g.save(); g.translate(0, 1534); g.drawImage(Z.ik.kalp, 38, -26, 58, 58); g.fillStyle = 'rgba(30,8,6,.65)'; g.beginPath(); g.roundRect(104, -11, 640, 24, 12); g.fill(); g.fillStyle = '#ff4766'; g.beginPath(); g.roundRect(104, -11, Math.max(24, 640 * p), 24, 12); g.fill(); yazi('Beğen, çay tazelensin', 1036, 2, 27, '#fff', { f: 'Rubik', al: 'right', cizgi: K.mur, kal: 7 }); g.restore();
}
function oylama(Y) {
  const a = kis(D.s * 4), T = D.oy[0] + D.oy[1], p = T ? D.oy[0] / T : .5, bitti = D.s > 8.5; g.save(); g.translate(0, (1 - a) * 700);
  kagit(70, 790, 940, 640, K.krem, { aci: -.008, golge: 24 }); etiket('El âlem karar veriyor', 540, 790, 46, { zemin: K.altin, aci: .014 });
  C.satirlar(Y.soru, 860, 50, 'Afis').forEach((l, i, a) => yazi(l, 540, 940 + (i - (a.length - 1) / 2) * 60, 50, K.mur));
  const x = 120, w = 840, y = 1050, h = 190, m = x + w * kis(p, .14, .86); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = K.kir; g.fillRect(x, y, w, h); g.fillStyle = K.mavi; g.fillRect(m, y, w, h); g.restore(); kagit(m - 9, y - 14, 18, h + 28, K.krem, { golge: 6 });
  yazi('AYIP', x + 28, y + 56, 54, '#fff', { f: 'Rubik', al: 'left' }); yazi(`%${Math.round(p * 100)}`, x + 28, y + 130, 78, '#fff', { al: 'left' }); yazi('HAKKI', x + w - 28, y + 56, 54, '#fff', { f: 'Rubik', al: 'right' }); yazi(`%${100 - Math.round(p * 100)}`, x + w - 28, y + 130, 78, '#fff', { al: 'right' });
  if (bitti) baslik(p === .5 ? 'El âlem bölündü' : p > .5 ? 'Karar: ayıp etti' : 'Karar: hakkıydı', 540, 1316, 72, { ust: K.altin, buyu: ara(1.8, 1, kis((D.s - 8.5) * 5)) }); else yazi('Yorumlara “ayıp” ya da “hakkı” yaz', 540, 1306, 46, K.mavi, { f: 'Rubik', en: 820 });
  yazi(D.tur + 1 < YEMEKLER.length ? `Sırada: ${{ sarma: 'son sarma', kofte: 'son içli köfte' }[YEMEKLER[D.tur + 1].ad]}` : 'Yarınki gazete baskıda', 540, 1392, 36, K.mur, { f: 'Rubik' }); g.restore();
}
function gazete(Y) {
  g.fillStyle = 'rgba(30,6,8,.72)'; g.fillRect(0, 0, 1080, 1920); const e = 1 - Math.pow(1 - kis(D.s * 1.7), 3);
  g.save(); g.translate(540, 760); g.rotate(ara(-5, -.035, e)); g.scale(ara(.1, 1, e), ara(.1, 1, e)); const kag = '#efe3c6', mur = '#241612';
  g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(-436, -590, 900, 1210); g.fillStyle = kag; g.fillRect(-450, -606, 900, 1210);
  yazi('El Âlem Postası', 0, -528, 100, mur, { en: 820 }); g.fillStyle = mur; g.fillRect(-410, -462, 820, 7); g.fillRect(-410, -414, 820, 3);
  yazi('Herkes gördü, herkes konuşuyor', 0, -437, 26, mur, { f: 'Rubik' });
  const N = D.itibar > 0 ? 'Üç son dilimi de yedi, kimse görmedi' : { el: `${Y.neyi} alırken suçüstü yakalandı`, gulme: 'Gülünce her şey ortaya çıktı', agiz: 'Lokma ağzındayken yakalandı', sure: 'Beklerken sofra kalktı', dondu: 'Lokma elinde kalakaldı' }[D.neden];
  C.satirlar(N, 820, 74, 'Afis').slice(0, 3).forEach((l, i) => yazi(l, -410, -350 + i * 84, 74, D.itibar > 0 ? '#1a3fc4' : '#b81e18', { al: 'left', en: 820 }));
  g.drawImage(mola, -410, -66, 400, 467); g.strokeStyle = mur; g.lineWidth = 4; g.strokeRect(-410, -66, 400, 467);
  yazi('Mahalleli ne dedi?', 26, -40, 38, mur, { al: 'left', en: 384 }); const L = D.son || { ad: 'mahalleli', metin: 'biz bir şey görmedik' };
  const q = C.satirlar(`“${L.metin}”`, 380, 40).slice(0, 5); q.forEach((l, i) => yazi(l, 26, 22 + i * 50, 40, mur, { f: 'Rubik', al: 'left' })); yazi('@' + L.ad, 26, 30 + q.length * 50, 34, '#1a3fc4', { f: 'Rubik', al: 'left' });
  yazi(`${D.kazanc}/3`, 26, 318, 92, mur, { al: 'left' }); yazi('son dilim', 226, 326, 34, mur, { f: 'Rubik', al: 'left' }); g.fillStyle = mur; g.fillRect(-410, 440, 820, 3);
  yazi('Yarın kimin sofrasındayız?', 0, 506, 52, mur, { en: 820 }); g.restore();
}

let once = 0;
function dongu(z) { const dt = Math.min(.05, (z - once) / 1000); once = z; yuzOku(z); adim(dt); ciz(dt); requestAnimationFrame(dongu); }
export const oyun = { Z, get D() { return D; }, adim, ciz, yorum, olay, gec, turBasla, yeni, yuz, hediye, begeni }; window.oyun = oyun;

const canli = panelKur({
  baslik: 'El Âlem Ne Der?', baslaYazi: 'Sofraya otur', ipucu: 'ayıp, maşallah ya da laf at',
  nasil: 'Boşluk tuşunu basılı tut: el uzanır. Biri bakınca bırak ve sakın gülme. Lokmayı alınca ağzını aç, kameran kapalıysa yine basılı tut.',
  ekler: '<label>Gülme hassasiyeti <input type="range" id="hassas" min="0" max="100" value="50"></label>',
  basla() { yeni(); turBasla(); }, sil() { D.sozler = []; D.laflar = []; D.son = null; }, canli: { yorum, begeni, hediye },
  dugmeler: [["Kürşat'a yardım", [['Elektrik kesilsin', k => olay('elektrik', k)], ['Gol olsun', k => olay('gol', k)]]], ["Kürşat'a oyun", [['El âlem baksın', k => olay('elalem', k)], ['Akraba sorusu', k => olay('soru', k)]]]],
});
basmaKur(tuval, v => basili = v); window.canli = canli;
Promise.all(['90px Afis', '700 40px Rubik'].map(f => document.fonts.load(f, 'AşığİÂ“'))).then(() => { C.baglam(g); requestAnimationFrame(z => { once = z; dongu(z); }); });
