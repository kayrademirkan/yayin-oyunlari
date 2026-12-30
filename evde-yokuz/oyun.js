import { yuz, yuzOku } from '../ortak/yuz.js';
import { mik, mikOku } from '../ortak/mikrofon.js';
import { kirli, duz, kademe } from '../ortak/canli.js';
import { $, panelKur, basmaKur } from '../ortak/panel.js';
import { ses } from './ses.js';
import * as C from '../ortak/cizim.js';
import { K, kagit, etiket, baslik, hediyeSeridi, soz } from '../ortak/kagit.js';
import { kur } from './sahne3.js';
const { kis, ara, yazi, satirlar, TAU } = C;
const BANT = [.16, .5], YUKSEK = .58; // fısıltı aralığı ve duyulma sınırı
const tuval = $('c'), g = tuval.getContext('2d'); C.baglam(g);
const c3 = $('c3'), Z = kur(c3);
const rast = (a, b) => a + Math.random() * (b - a), sec = d => d[Math.floor(Math.random() * d.length)];

const TURLAR = [
  { kim: 'Komşular', alt: 'Kapıda komşular var', unuttu: 'Şemsiyemi unuttum!', not: 'Geldik, yoktunuz. Işık açıktı, televizyon da açıktı. Herkese selam.', laf: ['ışığın yanıyor görüyorum', 'ayakkabın kapının önünde', 'televizyonun sesi geliyor', 'bir çay içip kalkacağız', 'şifreni ver de gidelim'] },
  { kim: 'Akrabalar', alt: 'Kapıda akrabalar var', unuttu: 'Böreğin tepsisi kaldı!', not: 'Kapıdaydık. Perde oynadı ama rüzgârdır dedik. Haftaya yine geliriz.', laf: ['üç saat yol geldik', 'perde oynadı bak', 'bavullar arabada', 'iki gece kalıp gideceğiz', 'yeğenin çişi geldi aç'] },
  { kim: 'Yönetici', alt: 'Kapıda apartman yöneticisi var', unuttu: 'Makbuzu bırakmadım!', not: 'Aidat için uğradım, evde yoktunuz. Terlikleriniz evdeydi.', laf: ['aidat üç aydır yok', 'sadece bir imza alacağım', 'asansör parası da kaldı', 'tavanıma su damlıyor', 'sayaç dönüyor, evdesin'] },
];
const LAF = ['story atmışsın iki dakika önce', 'arabanı aşağıda gördüm', 'içeriden köfte kokuyor', 'evdeysen iki kere öksür', 'kapıyı aç üşüdük', 'çevrimiçi görünüyorsun', 'sesini duydum az önce', 'gülme gülme duyuyoruz', 'komşu nefes alıyorsun'];
const GOREV = [['Televizyonu kıs', 'Televizyon bağırdı'], ['Terliğini sürüme', 'Terlik şap şap etti'], ['Çekirdek çitleme', 'Çekirdek çıtladı'], ['O bulaşığa dokunma', 'Tencere düştü'], ['Perdeyi oynatma', 'Perde oynadı'], ['Yastığa hapşır', 'Biri hapşırdı'], ['Kumandayı yavaş bırak', 'Kumanda düştü'], ['Sifonu sakın çekme', 'Sifon çekildi'], ['Robot süpürgeyi durdur', 'Süpürge kapıya vurdu'], ['Cips paketini bırak', 'Cips paketi hışırdadı']];
const ADLAR = ['zeyno', 'kaptan61', 'mervem', 'baran', 'selinay', 'uykusuz', 'cemo', 'ece', 'yigit06', 'naz', 'tarık', 'büşra', 'okan', 'dilo', 'ipek', 'ferdi'];
const ESYA = ['', 'borek', 'pasta', 'cicek'], GELDI = ['', 'börekle geldi, koku içeri sızdı', 'pastayla geldi, mumları üflüyorlar', 'dev çiçekle geldi, delik kapandı'];
const SURE = 90;

let D, basili = false, ritim = 0, sahteSay = 1, sahteHediye = 9, sonZil = 0;
function yeni(tur = 0) {
  D = { an: 'bekle', s: 0, t: D?.t ?? 0, tur, kalan: SURE, suphe: 0, ihlal: 0, v: 0, begeni: 0, zilCal: 0, yakin: 0, uzak: 1, isik: 1, goze: 0, gozSay: 0, kol: 0, sars: 0, olay: null, gorev: null, gorevSira: 4.5, telSira: rast(17, 26), sahteGidis: rast(38, 55), sozler: [], hVur: [0, 0, 0], gelen: [], bant: null, herkes: new Set(), etki: new Map(), dikkat: 0, cicek: 0, konusan: -1, dokunulmaz: 0, basla: 0, son: null, b: { v: .05, h: .05, tepki: 0, kac: 0 }, yakinKacis: 0 };
}
yeni(); D.uzak = 0;
const gec = an => { D.an = an; D.s = 0; };
function turBasla(tur = 0) { yeni(tur); gec('giris'); ses('gelis'); ses('zil', 1.7); }
const T = () => TURLAR[D.tur], oynuyor = () => D.an === 'oyna';

// --- Kapıdakiler ---
let trSes = null; const sesBul = () => { trSes = globalThis.speechSynthesis?.getVoices().find(v => /^tr/i.test(v.lang)) ?? null; const k = $('konus'); if (k) { k.disabled = !trSes; if (!trSes) k.checked = false; $('konusdurum').textContent = trSes ? 'Yorumlar kapının ardından okunur.' : 'Bu bilgisayarda Türkçe ses yok, yalnızca balonla görünür.'; } };
function seslen(metin) { if (!$('konus')?.checked || !trSes || speechSynthesis.speaking) return; const u = new SpeechSynthesisUtterance(metin); u.voice = trSes; u.lang = 'tr-TR'; u.rate = 1.1; u.pitch = rast(.7, 1.4); u.volume = $('ses').value / 130; speechSynthesis.speak(u); }
function yorum(ad, metin) {
  if (!duz(metin) || kirli(metin)) return; ad = ad.slice(0, 14); D.herkes.add(ad); if (!oynuyor() || D.sahteAn) return;
  const sol = D.sozler.filter(s => s.sol).length <= D.sozler.filter(s => !s.sol).length, ayni = D.sozler.find(s => s.sol === sol);
  if (ayni && ayni.s < 1.3) return; D.sozler = D.sozler.filter(s => s.sol !== sol); D.sozler.push({ ad, metin, sol, s: 0 }); D.konusan = sol ? 0 : 1; D.konusKal = 1.4; seslen(metin);
}
function begeni(ad, n) { Z.kalpSac(Math.ceil(n / 10)); D.herkes.add(ad); if (!oynuyor()) return; D.begeni += n; D.zilAd = ad; }
function zilCal() { Z.zilKalp(); D.begeni = 0; sonZil = D.t; D.zilCal = 1; D.suphe += .05; ses('zil'); D.bant = { m: `@${D.zilAd} zile bastı`, s: 0 }; if (D.sahteAn) D.sahteAn.s = Math.max(D.sahteAn.s, 5); }
function hediye(ad, jeton) {
  const k = kademe(jeton); D.hVur[k - 1] = 1; D.herkes.add(ad); ses('gel' + k); D.bant = { m: `@${ad} ${GELDI[k]}`, s: 0, altin: true };
  D.gelen = D.gelen.filter(x => x.ad !== ad); D.gelen.push({ ad, esya: ESYA[k], yas: 0 }); if (D.gelen.length > 24) D.gelen.shift();
  if (!oynuyor()) return; if (D.sahteAn) D.sahteAn.s = Math.max(D.sahteAn.s, 5);
  const kez = D.etki.get(ad) ?? 0; D.etki.set(ad, kez + 1); const guc = [1, .5, .25][kez] ?? 0; // aynı kişinin etkisi her seferinde azalır, dördüncüde biter
  D.suphe = Math.max(0, D.suphe - [0, .14, .22, .3][k] * guc); if (guc) { D.dikkat = Math.max(D.dikkat, [0, 2.5, 4, 5][k] * guc); if (k === 3) D.cicekKal = 5 * guc; }
}

// --- Kürşat'ın sesi ---
const seviye = () => mik.acik ? kis(mik.seviye * ara(.6, 1.4, $('hassas').value / 100)) : $('bot').checked ? botSes : basili && D.olay?.ad !== 'telefon' ? .32 : .03;
let botSes = .05;
function botOyna(dt) {
  if (!$('bot').checked || mik.acik) return; const b = D.b; b.kac -= dt; b.tepki -= dt;
  let h = .05 + .03 * Math.sin(D.t * 7);
  if (D.gorev) { if (!b.gorevde) { b.gorevde = true; b.tepki = rast(.7, 2.4); if (Math.random() < .13) b.tepki = rast(5.2, 7); } if (b.tepki <= 0) h = .33 + .1 * Math.sin(D.t * 9) + .05 * Math.sin(D.t * 23); } else b.gorevde = false;
  if (b.kac < -b.ara || b.ara === undefined) { b.ara = rast(6.5, 12); b.kac = Math.random() < .5 ? rast(.25, .5) : rast(.5, 1.05); b.tepe = Math.random() < .42 ? rast(.5, .57) : rast(.62, .9); } // ağzından kaçırır; bazen kıl payı
  if (b.kac > 0) h = b.tepe; botSes += (h - botSes) * Math.min(1, dt * 14);
  if (D.olay?.ad === 'telefon') { if (!b.tel) { b.tel = true; b.telTepki = rast(.7, 2.2); } b.telTepki -= dt; basili = b.telTepki < 0; } else { b.tel = false; basili = false; }
}
function duydular(neden) {
  D.ihlal++; D.suphe = .3; D.sars = 1; Z.S.D.sars = 1; D.kol = 1; D.gozSay = 1.9; D.dokunulmaz = 2.2; D.gorev = null; D.gorevSira = rast(4, 6); if (D.olay?.ad === 'telefon') D.olay = null; D.neden = neden;
  if (D.ihlal >= 3) { ses('kapi'); D.sozler = []; gec('acildi'); } else { ses('duydular'); D.bant = { m: D.ihlal === 1 ? 'Duydular! Kapı kolu oynadı' : 'Yine duydular! Son şans', s: 0 }; }
}

function adim(dt) {
  D.t += dt; D.s += dt; botOyna(dt); mikOku(dt); D.v = seviye();
  const S = $('sahte').checked && D.an !== 'bekle';
  if (S) { sahteSay -= dt; sahteHediye -= dt; if (sahteSay <= 0) { sahteSay = rast(.35, 1.1); const ad = sec(ADLAR); Math.random() < .6 ? begeni(ad, Math.floor(rast(3, 16))) : yorum(ad, sec(Math.random() < .5 ? T().laf : LAF)); } if (sahteHediye <= 0) { sahteHediye = rast(11, 19); hediye(sec(ADLAR), sec([1, 1, 1, 30, 30, 300])); } }
  const yaklas = (a, h, hiz) => a + (h - a) * Math.min(1, dt * hiz);
  if (D.an === 'giris') { D.uzak = 1 - kis(D.s / 1.6); if (D.s > 2.9) { D.uzak = 0; gec('oyna'); } }
  if (oynuyor()) {
    D.kalan -= dt; D.dokunulmaz -= dt; D.dikkat -= dt; D.cicekKal = (D.cicekKal ?? 0) - dt;
    const yanki = D.sahteAn ? 1.4 : D.dikkat > 0 ? .5 : 1; let a = .004;
    if (D.v > YUKSEK) { if (D.dokunulmaz <= 0) a += (.75 + 1.5 * (D.v - YUKSEK) / .42) * yanki; D.neden = 'ses'; } else if (D.v < BANT[0] && !D.gorev) a -= .012;
    if (D.v > BANT[1] && D.v <= YUKSEK && !D.kilPay) { D.kilPay = true; D.yakinKacis++; } if (D.v < BANT[1]) D.kilPay = false;
    // fısıltı görevi
    if (!D.gorev && !D.olay && !D.sahteAn && (D.gorevSira -= dt) <= 0 && D.kalan > 8) { const [m, k] = sec(GOREV.filter(x => x[0] !== D.sonGorev)); D.sonGorev = m; D.gorev = { m, k, s: 0, sure: 7, dolu: 0 }; ses('gorev'); }
    if (D.gorev) { const q = D.gorev; q.s += dt; if (D.v >= BANT[0] && D.v <= BANT[1]) q.dolu += dt / 1.5; if (q.dolu >= 1) { D.gorev = null; D.gorevSira = rast(5, 8); D.suphe = Math.max(0, D.suphe - .1); D.tamam = 1.2; ses('oldu'); } else if (q.s > q.sure) { D.gorev = null; D.gorevSira = rast(5, 8); D.suphe += .3; D.sars = .5; D.neden = 'gorev'; D.bant = { m: q.k, s: 0 }; ses('gurultu'); } }
    // telefon
    if (!D.gorev && !D.olay && !D.sahteAn && (D.telSira -= dt) <= 0 && D.kalan > 8) { D.olay = { ad: 'telefon', s: 0, bas: 0, cal: 0 }; }
    if (D.olay?.ad === 'telefon') { const o = D.olay; o.s += dt; if ((o.cal -= dt) <= 0) { ses('telefon'); o.cal = 2.2; } a += .13 * yanki; D.neden = 'telefon'; o.bas = basili ? o.bas + dt / 1.1 : Math.max(0, o.bas - dt); if (o.bas >= 1) { D.olay = null; D.telSira = rast(22, 34); D.tamam = 1.2; ses('sustu'); } else if (o.s > 9) { D.olay = null; D.telSira = rast(22, 34); } }
    // gittiler mi?
    if (!D.sahteAn && !D.gittiler && SURE - D.kalan > D.sahteGidis && !D.gorev && !D.olay) { D.sahteAn = { s: 0 }; D.gittiler = true; D.sozler = []; ses('gidis'); ses('salter', 2.2); }
    if (D.sahteAn) { const q = D.sahteAn; q.s += dt; if (q.s > 6.2) { D.sahteAn = null; ses('salter'); ses('zil', .15); D.zilCal = 1; D.yakin = 1; D.sozler = [{ ad: T().kim, metin: T().unuttu, sol: false, s: 0, kadro: true }]; D.konusan = 2; D.konusKal = 2; } }
    if (D.begeni >= 120 && D.t - sonZil > 4 && !(D.sahteAn && D.sahteAn.s < 3.4)) zilCal();
    D.suphe = Math.max(0, D.suphe + a * dt); if (D.suphe > .72 && !D.baktı) { D.baktı = true; D.gozSay = 1.7; } if (D.suphe < .5) D.baktı = false;
    if (D.suphe >= 1) { if (D.dokunulmaz > 0) D.suphe = .99; else duydular(D.neden); }
    else if (D.kalan <= 0) { D.kalan = 0; D.gorev = D.olay = null; D.sozler = []; ses('gidis'); ses('not', 1.5); gec('gitti'); }
    ritim -= dt; if (ritim <= 0) { ritim = ara(.9, .34, Math.max(D.suphe, 1 - D.kalan / SURE * 1.4)); ses(D.vur = !D.vur ? 'dum' : 'tek'); if (D.vur !== 'dum') D.vur = null; }
  }
  if (D.an === 'acildi') { if (D.s > 1.6 && !D.foto) { D.foto = true; fotograf(); } if (D.s > 5) bitir(false); }
  if (D.an === 'gitti') { D.uzak = kis(D.s / 1.6); D.isik = yaklas(D.isik, D.s > 1.8 ? 0 : 1, 6); if (D.s > 2 && !D.foto) { D.foto = true; fotograf(); } if (D.s > 6.2) bitir(true); }
  if (D.an === 'hatira' && D.s > 9) turBasla((D.tur + 1) % TURLAR.length);
  if (oynuyor()) { const git = D.sahteAn; D.uzak = yaklas(D.uzak, git ? (git.s < 5.4 ? 1 : 0) : 0, git && git.s < 5.4 ? 1.6 : 6); D.isik = yaklas(D.isik, git && git.s > 2.2 && git.s < 5.9 ? 0 : 1, 12); D.yakin = yaklas(D.yakin, git ? 0 : kis(D.suphe * .8 + D.zilCal * .7), 5); }
  D.gozSay -= dt; D.goze = yaklas(D.goze, D.gozSay > 0 && !D.sahteAn ? 1 : 0, 11); D.cicek = yaklas(D.cicek, (D.cicekKal ?? 0) > 0 ? 1 : 0, 7);
  D.zilCal = Math.max(0, D.zilCal - dt * .9); D.sars = Math.max(0, D.sars - dt * 1.8); D.kol = Math.max(0, D.kol - dt * 1.1); D.tamam = Math.max(0, (D.tamam ?? 0) - dt); D.konusKal = (D.konusKal ?? 0) - dt; if (D.konusKal <= 0) D.konusan = -1;
  D.gelen.forEach(k => k.yas += dt); D.hVur = D.hVur.map(v => Math.max(0, v - dt * .8)); D.sozler.forEach(s => s.s += dt); D.sozler = D.sozler.filter(s => s.s < 3.6); if (D.bant && (D.bant.s += dt) > 2.8) D.bant = null;
}
function bitir(kazandi) { D.kazandi = kazandi; ses('foto', .3); gec('hatira'); }
const foto = document.createElement('canvas'), grupFoto = document.createElement('canvas'); foto.width = 300; foto.height = 354; grupFoto.width = 880; grupFoto.height = 760; let grupCekildi = false;
function fotograf() { ciz(0); const q = Z.aynaKirp(), o = c3.width / 1080; foto.getContext('2d').drawImage(c3, q.x * o, q.y * o, q.w * o, q.h * o, 0, 0, 300, 354); } // aynadaki yüz

const HEDIYE = [['gul', '1 jeton', 'Börekle gel'], ['donut', '20+ jeton', 'Pastayla gel'], ['corgi', '200+ jeton', 'Deliği kapat']];
const buyuk = (m, alt, ust = K.krem, y = 230) => { baslik(m, 540, y, 122, { ust, alt: '#0a4a48', en: 980, buyu: 1 + .025 * Math.sin(D.t * 8) }); if (alt) etiket(alt, 540, y + 104, 42, { zemin: K.altin, aci: -.014 }); };
function ciz(dt = 0) {
  const t = D.t; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1080, 1920); Z.ciz(D, dt, { tur: D.tur, v: D.v });
  if (D.an === 'hatira') { if (!grupCekildi && D.s > .45) { grupCekildi = true; Z.hatiraCek(grupFoto); } return hatira(); } grupCekildi = false;
  const bas = D.an === 'bekle', oyn = oynuyor() || D.an === 'giris';
  if (D.an === 'acildi') { const z = kis((D.s - .45) * 4); if (z) baslik('Buyurun buyurun!', 540, 250, 136, { ust: K.altin, alt: '#8c1f16', en: 1000, buyu: z * (1 + .04 * Math.sin(t * 10)), aci: -.03 }); if (D.s > 1) etiket({ ses: 'Sesini duydular', gorev: 'Evdeki gürültü ele verdi', telefon: 'Telefonun sesi ele verdi' }[D.neden] ?? 'Evdeymişsin!', 540, 372, 46, { aci: .014 }); if (D.s < .22) { g.fillStyle = `rgba(255,240,200,${1 - D.s / .22})`; g.fillRect(0, 0, 1080, 1920); } return; }
  // mercekteki misafirin adı
  const yer = []; if (oynuyor() && D.isik > .5 && D.goze < .3 && D.cicek < .5) Z.son().slice(-2).reverse().forEach(q => { if (q.yas > 6 || !q.m.g.visible) return; const p = Z.mercekPx(q.m.g.position.clone().add(C3.set(0, 1.5, .2))), a = kis(Math.min(q.yas * 5, (6 - q.yas) * 3)); if (p.a < 1) { g.globalAlpha = a; let X = kis(p.x, 350, 730), Y = Math.max(330, p.y); if (yer.some(u => Math.abs(u[0] - X) < 190 && Math.abs(u[1] - Y) < 60)) Y += 64; yer.push([X, Y]); etiket(q.ad, X, Y, q.yas < 3.2 ? 38 : 28, { zemin: K.altin, aci: q.m.g.position.x > 0 ? .04 : -.04, en: 220 }); g.globalAlpha = 1; } });
  for (const s of D.sozler) soz(s.metin, s.ad, s.sol ? 20 : 1060, 500, { sol: s.sol, en: 252, alfa: kis(Math.min(s.s * 8, (3.6 - s.s) * 4)), uc: s.sol ? 250 : 830 });
  if (!bas) olcer(t);
  if (oyn) { sagTaraf(t); solTaraf(t); altTaraf(t); }
  // başlık
  if (D.sahteAn) D.sahteAn.s < 5.4 ? buyuk('Gittiler mi?', 'sakın sevinme', K.altin) : buyuk('Geri döndüler!', null, '#ff6a4d');
  else if (D.an === 'gitti') buyuk('Kandırdık!', `${T().kim} pes etti`, K.altin); else if (D.an === 'giris') buyuk(`${T().kim} geldi!`, 'evde yokmuş gibi yap'); else if (bas) { buyuk('Evde Yokuz!', '90 saniye ses çıkarma'); hediyeSeridi(Z.ik, HEDIYE, 40, 1408, 1000); etiket('Beğeni zile basar, hediye misafir getirir', 540, 1344, 40, { en: 900 }); }
  else if (D.gozSay > 0 && D.goze > .4) baslik(D.dokunulmaz > 0 ? 'DUYDULAR!' : 'BAKIYOR!', 540, 252, 128, { ust: '#fff', alt: '#d3201a', aci: -.04, buyu: 1 + .06 * Math.sin(t * 20) });
  if (D.an === 'gitti' && D.s > 1.5) not_(1 - Math.pow(1 - kis((D.s - 1.5) * 2), 3));
  if (D.bant && !bas) { const a = kis(Math.min(D.bant.s * 7, (2.8 - D.bant.s) * 4)); g.globalAlpha = a; etiket(D.bant.m, 540, 912 - a * 14, 42, { zemin: D.bant.altin ? K.altin : K.kir, renk: D.bant.altin ? K.mur : '#fff', aci: -.012, en: 900, buyu: .85 + a * .15 }); g.globalAlpha = 1; }
}
const C3 = Z.S.D.yer.clone();
function olcer(t) { // aynanın çevresindeki ses ölçer
  const p = Z.kapiPx(0, -.58, .16), R0 = 194, A = v => Math.PI * (.8 + 1.4 * kis(v)), yay = (a, b, r, k) => { g.beginPath(); g.arc(p.x, p.y, R0, A(a), A(b)); g.strokeStyle = r; g.lineWidth = k; g.stroke(); }; g.lineCap = 'round'; g.shadowColor = 'rgba(10,20,20,.5)'; g.shadowBlur = 14; yay(0, 1, K.mur, 46); g.shadowColor = 'transparent';
  g.lineCap = 'butt'; yay(0, BANT[0] - .008, '#4d7f86', 30); yay(BANT[0], BANT[1], D.gorev ? '#7dff9e' : '#4fae6a', 30); yay(BANT[1] + .008, YUKSEK - .004, '#ffb928', 30); yay(YUKSEK + .004, 1, '#d62a24', 30); const v = D.v, a = A(v), hot = v > YUKSEK, X = p.x + Math.cos(a) * R0, Y = p.y + Math.sin(a) * R0; g.lineCap = 'round';
  g.save(); g.translate(X, Y); g.rotate(a + Math.PI / 2); const o = 1 + v * .35; g.scale(o, o); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 10; g.fillStyle = hot ? '#ff3b2a' : '#fff4de'; g.beginPath(); g.arc(0, 0, 27, 0, TAU); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = hot ? '#fff' : K.mur; g.beginPath(); g.roundRect(-6, -14, 12, 18, 6); g.fill(); g.strokeStyle = g.fillStyle; g.lineWidth = 3.5; g.beginPath(); g.arc(0, -3, 11, .15, Math.PI - .15); g.stroke(); g.fillRect(-1.75, 8, 3.5, 6); g.restore();
}
function sagTaraf(t) { const az = D.kalan < 11, n = `${Math.ceil(D.kalan)}`; baslik(n, 906, 1104, az ? 168 + Math.sin(t * 14) * 6 : 152, { ust: az ? '#ff6a4d' : '#fff', alt: az ? '#5c0d0a' : '#0a3f3e' }); yazi('saniye', 906, 1196, 36, '#fff', { f: 'Rubik', cizgi: '#0a3f3e', kal: 9 }); for (let i = 0; i < 3; i++) { const v = i < 3 - D.ihlal; g.globalAlpha = v ? 1 : .38; C.boncuk(844 + i * 62, 1250, 25, v ? 1 : 0, 540, 600); } g.globalAlpha = 1; }
function solTaraf(t) { // şimdi ne yapmalı
  const x = 24, y = 1000, w = 312, h = 268, cx = x + w / 2, cubuk = (v, Y, r) => { g.fillStyle = 'rgba(42,21,17,.22)'; g.beginPath(); g.roundRect(x + 24, Y, w - 48, 24, 12); g.fill(); if (v > .02) { g.fillStyle = r; g.beginPath(); g.roundRect(x + 24, Y, Math.max(24, (w - 48) * kis(v)), 24, 12); g.fill(); } };
  if (D.gorev) { const q = D.gorev, b = ara(1.35, 1, kis(q.s * 6)); g.save(); g.translate(cx, y + h / 2); g.scale(b, b); g.rotate(-.03 + Math.sin(t * 5) * .008); g.translate(-cx, -y - h / 2); kagit(x, y, w, h, '#fff6c8', { golge: 16 }); etiket('FISILDA', cx, y + 4, 40, { zemin: K.yesil, renk: '#fff', aci: .02 }); const L = satirlar(`“${q.m}”`, w - 40, 44).slice(0, 3); L.forEach((l, i) => yazi(l, cx, y + 116 + (i - (L.length - 1) / 2) * 48, 44, K.mur, { f: 'Rubik', en: w - 36 })); cubuk(q.dolu, y + 192, '#2f9a4a'); cubuk(1 - q.s / q.sure, y + 226, '#d62a24'); g.restore(); }
  else if (D.olay?.ad === 'telefon') { etiket('Sustur!', 172, 958, 50, { zemin: K.kir, renk: '#fff', aci: -.05, buyu: 1 + .06 * Math.sin(t * 20) }); g.fillStyle = 'rgba(20,8,6,.7)'; g.beginPath(); g.roundRect(40, 1262, 270, 26, 13); g.fill(); g.fillStyle = '#ffb928'; g.beginPath(); g.roundRect(40, 1262, Math.max(26, 270 * kis(D.olay.bas)), 26, 13); g.fill(); }
  else if (D.tamam > 0) etiket('Duymadılar', 180, 1120, 50, { zemin: K.yesil, renk: '#fff', aci: -.05, buyu: 1 + .3 * kis(D.tamam - .9), en: 280 });
  else if (!D.sahteAn) { baslik('Sus!', 158, 1166, 100, { alt: '#0a3f3e', aci: -.05 }); etiket('duyuyorlar', 158, 1248, 34, { aci: .02 }); }
}
function altTaraf(t) {
  const y = 1306, h = 76, p = kis(D.begeni / 120), cal = D.zilCal > .4; kagit(34, y - 6, 500, h + 12, K.mur); g.fillStyle = cal ? K.altin : '#ff4766'; g.fillRect(40, y, 488 * (cal ? 1 : p), h); g.save(); g.beginPath(); g.rect(40, y, 488 * (cal ? 1 : p), h); g.clip(); g.fillStyle = 'rgba(255,255,255,.2)'; for (let i = -2; i < 14; i++) { g.save(); g.translate(40 + i * 44 + (t * 30 % 44), y); g.transform(1, 0, -.6, 1, 0, 0); g.fillRect(0, 0, 18, h); g.restore(); } g.restore(); g.drawImage(Z.ik.kalp, 44, y - 4 + Math.sin(t * 6) * 3, 84, 84); yazi(cal ? 'DING DONG!' : 'BEĞEN, zile bas', 136, y + 40, 41, '#fff', { f: 'Rubik', al: 'left', cizgi: '#5c1020', kal: 8, en: 380 });
  kagit(548, y - 6, 498, h + 12, K.mavi); g.drawImage(Z.ik.balon, 556, y - 6, 84, 84); yazi('YORUM YAZ, seslen', 650, y + 40, 41, '#fff', { f: 'Rubik', al: 'left', cizgi: '#0d1f6a', kal: 8, en: 380 }); hediyeSeridi(Z.ik, HEDIYE, 40, 1408, 1000, { vur: D.hVur });
}
function not_(o) { // kapının altından atılan not
  const son = D.gelen.length ? 'Kapıdaki herkes ve ' + D.gelen.slice(-2).map(k => k.ad).join(', ') : 'Kapıdaki herkes'; g.save(); g.translate(540, ara(1900, 684, o)); g.rotate(ara(.8, -.03, o)); g.scale(ara(.5, 1, o), ara(.5, 1, o)); kagit(-410, -270, 820, 560, '#fff6c8', { golge: 26, s: 12 }); g.strokeStyle = 'rgba(26,63,196,.2)'; g.lineWidth = 3; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(-396, -158 + i * 66); g.lineTo(396, -158 + i * 66); g.stroke(); } g.strokeStyle = 'rgba(214,42,36,.45)'; g.beginPath(); g.moveTo(-330, -260); g.lineTo(-330, 280); g.stroke(); g.save(); g.rotate(.03); g.fillStyle = 'rgba(255,185,40,.85)'; g.fillRect(-90, -292, 180, 46); g.restore();
  satirlar(T().not, 660, 58, 'Afis').slice(0, 5).forEach((l, i) => yazi(l, -306, -186 + i * 66, 56, '#1b2f7a', { al: 'left', en: 690 })); satirlar(son, 660, 36).slice(0, 2).forEach((l, i) => yazi(l, -306, 198 + i * 44, 36, K.kir, { f: 'Rubik', al: 'left', en: 680 })); g.restore();
}
function hatira() { // hatıra fotoğrafı
  const s = D.s, e = 1 - Math.pow(1 - kis(s * 1.8), 3), k = D.kazandi; g.fillStyle = 'rgba(16,8,6,.62)'; g.fillRect(0, 0, 1080, 1920); g.save(); g.translate(540, 830); g.rotate(ara(.6, k ? -.025 : .025, e)); g.scale(ara(1.8, 1, e), ara(1.8, 1, e)); g.globalAlpha = kis(s * 4); kagit(-480, -640, 960, 1290, '#fffaf0', { golge: 40, s: 4 }); g.globalAlpha = 1; g.save(); g.beginPath(); g.rect(-440, -600, 880, 760); g.clip(); g.drawImage(grupFoto, -440, -600);
  const q = g.createRadialGradient(0, -230, 260, 0, -220, 640); q.addColorStop(0, 'rgba(60,20,0,0)'); q.addColorStop(1, 'rgba(50,16,4,.45)'); g.fillStyle = q; g.fillRect(-440, -600, 880, 760); g.restore();
  // Kürşat: kazandıysa delikten bakar, basıldıysa fotoğrafa yapıştırılır
  const X = k ? 292 : 0, Y = k ? -448 : 40, r = k ? 118 : 150; g.save(); g.translate(X, Y); g.rotate(k ? .06 : -.05); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 22; g.shadowOffsetY = 8; if (k) { const p = g.createLinearGradient(-r, -r, r, r); p.addColorStop(0, '#ffe7a0'); p.addColorStop(.5, '#c98a28'); p.addColorStop(1, '#7a4a12'); g.fillStyle = p; g.beginPath(); g.arc(0, 0, r + 24, 0, TAU); g.fill(); g.shadowColor = 'transparent'; g.beginPath(); g.arc(0, 0, r, 0, TAU); } else { g.fillStyle = '#fffaf0'; g.beginPath(); g.ellipse(0, 0, r * .92 + 14, r * 1.08 + 14, 0, 0, TAU); g.fill(); g.shadowColor = 'transparent'; g.beginPath(); g.ellipse(0, 0, r * .92, r * 1.08, 0, 0, TAU); } g.clip(); g.drawImage(foto, -r, -r * 1.18, r * 2, r * 2.36); g.restore();
  g.fillStyle = `rgba(255,255,255,${kis(1.9 - s * 1.9)})`; g.fillRect(-440, -600, 880, 760);
  const ad = D.herkes.size ? [...D.herkes] : [T().kim], gs = ad.slice(-18); baslik(k ? 'Evde yoktuk hatırası' : 'Kapıda basıldık hatırası', 0, 246, 74, { ust: k ? '#1c948c' : '#d62a24', alt: '#fff4de', kal: .03, en: 860 }); yazi('Kapıdakiler', 0, 324, 34, K.mur, { f: 'Rubik' }); const b = gs.length > 10 ? 42 : 52, L = satirlar(gs.join(', ') + (ad.length > 18 ? ` ve ${ad.length - 18} kişi daha` : ''), 850, b).slice(0, 4); L.forEach((l, i) => yazi(l, 0, 470 + (i - (L.length - 1) / 2) * b * 1.28, b, K.mavi, { f: 'Rubik', en: 870 })); g.restore();
  if (s > 1.2) etiket(`Sıradaki: ${TURLAR[(D.tur + 1) % TURLAR.length].kim}`, 540, 1520, 46, { zemin: K.altin, aci: -.012 });
}

const canli = panelKur({
  baslik: 'Evde Yokuz', baslaYazi: 'Kapıyı çaldır', ipucu: 'kapının ardından seslen', mikrofon: true,
  nasil: '90 saniye ses çıkarma. “Fısılda” çıkınca yazanı fısılda. Telefon çalarsa boşluk tuşunu basılı tut. Mikrofon yokken boşluk tuşu fısıldar.',
  ekler: '<label>Mikrofon hassasiyeti <input type="range" id="hassas" min="0" max="100" value="50"></label><label>Yorumlar sesli okunsun <input type="checkbox" id="konus" disabled></label><p id="konusdurum">Türkçe ses aranıyor...</p>',
  basla() { turBasla(0); }, sil() { D.sozler = []; globalThis.speechSynthesis?.cancel(); }, canli: { yorum, begeni, hediye },
  dugmeler: [['Turlar', TURLAR.map((x, i) => [x.kim, () => turBasla(i)])], ['Dene', [['Zil çalsın', k => { if (oynuyor()) { D.zilAd = k; zilCal(); } }], ['Telefon çalsın', () => { D.telSira = 0; }], ['Gitmiş gibi yapsınlar', () => { D.gittiler = false; D.sahteGidis = 0; }]]]],
});
basmaKur(tuval, v => basili = v); sesBul(); globalThis.speechSynthesis?.addEventListener?.('voiceschanged', sesBul);
export const oyun = { Z, get D() { return D; }, adim, ciz, yorum, begeni, hediye, gec, turBasla, duydular, mik, ses }; window.oyun = oyun; window.canli = canli;
let once = 0; function dongu(z) { const dt = Math.min(.05, (z - once) / 1000); once = z; yuzOku(z); adim(dt); ciz(dt); requestAnimationFrame(dongu); }
Promise.all(['90px Afis', '700 40px Rubik'].map(f => document.fonts.load(f, 'AşığİÂ“'))).then(() => requestAnimationFrame(z => { once = z; dongu(z); }));
