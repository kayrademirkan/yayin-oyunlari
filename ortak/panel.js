// Üç oyunun ortak kontrol paneli. H gizler, X ekrandaki yorumları siler.
import { Canli } from './canli.js';
import { yuz, kameraAc, kameraKapat } from './yuz.js';
import { mik, mikAc, mikKapat } from './mikrofon.js';
import { sesAc, sesDuzeyi } from './ses.js';
export const $ = id => document.getElementById(id);
// { baslik, nasil, basla, ipucu, bitis, sil(), dugmeler: [[baslik, [[yazi, islev]]]], ekler: html, canli: {yorum,begeni,hediye,takip}, kameraAcildi(), mikrofon: true }
export function panelKur(a) {
  document.title = a.baslik;
  $('panel').innerHTML = `<h1>${a.baslik}</h1><p>${a.nasil}</p><button class="ana" id="basla">${a.baslaYazi}</button>
  <h2>Yayına bağla</h2><button class="tam" id="bagla">TikFinity'ye bağlan</button><p id="canlidurum">Bağlı değil</p>
  <h2>Oyuncu</h2><button class="tam" id="kamera">Kameramı aç</button><p id="durum">Kamera kapalı, plastilin karakter oynuyor.</p>
  ${a.mikrofon ? '<button class="tam" id="mikrofon">Mikrofonumu aç</button><p id="mikdurum">Mikrofon kapalı. Yayında kulaklık tak, yoksa oyunun sesi de mikrofona girer.</p>' : ''}
  <label>Bot oynasın <input type="checkbox" id="bot" checked></label>${a.ekler ?? ''}
  <h2>Sohbeti dene</h2><form id="yorumform"><div class="satir"><input id="ad" value="izleyici" maxlength="14" aria-label="İzleyici adı"></div>
  <div class="satir"><input id="yorum" placeholder="${a.ipucu}" maxlength="90" aria-label="Yorum"><button>Yolla</button></div></form>
  <div class="izgara"><button data-b="50">50 beğeni</button><button data-j="1">Küçük hediye</button><button data-j="30">Orta hediye</button><button data-j="300">Büyük hediye</button></div>
  <label>Sahte sohbet aksın <input type="checkbox" id="sahte" checked></label><button class="tam" id="sil">Ekrandaki yorumları sil (X)</button><div id="ozel"></div>
  <h2>Ses</h2><label>Düzey <input type="range" id="ses" min="0" max="100" value="60"></label><p>H tuşu paneli gizler. <a href="../">Bütün oyunlar</a></p>`;
  const canli = new Canli(a.canli, (m, bagli) => { $('canlidurum').textContent = m; if (bagli) $('sahte').checked = false; }), kim = () => $('ad').value.trim() || 'izleyici';
  $('basla').onclick = () => { sesAc(); a.basla(); $('basla').textContent = 'Baştan başlat'; $('basla').blur(); };
  $('bagla').onclick = () => { if (canli.istek) { canli.kes(); $('bagla').textContent = "TikFinity'ye bağlan"; } else { canli.baglan(); $('bagla').textContent = 'Bağlantıyı kes'; } $('bagla').blur(); };
  $('kamera').onclick = async () => {
    if (yuz.acik) { kameraKapat(); $('kamera').textContent = 'Kameramı aç'; $('durum').textContent = 'Kamera kapalı, plastilin karakter oynuyor.'; return; }
    $('durum').textContent = 'Kamera ve yüz takibi açılıyor...'; $('kamera').disabled = true;
    try { await kameraAc(); $('bot').checked = false; $('kamera').textContent = 'Kamerayı kapat'; $('durum').textContent = 'Kamera açık. Görüntü bu bilgisayardan çıkmıyor.'; a.kameraAcildi?.(); }
    catch (e) { kameraKapat(); $('durum').textContent = e.name === 'NotAllowedError' ? 'Kamera izni verilmedi. Adres çubuğundan izin verip tekrar dene.' : 'Kamera açılamadı: ' + e.message; }
    $('kamera').disabled = false; $('kamera').blur();
  };
  if (a.mikrofon) $('mikrofon').onclick = async () => {
    if (mik.acik) { mikKapat(); $('mikrofon').textContent = 'Mikrofonumu aç'; $('mikdurum').textContent = 'Mikrofon kapalı.'; return; }
    try { await mikAc(); $('bot').checked = false; $('mikrofon').textContent = 'Mikrofonu kapat'; $('mikdurum').textContent = 'Mikrofon açık. Sesin kaydedilmiyor.'; }
    catch (e) { mikKapat(); $('mikdurum').textContent = e.name === 'NotAllowedError' ? 'Mikrofon izni verilmedi. Adres çubuğundan izin verip tekrar dene.' : 'Mikrofon açılamadı: ' + e.message; }
    $('mikrofon').blur();
  };
  $('yorumform').onsubmit = e => { e.preventDefault(); canli.yorum(kim(), $('yorum').value); $('yorum').value = ''; };
  document.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { canli.begeni(kim(), +b.dataset.b); b.blur(); });
  document.querySelectorAll('[data-j]').forEach(b => b.onclick = () => { canli.hediye(kim(), +b.dataset.j, 'deneme'); b.blur(); });
  $('sil').onclick = () => { a.sil(); $('sil').blur(); }; $('ses').oninput = e => sesDuzeyi(e.target.value / 100);
  for (const [baslik, liste] of a.dugmeler ?? []) { const h = document.createElement('h2'), k = document.createElement('div'); h.textContent = baslik; k.className = 'izgara'; for (const [y, f] of liste) { const b = document.createElement('button'); b.textContent = y; b.onclick = () => { f(kim()); b.blur(); }; k.append(b); } $('ozel').append(h, k); }
  // Gerçek yayında sahte izleyici gösterilmesin: sahte sohbet açıkken sahnede etiketi durur.
  // sahne üstü düğmeler: telefonda panel açmadan oynanır. H ile panelle birlikte gizlenir.
  const ust = document.createElement('div'); ust.id = 'ustdugme'; ust.innerHTML = `<a href="../">‹ Oyunlar</a><button id="ayar" aria-expanded="false">Ayarlar</button>`; $('sahne').append(ust);
  const dokun = matchMedia('(pointer:coarse)').matches, tarif = dokun ? a.nasil.replace(/[Bb]oşluk tuşunu basılı tut/g, m => m[0] === 'B' ? 'Ekrana basılı tut' : 'ekrana basılı tut').replace(/[Bb]oşluk tuşuna bas/g, m => m[0] === 'B' ? 'Ekrana dokun' : 'ekrana dokun').replace(/boşluğa bas/g, 'ekrana dokun').replace(/boşluk tuşu fısıldar/g, 'ekrana basmak fısıldar').replace(/[Bb]oşluk tuşu/g, 'ekrana dokunmak') : a.nasil;
  if (dokun) $('panel').querySelector('p').textContent = tarif;
  const ilk = document.createElement('div'); ilk.id = 'ilk'; ilk.innerHTML = `<p></p><button id="ilkbasla">Ben oynayacağım</button><button id="ilkizle">Önce izleyeyim</button>`; ilk.firstChild.textContent = tarif; $('sahne').append(ilk);
  $('ilkbasla').onclick = () => { $('bot').checked = false; $('basla').click(); }; $('ilkizle').onclick = () => { $('bot').checked = true; $('basla').click(); }; $('basla').addEventListener('click', () => { ilk.remove(); document.body.classList.remove('panelacik'); });
  $('ayar').onclick = () => { const v = document.body.classList.toggle('panelacik'); $('ayar').setAttribute('aria-expanded', v); $('ayar').textContent = v ? 'Kapat' : 'Ayarlar'; $('ayar').blur(); };
  const et = document.createElement('div'); et.id = 'deneme'; et.textContent = 'Deneme sohbeti'; $('sahne').append(et);
  addEventListener('keydown', e => { if (yaziyor(e)) return; if (e.key === 'h' || e.key === 'H') document.body.classList.toggle('gizli'); if (e.key === 'x' || e.key === 'X') a.sil(); });
  return canli;
}
export const yaziyor = e => e.target.tagName === 'INPUT' && !/checkbox|range/.test(e.target.type);
// Boşluk tuşu veya sahneye basma: tek düğmeli kontrol
export function basmaKur(tuval, degis) {
  const el = v => { if (v) $('bot').checked = false; degis(v); };
  addEventListener('keydown', e => { if (e.code === 'Space' && !yaziyor(e)) { e.preventDefault(); if (!e.repeat) el(true); } });
  addEventListener('keyup', e => { if (e.code === 'Space' && !$('bot').checked) el(false); });
  addEventListener('blur', () => { if (!$('bot').checked) el(false); }); tuval.addEventListener('pointerdown', () => el(true)); addEventListener('pointerup', () => { if (!$('bot').checked) el(false); });
}
