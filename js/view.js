// Renderer, camera rig and frame pacing. A shot says which rectangle of the world must fit in the free part of the screen.
import { T, v3, clamp, lerp, damp, bakeNoise, ENV, ease } from './gfx.js';
import { Post } from './post.js';
const calm = matchMedia('(prefers-reduced-motion: reduce)');

export class View {
  constructor(canvas, q) {
    this.cv = canvas; this.q = q; const r = this.r = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    r.setPixelRatio(1); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.shadowMap.autoUpdate = false; r.toneMapping = T.NoToneMapping; r.localClippingEnabled = true; r.debug.checkShaderErrors = false; bakeNoise(r);
    this.scene = new T.Scene(); this.cam = new T.PerspectiveCamera(30, 1, 5, 60000); this.post = new Post(r, q); this.ins = { l: 0, t: 0, r: 0, b: 0 }; this.scale = 1; this.shake = 0; this.mx = this.my = this.px = this.py = 0; this.k = 1; this.dur = 1; this.tw = []; this.hooks = []; this.time = 0; this.ft = []; this.tunes = 0; this.on = true; this.dof = .1;
    const loop = (n) => { requestAnimationFrame(loop); this.tick(n); }; this.loop = () => requestAnimationFrame(loop);
  }
  resize(w, h) {
    this.cw = w; this.ch = h; const cap = [.7e6, 1.35e6, 3.1e6][this.q], d = Math.min(devicePixelRatio || 1, 2, Math.sqrt(cap / (w * h))) * this.scale; this.W = Math.max(2, Math.round(w * d)); this.H = Math.max(2, Math.round(h * d)); this.r.setSize(this.W, this.H, false); this.post.setSize(this.W, this.H); if (this.shot) this.go(this.shot, 0);
  }
  solve(s, W = this.cw, H = this.ch, ins = this.ins) {
    const x0 = ins.l / W, x1 = 1 - ins.r / W, y0 = ins.t / H, y1 = 1 - ins.b / H, t = Math.tan(s.fov * Math.PI / 360), d = Math.max(s.h / 2 / (t * Math.max(.2, y1 - y0)), s.w / 2 / (t * W / H * Math.max(.2, x1 - x0))), c = v3(...s.c), el = s.y == null ? s.el || 0 : Math.asin(clamp((s.y - s.c[1]) / d, -.9, .9)), az = s.az || 0;
    return { p: v3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(d).add(c), t: c, fov: s.fov, sx: x0 + x1 - 1, sy: 1 - y0 - y1, f: s.f || d, fr: s.fr ?? 40, fs: s.fs ?? this.dof };
  }
  /** Moves to a shot. dur in seconds; 0 cuts. */
  go(s, dur = 1.1) { this.shot = s; const b = this.solve(s); if (!this.cur || !dur) { this.cur = b; this.k = 1; return; } this.a = this.cur; this.b = b; this.k = 0; this.dur = calm.matches ? Math.min(.35, dur) : dur; }
  reframe() { if (this.shot) this.go(this.shot, .45); }
  place(cam, c, W, H, live) {
    cam.fov = c.fov; cam.position.copy(c.p); cam.up.set(0, 1, 0);
    if (live && !calm.matches) { const d = c.p.distanceTo(c.t), t = this.time; cam.position.x += this.px * d * .035 + Math.sin(t * .31) * d * .0022; cam.position.y += -this.py * d * .016 + Math.sin(t * .43 + 1) * d * .0016; if (cam.position.y < 4) cam.position.y = 4; }
    cam.lookAt(c.t); if (live && this.shake > .001) { const q = this.shake; cam.rotation.x += Math.sin(this.time * 71) * q * .006; cam.rotation.z += Math.sin(this.time * 57 + 2) * q * .004; }
    cam.setViewOffset(W, H, -c.sx / 2 * W, c.sy / 2 * H, W, H); cam.updateMatrixWorld(); this.post.focus.value.set(c.f, c.fr, c.fs, 0);
  }
  tick(now) {
    const raw = this.last ? (now - this.last) / 1000 : .016; this.last = now; if (!this.on || document.hidden || !this.cur) { this.ft.length = 0; return; } const dt = clamp(raw, .001, .05); this.time += dt; ENV.uTime.value = this.time; this.pace(raw);
    for (const w of [...this.tw]) { w.t += dt / w.dur; const k = clamp(w.t); w.f(w.e(k), k); if (k >= 1) { this.tw.splice(this.tw.indexOf(w), 1); w.ok(); } }
    if (this.k < 1) { this.k = Math.min(1, this.k + dt / this.dur); const e = ease.inOut(this.k), a = this.a, b = this.b; this.cur = { p: a.p.clone().lerp(b.p, e), t: a.t.clone().lerp(b.t, e), fov: lerp(a.fov, b.fov, e), sx: lerp(a.sx, b.sx, e), sy: lerp(a.sy, b.sy, e), f: lerp(a.f, b.f, e), fr: lerp(a.fr, b.fr, e), fs: lerp(a.fs, b.fs, e) }; }
    this.px = damp(this.px, this.mx, 3, dt); this.py = damp(this.py, this.my, 3, dt); this.shake = damp(this.shake, 0, 7, dt); this.place(this.cam, this.cur, this.cw, this.ch, true); for (const h of this.hooks) h(dt, this.time); this.pre?.(this.cam, this.H); this.post.render(this.scene, this.cam, this.time);
  }
  /** Keeps the frame rate by trading pixels, never the other way round more than a few times. */
  pace(raw) { if (raw > .25) return; const f = this.ft; f.push(raw); if (f.length < 50) return; const m = [...f].sort((a, b) => a - b)[25]; f.length = 0; if (this.warm = (this.warm || 0) + 1, this.warm < 3) return; if (m > .023 && this.scale > .5) { this.scale = Math.max(.5, this.scale * .84); this.tunes++; this.keep(); } else if (m < .0125 && this.scale < 1 && this.tunes < 4) { this.scale = Math.min(1, this.scale * 1.1); this.tunes++; this.keep(); } }
  keep() { const s = this.shot, c = this.cur, k = this.k; this.shot = null; this.resize(this.cw, this.ch); this.shot = s; this.cur = c; this.k = k; }
  tween(dur, f, e = ease.inOut) { return new Promise((ok) => { f(e(0), 0); this.tw.push({ t: 0, dur: Math.max(.001, dur), f, e, ok }); }); }
  wait(sec) { return this.tween(sec, () => {}); }
  /** World point on the plane z under a screen position given in CSS pixels. */
  at(x, y, z = 0) { const r = this.ray ||= new T.Raycaster(); r.setFromCamera(new T.Vector2(x / this.cw * 2 - 1, 1 - y / this.ch * 2), this.cam); const o = r.ray.origin, d = r.ray.direction, k = (z - o.z) / d.z; return k > 0 ? o.clone().addScaledVector(d, k) : null; }
  /** Where a world point sits on the screen, in CSS pixels. */
  screen(p) { const q = p.clone().project(this.cam); return [(q.x + 1) / 2 * this.cw, (1 - q.y) / 2 * this.ch]; }
  /** A still at any size, straight from the same renderer. */
  capture(W, H, shot, ins = { l: 0, t: 0, r: 0, b: 0 }) {
    const f = this.post.focus.value.clone(); this.r.setSize(W, H, false); this.post.setSize(W, H); this.place(this.cam, this.solve(shot, W, H, ins), W, H, false); this.pre?.(this.cam, H); const fx = this.post.mOut.uniforms.uFx.value, keep = fx.x; fx.x = 0; this.post.render(this.scene, this.cam, this.time); const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(this.cv, 0, 0); fx.x = keep; this.post.focus.value.copy(f); this.keep(); return c;
  }
}
