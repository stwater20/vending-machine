// Shared by every machine that sells something other than a can: materials that light up on the shelf, paper bags, and tidying up.
import { T, lin } from './gfx.js';
import { studio } from './can.js';
/** Starts a product. skin() makes a material that the display lamps can brighten. */
export function goods(d, dim, glow = 0) {
  const g = new T.Group(), u = g.userData = { d, ...dim, parts: {}, mats: [] };
  const skin = (o) => { const base = o.map ? { emissiveMap: o.map, emissive: '#ffffff', emissiveIntensity: glow } : { emissive: lin(o.color || '#fff').multiplyScalar(glow * .4) }; const m = new T.MeshStandardMaterial({ envMap: studio, envMapIntensity: .55, roughness: .6, ...base, ...o }); u.mats.push(m); return m; };
  /** Coloured per vertex, and still able to glow under the display lamps. */
  const paint = (o) => { const m = skin({ color: '#ffffff', vertexColors: true, emissiveMap: art('white', 4, 4, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 4, 4); }), emissive: '#ffffff', emissiveIntensity: glow, ...o }); m.onBeforeCompile = (q) => { q.fragmentShader = q.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= vColor.rgb;'); }; m.customProgramCacheKey = () => 'vtx'; return m; };
  const add = (geo, mat, name) => { const m = new T.Mesh(geo, mat); m.castShadow = dim.fine !== false; g.add(m); if (name) u.parts[name] = m; return m; };
  return { g, u, skin, paint, add };
}
/** Geometry is shared; only a product's own materials and one-off textures go. */
export function scrap(g) { g.removeFromParent(); for (const m of g.userData.mats) { for (const k of ['map', 'emissiveMap']) if (m[k] && !m[k].userData.keep) m[k].dispose(); m.dispose(); } }
const tex = {};
export function art(key, w, h, draw) { if (tex[key]) return tex[key]; const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h); const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.userData.keep = 1; return tex[key] = t; }
const geo = {};
export const once = (key, f) => geo[key] ||= f();

/** A pillow bag with crimped ends. taper < 1 narrows the bottom, for cones. y runs from 0 to h. part: 0 body, 1 the strip that tears off. */
export function bag(w, h, dep, taper = 1, part = 0, cut = 1.9) {
  const nx = 30, ny = part ? 5 : 44, P = [], U = [], I = [], y0 = part ? h - cut : 0, y1 = part ? h : h - cut;
  for (const s of [1, -1]) { const b0 = P.length / 3; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const u = i / nx * 2 - 1, y = y0 + (y1 - y0) * j / ny, v = y / h, e = Math.min(v, 1 - v) * h, wide = (taper + (1 - taper) * Math.min(1, v * 1.5)) * w / 2, puff = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u), 3)), .8) * Math.min(1, Math.pow(Math.max(0, e - .7) / 4.2, .62)), wr = Math.sin(u * 9 + v * 13) * Math.sin(v * 31 + u * 4) * .1 * puff; const crimp = e < .7 ? Math.sin(u * 60) * .05 : 0; const zig = (j === ny && (part || cut === 0)) || (j === 0 && !part) ? Math.abs((i % 2) - .5) * .5 : 0; P.push(u * wide * (1 - .07 * puff), y - (part ? zig : -zig), s * (dep / 2 * puff + wr + .03) + crimp); U.push(s > 0 ? .5 + u / 2 : .5 - u / 2, v); if (i < nx && j < ny) { const a = b0 + j * (nx + 1) + i; s > 0 ? I.push(a, a + 1, a + nx + 1, a + nx + 1, a + 1, a + nx + 2) : I.push(a, a + nx + 1, a + 1, a + nx + 1, a + nx + 2, a + 1); } } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
}
