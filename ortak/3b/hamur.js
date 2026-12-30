// Plastilin: bütün 3B nesneler bu malzemeyle yapılır. Parmak izi ve ezik izleri gölgelendiricide üretilir, resim dosyası yoktur.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export { THREE, mergeGeometries };
export const U = { kaynama: { value: 0 } }; // kukla animasyonunda hamur her pozda azıcık kıpırdar
const GURULTU = /* glsl */`
varying vec3 vOb; uniform float uKaynama, uIz, uTel;
float hR(vec3 p){ p=fract(p*.3183099+vec3(.71,.113,.419)); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vN(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(hR(i),hR(i+vec3(1,0,0)),f.x),mix(hR(i+vec3(0,1,0)),hR(i+vec3(1,1,0)),f.x),f.y),mix(mix(hR(i+vec3(0,0,1)),hR(i+vec3(1,0,1)),f.x),mix(hR(i+vec3(0,1,1)),hR(i+vec3(1,1,1)),f.x),f.y),f.z); }
float yuzey(vec3 p){
  float n=vN(p*3.1+uKaynama*.35), h=.05*n+.012*vN(p*9.)*(1.-smoothstep(.15,.6,fwidth(p.x*9.)+fwidth(p.y*9.)));
  float yama=smoothstep(.56,.74,vN(p*1.9+3.7)); float a=p.x*1.1+p.y*.7+vN(p*2.3)*1.5+p.z*.5;
  float sik=1.-smoothstep(.5,1.5,fwidth(a*74.)); h+=.0022*yama*sik*sin(a*74.);
  if(uTel>0.) h+=uTel*.03*sin(atan(p.x,p.z)*26.+vN(p*4.)*5.+p.y*3.);
  return h*uIz; }
vec3 kabart(vec3 yer, vec3 n, float h, float yon){ vec3 sx=dFdx(yer), sy=dFdy(yer), a=cross(sy,n), b=cross(n,sx); float d=dot(sx,a)*yon; vec3 g=sign(d)*(dFdx(h)*a+dFdy(h)*b); return normalize(abs(d)*n-g); }`;
const bellek = new Map();
export function hamur(renk, { puruz = .58, iz = 1, cila = .12, tel = 0, isi = .3, ek = {} } = {}) {
  const k = Object.keys(ek).length ? Symbol() : JSON.stringify([renk, puruz, iz, cila, tel, isi]); if (bellek.has(k)) return bellek.get(k);
  const m = new THREE.MeshPhysicalMaterial({ color: renk, roughness: puruz, clearcoat: cila, clearcoatRoughness: .4, ...ek });
  m.onBeforeCompile = s => {
    s.uniforms.uKaynama = U.kaynama; s.uniforms.uIz = { value: iz }; s.uniforms.uTel = { value: tel }; s.uniforms.uIsi = { value: isi };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOb;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOb = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uIsi;' + GURULTU)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n float hY=yuzey(vOb); normal=kabart(-vViewPosition,normal,hY,faceDirection);')
      .replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb*=.93+.14*vN(vOb*2.4+9.);')
      // ışık kenarlardan hamurun içine sızar
      .replace('#include <opaque_fragment>', 'float kn=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.6); outgoingLight+=diffuseColor.rgb*kn*uIsi;\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => 'hamur'; bellek.set(k, m); return m;
}
// --- biçimler: hepsi gerçek boyutunda üretilir ki parmak izleri her parçada aynı büyüklükte dursun ---
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export function kure(rx, ry = rx, rz = rx, { n = 32, bic } = {}) {
  const g = new THREE.SphereGeometry(1, n, Math.round(n * .75)), p = g.attributes.position, v = V();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); if (bic) bic(v); p.setXYZ(i, v.x * rx, v.y * ry, v.z * rz); }
  g.computeVertexNormals(); dikis(g, n); return g;
}
function dikis(g, n) { // kürenin birleşme çizgisinde ışık kırılmasın
  const N = g.attributes.normal, s = n + 1; for (let r = 0; r * s < N.count; r++) { const a = r * s, b = a + n, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), u = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / u, y / u, z / u); N.setXYZ(b, x / u, y / u, z / u); }
}
export const kutu3 = (x, y, z, r = .1, s = 4) => new RoundedBoxGeometry(x, y, z, s, r);
export function sosis(noktalar, r, { n = 24, k = 12, uc = true, bic } = {}) { // eğri boyunca yuvarlanmış hamur; r sayı ya da t=>r
  const e = new THREE.CatmullRomCurve3(noktalar), R = typeof r === 'number' ? () => r : r;
  const g = new THREE.TubeGeometry(e, n, 1, k, false), p = g.attributes.position, v = V(), c = V();
  for (let i = 0; i <= n; i++) { const t = i / n; e.getPointAt(t, c); const rr = R(t); for (let j = 0; j <= k; j++) { const q = i * (k + 1) + j; v.fromBufferAttribute(p, q).sub(c).multiplyScalar(rr).add(c); p.setXYZ(q, v.x, v.y, v.z); } }
  g.computeVertexNormals(); const l = [g];
  if (uc) for (const t of [0, 1]) { const rr = R(t); if (rr > .004) { const s = new THREE.SphereGeometry(rr, k, Math.max(6, k * .7 | 0)); e.getPointAt(t, c); s.translate(c.x, c.y, c.z); l.push(s); } }
  return mergeGeometries(l.map(x => { x = x.index ? x.toNonIndexed() : x; return x; }));
}
export const birlestir = l => mergeGeometries(l.map(g => g.index ? g.toNonIndexed() : g));
export const tasi = (g, x, y, z, rx = 0, ry = 0, rz = 0) => { if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); if (rz) g.rotateZ(rz); return g.translate(x, y, z); };
export function ag(g, m, x = 0, y = 0, z = 0, { golge = true } = {}) { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = golge; return o; }
export const grup = (...c) => { const g = new THREE.Group(); g.add(...c); return g; };
export function doku(w, h, ciz, { tekrar, renk = true } = {}) { const c = document.createElement('canvas'); c.width = w; c.height = h; ciz(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); if (renk) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (tekrar) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...tekrar); } return t; }
export function tohum(s) { return () => (s = (s * 16807) % 2147483647) / 2147483647; }
