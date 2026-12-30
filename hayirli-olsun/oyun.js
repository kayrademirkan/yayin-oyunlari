import { yuz, yuzOku } from '../ortak/yuz.js';
import { mik, mikOku } from '../ortak/mikrofon.js';
import { duz, kirli, kademe } from '../ortak/canli.js';
import { $, panelKur, basmaKur } from '../ortak/panel.js';
import { ses } from './ses.js';
import * as C from '../ortak/cizim.js';
import { K, kagit, etiket, baslik, hediyeSeridi, soz } from '../ortak/kagit.js';
import { URUN } from './esyalar.js';
import { fiyat, ortanca } from './fiyat.js';
import { kur, MUSTERI } from './sahne3.js';
await Promise.all(['90px Afis', '700 40px Rubik'].map(f => document.fonts.load(f, 'AşığİÂ“'))); // eşyaların üstündeki yazılar da bu fontla çizilir
const { kis, ara, yazi } = C;
const tuval = $('c'), g = tuval.getContext('2d'); C.baglam(g); const Z = kur($('c3'));
const rast = (a, b) => a + Math.random() * (b - a), sec = d => d[Math.floor(Math.random() * d.length)], karis = d => d.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);

const SABIR = 24, SABIR_EK = 14, OY_OMRU = 12; // saniye
const HIZ = .085; // teklif saniyede etiketin bu kadarı kadar yürür
const ZAM = 1.25, ZAM_TAVAN = 2.5; // kira çıkan her günün ertesinde zam gelir, çıkmayınca başa döner
const KIRA = .7; // gün sonu hedefi: etiketlerin toplamının bu kadarı
const GEVSE = .35; // el sallama müşterinin sınırını en çok bu kadar açar
const EK_TAVAN = .9; // hediyeler bir müşterinin sınırını en çok bu kadar açar
const LAF = {
  rahat: ['Şöyle bir bakıyorum.', 'Son ne olur?', 'Güzelmiş de, ne işe yarıyor?', 'Çalışıyor mu bu?', 'Bende bundan yok işte.'],
  dusun: ['Aşağıda yarı fiyatına var.', 'Nakit versem?', 'Biraz ikram yap.', 'Bunun yenisi kaç para?', 'Beni mi kazıklıyorsun?'],
  ter: ['Cüzdanım titredi.', 'Eve ne derim ben?', 'Bir su verin bana.', 'Taksit var mı?', 'Kalbim çarptı.'],
  gidiyor: ['Ben bir dolaşıp geleyim.', 'Kalsın, kalsın.', 'Hadi eyvallah!'],
};
const KACIS = ['O paraya dükkânı alırım!', 'Ben bir dolaşıp geleyim.', 'Allah bereket versin, kalsın.', 'Bu fiyata altını var!'], BIKTI = ['Otobüsüm kalkıyor.', 'Akşam oldu, kalsın.', 'Karar veremedim, haftaya.'];
const SOHBET = ['kürşat bağır artık', 'bu adam terliyor', 'biraz daha dayan', 'ben bunu alırdım', 'elini bırakma', 'pazarın kralı', 'amca gelsin', 'bunun teki nerede'];
const ADLAR = ['zeyno', 'kaptan61', 'mervem', 'baran', 'selinay', 'uykusuz', 'cemo', 'ece', 'yigit06', 'naz', 'tarık', 'büşra', 'okan', 'dilo', 'ipek', 'ferdi', 'şule', 'çağla', 'umut', 'gizem', 'özgür', 'sıla', 'ilayda', 'koray', 'nehir', 'poyraz'];

let D;
function yeni() { D = { an: 'bekle', s: 0, t: D?.t ?? 0, gun: 0, zam: 1 }; gunKur(); musteriGel(); D.an = 'bekle'; }
function gunKur() { // üç eşya, üç müşteri, bir kira
  if (D.gun) D.zam = D.cikti ? Math.min(ZAM_TAVAN, D.zam * ZAM) : 1; const son = D.urunler ?? [], U = karis(Object.keys(URUN).filter(u => !son.includes(u))).slice(0, 3); Object.assign(D, { gun: D.gun + 1, urunler: U, kimler: karis(MUSTERI).slice(0, 3), n: -1, kasa: 0, satislar: [], kisiler: new Set(), bekleyen: [], sozler: [], haber: null, vur: [0, 0, 0], cikti: false, liste: null, gizliAd: false, nefes: 0, oran: 0 });
  D.kira = Math.round(U.reduce((a, u) => a + URUN[u].f, 0) * KIRA * D.zam / 50) * 50;
}
function musteriGel() {
  D.n++; const u = D.urunler[D.n], E = URUN[u].f, ac = Math.round(E * rast(.1, .16) / 5) * 5;
  D.m = { urun: u, kim: D.kimler[D.n], E, L: E * rast(.72, 1.4), ek: 0, teklif: ac, hedef: ac, oylar: new Map(), notlar: [], salla: 0, sabir: SABIR, sabirEk: 0, artisN: 0, tav: 0, esik: rast(.92, .99), terEsik: rast(.68, .78), terli: false, blof: Math.random() < .5 ? { r: rast(.42, .62), s: -1, bitti: false } : null, amca: null, ikinci: null, caylar: [], artis: 0, bot: null };
  D.sozler = []; D.ruh = 'rahat'; gec('tanit'); ses('esya');
}
const gec = an => { D.an = an; D.s = 0; };
yeni();
function soyle(kim, metin, ad) { D.sozler = D.sozler.filter(s => s.kim !== kim); D.sozler.push({ kim, metin, ad, s: 0 }); }
const sinir = M => M.L * (1 + M.ek) * (1 + GEVSE * M.salla);
const yuvarla = v => v > 50 ? Math.round(v / 5) * 5 : Math.max(1, Math.round(v)), tl = v => v.toLocaleString('tr') + ' TL';

// --- Kürşat ---
function bagla() { // "Hayırlı olsun!": teklif o anda satışa döner
  if (D.an !== 'pazarlik' || D.nefes > 0) return; const M = D.m, v = yuvarla(M.teklif); D.kasa += v; D.satislar.push({ urun: M.urun, v }); D.sozler = []; Z.S.D.sars = .7; M.v = v; gec('satis'); ses('sat');
}
function kacir(neden) { D.satislar.push({ urun: D.m.urun, v: 0 }); D.sozler = []; D.m.neden = neden; gec('kacti'); ses('kacti'); soyle('musteri', sec(neden === 'pahali' ? KACIS : BIKTI)); Z.S.D.sars = .4; }

// --- İzleyici ---
function yorum(ad, metin) {
  const m = duz(metin); if (!m || kirli(m)) return; ad = ad.slice(0, 14); const M = D.m;
  if (!['tanit', 'pazarlik'].includes(D.an)) return; const f = fiyat(m);
  if (f === null) { if (!D.gizliAd) soyle('sohbet', metin.trim(), ad); return; }
  D.kisiler.add(ad); const v = Math.min(f, M.E * 2.2); M.oylar.set(ad, { v, t: D.t }); M.notlar = [...M.notlar.filter(x => x.ad !== ad), { ad, f, s: 0 }].slice(-3); if (D.an === 'pazarlik') ses('fiyat'); // kişi başına tek fiyat, sonuncusu geçerli
}
function begeni(ad, n) { if (D.an !== 'pazarlik') return; Z.kalpSac(Math.ceil(n / 12)); D.m.salla = kis(D.m.salla + Math.min(n, 60) * .0042); }
function hediye(ad, jeton) {
  if (D.an === 'bekle') return; ad = ad.slice(0, 14); const k = kademe(jeton); D.kisiler.add(ad); D.vur[k - 1] = 1; ses(['', 'cay', 'amca', 'ikinci'][k]); D.haber = { ad, ne: ['', 'çay söyledi', 'amcayı yolladı', '“Ben alırım!” dedi'][k], s: 0 };
  if (D.an === 'pazarlik') isle(ad, k); else if (D.an !== 'sonuc' && D.an !== 'son' && D.bekleyen.length < 8) D.bekleyen.push([ad, k]); // ara sahnede gelen hediye sıradaki müşteriye kalır
}
function isle(ad, k) {
  const M = D.m, ek = e => { M.ek = Math.min(EK_TAVAN, M.ek + e); }, sabir = n => { const e = Math.min(n, SABIR_EK - M.sabirEk); M.sabirEk += e; M.sabir += e; }; // sabır sınırlı uzar, sıra herkese gelsin
  if (k === 1) { sabir(4); ek(.03); if (M.caylar.length < 4) M.caylar.push({ ad, s: 0 }); else { const e = M.caylar.reduce((a, b) => a.s > b.s ? a : b); e.ad = ad; e.s = 0; } }
  if (k === 2) { ek(.18); sabir(3); M.amca = { ad, s: 0 }; Z.S.D.sars = .35; }
  if (k === 3) { ek(.5); sabir(5); M.ikinci = { ad, s: 0 }; if (M.artisN++ < 2) M.artis = 5; Z.S.D.sars = .7; if (!D.sozler.some(s => s.kim === 'musteri')) soyle('musteri', 'Dur, önce ben geldim!'); }
}

// --- Bot ve deneme sohbeti ---
let sahteCene = 0, bagirdi = false;
const mikrofonBagirma = () => { if (!mik.acik) return; if (mik.seviye > .78 && !bagirdi) { bagirdi = true; bagla(); } else if (mik.seviye < .45) bagirdi = false; };
function botOyna() {
  if (!$('bot').checked || D.an !== 'pazarlik') return; const M = D.m; M.bot ??= { h: rast(.8, 1.1), t: rast(.3, 1.4), k: null, korkak: Math.random() < .3 };
  const kaciyor = D.ruh === 'gidiyor' && (M.terli || M.bot.korkak); if (M.artis > 0) return;
  if (M.bot.k === null && (D.oran >= M.bot.h || kaciyor || M.sabir < 1.6)) M.bot.k = M.bot.t; if (M.bot.k !== null && (M.bot.k -= 1 / 60) <= 0) bagla();
}
let sahteY = 0, sahteB = 0, sahteH = 0;
export const sahteAyar = { yorum: 1, begeni: 1, hediye: 1 };
function sahteSohbet(dt) {
  if (!$('sahte').checked || !['tanit', 'pazarlik'].includes(D.an)) return; const M = D.m, ad = () => sec(ADLAR).replace(/\d+$/, '') + (Math.random() < .45 ? Math.floor(rast(1, 82)) : '');
  if ((sahteY -= dt * sahteAyar.yorum) <= 0) { sahteY = rast(.4, 1.2); const r = Math.random(), v = Math.round(Math.max(M.teklif, M.E * .4) * rast(1.05, 1.75) / 50) * 50; yorum(ad(), r < .7 ? sec([`${v}`, `${v} lira`, `${v} tl`, v.toLocaleString('tr')]) : r < .77 ? '1' : r < .8 ? '99999' : sec(SOHBET)); }
  if (D.an !== 'pazarlik') return; if ((sahteB -= dt * sahteAyar.begeni) <= 0) { sahteB = rast(.5, 1.6); begeni(ad(), Math.round(rast(5, 30))); }
  if ((sahteH -= dt * sahteAyar.hediye) <= 0) { sahteH = rast(6, 13); const r = Math.random(); hediye(ad(), r < .74 ? 1 : r < .94 ? 30 : 300); }
}

let vurus = 0;
function pazarlik(dt) {
  const M = D.m; M.sabir -= dt; M.salla = Math.max(0, M.salla - dt * .06); M.artis = Math.max(0, M.artis - dt); if (D.nefes > 0) D.nefes -= dt;
  for (const [a, o] of M.oylar) if (D.t - o.t > OY_OMRU) M.oylar.delete(a);
  const o = ortanca([...M.oylar.values()].map(x => x.v)); if (o !== null) M.hedef = Math.max(1, o); // sohbet susarsa son ortanca geçerli kalır
  const hedef = M.artis > 0 ? Math.max(M.hedef, M.teklif + M.E) : M.hedef, hiz = M.E * HIZ * (M.artis > 0 ? 2.2 : 1), f = hedef - M.teklif; M.teklif += Math.sign(f) * Math.min(Math.abs(f), hiz * dt); // teklif ortancaya yürür, sıçramaz
  const r = D.oran = M.teklif / sinir(M); M.terli = r > M.terEsik - (M.terli ? .05 : 0);
  const B = M.blof; if (B && !B.bitti && B.s < 0 && r > B.r && !M.terli && M.artis <= 0 && D.s > 3) { B.s = 0; ses('gidiyor'); soyle('musteri', sec(LAF.gidiyor)); } if (B && B.s >= 0 && !B.bitti && (B.s += dt) > 1.9) { B.bitti = true; D.blofYazi = 1.8; ses('blof'); soyle('musteri', 'Dur dur, konuşuyoruz şurada.'); }
  const blofte = B && B.s >= 0 && !B.bitti, eski = D.ruh; D.ruh = M.artis > 0 ? 'dusun' : r > M.esik - (eski === 'gidiyor' ? .03 : 0) || blofte ? 'gidiyor' : M.terli ? 'ter' : r > .4 ? 'dusun' : 'rahat';
  if (D.ruh !== eski) { if (D.ruh === 'gidiyor' && !blofte) { ses('gidiyor'); soyle('musteri', sec(LAF.gidiyor)); } else if (D.ruh === 'ter' && eski !== 'gidiyor') soyle('musteri', sec(LAF.ter)); D.lafS = Math.min(D.lafS ?? 1, .6); }
  if ((D.lafS = (D.lafS ?? 1) - dt) <= 0 && !D.sozler.some(s => s.kim === 'musteri')) { D.lafS = rast(3.2, 5); soyle('musteri', sec(LAF[D.ruh])); }
  M.tav = r > 1 && M.artis <= 0 ? M.tav + dt : Math.max(0, M.tav - dt * 2); if (M.tav > .4) return kacir('pahali'); if (M.sabir <= 0) return kacir('bikti');
  if (M.sabir < 5 && Math.ceil(M.sabir) !== D.tik) { D.tik = Math.ceil(M.sabir); ses('tik'); }
  if (D.vurus !== vurus) { vurus = D.vurus; ses(vurus % 2 ? 'tek' : 'salla'); }
}
function adim(dt) {
  D.t += dt; D.s += dt; D.vur = D.vur.map(v => Math.max(0, v - dt * .8)); D.blofYazi = Math.max(0, (D.blofYazi ?? 0) - dt); mikOku(dt); mikrofonBagirma(); sahteSohbet(dt); botOyna(); const M = D.m;
  sahteCene += ((D.an === 'satis' && D.s < 1.1 ? 1 : 0) - sahteCene) * Math.min(1, dt * 14);
  if (D.an === 'tanit' && D.s >= 3) { gec('pazarlik'); D.nefes = .4; D.lafS = .3; ses('geldi'); for (const [ad, k] of D.bekleyen.splice(0)) isle(ad, k); }
  else if (D.an === 'pazarlik') pazarlik(dt);
  else if (D.an === 'satis') { if (D.s > .9 && !M.dedi) { M.dedi = true; soyle('musteri', URUN[M.urun].son); } if (D.s > 3.3) sirada(); }
  else if (D.an === 'kacti' && D.s > 2.8) sirada();
  else if (D.an === 'son' && D.s > 3.4) gec('sonuc');
  else if (D.an === 'sonuc' && D.s > 8.5) { gunKur(); musteriGel(); }
  if (M.ikinci && (M.ikinci.s += dt) > 7) M.ikinci = null; if (M.amca && (M.amca.s += dt) > 6.5) M.amca = null; for (const c of M.caylar) c.s += dt; for (const n of M.notlar) n.s += dt; M.notlar = M.notlar.filter(n => n.s < 5);
  for (const s of D.sozler) s.s += dt; D.sozler = D.sozler.filter(s => s.s < 2.8); if (D.haber && (D.haber.s += dt) > 2.8) D.haber = null;
}
function sirada() { if (D.n < 2) return musteriGel(); D.cikti = D.kasa >= D.kira; D.sozler = []; gec('son'); ses(D.cikti ? 'kazandik' : 'kaybettik', .2); }

// --- Yazı katmanı ---
const HEDIYE = [['gul', '1 jeton', 'Çay söyle'], ['donut', '20+ jeton', 'Amcayı yolla'], ['corgi', '200+ jeton', 'Ben alırım!']];
const RUH = { rahat: ['Keyfi yerinde', K.krem], dusun: ['Düşünüyor', K.krem], ter: ['Terliyor!', K.altin], gidiyor: ['Gidiyor!', '#ff6a4d'] };
const yay = s => { const k = kis(s * 3.2); return 1 + Math.sin(k * Math.PI) * .22 * (1 - k) - Math.pow(1 - k, 3); }, kim = ad => D.gizliAd ? 'izleyici' : ad;
function ciz(dt = 0) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1080, 1920); const t = D.t, M = D.m, paz = D.an === 'pazarlik';
  Z.ciz(D, dt, { ruh: paz ? D.ruh : 'rahat', cene: yuz.acik ? yuz.cene : sahteCene }); if (D.an === 'sonuc') return sonuc(t);
  if (D.an === 'son') { baslik(D.cikti ? 'Kira çıktı!' : 'Kira çıkmadı!', 540, 235, 150, { ust: D.cikti ? K.altin : '#ff6a4d', alt: D.cikti ? '#8c1f16' : K.mur, buyu: 1 + 1.4 * Math.pow(1 - kis(D.s * 4), 2) }); if (D.s > .9) etiket(D.cikti ? `${tl(D.kasa)} kazandın` : 'Kürşat da satılık', 540, 372, 56, { zemin: D.cikti ? K.krem : K.kir, renk: D.cikti ? K.mur : '#fff', aci: -.02, buyu: yay(D.s - .9) }); return; }
  adlar(); konusmalar(); ust(t);
  if (D.an === 'satis') { const z = yay(D.s + .05); baslik('Hayırlı', 540, 960, 190, { ust: K.altin, alt: '#b3140f', aci: -.05, buyu: z }); baslik('olsun!', 560, 1130, 190, { ust: K.altin, alt: '#b3140f', aci: -.05, buyu: z }); if (D.s > .35) baslik(tl(M.v), 540, 1330, 170, { ust: '#fff', alt: K.gece, buyu: yay(D.s - .3) }); return; }
  if (D.an === 'kacti') { baslik(M.neden === 'pahali' ? 'Fazla istedin' : 'Çok bekledin', 540, 1300, 120, { ust: '#fff', alt: K.gece, buyu: yay(D.s) }); return; }
  if (paz) { teklif(t); bagir(t); }
  if (D.an !== 'bekle' || D.s >= 0) { eylem(40, 'FİYAT YAZ', 'ortası teklif olur', K.kir, paz ? kis(M.oylar.size / 12) : 0, 'balon'); eylem(548, 'BEĞEN', 'eli salla, gevşesin', K.mavi, paz ? M.salla : 0, 'kalp'); hediyeSeridi(Z.ik, HEDIYE, 40, 1416, 1000, { vur: D.vur }); }
  if (D.haber && !['bekle'].includes(D.an)) { const a = kis(Math.min(D.haber.s * 7, (2.8 - D.haber.s) * 4)); g.globalAlpha = a; etiket(`@${kim(D.haber.ad)} ${D.haber.ne}`, 540, 318 - a * 10, 50, { zemin: K.altin, aci: -.014, buyu: .8 + a * .2 }); g.globalAlpha = 1; }
}
function ust(t) {
  const M = D.m, U = URUN[M.urun]; if (D.an === 'bekle') { baslik('Hayırlı Olsun', 540, 215, 132, { ust: K.altin }); etiket('Bunu kaça satarsın?', 540, 330, 48, { aci: -.015 }); return; }
  if (D.an === 'tanit') { baslik(U.ad, 540, 215, 128, { ust: K.altin, buyu: yay(D.s) }); const zam = D.n === 0 && D.zam > 1; if (!D.haber) etiket(zam && D.s < 1.6 ? `Kiraya zam geldi: ${tl(D.kira)}` : U.laf, 540, 322, 46, { zemin: zam && D.s < 1.6 ? K.kir : K.krem, renk: zam && D.s < 1.6 ? '#fff' : K.mur, aci: -.012, buyu: yay(zam ? D.s < 1.6 ? D.s : D.s - 1.6 : Math.max(0, D.s - .5)) }); return; }
  if (D.an === 'satis') { const k = D.kira - D.kasa; if (D.s > 1.1) etiket(k > 0 ? `Kira için ${tl(k)} lazım` : 'Kira çıktı, üstü kâr', 540, 215, 58, { zemin: k > 0 ? K.krem : K.altin, aci: -.012, buyu: yay(D.s - 1.1) }); return; }
  if (D.an === 'kacti') { baslik('Kaçtı!', 540, 235, 170, { ust: '#ff6a4d', alt: K.mur, buyu: 1 + 1.2 * Math.pow(1 - kis(D.s * 4), 2) }); return; }
  const y = M.artis > 0 ? ['Açık artırma!', K.altin] : D.blofYazi > 0 ? ['Blöfmüş!', K.altin] : RUH[D.ruh]; if (D.yaziS !== y[0]) { D.yaziS = y[0]; D.yaziT = t; } const z = 1 + .2 * Math.pow(1 - kis((t - D.yaziT) * 4), 2), git = D.ruh === 'gidiyor';
  baslik(y[0], 540 + (git ? Math.sin(t * 50) * 5 : 0), 210, 124, { ust: y[1], alt: git ? K.mur : '#8c1f16', buyu: z, en: 900 });
  if (!D.haber) { const k = D.kira - D.kasa; etiket(D.s < 4 && D.n === 0 ? 'Kaçmadan “Hayırlı olsun” de' : k > 0 ? `Kira için ${tl(k)} lazım, ${D.n === 2 ? 'son müşteri' : 3 - D.n + ' müşteri var'}` : 'Kira çıktı, üstü kâr', 540, 312, 42, { aci: -.012 }); }
}
function adlar() { // hediye gönderen sahnedeki parçanın üstünde yazar
  const M = D.m; if (D.gizliAd || !['pazarlik', 'satis'].includes(D.an)) return; const koy = (ad, p, b, z) => { g.font = `700 ${b}px Rubik`; const w = Math.min(330, g.measureText(ad).width) + b; etiket(ad, kis(p.x, w / 2 + 14, 1066 - w / 2), p.y, b, { zemin: z, aci: -.02, en: 330 }); };
  if (M.ikinci && M.ikinci.s > .35 && M.ikinci.s < 6.7) koy(M.ikinci.ad, Z.ikinci(), 40, K.altin); if (M.amca && M.amca.s > .35 && M.amca.s < 6.2) koy(`${M.amca.ad} yolladı`, Z.amca(), 36, K.altin); const c = M.caylar.length ? M.caylar.reduce((a, b) => a.s < b.s ? a : b) : null; if (D.an === 'pazarlik' && c && c.s > .3 && c.s < 6) koy(`${c.ad} çayı`, Z.cay(), 32, K.krem);
}
function konusmalar() {
  for (const s of D.sozler) { const a = kis(Math.min(s.s * 9, (2.8 - s.s) * 5)); if (s.kim === 'musteri') { const p = Z.musteri(), sag = D.m.amca || D.m.ikinci; soz(s.metin, '', sag ? 400 : 1056, sag ? 935 : D.an === 'satis' ? 760 : 660, { sol: !!sag, alfa: a, en: 290, uc: sag ? 560 : kis(p.x + 130, 780, 980) }); } else if (D.an === 'pazarlik' || D.an === 'tanit') soz(s.metin, s.ad, 30, 1200, { sol: true, alfa: a, en: 250, uc: 70 }); }
}
function teklif(t) { // ekrandaki tek büyük sayı
  const M = D.m, v = yuvarla(M.teklif), acil = D.ruh === 'gidiyor', X = 690, hz = M.artis > 0 || Math.abs(M.hedef - M.teklif) > M.E * .03 ? 1 + .025 * Math.sin(t * 14) : 1; baslik(tl(v), X, 1165, 156, { ust: acil ? '#ff5340' : '#fff', alt: acil ? '#5c0d0a' : K.gece, buyu: hz, en: 640 });
  etiket(`etiketi ${tl(M.E)}`, 205, 1240, 36, { zemin: K.kir, renk: '#fff', aci: -.02, en: 330 }); const N = M.amca ? M.notlar.slice(-1) : M.notlar; N.forEach((n, i) => { const a = kis(Math.min(n.s * 6, (5 - n.s) * 3)); g.globalAlpha = a; etiket(`${kim(n.ad)}: ${n.f > 99999 ? 'çok' : n.f.toLocaleString('tr')}`, 916 + (1 - a) * 120, 1056 - (N.length - 1 - i) * 54, 32, { en: 230, aci: i % 2 ? .02 : -.02 }); g.globalAlpha = 1; });
  const b = 1262, w = 600, k = kis(M.sabir / (SABIR + M.sabirEk)); kagit(X - w / 2, b - 22, w, 38, K.mur, { golge: 6 }); g.fillStyle = M.sabir < 5 && t % .4 < .2 ? '#ff5340' : K.altin; g.fillRect(X - w / 2 + 8, b - 14, (w - 16) * k, 22); yazi('sabrı', X - w / 2 + 22, b - 3, 25, k > .16 ? K.mur : '#fff', { f: 'Rubik', al: 'left' });
}
function bagir(t) { const p = Z.aynaKonum(), sicak = D.oran > D.m.terEsik; etiket('“HAYIRLI OLSUN!” de', kis(p.x, 215, 430), p.y + p.h / 2 + 22, 32, { zemin: sicak ? K.kir : K.altin, renk: sicak ? '#fff' : K.mur, aci: -.03, buyu: 1 + (sicak ? .08 : .03) * Math.sin(t * (sicak ? 16 : 8)), en: 380 }); }
function eylem(x, buyuk, kucuk, renk, dolu, ik) { // kâğıt düğme: doldukça açılır
  const y = 1300, w = 492, h = 96; kagit(x, y, w, h, K.mur); g.save(); g.beginPath(); g.rect(x + 6, y + 6, w - 12, h - 12); g.clip(); g.fillStyle = renk; g.globalAlpha = .55; g.fillRect(x, y, w, h); g.globalAlpha = 1; g.fillRect(x, y, w * kis(dolu, .04), h); g.fillStyle = 'rgba(255,255,255,.14)'; for (let i = -2; i < 14; i++) { g.save(); g.translate(x + i * 44 + (D.t * 22 % 44), y); g.transform(1, 0, -.6, 1, 0, 0); g.fillRect(0, 0, 18, h); g.restore(); } g.restore();
  g.drawImage(Z.ik[ik], x + 2, y - 6, 106, 106); yazi(buyuk, x + 112, y + 36, 46, '#fff', { f: 'Rubik', al: 'left', cizgi: K.mur, kal: 9, en: 360 }); yazi(kucuk, x + 112, y + 74, 30, '#fff', { f: 'Rubik', al: 'left', cizgi: K.mur, kal: 7, en: 360 });
}
function sonuc(t) { // veresiye defteri yaprağı
  const e = 1 - Math.pow(1 - kis(D.s * 1.6), 3), W = 880, H = 1130, x = -W / 2, y = -H / 2, mur = K.mur; g.save(); g.translate(540, ara(-700, 850, e)); g.rotate(ara(.3, -.018, e)); g.shadowColor = 'rgba(20,6,4,.6)'; g.shadowBlur = 40; g.shadowOffsetY = 20; g.fillStyle = '#fffaf0'; g.fillRect(x, y, W, H); g.shadowColor = 'transparent';
  g.fillStyle = 'rgba(26,63,196,.16)'; for (let i = 0; i < 16; i++) g.fillRect(x, y + 176 + i * 58, W, 3); g.fillStyle = 'rgba(214,42,36,.55)'; g.fillRect(x + 62, y, 4, H); for (let i = 0; i < 10; i++) { g.fillStyle = '#8a4a22'; g.beginPath(); g.arc(x + 30, y + 90 + i * 104, 13, 0, 7); g.fill(); }
  yazi(`${D.gun}. gün satışı`, 30, y + 88, 78, mur, { en: W - 160 }); const L = x + 92, R = x + W - 46; D.satislar.forEach((s, i) => { const yy = y + 206 + i * 116; yazi(URUN[s.urun].ad, L, yy, 50, mur, { al: 'left', en: 420 }); yazi(s.v ? tl(s.v) : 'müşteri kaçtı', R, yy, s.v ? 58 : 42, s.v ? K.mavi : K.kir, { al: 'right', en: 330 }); yazi(`etiketi ${tl(URUN[s.urun].f)}`, L, yy + 46, 30, '#a0522d', { f: 'Rubik', al: 'left' }); });
  const y2 = y + 560; g.fillStyle = mur; g.fillRect(L, y2 - 14, R - L, 5); yazi('Kasa', L, y2 + 46, 58, mur, { al: 'left' }); yazi(tl(D.kasa), R, y2 + 46, 84, D.cikti ? K.mavi : K.kir, { al: 'right' }); yazi('Kira', L, y2 + 122, 46, mur, { al: 'left' }); yazi(tl(D.kira), R, y2 + 122, 52, mur, { al: 'right' });
  yazi('Pazarlık edenler', 30, y2 + 200, 44, mur); const adlar = D.gizliAd ? ['Bütün pazar'] : D.liste ??= listele(), sat = []; g.font = '700 38px Rubik'; for (const a of adlar) { const q = sat.length ? sat.at(-1) + '   ' + a : a; if (!sat.length || g.measureText(q).width > W - 170) sat.push(a); else sat[sat.length - 1] = q; } const sf = Math.ceil(sat.length / 3), no = Math.floor(D.s / 1.8) % sf; sat.slice(no * 3, no * 3 + 3).forEach((l, i) => yazi(l, 30, y2 + 262 + i * 56, 38, K.mavi, { f: 'Rubik', en: W - 170 }));
  const mz = kis((D.s - .9) * 5), z = ara(2.4, 1, mz), mr = D.cikti ? K.mavi : K.kir; g.globalAlpha = mz * .9; g.translate(30, y + H - 92); g.rotate(-.07); g.scale(z, z); g.lineWidth = 10; g.strokeStyle = mr; g.beginPath(); g.roundRect(-150, -56, 300, 112, 14); g.stroke(); yazi(D.cikti ? 'ZAM VAR' : 'BORÇ', 0, 4, 66, mr, { en: 260 }); g.restore();
}
const listele = () => { const a = [...D.kisiler].sort((x, y) => x.localeCompare(y, 'tr')); return a.length ? a : ['Kürşat']; };

const canli = panelKur({
  baslik: 'Hayırlı Olsun', baslaYazi: 'Tezgâhı aç', ipucu: '500 lira, 2 bin...', mikrofon: true,
  nasil: 'Sohbet fiyatı yükseltir. Müşteri kaçmadan mikrofona “Hayırlı olsun!” diye bağır ya da boşluğa bas, o fiyata satarsın. Terliyorsa sınıra yaklaşmıştır.',
  basla() { yeni(); musteriGel2(); }, sil() { D.sozler = []; D.m.notlar = []; D.gizliAd = true; D.haber = null; }, canli: { yorum, begeni, hediye },
  dugmeler: [['Hızlı geçiş', [['Pazarlığa geç', () => { if (D.an === 'tanit') D.s = 3; }], ['Sıradaki müşteri', () => { if (D.an === 'pazarlik') kacir('bikti'); }]]]],
});
function musteriGel2() { D.n = -1; musteriGel(); }
basmaKur(tuval, v => { if (v) bagla(); });
let once = 0;
function dongu(z) { const dt = Math.min(.05, (z - once) / 1000); once = z; yuzOku(z); adim(dt); ciz(dt); requestAnimationFrame(dongu); }
export const oyun = { Z, get D() { return D; }, adim, ciz, yorum, begeni, hediye, gec, yeni, bagla, kacir, musteriGel, sahteAyar, mik, yuz, URUN }; window.oyun = oyun; window.canli = canli;
requestAnimationFrame(z => { once = z; dongu(z); });
