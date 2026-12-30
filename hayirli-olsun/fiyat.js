// Yorumdaki fiyatı okur: "500", "500 lira", "1.500 TL", "2 bin", "2,5 bin", "bin beş yüz", "2k". Bulamazsa null.
import { duz } from '../ortak/canli.js';
const sade = s => s.replace(/[çğıöşüâ]/g, c => 'cgiosua'['çğıöşüâ'.indexOf(c)]);
const SOZ = { bir: 1, iki: 2, uc: 3, dort: 4, bes: 5, alti: 6, yedi: 7, sekiz: 8, dokuz: 9, on: 10, yirmi: 20, otuz: 30, kirk: 40, elli: 50, altmis: 60, yetmis: 70, seksen: 80, doksan: 90 };
const DOLGU = /^(tl|try|lira|liraya|liradan|kagit|papel|abi|abla|kursat|en|fazla|az|son|ver|veririm|verdim|verelim|olsun|olur|olsa|benden|ben|hadi|tamam|al|aldim|den|dan|e|a|ye|ya|evet|usta|kardes|kardesim|reis|hayirli|teklif|fiyat|diyorum|derim|der)$/;
const BITISIK = new RegExp(`^(?:${[...Object.keys(SOZ), 'yuz', 'bin', 'bucuk'].join('|')})+$`), PARCA = new RegExp([...Object.keys(SOZ), 'yuz', 'bin', 'bucuk'].join('|'), 'g'); // "beşyüz", "binbeşyüz"
const say = s => { // "1.500" ve "1 500" binliktir, "1,5" ve "1.5" ondalıktır
  if (/^\d{1,3}([.,]\d{3})+([.,]\d{1,2})?$/.test(s)) return +s.replace(/([.,])\d{1,2}$/, (m, a) => m.length < 4 ? '' : m).replace(/[.,]/g, ''); return parseFloat(s.replace(',', '.')); };
export function fiyat(metin) {
  let m = sade(duz(metin)).replace(/₺/g, ' tl ').replace(/['’](y?[ea]|d[ea]n|t[ea]n|lik|luk)\b/g, ' ').replace(/(\d)\s(?=\d{3}(\D|$))/g, '$1');
  const T = m.match(/\d+(?:[.,]\d+)*|[a-z]+/g); if (!T || T.length > 9) return null;
  if (/\d/.test(m)) { // harfe yapışık sayı (kaptan61, 3d) fiyat değildir
    for (const e of m.matchAll(/(^|[^a-z\d.,])(\d+(?:[.,]\d+)*)[.,!?]*\s*([a-z]*)(?:\s+(\d{1,3})(?!\d))?/g)) { const v = say(e[2]), b = e[3], yap = /\d[.,]*[a-z]/.test(e[0].trim()); if (yap && !/^(tl|lira|liraya|bin|binlik|k|e|a|ye|ya|try)$/.test(b)) continue; const kat = /^(bin|binlik|k)$/.test(b) ? 1000 : b === 'milyon' ? 1e6 : b === 'yuz' ? 100 : 1; if (/^(saat|dakika|dk|sn|saniye|kere|kez|tane|numara|yil|yas|yasinda|gun|kisi)$/.test(b)) continue; const s = Math.round(v * kat + (kat === 1000 && e[4] ? +e[4] : 0)); return s > 0 ? Math.min(s, 1e7) : null; } return null; }
  let top = 0, ara = 0, var_ = false, bucuk = false; // yalnızca sayı sözcüklerinden oluşan yorumlar
  for (const t of T.flatMap(q => BITISIK.test(q) ? q.match(PARCA) : [q])) { if (SOZ[t]) { ara += SOZ[t]; var_ = true; } else if (t === 'bucuk') bucuk = true; else if (t === 'yuz' || t === 'yuze') { const s = ara % 10; ara = ara - s + (s || 1) * 100; var_ = true; } else if (t === 'bin' || t === 'bine') { top += (ara || 1) * 1000 + (bucuk ? 500 : 0); bucuk = false; ara = 0; var_ = true; } else if (!DOLGU.test(t)) return null; }
  const s = top + ara; return var_ && s ? s : null;
}
export const ortanca = l => { const s = [...l].sort((a, b) => a - b), n = s.length; return n ? n % 2 ? s[n >> 1] : (s[n / 2 - 1] + s[n / 2]) / 2 : null; };
