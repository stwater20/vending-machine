// Cans, bottles and the light that makes them look worth ¥160.
import { T, lin, merge, TAU, lerp } from './gfx.js';
import { paint, KINDS } from './label.js';

export const DIM = { // centimetres: radius, height, label from/to
  peakpet: { r: 3.58, h: 14.2, y0: 1.6, y1: 8.75 }, fawnpet: { r: 3.3, h: 13.8, y0: 1.1, y1: 7.6 },
  can: { r: 3.3, h: 12.2, y0: .55, y1: 11.7 }, short: { r: 2.65, h: 10.5, y0: .42, y1: 10.02 }, slim: { r: 2.65, h: 13.3, y0: .5, y1: 12.85 },
  pet: { r: 3.3, h: 20.8, y0: 6.5, y1: 15.2 }, bcan: { r: 3.3, h: 16.6, y0: .6, y1: 11.7 }, spet: { r: 2.9, h: 15.6, y0: 3.9, y1: 11.2 },
};

/** Surface of revolution. pts: [radius, y]; u = .5 faces +z; v follows y between v0 and v1. */
function lathe(pts, { seg = 56, crease = .72, v0 = null, v1 = null, mod = null } = {}) {
  const P = [], N = [], U = [], I = [], n = pts.length, sn = []; // segment normals
  for (let i = 0; i < n - 1; i++) { const dr = pts[i + 1][0] - pts[i][0], dy = pts[i + 1][1] - pts[i][1], l = Math.hypot(dr, dy) || 1; sn.push([dy / l, -dr / l]); }
  const ya = v0 ?? Math.min(...pts.map((p) => p[1])), yb = v1 ?? Math.max(...pts.map((p) => p[1]));
  const row = (r, y, nr, ny) => { const b = P.length / 3; for (let j = 0; j <= seg; j++) { const a = (j / seg - .5) * TAU, s = Math.sin(a), c = Math.cos(a), q = mod ? r * mod(a) : r; P.push(s * q, y, c * q); N.push(s * nr, ny, c * nr); U.push(j / seg, (y - ya) / (yb - ya)); } return b; };
  const avg = (a, b) => { const x = a[0] + b[0], y = a[1] + b[1], l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
  for (let i = 0; i < n - 1; i++) {
    const s = sn[i], p = i > 0 && sn[i - 1][0] * s[0] + sn[i - 1][1] * s[1] > crease ? avg(sn[i - 1], s) : s, q = i < n - 2 && sn[i + 1][0] * s[0] + sn[i + 1][1] * s[1] > crease ? avg(sn[i + 1], s) : s;
    const a = row(pts[i][0], pts[i][1], ...p), b = row(pts[i + 1][0], pts[i + 1][1], ...q);
    for (let j = 0; j < seg; j++) I.push(a + j, a + j + 1, b + j, b + j, a + j + 1, b + j + 1);
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setIndex(I); if (mod) g.computeVertexNormals(); return g;
}
const curve = (a, b, n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n, a, b));
const sm = (t) => t * t * (3 - 2 * t);
const at = (g, x, y, z, rx = 0) => { g.rotateX(rx); g.translate(x, y, z); return g; };

const G = {};
function geos(kind, fine) {
  const key = kind + fine; if (G[key]) return G[key]; const D = DIM[kind], { r, h, y0, y1 } = D, seg = fine ? 96 : 40, o = {}, L = { seg, v0: y0, v1: y1 };
  if (kind === 'can' || kind === 'slim' || kind === 'short') {
    const straight = kind === 'short', nk = straight ? r - .06 : r - (kind === 'can' ? .58 : .3), ns = straight ? y1 : y1 - (kind === 'can' ? 1.15 : .8);
    o.label = lathe(straight ? [[r - .05, y0], [r, y0 + .12], [r, y1 - .12], [r - .05, y1]] : [[r - .22, y0], [r - .04, y0 + .22], [r, y0 + .5], [r, ns], ...curve(0, 0, 6, (t) => [lerp(r, nk, sm(t)), lerp(ns, y1, t)]).slice(1)], L);
    o.alu = merge([lathe([[.01, .42], [r * .62, .36], [r * .72, .05], [r * .76, 0], [r * .8, .06], [r - .22, y0]], { seg }), lathe([[straight ? r - .05 : nk, y1], [nk + .03, y1 + .1], [nk + .13, h - .1], [nk + .1, h], [nk - .02, h], [nk - .06, h - .1], [nk - .1, h - .45], [nk - .24, h - .52], [nk - .34, h - .36], [.01, h - .34]], { seg })]);
    if (straight) o.alu = merge([o.alu, lathe([[r - .04, 0], [r + .05, .06], [r + .05, .32], [r - .05, .42]], { seg })]);
    // stay-on tab
    const s = new T.Shape(); s.absellipse(0, 0, .52, .98, 0, TAU); const f = new T.Path(); f.absellipse(0, .42, .3, .32, 0, TAU); s.holes.push(f); const tab = new T.ExtrudeGeometry(s, { depth: .07, bevelEnabled: true, bevelSize: .05, bevelThickness: .04, bevelSegments: 2, curveSegments: fine ? 24 : 10 }); tab.rotateX(-Math.PI / 2); tab.translate(0, 0, -.55); o.tab = merge([tab, at(new T.CylinderGeometry(.18, .2, .12, 16), 0, .1, 0)]); o.tabY = h - .33;
    const m = new T.CircleGeometry(1, 40); m.scale(.74, .98, 1); m.rotateX(-Math.PI / 2); o.mouth = m; o.mouthAt = [0, h - .325, nk * .5]; const ring = new T.TorusGeometry(1, .028, 6, 48); ring.scale(.78, 1.02, 1); ring.rotateX(-Math.PI / 2); o.score = ring; o.top = h;
  } else if (kind === 'bcan') {
    o.label = lathe([[r - .2, y0], [r - .03, y0 + .24], [r, y0 + .5], [r, y1]], L); o.neck = lathe(curve(0, 0, 14, (t) => [lerp(r, 1.55, sm(t)), lerp(y1, 14.3, t)]), { seg });
    o.alu = lathe([[.01, .5], [r * .66, .4], [r * .74, .05], [r * .8, 0], [r * .86, .08], [r - .2, y0]], { seg }); o.finish = lathe([[1.55, 14.3], [1.6, 14.4], [1.6, 14.7], [1.4, 14.8], [1.4, 16.2], [1.3, 16.3], [1.18, 16.25], [1.1, 15.6]], { seg }); o.cap = lathe([[1.84, 0], [1.88, .1], [1.88, 1.7], [1.8, 1.9], [.01, 1.95]], { seg: fine ? 120 : 48, mod: (a) => 1 + .012 * Math.sign(Math.sin(a * 30)) }); o.capY = 14.75; o.top = h;
  } else if (kind === 'peakpet' || kind === 'fawnpet') {
    // Sculpted PET. The two bottles have different shoulders, feet and closures.
    const peak=kind==='peakpet';
    const profile=peak ?
      [[.01,.48],[2.52,.26],[3.05,.04],[3.42,.15],[r,.4],[r,1],[3.41,1.2],[3.47,1.38],[3.38,y0],[2.94,y1],[2.93,9],[2.61,9.62],[1.52,12.05],[1.34,12.25]] :
      [[.01,.43],[2.3,.17],[2.61,.04],[3,.11],[3.21,.5],[3.25,y0],[3.25,y1],[r,7.75],[3.17,8.25],[2.88,8.63],[2.22,9.03],[1.73,9.18],[1.68,9.45]];
    const neck=profile.at(-1)[0], ny=profile.at(-1)[1];
    o.shell=lathe([...profile,[neck+.14,ny+.1],[neck+.14,ny+.25],[neck,ny+.32],[neck,ny+.91],[neck-.2,ny+.94]],{seg});
    o.liquid=lathe([...profile.map(([a,b])=>[Math.max(.01,a-.11),b+.06]),[.01,ny+.07]],{seg});
    o.label=lathe([[peak?3.42:3.31,y0],[peak?2.99:3.31,y1]],L);
    o.capY=ny+.34;
    o.cap=lathe(peak ? [[1.57,0],[1.62,.18],[1.6,1.23],[1.47,1.51],[.01,1.53]] :
      [[1.95,0],[2.14,.2],[2.18,.85],[2.1,1.55],[1.81,2.16],[1.23,2.54],[.01,2.71]],{seg,mod:a=>1+.015*Math.sin(a*32)});
    if(peak){
      const frost=lathe([[2.24,10.67],[1.45,12.4],[1.31,12.59]],{seg});
      const pos=frost.attributes.position;
      for(let i=0;i<pos.count;i++) if(pos.getY(i)<11){
        const a=Math.atan2(pos.getX(i),pos.getZ(i)),drop=.43*Math.sin(a*9)+.19*Math.cos(a*15);
        pos.setXYZ(i,pos.getX(i)*(1+drop*.2),10.67-drop,pos.getZ(i)*(1+drop*.2));
      }
      frost.computeVertexNormals();o.snow=frost;
    }else o.face=new T.SphereGeometry(1, fine?24:12, fine?16:8);
    o.top=h;
  } else {
    const nr = 1.32, neckY = h - 2.6, s = kind === 'pet' ? 1 : .86, ribs = kind === 'pet' ? 3 : 2;
    const wall = (k) => { const p = [[.01, .7], [r * .5, .6], [r * .74, .12], [r * .84, 0], [r * .95, .22], [r, .9]]; for (let i = 1; i <= ribs * 12; i++) { const t = i / (ribs * 12); p.push([r - .13 * (.5 - .5 * Math.cos(t * ribs * TAU)), lerp(.9, y0 - .15, t)]); } p.push([r - .06, y0], [r - .06, y1]); for (let i = 1; i <= 16; i++) { const t = i / 16; p.push([lerp(r, nr, Math.pow(sm(t), 1.12)) + .05 * Math.sin(t * 20) * (1 - t) * s, lerp(y1 + .1, neckY, t)]); } return p.map(([a, y]) => [Math.max(.01, a - k), y + (k ? k * .8 : 0)]); };
    o.shell = lathe([...wall(0), [nr, h - 2], [nr + .14, h - 1.95], [nr + .14, h - 1.78], [nr - .02, h - 1.7], [nr - .02, h - .15], [nr - .2, h - .1]], { seg }); const lq = wall(.13).filter(([, y]) => y < neckY - .7); o.liquid = lathe([...lq, [.01, lq.at(-1)[1] + .02]], { seg });
    o.label = lathe([[r + .015, y0], [r + .02, y1]], L); o.cap = lathe([[nr + .24, 0], [nr + .28, .08], [nr + .28, 1.45], [nr + .2, 1.62], [.01, 1.66]], { seg: fine ? 144 : 48, mod: (a) => 1 + .02 * Math.sin(a * 36) }); o.capY = h - 1.7; o.top = h;
  }
  return G[key] = o;
}

/** A product photographer's softboxes, baked for reflections on the products only. */
export let studio = null;
export function makeStudio(renderer) {
  const s = new T.Scene(), p = (c, i, x, y, z, w, h) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: lin(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  s.background = lin('#2a2c31'); p('#ffffff', 7, -9, 3, 6, 4, 16); p('#fff4e4', 4.6, 10, 2, 4, 2.6, 15); p('#ffffff', 4, 0, 12, 1, 14, 7); p('#dfe8ff', 1, 0, 0, 14, 9, 6); p('#8a8580', .7, 0, -10, 0, 30, 30); p('#ffffff', 2.4, -2, 1, -12, 20, 4);
  studio = new T.PMREMGenerator(renderer).fromScene(s, .02).texture; return studio;
}

const tex = {};
export function labelTex(d, res = 512) {
  const k = d.id + res; if (tex[k] && d.id !== 'custom') return tex[k]; const t = new T.CanvasTexture(paint(d, res)); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.userData.keep = 1; if (d.id !== 'custom') tex[k] = t; return t;
}
let shared = null;
/** Clear PET: reflections are added on top, and the edges, where you look through more plastic, turn a cool grey. That is what keeps an empty neck visible against a lit shelf.
    It writes depth so the lens blur treats the neck as part of the bottle in your hand, not as the shelf behind it. */
const clearPlastic = () => { const m = new T.MeshStandardMaterial({ color: '#8fa3ac', transparent: true, premultipliedAlpha: true, roughness: .07, metalness: 0, envMap: studio, envMapIntensity: 1.2, depthWrite: true }); m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <premultiplied_alpha_fragment>', 'float sd = 1. - abs(dot(normalize(normal), normalize(vViewPosition))), sa = .07 + .62 * pow(sd, 1.7); gl_FragColor = vec4(totalSpecular * .9 + totalDiffuse * sa, sa);'); }; m.customProgramCacheKey = () => 'pet'; return m; };
const M = () => shared ||= {
  alu: new T.MeshStandardMaterial({ color: '#d9dce0', metalness: 1, roughness: .27, envMap: studio, envMapIntensity: 1 }), tab: new T.MeshStandardMaterial({ color: '#e6e8ec', metalness: 1, roughness: .2, envMap: studio, envMapIntensity: 1.1 }),
  mouth: new T.MeshBasicMaterial({ color: '#050404' }), score: new T.MeshStandardMaterial({ color: '#8f9398', metalness: 1, roughness: .4, envMap: studio }), shell: clearPlastic(),
};

/** Builds one product. glow: how strongly the display lamps light it. */
export function makeDrink(d, { fine = false, glow = 0, res = fine ? 2048 : 512 } = {}) {
  const g = new T.Group(), k = geos(d.kind, fine), m = M(), D = DIM[d.kind], u = g.userData = { d, ...D, parts: {}, mats: [] }, add = (geo, mat, name) => { const o = new T.Mesh(geo, mat); o.castShadow = fine; g.add(o); if (name) u.parts[name] = o; return o; };
  const map = labelTex(d, res), own = (o) => { const x = new T.MeshStandardMaterial({ envMap: studio, ...o }); u.mats.push(x); return x; };
  const lab = own({ map, emissiveMap: map, emissive: '#ffffff', emissiveIntensity: glow, metalness: d.metal || 0, roughness: d.rough ?? .36, envMapIntensity: (d.metal > .6 ? 1.15 : .8) * (fine ? 1 : .62) }); add(k.label, lab, 'label');
  if (k.alu) add(k.alu, m.alu); if (k.tab) { const t = add(k.tab, m.tab, 'tab'); t.position.y = k.tabY; add(k.score, m.score).position.set(...k.mouthAt); const mo = add(k.mouth, m.mouth, 'mouth'); mo.position.set(...k.mouthAt); mo.position.y += .012; mo.visible = false; }
  const plain = (c, r = .45, e = .25) => own({ color: c, roughness: r, emissive: lin(c).multiplyScalar(e * glow * 1.6), envMapIntensity: .8 });
  if (k.neck) { add(k.neck, plain('#121213', .5)); add(k.finish, m.alu); }
  if (k.shell) { const c0 = lin(d.liquid), hs = c0.getHSL({}); c0.setHSL(hs.h, Math.min(1, hs.s * 1.12), hs.l * .92); const lq = own({ color: c0, emissive: c0.clone().multiplyScalar(.1 + glow * .34), roughness: .3, envMapIntensity: .25, transparent: !!d.clear, opacity: d.clear ? .55 : 1 }); u.liq = lq;
    lq.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'float ed = pow(1. - abs(dot(normalize(normal), normalize(vViewPosition))), 1.6); outgoingLight *= mix(1.12, .5, ed);\n#include <opaque_fragment>'); }; lq.customProgramCacheKey = () => 'liq'; add(k.liquid, lq, 'liquid'); const s = add(k.shell, m.shell, 'shell'); s.renderOrder = 3; s.castShadow = false; if (fine) g.children.find((x) => x === s).castShadow = false; }
  if (k.cap) { const c = add(k.cap, plain(d.cap || '#ffffff', .42), 'cap'); c.position.y = k.capY; }
  if (k.snow) add(k.snow,plain('#effbff',.3));
  if (k.face) {
    const chestnut=plain('#b65c30'), cream=plain('#fff2cb'), pink=plain('#faaca2'), dark=plain('#341611');
    const detail=(m,x,y,z,w,h,d,tilt=0)=>{
      const mesh=add(k.face,m);u.parts.cap.add(mesh);mesh.position.set(x,y,z);mesh.scale.set(w,h,d);mesh.rotation.z=tilt;
    };
    for(const s of [-1,1]){
      detail(chestnut,1.92*s,2.42,0,.54,1.14,.36,-.91*s);
      detail(pink,2.02*s,2.53,.27,.32,.8,.13,-.91*s);
      detail(cream,1.01*s,.81,1.65,.81,.71,.34);
      detail(dark,.9*s,1.04,2,.21,.24,.17);
      detail(cream,.9*s-.05,1.13,2.15,.057,.057,.04);
      detail(pink,1.42*s,.58,1.87,.23,.11,.08);
      detail(cream,.34*s,1.99,1.84,.17,.12,.08);
      detail(cream,.66*s,1.73,1.88,.15,.1,.08);
    }
    detail(cream,0,.53,2.08,1,.6,.42);
    detail(dark,0,.74,2.49,.32,.2,.15);
  }
  return g;
}
export function disposeDrink(g) { g.removeFromParent(); for (const m of g.userData.mats) { if (g.userData.d.id === 'custom' && m.map) m.map.dispose(); m.dispose(); } }
export { lathe };
