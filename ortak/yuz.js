// Kamera ve yüz takibi. Görüntü bilgisayardan çıkmaz; model yerel dosyadan yüklenir.
export const yuz = { video: null, acik: false, cene: 0, gulme: 0, var: false, kutu: null };
let bulucu, sonKare = -1;
export async function kameraAc() {
  const akis = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
  const v = document.createElement('video'); v.srcObject = akis; v.muted = true; v.playsInline = true;
  yuz.video = v; await v.play();
  const { FaceLandmarker, FilesetResolver } = await import('./vendor/vision_bundle.mjs');
  const dosya = await FilesetResolver.forVisionTasks(new URL('./vendor/wasm', import.meta.url).href);
  const ayar = d => ({ baseOptions: { modelAssetPath: new URL('./vendor/face_landmarker.task', import.meta.url).href, delegate: d }, outputFaceBlendshapes: true, runningMode: 'VIDEO', numFaces: 1 });
  try { bulucu = await FaceLandmarker.createFromOptions(dosya, ayar('GPU')); }
  catch { bulucu = await FaceLandmarker.createFromOptions(dosya, ayar('CPU')); }
  yuz.acik = true;
}
export function kameraKapat() {
  yuz.video?.srcObject?.getTracks().forEach(t => t.stop());
  bulucu?.close(); bulucu = null; sonKare = -1;
  Object.assign(yuz, { video: null, acik: false, var: false, kutu: null, cene: 0, gulme: 0 });
}
export function yuzOku(simdi) {
  if (!yuz.acik || yuz.video.currentTime === sonKare) return;
  sonKare = yuz.video.currentTime;
  const r = bulucu.detectForVideo(yuz.video, simdi), s = r.faceBlendshapes?.[0]?.categories, n = r.faceLandmarks?.[0];
  yuz.var = !!s; if (!s) return;
  const al = ad => s.find(k => k.categoryName === ad)?.score ?? 0;
  yuz.cene = al('jawOpen');
  yuz.gulme = (al('mouthSmileLeft') + al('mouthSmileRight')) / 2;
  let x0 = 1, x1 = 0, y0 = 1, y1 = 0;
  for (const p of n) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); }
  const w = yuz.video.videoWidth, h = yuz.video.videoHeight, yeni = { x: (x0 + x1) / 2 * w, y: (y0 + y1) / 2 * h, h: (y1 - y0) * h };
  const k = yuz.kutu; // titremesin diye yumuşat
  yuz.kutu = k ? { x: k.x + (yeni.x - k.x) * .35, y: k.y + (yeni.y - k.y) * .35, h: k.h + (yeni.h - k.h) * .15 } : yeni;
}
