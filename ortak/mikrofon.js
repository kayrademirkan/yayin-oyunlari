// Mikrofon seviyesi: 0 = odanın sessizliği, ~0.35 = fısıltı, ~0.65 = konuşma, 1 = bağırma. Ses kaydedilmez, hiçbir yere gönderilmez.
export const mik = { acik: false, seviye: 0 };
let ac, akis, cozum, veri, taban = -60;
export async function mikAc() {
  akis = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: false }, video: false });
  ac = new AudioContext(); cozum = ac.createAnalyser(); cozum.fftSize = 1024; veri = new Float32Array(1024);
  ac.createMediaStreamSource(akis).connect(cozum); await ac.resume(); taban = -60; mik.acik = true;
}
export function mikKapat() { akis?.getTracks().forEach(t => t.stop()); ac?.close(); ac = null; mik.acik = false; mik.seviye = 0; }
export function mikOku(dt) {
  if (!mik.acik) return;
  cozum.getFloatTimeDomainData(veri); let t = 0; for (const v of veri) t += v * v;
  const db = 10 * Math.log10(t / veri.length + 1e-9);
  taban += (db - taban) * Math.min(1, dt * (db < taban ? 2 : .03)); // odanın gürültüsüne kendini ayarlar
  const h = Math.min(1, Math.max(0, (db - taban - 6) / 42)); mik.seviye += (h - mik.seviye) * Math.min(1, dt * (h > mik.seviye ? 25 : 7));
}
