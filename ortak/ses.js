// Ses temelleri. Bütün sesler üretilir; hazır kayıt veya telifli müzik yoktur.
let ac, ana, gurultu, duzey = 0.6;
export function sesAc() {
  if (!ac) {
    ac = new AudioContext(); ana = ac.createDynamicsCompressor(); const v = ana.cikis = ac.createGain(); v.gain.value = duzey; ana.connect(v).connect(ac.destination);
    gurultu = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = gurultu.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  ac.resume();
}
export function sesDuzeyi(v) { duzey = v; if (ana) ana.cikis.gain.value = v; }
export const simdi = () => ac?.state === 'running' ? ac.currentTime + 0.01 : null;
export function nota(f, t, sure, { tip = 'sine', g = 0.2, son = f, at = 0.006 } = {}) {
  const o = ac.createOscillator(), a = ac.createGain(); o.type = tip; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(son, t + sure);
  a.gain.setValueAtTime(0.0001, t); a.gain.exponentialRampToValueAtTime(g, t + at); a.gain.exponentialRampToValueAtTime(0.0001, t + sure); o.connect(a).connect(ana); o.start(t); o.stop(t + sure + 0.05);
}
export function his(t, sure, { f = 1000, q = 0.7, g = 0.2, at = 0.005 } = {}) {
  const s = ac.createBufferSource(), b = ac.createBiquadFilter(), a = ac.createGain(); s.buffer = gurultu; s.loop = true; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q;
  a.gain.setValueAtTime(0.0001, t); a.gain.exponentialRampToValueAtTime(g, t + at); a.gain.exponentialRampToValueAtTime(0.0001, t + sure); s.connect(b).connect(a).connect(ana); s.start(t); s.stop(t + sure + 0.05);
}
export const tel = (f, t, g = 0.15) => { nota(f, t, 0.5, { tip: 'triangle', g }); nota(f * 2, t, 0.25, { g: g / 3 }); };
export const dum = t => { nota(125, t, 0.28, { son: 52, g: 0.5 }); his(t, 0.05, { f: 420, g: 0.12 }); };
export const tek = t => his(t, 0.06, { f: 2700, q: 1.5, g: 0.16 });
export const para = t => [1976, 2637].forEach((f, i) => nota(f, t + i * 0.07, 0.35, { g: 0.09 }));
// sesler = { ad(t) {...} } -> çal('ad')
export const calici = sesler => (ad, gecikme = 0) => { const t = simdi(); if (t !== null) sesler[ad](t + gecikme); };
