// Yanlışlıkla Beğendin: eski sevgilinin profilinde 143 hafta geriye in, kalbe değmeden çık. Her şey tek tehlikeyi büyütür: parmak kalbe yaklaşır.
import { yuz, yuzOku } from '../ortak/yuz.js';
import { duz, kirli, kademe } from '../ortak/canli.js';
import { $, panelKur, basmaKur } from '../ortak/panel.js';
import { ses } from './ses.js';
import * as C from '../ortak/cizim.js';
import { K, kagit, etiket, baslik, hediyeSeridi, soz } from '../ortak/kagit.js';
import { kur, sira } from './sahne3.js';
const { kis, ara, yazi, satirlar } = C;
const tuval = $('c'), g = tuval.getContext('2d'); C.baglam(g);
await Promise.all(['90px Afis', '700 40px Rubik'].map(f => document.fonts.load(f, 'AşığİÂ“’'))); // gönderi resimleri yazıyla birlikte hazırlanır
const Z = kur($('c3'));
const rast = (a, b) => a + Math.random() * (b - a), sec = d => d[Math.floor(Math.random() * d.length)];

const SON = 143, SURE = 75; // saniye: telefonun şarjı
const HIZ = [3.8, 6.6], CIK = 5; // hafta/sn (uzun basınca hızlanır), çıkış için basılı süre
const YORUL = [.07, .15], KALK = .46; // basılıyken kendiliğinden kayma, kaldırınca uzaklaşma
const BEG = { guc: .27, yari: 8, kova: .24 }; // beğeni: sohbet kalabalıklaştıkça tek beğeninin payı küçülür, toplam itiş .27/sn'yi aşmaz
const PEL = { cd: 11, kendi: 17, haber: 1.15 };
const ADLAR = ['zeyno', 'kaptan61', 'mervem', 'baran', 'selinay', 'uykusuz', 'cemo', 'ece', 'yigit06', 'naz', 'tarık', 'büşra', 'okan', 'dilo', 'ipek', 'ferdi', 'şule', 'çağla', 'umut', 'gizem', 'özgür', 'sıla', 'koray', 'nehir'];
const LAF = ['geri dön bak pişman olacaksın', 'o dirsek kimin', 'parmağına sahip çık', 'ben olsam çoktan beğenmiştim', 'elin titriyor abi', 'köpeği özledim', 'uyu artık'];
const CEVAP = ['hayırdır, uyku mu tutmadı', 'ekran görüntüsünü aldım bile', 'parmağın mı kaydı yine', 'berk soruyor, kim bu', 'saat kaç haberin var mı', '143 hafta neyi bekledin', 'kızlar grubuna attım', 'pamuk bile güldü', 'geri alsan da gördüm'];

let D, seri = 0, gece = 0, bekleyen = [];
function yeni() { D = { t: D?.t ?? 0, an: 'bekle', s: 0 }; sifirla(); }
function sifirla() { Object.assign(D, { hafta: 0, yak: .05, itme: 0, sarj: 1, tutS: 0, cik: 0, oran: 0, kova: BEG.kova, pel: { an: 'yok', s: 0, ad: '', gordu: false }, pelCd: 5, kedi: null, ucak: null, bild: null, haber: null, titre: 0, vur: [0, 0, 0], itenler: new Map(), sonIten: null, sozler: [], oneri: [], cevap: [], foto: 0, kalpS: 0, kayS: 0, tut: false, bos: 1, gizliAd: false, kacis: 0 }); }
yeni();
const gec = an => { D.an = an; D.s = 0; }, oynar = () => D.an === 'oyna' || D.an === 'cik';
function turBasla() { sifirla(); gece++; gec('giris'); ses('dip'); }
const ad_ = a => D.gizliAd ? 'izleyici' : a;
function it(x, ad) { if (D.ucak) return; D.itme = Math.min(.6, D.itme + x); if (ad) { D.itenler.set(ad, (D.itenler.get(ad) ?? 0) + x); D.sonIten = ad; } }

// --- izleyici ---
const PELIN = /pelin|çevrimiçi|cevrimici|online|aktif/;
export function yorum(ad, metin) {
  const m = duz(metin); if (!m || kirli(m)) return; ad = ad.slice(0, 14); metin = metin.trim().slice(0, 60);
  if (D.an === 'felaket' || (D.an === 'cevap' && D.cevap.length < 3)) { if (D.oneri.length < 60 && !/^pelin[ !.]*$/.test(m)) D.oneri.push({ ad, metin }); return; }
  if (!oynar()) return;
  if (PELIN.test(m)) { if (D.pel.an === 'yok' && D.pelCd <= 0 && !D.ucak) pelinGel(ad); return; }
  D.sozler = [{ ad, metin, s: 0 }];
}
function pelinGel(ad) { D.pel = { an: 'geliyor', s: 0, ad, gordu: false, sure: rast(2.2, 3) }; ses('geliyor'); }
export function begeni(ad, n) {
  if (!oynar() || !(n > 0)) return; n = Math.min(n, 500); D.oran += n / 4; const x = Math.min(D.kova, n * BEG.guc / (D.oran + BEG.yari)); D.kova -= x; Z.kalpSac(Math.ceil(n / 8)); it(x, ad.slice(0, 14));
}
export function hediye(ad, jeton) {
  ad = ad.slice(0, 14); const k = kademe(jeton); if (!oynar()) { if (bekleyen.length < 4) bekleyen.push([ad, jeton]); D.haber = { ad, ne: 'sıradaki geceye bıraktı', s: 0 }; return; }
  D.vur[k - 1] = 1;
  if (k === 1) { D.bild = { ad, s: 0 }; D.titre = 1; it(.1, ad); ses('titre'); }
  if (k === 2) { if (D.kedi) { D.kedi.ad = ad; D.kedi.sure = Math.min(D.kedi.sure + 1.5, D.kedi.s + 4); } else D.kedi = { ad, s: 0, sure: 3.4 }; D.itenler.set(ad, (D.itenler.get(ad) ?? 0) + .3); ses('kedi'); }
  if (k === 3) { D.ucak = { ad, s: 0, sure: Math.min(12, (D.ucak ? D.ucak.sure - D.ucak.s : 0) + 7) }; D.itme = 0; D.kedi = null; D.pel = { an: 'yok', s: 0, ad: '', gordu: false }; D.pelCd = 9; ses('ucak'); }
}

// --- bot ---
let basili = false, B = { tut: false, esik: .7, alt: .2, tepki: 0, gec: 0, lag: .3 };
function botTut(dt) {
  const kac = (D.pel.an !== 'yok' && !(D.pel.an === 'geliyor' && D.pel.s < B.tepki)) || (D.kedi && D.kedi.s > B.tepki && D.yak > .3);
  if (B.tut && (D.yak > B.esik || kac)) { if ((B.gec += dt) > (kac ? 0 : B.lag)) { B.tut = false; B.alt = rast(.12, .34); } } else if (!B.tut && !kac && D.yak < B.alt) { B.tut = true; B.gec = 0; B.lag = rast(.18, .52); B.esik = rast(.5, .84); B.tepki = Math.random() < .13 ? rast(1.5, 2.1) : rast(.35, 1.1); }
  return B.tut;
}
let sahteY = 0, sahteB = 0, sahteH = 4;
export const sahteAyar = { yorum: 1, begeni: 1, hediye: 1 };
function sahteSohbet(dt) {
  if (!$('sahte').checked || !['oyna', 'cik', 'felaket', 'cevap'].includes(D.an)) return; const ad = () => sec(ADLAR).replace(/\d+$/, '') + (Math.random() < .45 ? Math.floor(rast(1, 82)) : ''), oy = oynar();
  if ((sahteY -= dt * sahteAyar.yorum) <= 0) { sahteY = rast(.8, 2.2); yorum(ad(), oy ? Math.random() < .5 ? sec(['pelin', 'pelinnn', 'PELİN GEL']) : sec(LAF) : sec(CEVAP)); }
  if (oy && (sahteB -= dt * sahteAyar.begeni) <= 0) { sahteB = rast(.5, 1.6); begeni(ad(), Math.round(rast(5, 30))); }
  if (oy && (sahteH -= dt * sahteAyar.hediye) <= 0) { sahteH = rast(6, 13); const r = Math.random(); hediye(ad(), r < .7 ? 1 : r < .94 ? 30 : 300); }
}

function felaket() { D.yak = 1; D.kacis = Math.round(D.hafta); D.pel = { an: 'yok', s: 0, ad: '', gordu: false }; D.kedi = null; D.sozler = []; D.bild = null; seri = 0; Z.S.D.sars = 1; Z.patlat(); ses('felaket'); gec('felaket'); }
function adim(dt) {
  D.t += dt; D.s += dt; D.vur = D.vur.map(v => Math.max(0, v - dt * .8)); D.titre = Math.max(0, D.titre - dt * 1.7); if (D.haber && (D.haber.s += dt) > 2.8) D.haber = null; for (const s of D.sozler) s.s += dt; D.sozler = D.sozler.filter(s => s.s < 3); sahteSohbet(dt); D.tut = false;
  if (D.an === 'giris' && D.s > 2.4) { gec('oyna'); D.bekS = 1.5; }
  if (oynar()) {
    if (bekleyen.length && (D.bekS -= dt) < 0) { D.bekS = 1.6; hediye(...bekleyen.shift()); }
    D.sarj -= dt / SURE; D.oran *= Math.exp(-dt / 4); D.kova = Math.min(BEG.kova, D.kova + dt * BEG.guc * 1.15); const P = D.pel, ucus = !!D.ucak, tut = !ucus && ($('bot').checked ? botTut(dt) : basili); D.tut = tut;
    // Pelin
    P.s += dt; if (P.an === 'yok') { D.pelCd -= dt; if (D.pelCd < PEL.cd - PEL.kendi && !ucus) pelinGel(''); }
    else if (P.an === 'geliyor' && P.s > PEL.haber) { P.an = 'burada'; P.s = 0; P.bas = 0; ses('burada'); }
    else if (P.an === 'burada') { if (tut) { P.bas += dt; if (P.bas > .28) { P.bas = -.75; P.gordu = true; Z.S.D.sars = .6; D.itme = 0; D.yak = Math.min(1, D.yak + .42); D.gorduS = 0; ses('gordu'); } } if (P.s > P.sure) { D.pel = { an: 'yok', s: 0, ad: '', gordu: false }; D.pelCd = PEL.cd; ses('gitti'); } }
    // kedi, uçak, bildirim
    if (D.kedi) { D.kedi.s += dt; if (D.kedi.s > .75) it(dt * .25); if (D.kedi.s > D.kedi.sure) D.kedi = null; } if (ucus && (D.ucak.s += dt) > D.ucak.sure) D.ucak = null; if (D.bild && (D.bild.s += dt) > 2.6) D.bild = null;
    // parmak
    const ak = Math.min(D.itme, dt * .6); D.itme -= ak; D.yak += ak * (tut ? 1 : .32); D.tutS = tut ? D.tutS + dt : 0; D.bos = tut ? 0 : D.bos + dt; if (tut) D.yak += dt * ara(...YORUL, D.hafta / SON); else D.yak -= dt * (ucus ? 1.2 : KALK); D.yak = kis(D.yak, 0, 1);
    // kaydırma
    if (D.an === 'oyna') { const v = ucus ? 8 : tut ? ara(...HIZ, kis(D.tutS / 1.8)) : 0, once = Math.round(sira(D.hafta)); D.hafta = Math.min(SON, D.hafta + v * dt); if (Math.round(sira(D.hafta)) !== once) ses('foto'); if (v && (D.kayS -= dt) < 0) { D.kayS = .53; ses('kay'); } if (D.hafta >= SON) { gec('cik'); ses('dip'); } }
    else { D.cik = kis(D.cik + dt * (ucus ? 1.3 : tut ? 1 : 0) / CIK); if (D.cik >= 1) { seri++; ses('kazandi'); D.pel = { an: 'yok', s: 0, ad: '', gordu: false }; D.kedi = D.ucak = null; D.sozler = []; gec('kazandi'); } }
    if ((D.kalpS -= dt) < 0) { D.kalpS = ara(1.15, .38, D.yak); if (D.yak > .25) ses('kalp'); }
    if (oynar() && D.yak >= 1) felaket(); else if (oynar() && D.sarj <= 0) { D.sarj = 0; seri = 0; D.pel = { an: 'yok', s: 0, ad: '', gordu: false }; D.kedi = D.ucak = null; ses('bitti'); gec('bitti'); }
  }
  if (D.an === 'felaket' && D.s > 3) { gec('cevap'); D.sonraki = 4.6; ses('yaziyor'); }
  if (D.an === 'cevap') { const v = D.s; if (D.cevap.length < 3 && v > D.sonraki) { const i = Math.floor(Math.random() * D.oneri.length), q = D.oneri.length ? D.oneri.splice(i, 1)[0] : { ad: '', metin: sec(CEVAP.filter(c => !D.cevap.some(x => x.metin === c))) }; D.cevap.push(q); D.sonraki = v + 3; ses('mesaj'); } if (D.cevap.length === 3 && v > D.sonraki + 1.6) turBasla(); }
  if ((D.an === 'kazandi' && D.s > 9.5) || (D.an === 'bitti' && D.s > 7)) turBasla();
}

// --- çizim ---
const HEDIYE = [['gul', '1 jeton', 'Titret'], ['donut', '20+ jeton', 'Kediyi sal'], ['corgi', '200+ jeton', 'Kürşat’ı kurtar', '#cfe6ff']];
const yay = s => { const k = kis(s * 3.2); return 1 + Math.sin(k * Math.PI) * .22 * (1 - k) - Math.pow(1 - k, 3); };
function ciz(dt = 0) {
  const t = D.t, oy = oynar(), y = D.yak; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1080, 1920);
  const fo = Math.round(sira(D.hafta)); Z.ciz(D, dt, { tut: D.tut, his: D.an === 'kazandi' ? 'mutlu' : D.an === 'felaket' || D.an === 'cevap' ? 'saskin' : D.an === 'bitti' ? 'sez' : D.pel.an !== 'yok' || (oy && y > .6) ? 'saskin' : oy && y > .35 ? 'sez' : 'bos', agiz: D.an === 'felaket' ? 'bagir' : oy && y > .75 ? 'dis' : undefined,
    mesaj: D.an === 'cevap' ? { foto: fo, cevap: D.cevap.map(c => ({ metin: c.metin, ad: c.ad ? ad_(c.ad) : '' })), yaz: D.cevap.length < 3 ? Math.floor(t * 4) % 3 : -1 } : null });
  if (D.an === 'bekle') { baslik('Yanlışlıkla', 540, 190, 118, { ust: '#fff', alt: K.gece }); baslik('Beğendin!', 540, 318, 150, { ust: '#ff5a6e', alt: '#5c0d1a' }); etiket('143 hafta öncesine in, kalbe değme', 540, 1330, 46, { zemin: K.altin, aci: -.012 }); hediyeSeridi(Z.ik, HEDIYE, 40, 1408, 1000); return; }
  if (D.an === 'giris') { baslik('Eski sevgilin', 540, 190, 116, { ust: '#fff', alt: K.gece, buyu: yay(D.s + .1) }); if (D.s > .5) baslik('Pelin', 540, 338, 140, { ust: '#ff5a6e', alt: '#5c0d1a', buyu: yay(D.s - .5) }); if (D.s > 1) etiket('143 hafta geriye in, kalbe değme', 540, 1250, 48, { zemin: K.altin, aci: -.012, buyu: yay(D.s - 1) }); }
  if (oy) { sayi(t); dugmeler(t); durumlar(t); }
  if (D.an === 'giris') dugmeler(t);
  if (D.an === 'felaket') { baslik('BEĞENDİN!', 540, 225, 164, { ust: '#ff4a62', alt: '#fff', kal: .06, buyu: (1 + 1.3 * Math.pow(1 - kis(D.s * 4), 2)) * (1 + .03 * Math.sin(t * 14)), aci: -.025 }); if (D.s > .5) etiket(`${D.kacis} hafta önceki fotoğrafı`, 540, 352, 54, { aci: .012, buyu: yay(D.s - .5) }); if (D.s > 1 && D.sonIten) etiket(`Son itiş: @${ad_(D.sonIten)}`, 540, 1290, 50, { zemin: K.altin, aci: -.015, buyu: yay(D.s - 1) }); }
  if (D.an === 'cevap') { baslik(D.cevap.length ? 'Pelin yazdı!' : 'Pelin yazıyor...', 540, 205, 122, { ust: '#fff', alt: '#5c0d1a' }); etiket(`${D.kacis} hafta öncesini beğendin`, 540, 325, 42); if (D.cevap.length < 3) { etiket('Pelin ne desin? Yoruma yaz', 540, 1370, 56, { zemin: K.altin, aci: -.012, buyu: 1 + .03 * Math.sin(t * 7) }); } else etiket('Yeni gece başlıyor', 540, 1370, 50, { aci: -.01 }); }
  if (D.an === 'bitti') { baslik('Şarj bitti!', 540, 225, 150, { ust: '#fff', alt: K.gece, buyu: yay(D.s + .05) }); if (D.s > .6) etiket(`${Math.floor(D.hafta)} hafta inebildin, dibi göremedin`, 540, 350, 46, { aci: .012, buyu: yay(D.s - .6) }); if (D.s > 1.4) soz('Yarın gece yine bakarım.', '', 60, 960, { sol: true, en: 330, alfa: kis((D.s - 1.4) * 4), uc: 150 }); }
  if (D.an === 'kazandi') kazandi(t);
  if (D.haber) { const a = kis(Math.min(D.haber.s * 7, (2.8 - D.haber.s) * 4)); g.globalAlpha = a; etiket(`@${ad_(D.haber.ad)} ${D.haber.ne}`, 540, 1480, 44, { zemin: K.altin, aci: -.014 }); g.globalAlpha = 1; }
}
function sayi(t) {
  const h = Math.floor(D.hafta), cikar = D.an === 'cik', P = D.pel, y = D.yak;
  if (D.ucak) { baslik('UÇAK MODU!', 540, 196, 128, { ust: '#fff', alt: '#1a5fc4', aci: -.02, buyu: 1 + .03 * Math.sin(t * 9) }); etiket(`@${ad_(D.ucak.ad)} seni kurtardı`, 540, 318, 54, { zemin: K.altin, aci: .012 }); return; }
  if (P.an === 'burada') { baslik(P.gordu ? 'GÖRDÜ!' : 'Kıpırdama!', 540, 178, 132, { ust: P.gordu ? '#ff4a62' : '#8dffb0', alt: P.gordu ? '#fff' : '#0b4a26', kal: P.gordu ? .06 : .11, aci: -.02, buyu: 1 + .03 * Math.sin(t * 18) }); etiket(`Pelin çevrimiçi${P.ad ? `, @${ad_(P.ad)} çağırdı` : ''}`, 640, 622, 44, { aci: .01, en: 600 }); return; }
  if (cikar) { baslik('ÇIK ÇIK ÇIK!', 540, 190, 130, { ust: K.altin, alt: '#8c1f16', buyu: 1 + .03 * Math.sin(t * 14) }); kagit(210, 270, 660, 72, K.mur, { aci: -.006 }); g.fillStyle = '#5f9a2e'; g.fillRect(222, 281, Math.max(8, 636 * D.cik), 50); yazi('Basılı tut, profilden çık', 540, 307, 40, '#fff', { f: 'Rubik', cizgi: K.mur, kal: 8 }); return; }
  const z = 1 + (D.tut ? .02 * Math.sin(t * 20) : 0); g.font = '176px Afis'; const w = g.measureText(String(h)).width; g.font = '64px Afis'; const w2 = g.measureText('hafta önce').width, sol = 540 - (w + 30 + w2) / 2; baslik(String(h), sol + w / 2, 205, 176, { ust: y > .7 ? '#ff6a78' : '#fff', alt: y > .7 ? '#5c0d1a' : K.gece, buyu: z }); baslik('hafta önce', sol + w + 30 + w2 / 2, 232, 64, { ust: K.altin, alt: K.gece });
  kagit(230, 300, 620, 34, K.mur, { golge: 6 }); g.fillStyle = K.altin; g.fillRect(238, 308, 604 * D.hafta / SON, 18); etiket('143', 880, 316, 34, { zemin: K.kir, renk: '#fff', aci: .05 });
}
function eylem(x, buyuk, kucuk, renk, dolu, ik, parla) { const y = 1300, w = 492, h = 96; kagit(x, y, w, h, K.mur); g.save(); g.beginPath(); g.rect(x + 6, y + 6, w - 12, h - 12); g.clip(); g.fillStyle = renk; g.globalAlpha = .5; g.fillRect(x, y, w, h); g.globalAlpha = 1; g.fillRect(x, y, w * kis(dolu, .04), h); g.fillStyle = `rgba(255,255,255,${parla ? .28 : .13})`; for (let i = -2; i < 14; i++) { g.save(); g.translate(x + i * 44 + (D.t * 26 % 44), y); g.transform(1, 0, -.6, 1, 0, 0); g.fillRect(0, 0, 18, h); g.restore(); } g.restore(); g.drawImage(Z.ik[ik], x + 2, y - 6, 106, 106); yazi(buyuk, x + 112, y + 36, 46, '#fff', { f: 'Rubik', al: 'left', cizgi: K.mur, kal: 9, en: 366 }); yazi(kucuk, x + 112, y + 74, 30, '#fff', { f: 'Rubik', al: 'left', cizgi: K.mur, kal: 7, en: 366 }); }
function dugmeler(t) { const hz = kis(1 - D.pelCd / PEL.cd); eylem(40, 'BEĞEN', 'parmağı kalbe it', '#e0263e', D.yak, 'kalp', D.itme > .02); eylem(548, 'PELİN yaz', D.pel.an !== 'yok' ? 'geldi bile' : hz < 1 ? 'birazdan gelebilir' : 'çevrimiçi olsun', '#1f8a48', D.pel.an !== 'yok' ? 1 : hz, 'pelin', hz >= 1); hediyeSeridi(Z.ik, HEDIYE, 40, 1416, 1000, { vur: D.vur }); }
function durumlar(t) {
  const y = D.yak, P = D.pel;
  if (P.an === 'geliyor' && !D.ucak) etiket(P.ad ? `@${ad_(P.ad)} Pelin’i çağırdı!` : 'Pelin uyanıyor!', 640, 622, 46, { zemin: K.altin, aci: -.015, buyu: 1 + .05 * Math.sin(t * 22), en: 560 });
  if (D.bild) { const p = Z.nokta(400, 215), a = kis(Math.min(D.bild.s * 6 - .5, (2.6 - D.bild.s) * 5)); g.globalAlpha = a; yazi(`@${ad_(D.bild.ad)}`, p.x + 14, p.y - 22, 46, K.mur, { f: 'Rubik', en: 420 }); yazi('telefonu titretti', p.x + 14, p.y + 24, 32, '#a0522d', { f: 'Rubik', en: 420 }); g.globalAlpha = 1; }
  if (D.kedi) { const p = Z.kediPx(); etiket(`@${ad_(D.kedi.ad)}`, Math.max(170, p.x), p.y + 100, 42, { zemin: K.altin, aci: -.03, en: 270 }); etiket('kediyi saldı', Math.max(165, p.x), p.y + 160, 32, { aci: .02 }); }
  if (y > .62 && !D.ucak && P.an !== 'burada') { const p = Z.nokta(290, 640); baslik('ÇEK ELİNİ!', p.x, p.y, 88, { ust: '#fff', alt: '#d3102a', aci: -.05, buyu: 1 + .05 * Math.sin(t * 24), en: 470 }); }
  else if (D.bos > 2 && !D.ucak && P.an === 'yok' && y < .3) { const p = Z.nokta(330, 560); etiket(D.an === 'cik' ? 'Basılı tut, çık' : 'Basılı tut, aşağı kaydır', p.x, p.y, 42, { zemin: K.altin, buyu: 1 + .03 * Math.sin(t * 8), en: 480 }); }
  for (const s of D.sozler) if (!D.kedi) soz(s.metin, ad_(s.ad), 20, 1266, { sol: true, en: 236, alfa: kis(Math.min(s.s * 8, (3 - s.s) * 4)), uc: 150 });
}
function kazandi(t) {
  baslik('Kimse görmedi!', 540, 220, 128, { ust: K.altin, alt: '#8c1f16', buyu: yay(D.s + .05) }); if (D.s < 1.2) return; const e = 1 - Math.pow(1 - kis((D.s - 1.2) * 2), 3), A = [...D.itenler].sort((a, b) => b[1] - a[1]).map(x => x[0]), W = 860;
  g.save(); g.translate(540, ara(2300, 1172, e)); g.rotate(ara(.3, -.018, e)); kagit(-W / 2, -405, W, 800, '#fff8ea', { golge: 30, s: 7 }); const f = Z.F.at(-1).resim; g.save(); g.translate(-190, -205); g.rotate(-.04); kagit(-196, -170, 392, 340, '#fff', { golge: 14, s: 8 }); g.drawImage(f, -176, -150, 352, 275); g.restore(); baslik('143', 210, -300, 150, { ust: K.kir, alt: '#fff4de', kal: .04 }); yazi('hafta indi', 210, -200, 54, K.mur); yazi('kalbe değmedi', 210, -136, 54, K.mur, { en: 400 }); yazi('Üstelik seni kesmiş.', 0, 24, 58, K.mavi, { en: 780 });
  g.fillStyle = 'rgba(42,21,17,.18)'; g.fillRect(-370, 72, 740, 4); yazi(A.length ? 'Boşuna itenler' : 'Kimse itmedi', 0, 116, 44, K.kir, { f: 'Rubik' }); const s = D.gizliAd ? 'izleyiciler' : A.slice(0, 14).join(', ') + (A.length > 14 ? ` ve ${A.length - 14} kişi` : ''); satirlar(s, 760, 40).slice(0, 3).forEach((l, i) => yazi(l, 0, 170 + i * 48, 40, K.mur, { f: 'Rubik', en: 780 })); yazi(seri > 1 ? `Üst üste ${seri} gece yakalanmadı` : 'Yarın gece yine bakacak', 0, 362, 36, '#a0522d', { f: 'Rubik', en: 780 }); g.restore();
}

const canli = panelKur({
  baslik: 'Yanlışlıkla Beğendin', baslaYazi: 'Profile gir', ipucu: 'pelin yaz ya da laf at',
  nasil: 'Boşluk tuşunu basılı tut, profil aşağı kaysın. Parmak kalbe yaklaşınca bırak. Pelin çevrimiçi olursa hiç basma. 143 haftaya in, sonra basılı tutup çık.',
  basla() { basili = false; bekleyen = []; seri = 0; yeni(); turBasla(); }, sil() { D.sozler = []; D.oneri = []; D.gizliAd = true; D.cevap = D.cevap.map(c => ({ ad: '', metin: '...' })); }, canli: { yorum, begeni, hediye },
  dugmeler: [['Dene', [['Pelin gelsin', k => { if (oynar() && D.pel.an === 'yok') pelinGel(k); }], ['Dibe in', () => { if (D.an === 'oyna') D.hafta = 138; }], ['Kalbe değ', () => { if (oynar()) felaket(); }], ['Yeni gece', () => turBasla()]]]],
});
basmaKur(tuval, v => { basili = v; });
let once = 0; function dongu(z) { const dt = Math.min(.05, (z - once) / 1000); once = z; yuzOku(z); adim(dt); ciz(dt); requestAnimationFrame(dongu); }
export const oyun = { Z, get D() { return D; }, adim, ciz, yorum, begeni, hediye, gec, turBasla, yeni, felaket, pelinGel, sahteAyar, yuz, bas(v) { basili = v; }, get seri() { return seri; } }; window.oyun = oyun; window.canli = canli;
requestAnimationFrame(z => { once = z; dongu(z); });
