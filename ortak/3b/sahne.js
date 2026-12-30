// Minyatür set: kamera, ışıklar, görüntü sonrası işlemler.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
const SON = { uniforms: { tDiffuse: { value: null }, uKoyu: { value: .55 }, uTon: { value: new THREE.Color(1, 1, 1) }, uZaman: { value: 0 }, uBulanik: { value: .7 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: `varying vec2 vUv; uniform sampler2D tDiffuse; uniform float uKoyu,uZaman,uBulanik; uniform vec3 uTon;
  void main(){ // üst ve alt kenarda alan derinliği: küçücük bir sete bakıyormuş hissi
    float b=uBulanik*(smoothstep(.72,1.,vUv.y)+smoothstep(.2,0.,vUv.y)); vec3 c=vec3(0.); float t=0.;
    if(b>.01){ for(int i=0;i<12;i++){ float a=float(i)*2.39996, r=sqrt(float(i)+.5)*.0011*b*2.4; vec2 k=vec2(cos(a),sin(a)*.5625)*r*1.4; c+=texture2D(tDiffuse,vUv+k).rgb; t+=1.; } c/=t; } else c=texture2D(tDiffuse,vUv).rgb;
    vec2 q=vUv-.5; float v=1.-uKoyu*smoothstep(.22,.78,length(q*vec2(1.05,.82)));
    c=mix(c,c*c*(3.-2.*c),.22); gl_FragColor=vec4(c*v*uTon,1.); }` };
const TELEFON = matchMedia('(pointer:coarse)').matches; // telefonda daha düşük çözünürlükle başlar
export function sahneKur(tuval, { fov = 56, isik = .35, kalite = TELEFON ? .67 : 1 } = {}) {
  const r = new THREE.WebGLRenderer({ canvas: tuval, antialias: false, powerPreference: 'high-performance' });
  r.setPixelRatio(1); r.setSize(1080 * kalite, 1920 * kalite, false); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05; r.localClippingEnabled = true;
  const sahne = new THREE.Scene(), kam = new THREE.PerspectiveCamera(fov, 9 / 16, .1, 80), pm = new THREE.PMREMGenerator(r);
  sahne.environment = pm.fromScene(new RoomEnvironment(), .04).texture; sahne.environmentIntensity = isik;
  const hedef = new THREE.WebGLRenderTarget(1080 * kalite, 1920 * kalite, { type: THREE.HalfFloatType, samples: 4, stencilBuffer: true });
  const b = new EffectComposer(r, hedef), parilti = new UnrealBloomPass(new THREE.Vector2(540, 960), .09, .45, 1.6), son = new ShaderPass(SON);
  b.addPass(new RenderPass(sahne, kam)); b.addPass(parilti); b.addPass(new OutputPass()); b.addPass(son);
  const kalAyar = k => { r.setSize(1080 * k, 1920 * k, false); b.setSize(1080 * k, 1920 * k); };
  let yavas = 0, kal = kalite; const olc = dt => { yavas = dt > .027 ? yavas + dt : Math.max(0, yavas - dt * 2); if (yavas > 2.5 && kal > .55) { kal = Math.max(.55, kal - .15); kalAyar(kal); yavas = 0; } }; // zayıf bilgisayarda çözünürlüğü kendisi düşürür
  // kamera: sarsıntı ve yumuşak geçiş
  const D = { yer: new THREE.Vector3(), bak: new THREE.Vector3(), yer0: null, bak0: new THREE.Vector3(), sars: 0, fov, egik: 0 };
  function cek(t, dt) {
    olc(dt);
    if (!D.yer0) { D.yer0 = D.yer.clone(); D.bak0.copy(D.bak); D.f = D.fov; }
    const k = 1 - Math.exp(-dt * (D.hiz ?? 5)); D.yer0.lerp(D.yer, k); D.bak0.lerp(D.bak, k); D.f += (D.fov - D.f) * k; D.sars = Math.max(0, D.sars - dt * 1.7);
    const s = D.sars * D.sars * .32; kam.position.copy(D.yer0); kam.position.x += Math.sin(t * .7) * .035 + Math.sin(t * 61) * s; kam.position.y += Math.sin(t * .93) * .03 + Math.cos(t * 53) * s;
    kam.fov = D.f; kam.updateProjectionMatrix(); kam.lookAt(D.bak0); kam.rotateZ(D.egik + Math.sin(t * 47) * s * .12); b.render(dt);
  }
  return { r, sahne, kam, D, cek, parilti, son: son.uniforms, kalAyar };
}
export function lamba(sahne, renk, guc, yer, bak, { aci = .7, yumusak = .8, golge = 2048, mesafe = 0 } = {}) {
  const l = new THREE.SpotLight(renk, guc, mesafe, aci, yumusak, 1.6); l.position.set(...yer); l.target.position.set(...bak); sahne.add(l, l.target);
  if (golge) { l.castShadow = true; l.shadow.mapSize.set(golge, golge); l.shadow.bias = -.0004; l.shadow.normalBias = .03; l.shadow.radius = 5; l.shadow.camera.near = 1; l.shadow.camera.far = 40; } return l;
}
// sahnedeki noktayı 1080x1920 yazı katmanına çevirir
const _v = new THREE.Vector3(); export const ekran = (kam, p) => { _v.copy(p).project(kam); return { x: (_v.x * .5 + .5) * 1080, y: (.5 - _v.y * .5) * 1920, on: _v.z < 1 }; };
