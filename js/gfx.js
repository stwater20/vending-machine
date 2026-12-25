// Shared maths, geometry helpers and GPU-baked procedural textures. Units are centimetres.
export const T = window.THREE;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const TAU = Math.PI * 2;
export const wrapAngle = (a) => { a = (a + Math.PI) % TAU; return (a < 0 ? a + TAU : a) - Math.PI; };
export const v3 = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export const lin = (hex) => new T.Color(hex);

export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Merge geometries (position, normal, uv, optional color) into one indexed geometry. */
export function merge(list) {
  let nv = 0, ni = 0, hasColor = false;
  for (const g of list) {
    nv += g.attributes.position.count;
    ni += g.index ? g.index.count : g.attributes.position.count;
    if (g.attributes.color) hasColor = true;
  }
  const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), U = new Float32Array(nv * 2);
  const C = hasColor ? new Float32Array(nv * 3).fill(1) : null, I = new Uint32Array(ni);
  let v = 0, i = 0;
  for (const g of list) {
    const a = g.attributes, c = a.position.count;
    if (!a.normal) g.computeVertexNormals();
    P.set(a.position.array.subarray(0, c * 3), v * 3);
    N.set(g.attributes.normal.array.subarray(0, c * 3), v * 3);
    if (a.uv) U.set(a.uv.array.subarray(0, c * 2), v * 2);
    if (C && a.color) C.set(a.color.array.subarray(0, c * 3), v * 3);
    if (g.index) for (let k = 0; k < g.index.count; k++) I[i++] = g.index.array[k] + v;
    else for (let k = 0; k < c; k++) I[i++] = k + v;
    v += c;
  }
  const out = new T.BufferGeometry();
  out.setAttribute('position', new T.BufferAttribute(P, 3));
  out.setAttribute('normal', new T.BufferAttribute(N, 3));
  out.setAttribute('uv', new T.BufferAttribute(U, 2));
  if (C) out.setAttribute('color', new T.BufferAttribute(C, 3));
  out.setIndex(new T.BufferAttribute(I, 1));
  return out;
}

export function tint(geo, hex) {
  const c = lin(hex), n = geo.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new T.BufferAttribute(a, 3));
  return geo;
}

/** Project UVs from position by dominant normal axis, in centimetres / scale. grain: axis the texture's x runs along. */
export function boxUV(geo, scale = 40, grain = 'x', seed = 0) {
  const p = geo.attributes.position, n = geo.attributes.normal, uv = new Float32Array(p.count * 2);
  const o = rng(seed * 7919 + 13), ox = o() * 9, oy = o() * 9;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    let a, b;
    if (ay >= ax && ay >= az) [a, b] = grain === 'z' ? [z, x] : [x, z];
    else if (ax >= az) [a, b] = grain === 'y' ? [y, z] : [z, y];
    else [a, b] = grain === 'y' ? [y, x] : [x, y];
    uv[i * 2] = a / scale + ox; uv[i * 2 + 1] = b / scale + oy;
  }
  geo.setAttribute('uv', new T.BufferAttribute(uv, 2));
  return geo;
}

export const NOISE = /* glsl */`
float h11(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec2 h22(vec2 p){ vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
float vnoise(vec2 p, vec2 per){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h21(mod(i, per)), h21(mod(i + vec2(1, 0), per)), f.x), mix(h21(mod(i + vec2(0, 1), per)), h21(mod(i + vec2(1, 1), per)), f.x), f.y); }
float fbm(vec2 p, vec2 per){ float s = 0., a = .5; for (int i = 0; i < 5; i++){ s += a * vnoise(p, per); p *= 2.; per *= 2.; a *= .5; } return s; }
`;

const quadCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const quadGeo = new T.BufferGeometry();
quadGeo.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
quadGeo.setAttribute('uv', new T.BufferAttribute(new Float32Array([0, 0, 2, 0, 0, 2]), 2));
const quadScene = new T.Scene(), quadMesh = new T.Mesh(quadGeo);
quadMesh.frustumCulled = false; quadScene.add(quadMesh);
export function drawQuad(renderer, material, target) {
  quadMesh.material = material;
  renderer.setRenderTarget(target);
  renderer.render(quadScene, quadCam);
}
export const quadVert = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';

/** Bake a tiling material from GLSL: `void tex(vec2 uv, out vec3 col, out float h, out float r)` in linear colour. */
export function bake(renderer, size, body) {
  const out = {};
  const mat = new T.ShaderMaterial({
    uniforms: { w: { value: 0 } }, vertexShader: quadVert, depthTest: false, depthWrite: false,
    fragmentShader: `varying vec2 vUv; uniform float w; ${NOISE} ${body}
      void main(){ vec3 c = vec3(.5); float h = 0., r = .7; tex(fract(vUv), c, h, r); gl_FragColor = w < .5 ? vec4(max(c, 0.), 1.) : vec4(h, r, 0., 1.); }`,
  });
  for (const k of ['map', 'hr']) {
    const rt = new T.WebGLRenderTarget(size, size, {
      depthBuffer: false, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter,
      wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, anisotropy: 8, colorSpace: k === 'map' ? T.SRGBColorSpace : T.NoColorSpace,
    });
    mat.uniforms.w.value = k === 'map' ? 0 : 1;
    drawQuad(renderer, mat, rt);
    out[k] = rt.texture;
  }
  renderer.setRenderTarget(null);
  mat.dispose();
  return out;
}
export const texMat = (b, o = {}) => {
  const { bump = 1, ...rest } = o;
  return new T.MeshStandardMaterial({ map: b.map, bumpMap: b.hr, roughnessMap: b.hr, bumpScale: bump, roughness: 1, ...rest });
};

/** Draw onto a canvas and return a texture. */
export function canvasTex(w, h, draw, opts = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = opts.linear ? T.NoColorSpace : T.SRGBColorSpace;
  t.anisotropy = 8;
  if (opts.repeat) t.wrapS = t.wrapT = T.RepeatWrapping;
  return t;
}


/* ---------- shared weather: one noise texture and a few uniforms age every surface, wet it, or let snow settle on it ---------- */
export const ENV = { uNz: { value: null }, uSnow: { value: 0 }, uWet: { value: 0 }, uTime: { value: 0 }, uWind: { value: 1 } };
export function bakeNoise(renderer) {
  const m = new T.ShaderMaterial({ vertexShader: quadVert, depthTest: false, depthWrite: false, fragmentShader: `varying vec2 vUv; ${NOISE}
    void main(){ vec2 u = vUv; float a = fbm(u * 8., vec2(8.)), b = fbm(u * 64. + 3., vec2(64.)), d = fbm(u * vec2(24., 4.) + 7., vec2(24., 4.)); vec2 g = u * 14., i = floor(g), f = fract(g); float w = 9.;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(x, y); w = min(w, length(o + h22(mod(i + o, 14.)) - f)); } gl_FragColor = vec4(clamp((a - .22) * 1.8, 0., 1.), clamp((b - .2) * 1.7, 0., 1.), w, clamp((d - .2) * 1.7, 0., 1.)); }` });
  const rt = new T.WebGLRenderTarget(512, 512, { depthBuffer: false, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, anisotropy: 8 });
  drawQuad(renderer, m, rt); renderer.setRenderTarget(null); m.dispose(); ENV.uNz.value = rt.texture; return rt.texture;
}
/** g: [noise scale per cm, colour variation, roughness variation, vertical streaks]; bump in cm. */
export function weather(m, g = [.01, .12, .12, .15], bump = 0, extra = '') {
  const uG = { value: new T.Vector4(...g) }, uB = { value: bump }; m.userData.uG = uG;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uG, uB, uNz: ENV.uNz, uSnow: m.userData.noSnow ? { value: 0 } : ENV.uSnow, uWet: ENV.uWet, uTime: ENV.uTime }, m.userData.uniforms || {});
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp, vWn;').replace('#include <project_vertex>', `#include <project_vertex>
      { mat4 mm = modelMatrix;
      #ifdef USE_INSTANCING
        mm = mm * instanceMatrix;
      #endif
      vWp = (mm * vec4(transformed, 1.)).xyz; vWn = mat3(mm) * objectNormal; }`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vWp, vWn; uniform sampler2D uNz; uniform vec4 uG; uniform float uB, uSnow, uWet, uTime; ${m.userData.pars || ''}
      vec4 triN(vec3 p, vec3 n){ vec3 a = abs(n); return texture2D(uNz, a.y > a.x && a.y > a.z ? p.xz : (a.x > a.z ? p.zy : p.xy)); }
      vec3 pertN(vec3 sp, vec3 sn, vec2 dh, float fd){ vec3 sx = dFdx(sp), sy = dFdy(sp), r1 = cross(sy, sn), r2 = cross(sn, sx); float det = dot(sx, r1) * fd; vec3 gr = sign(det) * (dh.x * r1 + dh.y * r2); return normalize(abs(det) * sn - gr); }`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { vec3 wn = normalize(vWn); vec4 n1 = triN(vWp * uG.x, wn), n2 = triN(vWp * uG.x * 5.3 + .37, wn); float f = n1.r * .62 + n2.r * .38;
        float sk = texture2D(uNz, vec2((abs(wn.x) > abs(wn.z) ? vWp.z : vWp.x) * .011, vWp.y * .0011)).a;
        diffuseColor.rgb *= 1. + (f - .5) * 2. * uG.y; diffuseColor.rgb *= 1. - smoothstep(.42, .95, sk) * uG.w * (1. - abs(wn.y));
        roughnessFactor = clamp(roughnessFactor + (n2.g - .5) * 2. * uG.z, .05, 1.);
        float hh = (n1.r + n2.g * .3) * uB; ${extra}
        if (uB != 0.) normal = pertN(-vViewPosition, normal, vec2(dFdx(hh), dFdy(hh)), faceDirection);
        float up = smoothstep(.2, .9, wn.y); diffuseColor.rgb *= mix(1., .66, uWet); roughnessFactor = mix(roughnessFactor, roughnessFactor * mix(.6, .3, up), uWet);
        float sn = smoothstep(.45, .66, wn.y + (n1.r - .5) * .45) * uSnow; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.84, .89, .97), sn); roughnessFactor = mix(roughnessFactor, .92, sn);
        #ifdef STANDARD
          metalnessFactor *= 1. - sn;
        #endif
      }`);
  };
  m.customProgramCacheKey = () => 'w' + extra + (m.userData.pars || ''); return m;
}
export const std = (color, rough = .7, metal = 0, o = {}) => new T.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...o });
export const glow = (hex, k = 1, o = {}) => new T.MeshBasicMaterial({ color: lin(hex).multiplyScalar(k), toneMapped: false, ...o });

/** Collects primitives per material and merges them, so a whole street is a handful of draw calls. */
const _e = new T.Euler(), _q = new T.Quaternion(), _m = new T.Matrix4(), _p = new T.Vector3(), _s = new T.Vector3();
export class Kit {
  constructor() { this.m = new Map(); }
  geo(mat, g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) { _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz)), Array.isArray(s) ? _s.set(...s) : _s.setScalar(s)); g.applyMatrix4(_m); if (!this.m.has(mat)) this.m.set(mat, []); this.m.get(mat).push(g); return this; }
  box(mat, w, h, d, x, y, z, rx = 0, ry = 0, rz = 0, r = 0) { return this.geo(mat, r ? new T.RoundedBoxGeometry(w, h, d, 3, r) : new T.BoxGeometry(w, h, d), x, y, z, rx, ry, rz); }
  cyl(mat, a, b, h, x, y, z, rx = 0, ry = 0, rz = 0, seg = 20, open = false) { return this.geo(mat, new T.CylinderGeometry(a, b, h, seg, 1, open), x, y, z, rx, ry, rz); }
  ball(mat, r, x, y, z, s = 1, seg = 20) { return this.geo(mat, new T.SphereGeometry(r, seg, seg * .7 | 0), x, y, z, 0, 0, 0, s); }
  plane(mat, w, h, x, y, z, rx = 0, ry = 0, rz = 0) { return this.geo(mat, new T.PlaneGeometry(w, h), x, y, z, rx, ry, rz); }
  tube(mat, pts, r, seg = 24, rad = 8) { return this.geo(mat, new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), seg, r, rad)); }
  wire(mat, a, b, sag, r = .5) { const p = []; for (let i = 0; i <= 14; i++) { const t = i / 14; p.push([lerp(a[0], b[0], t), lerp(a[1], b[1], t) - sag * 4 * t * (1 - t), lerp(a[2], b[2], t)]); } return this.tube(mat, p, r, 28, 5); }
  build(parent, { cast = true, receive = true } = {}) { const out = []; for (const [mat, list] of this.m) { const me = new T.Mesh(merge(list), mat); const b = mat.isMeshBasicMaterial; me.castShadow = cast && !b && !mat.transparent; me.receiveShadow = receive && !b; parent.add(me); out.push(me); } return out; }
}
export function dispose(root) { root.traverse((o) => { if (!o.isMesh && !o.isPoints) return; o.geometry.dispose(); for (const m of [].concat(o.material)) { if (m.userData.keep) continue; for (const k of ['map', 'emissiveMap', 'alphaMap']) if (m[k] && !m[k].userData.keep) m[k].dispose(); m.dispose(); } }); root.removeFromParent(); }
export const ease = { out: (t) => 1 - (1 - t) ** 3, inOut: (t) => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, back: (t) => 1 + 2.70158 * (t - 1) ** 3 + 1.70158 * (t - 1) ** 2, in: (t) => t * t * t, lin: (t) => t };
