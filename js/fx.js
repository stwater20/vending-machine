// Coins you can hold, and everything that fizzes, steams or splashes.
import { T, TAU, clamp, v3 } from './gfx.js';
import { fontOf } from './label.js';
import { studio } from './can.js';

export const COIN_FONTS = { anton: '0123456789', kaku: 'かどの自販機専用・円千' };
const LOOK = { 10: ['#7c3f1d', '#d99058', '#f3bd8a', '#5a2a10'], 50: ['#7d848b', '#ced4d9', '#fbfcfd', '#4e565d'], 100: ['#878e95', '#d6dbdf', '#ffffff', '#4e565d'], 500: ['#9a7a26', '#e6c868', '#fff2bd', '#6d5212'] };
export const SIZE = { 10: 23.5, 50: 21, 100: 22.6, 500: 26.5 };
/** House tokens: nobody could mistake these for real yen, but every slot in the game takes them. */
export function coinArt(v, S = 256) {
  const cv = document.createElement('canvas'); cv.width = cv.height = S; const c = cv.getContext('2d'), R = S / 2, [dk, md, lt, ink] = LOOK[v]; c.translate(R, R);
  const face = (r, a, b, d) => { const g = c.createLinearGradient(-r * .7, -r, r * .7, r); g.addColorStop(0, d); g.addColorStop(.38, b); g.addColorStop(.62, b); g.addColorStop(1, a); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); };
  face(R * .985, dk, md, lt); c.strokeStyle = dk; c.lineWidth = S * .012; c.beginPath(); c.arc(0, 0, R * .9, 0, TAU); c.stroke(); if (v === 500) { face(R * .64, '#8d949a', '#dfe3e6', '#ffffff'); c.strokeStyle = ink; c.lineWidth = S * .008; c.stroke(); }
  c.fillStyle = ink; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = fontOf('kaku', S * .082, 900); const ring = [...'かどの自販機専用・かどの自販機専用・'], rr = R * .775; ring.forEach((ch, i) => { c.save(); c.rotate(i / ring.length * TAU); c.translate(0, -rr); c.fillText(ch, 0, 0); c.restore(); });
  const n = String(v), z = v === 10 ? .5 : v === 50 ? .3 : v === 100 ? .39 : .33; c.font = fontOf('anton', S * z); const y = v === 50 ? R * .4 : S * .02; c.fillStyle = 'rgba(255,255,255,.75)'; c.fillText(n, S * .006, y + S * .009); c.fillStyle = ink; c.fillText(n, 0, y);
  if (v === 50) { c.font = fontOf('kaku', S * .12); c.fillText('円', 0, -R * .4); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(0, 0, R * .19, 0, TAU); c.fill(); c.globalCompositeOperation = 'source-over'; c.strokeStyle = dk; c.lineWidth = S * .02; c.beginPath(); c.arc(0, 0, R * .205, 0, TAU); c.stroke(); }
  return cv;
}
export function billArt(w = 600) {
  const cv = document.createElement('canvas'), W = cv.width = w, H = cv.height = w * .5 | 0, c = cv.getContext('2d'); c.fillStyle = '#e9efe3'; c.fillRect(0, 0, W, H); c.strokeStyle = '#4c6f8f'; c.lineWidth = 1.1; for (let k = 0; k < 26; k++) { c.beginPath(); for (let i = 0; i <= 90; i++) { const a = i / 90 * TAU, r = H * (.1 + k * .017) * (1 + .22 * Math.sin(a * 7 + k * .22)); c.lineTo(W * .72 + Math.cos(a) * r * 1.5, H / 2 + Math.sin(a) * r); } c.globalAlpha = .55; c.stroke(); } c.globalAlpha = 1; c.lineWidth = H * .02; c.strokeStyle = '#2f5170'; c.strokeRect(H * .05, H * .05, W - H * .1, H * .9);
  c.fillStyle = '#24425e'; c.textBaseline = 'middle'; c.textAlign = 'left'; c.font = fontOf('anton', H * .42); c.fillText('1000', W * .07, H * .42); c.font = fontOf('kaku', H * .12); c.fillText('かどの自販機専用', W * .075, H * .8); c.save(); c.translate(W * .72, H * .5); c.fillStyle = '#fbfdf8'; c.beginPath(); c.roundRect(-H * .14, -H * .27, H * .28, H * .54, H * .05); c.fill(); c.strokeStyle = '#2f5170'; c.lineWidth = H * .018; c.stroke(); c.fillStyle = '#d8402b'; c.fillRect(-H * .14, -H * .13, H * .28, H * .26); c.restore(); return cv;
}

const cache = {};
export function coinMesh(v) {
  if (!cache[v]) {
    const art = v === 1000 ? billArt(512) : coinArt(v, 256), map = new T.CanvasTexture(art); map.colorSpace = T.SRGBColorSpace; map.anisotropy = 4;
    if (v === 1000) cache[v] = [new T.PlaneGeometry(11, 5.5, 12, 1), new T.MeshStandardMaterial({ map, side: T.DoubleSide, roughness: .8, envMap: studio, envMapIntensity: .8 })];
    else { const r = SIZE[v] / 20 * 1.5, g = new T.CylinderGeometry(r, r, .3, 48); g.rotateX(Math.PI / 2); const uv = g.attributes.uv, p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < uv.count; i++) if (Math.abs(n.getZ(i)) > .5) uv.setXY(i, p.getX(i) / r / 2 * Math.sign(n.getZ(i)) + .5, p.getY(i) / r / 2 + .5); const f = new T.MeshStandardMaterial({ map, metalness: .75, roughness: .32, envMap: studio, envMapIntensity: 1.5, alphaTest: .5 }), e = new T.MeshStandardMaterial({ color: LOOK[v][1], metalness: 1, roughness: .35, envMap: studio }); cache[v] = [g, [e, f, f]]; }
  }
  return new T.Mesh(cache[v][0], cache[v][1]);
}

/** One pool of soft dots for steam, fizz and accidents. */
export class Puffs {
  constructor(scene, n = 260) {
    this.n = n; this.i = 0; this.p = new Float32Array(n * 3); this.a = new Float32Array(n * 2); this.v = Array.from({ length: n }, () => null); const g = this.g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(this.p, 3)); g.setAttribute('aS', new T.BufferAttribute(this.a, 2)); this.u = { uH: { value: 800 }, uC: { value: new T.Color(.9, .92, .96) } };
    this.o = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: this.u, vertexShader: 'attribute vec2 aS; varying float vA; uniform float uH; void main(){ vA = aS.y; vec4 m = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * m; gl_PointSize = aS.x * uH / -m.z; }', fragmentShader: 'varying float vA; uniform vec3 uC; void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = (1. - smoothstep(vA < 0. ? .5 : 0., 1., d)) * abs(vA); if (a < .003) discard; gl_FragColor = vec4(uC, a); }' })); this.o.frustumCulled = false; this.o.renderOrder = 9; scene.add(this.o);
  }
  add(p, v, life, s0, s1, al, g = 0, drag = 0) { const i = this.i = (this.i + 1) % this.n; this.v[i] = { v, t: 0, life, s0, s1, al, g, drag }; this.p.set([p.x, p.y, p.z], i * 3); }
  fizz(p, n, k = 1) { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, r = Math.random() * .7; this.add(v3(p.x + Math.cos(a) * r, p.y, p.z + Math.sin(a) * r), v3(Math.cos(a) * (2 + 7 * Math.random()) * k, (12 + 26 * Math.random()) * k, Math.sin(a) * (2 + 7 * Math.random()) * k), .35 + Math.random() * .5, .07 + Math.random() * .12, .04, -.9, -95); } }
  /** Crumbs in the colour of whatever was bitten. */
  crumbs(p, col, n = 12) { this.u.uC.value.set(col).lerp(new T.Color(.9, .92, .96), .25); for (let i = 0; i < n; i++) { const a = Math.random() * TAU; this.add(v3(p.x + (Math.random() - .5) * 2, p.y + (Math.random() - .5) * 1.4, p.z), v3(Math.cos(a) * (3 + 8 * Math.random()), 6 + 14 * Math.random(), 4 + 8 * Math.random()), .4 + Math.random() * .4, .16 + Math.random() * .2, .08, -.95, -90); } this.tinted = 1.2; }
  cold(p) { for (let i = 0; i < 16; i++) this.add(v3(p.x + (Math.random() - .5) * 5, p.y + (Math.random() - .5) * 9, p.z), v3((Math.random() - .5) * 5, -2 - Math.random() * 4, 1), 1 + Math.random() * .8, 1.4, 5, .12, 0, .8); }
  steam(p) { this.add(v3(p.x + (Math.random() - .5) * 1.2, p.y, p.z + (Math.random() - .5)), v3((Math.random() - .5) * 1.4, 4 + Math.random() * 2.6, 0), 1.7 + Math.random(), 1, 4.6, .1, 0, .5); }
  update(dt, H, cam) {
    if (this.tinted > 0 && (this.tinted -= dt) <= 0) this.u.uC.value.setRGB(.9, .92, .96); this.u.uH.value = H / Math.tan(cam.fov * Math.PI / 360) / 2; let any = 0; for (let i = 0; i < this.n; i++) { const o = this.v[i]; if (!o) { this.a[i * 2 + 1] = 0; continue; } o.t += dt; const k = o.t / o.life; if (k >= 1) { this.v[i] = null; this.a[i * 2] = this.a[i * 2 + 1] = 0; continue; } any = 1; o.v.y += o.g * dt; o.v.multiplyScalar(1 - o.drag * dt); this.p[i * 3] += o.v.x * dt; this.p[i * 3 + 1] += o.v.y * dt; this.p[i * 3 + 2] += o.v.z * dt; this.a[i * 2] = o.s0 + (o.s1 - o.s0) * k; this.a[i * 2 + 1] = o.al * (o.al > 0 ? Math.sin(Math.min(1, k * 1.15) * Math.PI) : clamp((1 - k) * 3)); }
    this.o.visible = !!any || this.was; this.was = any; this.g.attributes.position.needsUpdate = this.g.attributes.aS.needsUpdate = true;
  }
}
