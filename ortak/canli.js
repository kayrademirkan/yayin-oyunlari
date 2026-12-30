// Yayın olaylarının tek kapısı. Gerçek yayın: TikFinity Desktop'ın yerel WebSocket'i (belgesi: tikfinity.zerody.one/tiktok/dapi).
// Oyun yalnızca şu dört işlevi verir: yorum(ad, metin), begeni(ad, adet), hediye(ad, jeton, hediyeAdi), takip(ad)
const YASAK = ['amk', 'amq', 'aq', 'amına', 'amina', 'orospu', 'siktir', 'sikeyim', 'sikim', 'sikik', 'piç', 'yarrak', 'yarak', 'göt', 'ibne', 'kahpe', 'pezevenk', 'gavat'];
export const duz = s => String(s ?? '').toLocaleLowerCase('tr').replace(/\s+/g, ' ').trim();
export const kirli = s => duz(s).split(/[^\p{L}\p{N}]+/u).some(w => YASAK.some(k => k.length < 4 ? w === k : w.startsWith(k)));
const adla = d => { const a = String(d.nickname || d.uniqueId || 'izleyici').trim().slice(0, 14); return kirli(a) ? 'izleyici' : a; };
export const kademe = jeton => jeton >= 200 ? 3 : jeton >= 20 ? 2 : 1; // küçük, orta, büyük hediye

export class Canli {
  constructor(oyun, durum = () => {}) { this.o = oyun; this.durum = durum; this.seri = new Map(); this.istek = false; }
  yorum(ad, metin) { metin = String(metin ?? '').slice(0, 90); if (duz(metin) && !kirli(metin)) this.o.yorum?.(ad, metin.trim()); }
  begeni(ad, n) { if (n > 0) this.o.begeni?.(ad, Math.min(n, 500)); }
  hediye(ad, jeton, hAd = '') { if (jeton > 0) this.o.hediye?.(ad, jeton, hAd); }
  takip(ad) { this.o.takip?.(ad); }
  isle({ event, data: d } = {}) {
    if (!d) return; const ad = adla(d);
    if (event === 'chat') this.yorum(ad, d.comment);
    else if (event === 'like') this.begeni(ad, Number(d.likeCount) || 1);
    else if (event === 'follow') this.takip(ad);
    else if (event === 'gift') { // seri hediyede sayaç büyür; yalnızca artan kısmı say, bitiş mesajını ikinci kez sayma
      const k = `${d.userId ?? d.uniqueId}|${d.giftId}|${d.groupId ?? ''}`, n = Number(d.repeatCount) || 1, once = d.giftType === 1 ? this.seri.get(k) ?? 0 : 0, fark = n - once;
      if (d.giftType === 1) d.repeatEnd ? this.seri.delete(k) : this.seri.set(k, n);
      if (fark > 0) this.hediye(ad, fark * (Number(d.diamondCount) || 1), d.giftName || 'hediye');
    }
  }
  baglan(url = 'ws://localhost:21213/') {
    this.istek = true; this.durum('Bağlanıyor...'); clearTimeout(this.zam);
    const w = this.ws = new WebSocket(url);
    w.onopen = () => this.durum('Yayına bağlı', true);
    w.onmessage = e => { let m; try { m = JSON.parse(e.data); } catch { return; } this.isle(m); };
    w.onclose = () => { if (this.istek && this.ws === w) { this.durum('TikFinity bulunamadı. Uygulamayı aç, 4 saniyede bir yeniden denerim.'); this.zam = setTimeout(() => this.baglan(url), 4000); } };
  }
  kes() { this.istek = false; clearTimeout(this.zam); this.ws?.close(); this.durum('Bağlı değil'); }
}
