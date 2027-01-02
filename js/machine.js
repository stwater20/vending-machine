// The cabinet every shelf machine is built on. Each kind brings its own paint, sign and goods. Origin: centre of the front door at ground level; +z faces the customer. Centimetres.
import { T, v3, lin, std, glow, weather, Kit, canvasTex, clamp, damp, ease } from './gfx.js';
import { fontOf } from './label.js';

export const WIN = { x0: -49, x1: 49, y0: 77, y1: 167.6, d: 17 };
export const FONTS_USED = { dela: 'つめた〜いあったか〜い売切かどの自販機特注缶あなたの名前、缶にします。取出口返却口のみもの？ありません', kaku: '￥¥0123456789円新500円玉、使えます。住所この自販機の缶にします承ります返却レバー千円札投入口調整中取出口商品押してください故障ではありません省エネ運転節電あなたの名前、一本からあき缶ペットボトル小樽市色内大阪市浪速区阿蘇市一の宮町瀬戸内のどこか番地本日のおすすめつめた〜いあったか〜い', dot: ' !"#%&\'()*+,-./0123456789:;<=>?ABCDEFGHIJKLMNOPQRSTUVWXYZ[]abcdefghijklmnopqrstuvwxyz¥♪★→←、。・ー〜！？「」ぁあぃいぅうぇえぉおかがきぎくぐけげこごさざしじすずせぜそぞただちぢっつづてでとどなにぬねのはばぱひびぴふぶぷへべぺほぼぽまみむめもゃやゅゆょよらりるれろわをんァアィイゥウェエォオカガキギクグケゲコゴサザシジスズセゼソゾタダチヂッツヅテデトドナニヌネノハバパヒビピフブプヘベペホボポマミムメモャヤュユョヨラリルレロワヲン飲売切金入当本選下雨雪海夏冷温釣銭毎度最後食物特注缶一二三四五六七八九十名前様届' };
const RED = '#c5301c';

/* seven-segment digits, drawn the way the real ones leak a little light */
const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg', '-': 'g', ' ': '' };
function seg(c, ch, x, y, w, h, on, off) {
  const t = h * .1, g = t * .32, H = h / 2, bar = (x0, y0, v, lit) => { c.fillStyle = lit ? on : off; c.beginPath(); if (v) { const l = H - g * 2; c.moveTo(x0, y0 + g); c.lineTo(x0 + t / 2, y0 + g + t / 2); c.lineTo(x0 + t / 2, y0 + g + l - t / 2); c.lineTo(x0, y0 + g + l); c.lineTo(x0 - t / 2, y0 + g + l - t / 2); c.lineTo(x0 - t / 2, y0 + g + t / 2); } else { const l = w - g * 2; c.moveTo(x0 + g, y0); c.lineTo(x0 + g + t / 2, y0 - t / 2); c.lineTo(x0 + g + l - t / 2, y0 - t / 2); c.lineTo(x0 + g + l, y0); c.lineTo(x0 + g + l - t / 2, y0 + t / 2); c.lineTo(x0 + g + t / 2, y0 + t / 2); } c.closePath(); c.fill(); };
  const s = SEG[ch] ?? ''; c.save(); c.translate(x, y); c.transform(1, 0, -.09, 1, h * .05, 0); bar(0, 0, 0, s.includes('a')); bar(w, 0, 1, s.includes('b')); bar(w, H, 1, s.includes('c')); bar(0, h, 0, s.includes('d')); bar(0, H, 1, s.includes('e')); bar(0, 0, 1, s.includes('f')); bar(0, H, 0, s.includes('g')); c.restore();
}

/** What the game needs to know about any machine: where things are, what is lit, what the customer is pointing at. */
export class Rig {
  constructor(renderer, q, o) {
    this.o = o; this.cols = o.cols; this.rows = o.rows; this.scale = o.scale || 1; this.renderer = renderer; this.q = q; this.group = new T.Group(); this.slots = []; this.set = 0; this.pressed = -1; this.credit = 0; this.free = false; this.sold = -1; this.msg = ''; this.mx = 0; this.reel = null; this.flapA = 0; this.flapT = 0; this.coinFlap = 0; this.power = 1; this.pick = this.over = -1; this.hits = [];
    this.at = { coin: v3(43, 52.6, 2.2), bill: v3(27, 53.2, 1.4), cup: v3(39, 21, -2), tray: v3(-6, 15.9, -11), hatch: v3(-6, 22, 0), lcd: v3(18, 64, 1), tabs: v3(0, 184.5, -4), ad: v3(-48.6, 43.6, 1), ring: v3(43, 52.6, 2.1), ...o.at };
    this.zones = o.zones || [['sign', -55, 55, 169, 182], ['coin', 36.5, 50, 47.5, 59], ['lever', 36, 51, 39.5, 47.5], ['bill', 17, 36, 50, 58], ['ic', 17, 36, 38, 50], ['ad', -52, 13, 38, 71], ['port', -36, 24, 13, 36], ['cup', 31, 48, 15, 32], ['under', -56, 56, -40, 12]];
    this.build(); this.stock(0, true);
  }
  /** Bottom centre of a slot. */
  slotPos(i) { const W = this.o.win || WIN, w = (W.x1 - W.x0) / this.cols, h = (W.y1 - W.y0) / this.rows; return { x: W.x0 + w * (i % this.cols + .5), y: W.y0 + h * (this.rows - 1 - (i / this.cols | 0)), w, h }; }
  /** The frame round one slot, and round all of them. */
  cell(i) { const p = this.slotPos(i); return { x: p.x, y: p.y + p.h / 2 - 1.05, w: p.w / 2 - .525, h: p.h / 2 - 1.15, s: this.cols > 6 ? 1 : 1.3 }; }
  whole() { const W = this.o.win || WIN; return { x: 0, y: (W.y0 + W.y1) / 2, w: (W.x1 - W.x0) / 2 - 1.6, h: (W.y1 - W.y0) / 2 - 1.7, s: 2.3 }; }
  aim(what, i) { const p = this.slotPos(i); return what === 'push' ? v3(p.x, p.y + 1.4, 0) : v3(p.x + 1, p.y + p.h * .3, 0); }
  hit(p) {
    const W = this.o.win || WIN; if (p.x > W.x0 && p.x < W.x1 && p.y > W.y0 && p.y < W.y1) { const c = clamp(Math.floor((p.x - W.x0) / (W.x1 - W.x0) * this.cols), 0, this.cols - 1), r = clamp(Math.floor((W.y1 - p.y) / (W.y1 - W.y0) * this.rows), 0, this.rows - 1), i = r * this.cols + c; return { t: 'slot', i, btn: p.y - this.slotPos(i).y < 4.2 }; }
    const z = this.zones.find(([, x0, x1, y0, y1]) => p.x > x0 && p.x < x1 && p.y > y0 && p.y < y1); return z ? { t: z[0] } : null;
  }
  say(m, hold = false) { if (this.msg === m && !hold) return; this.msg = m; this.mx = 0; }
  buttons() { this.picked = this.pick; }
  setTag() {}
  setAddr() {}
  /** Where to go next is always yellow: corners round the thing you chose, a ring round the coin slot. */
  marks(z = .3) {
    const g = this.group, ym = this.yel = glow('#ffc81e', 1.9), edge = new T.MeshBasicMaterial({ color: '#17130a' }), fr = this.frame = new T.Group(); this.corners = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y]) => { const c = new T.Group(); c.userData = { x, y }; for (const [w2, h2, ox, oy] of [[4, 1.25, -x * 1.375, 0], [1.25, 6.4, 0, -y * 2.575]]) for (const back of [1, 0]) { const m = new T.Mesh(new T.PlaneGeometry(w2 + back * .9, h2 + back * .9), back ? edge : ym); m.position.set(ox, oy, -back * .06); c.add(m); } fr.add(c); return c; }); fr.position.z = z; fr.visible = false; g.add(fr);
    const ring = this.ring = new T.Mesh(new T.RingGeometry(4.95, 5.75, 48), glow('#ffc81e', 1.9)); ring.position.copy(this.at.ring); ring.visible = false; g.add(ring); this.want = false;
  }
  /** Eyes under the machine. */
  lookout(x = -30, y = 4, z = 1.8) { this.eyes = new T.Group(); const em = this.eyeMat = glow('#bfff7a', 1.6); for (const e of [-2.1, 2.1]) { const m = new T.Mesh(new T.CircleGeometry(.72, 18), em); m.position.x = e; this.eyes.add(m); } this.eyes.position.set(x, y, z); this.eyes.visible = false; this.group.add(this.eyes); }
  /** The yellow corners hold the whole shelf until something is chosen, then close in on it. */
  point(dt, beat) {
    const f = this.frame, one = this.pick >= 0; f.visible = one || !!this.ask; if (f.visible) { const to = one ? this.cell(this.pick) : this.whole(); if (!one) { to.w += beat * 1.1; to.h += beat * 1.1; } const a = this.box ||= { ...to }; for (const n in to) a[n] = damp(a[n], to[n], one ? 13 : 9, dt); f.position.x = a.x; f.position.y = a.y; const q = 1 + (one ? beat * .018 : 0); for (const c of this.corners) { c.position.set(c.userData.x * a.w * q, c.userData.y * a.h * q, 0); c.scale.setScalar(a.s); } } else this.box = null;
    this.wave = this.ask && !one ? (this.wave ?? 0) + dt : 0; this.ring.visible = this.want; if (this.want) { this.ring.position.copy(this.at.ring); this.ring.scale.setScalar(.94 + beat * .16); }
  }
  /** How far slot i should lean forward right now: chosen, under the pointer, or passed by the wave that says "pick one". */
  lean(i) { const n = this.cols, sweep = (this.wave % (1.5 + n * .15)) * 9 * n / 8 - 2; return this.pick === i ? 1 : Math.max(this.over === i ? .5 : 0, this.wave ? .75 * Math.exp(-((sweep - i % n - (i / n | 0) * .7) ** 2) / 1.3) : 0); }
  blink(dt, time) { if (this.eyes?.visible) { const b = Math.sin(time * .9) > .97 || Math.sin(time * 2.3 + 1) > .985; this.eyes.scale.y = damp(this.eyes.scale.y, b ? .06 : 1, 26, dt); } }
}

/** A cabinet with a lit window, a button under every item and one hatch at the bottom. */
export class Cabinet extends Rig {
  build() {
    const g = this.group, k = new Kit(), o = this.o, BODY = o.paint || RED, IV = o.trim || '#f1e9d8', { cols: COLS, rows: ROWS } = this, ROWH = (WIN.y1 - WIN.y0) / ROWS, rowY = (r) => WIN.y0 + ROWH * (ROWS - 1 - r);
    const paint = this.paint = weather(std(BODY, .38), [.006, .07, .12, .1], .02), ivory = this.ivory = weather(std(IV, .42), [.006, .05, .12, .13], .02), dark = weather(std('#1b1c1f', .6), [.02, .2, .2, 0]), grey = weather(std('#7d8085', .5), [.02, .1, .1, .06]), steel = weather(std('#b8bcc2', .3, 1), [.03, .08, .2, .05]), inside = std('#ffffff', .8), black = std('#0b0b0c', .85);
    this.steel = steel; this.dark = dark;
    /* cabinet and door */
    k.box(paint, 110, 172, 45, 0, 95, -48, 0, 0, 0, 2.2); for (const x of [-52.4, 52.4]) k.box(paint, 5.2, 172, 24, x, 95, -16); k.box(paint, 110, 12, 24, 0, 175, -16); k.box(paint, 110, 4, 24, 0, 73.4, -16);
    const door = new T.Shape(), rr = (s, x0, y0, x1, y1, r) => { s.moveTo(x0 + r, y0); s.lineTo(x1 - r, y0); s.quadraticCurveTo(x1, y0, x1, y0 + r); s.lineTo(x1, y1 - r); s.quadraticCurveTo(x1, y1, x1 - r, y1); s.lineTo(x0 + r, y1); s.quadraticCurveTo(x0, y1, x0, y1 - r); s.lineTo(x0, y0 + r); s.quadraticCurveTo(x0, y0, x0 + r, y0); return s; };
    rr(door, -54.4, 10, 54.4, 181, 3); for (const h of [[WIN.x0 - 1, WIN.y0 - 1, WIN.x1 + 1, WIN.y1 + 1, 1.4], [-35, 15.4, 23, 33.6, 2.2], [31.5, 16.5, 47, 30.5, 2]]) door.holes.push(rr(new T.Path(), ...h));
    const dg = new T.ExtrudeGeometry(door, { depth: 3.4, bevelEnabled: true, bevelThickness: .8, bevelSize: .7, bevelSegments: 4, curveSegments: 6 }); k.geo(paint, dg, 0, 0, -4.2);
    k.box(dark, 104, 9, 60, 0, 4.9, -36); for (const x of [-46, 46]) for (const z of [-10, -62]) k.cyl(steel, 2.4, 3, 1.6, x, .8, z, 0, 0, 0, 14);
    k.box(ivory, 109.4, 1.4, 3.6, 0, 73.6, -1.4); // trim under the window
    for (let i = 0; i < 9; i++) k.box(black, 44, 1, .6, 0, 30 + i * 3.2, -70.6);
    /* display case */
    const dz = -WIN.d, w = WIN.x1 - WIN.x0, h = WIN.y1 - WIN.y0, cy = (WIN.y0 + WIN.y1) / 2;
    k.box(inside, 1, h, WIN.d, WIN.x0 - .5, cy, dz / 2 - .8); k.box(inside, 1, h, WIN.d, WIN.x1 + .5, cy, dz / 2 - .8); k.box(inside, w, 1, WIN.d, 0, WIN.y1 + .5, dz / 2 - .8);
    this.backMat = new T.MeshBasicMaterial({ map: o.back ? canvasTex(1024, 946, (c, W, H) => o.back(c, W, H)) : canvasTex(8, 384, (c, W, H) => { for (let r = 0; r < 3; r++) { const y = r * H / 3, a = c.createLinearGradient(0, y, 0, y + H / 3); a.addColorStop(0, '#ffffff'); a.addColorStop(.22, '#eef4ff'); a.addColorStop(.75, '#b9c6da'); a.addColorStop(1, '#8a97ad'); c.fillStyle = a; c.fillRect(0, y, W, H / 3 + 1); } }) }); const bk = new T.Mesh(new T.PlaneGeometry(w, h), this.backMat); bk.position.set(0, cy, dz); g.add(bk);
    const lid = new T.MeshBasicMaterial({ color: '#dfe7f5' }); this.lidMat = lid; this.tube = glow('#f2f7ff', 2); for (let r = 0; r < ROWS; r++) { const y = rowY(r); k.box(lid, w, .5, WIN.d - 3, 0, y + 7.6, dz / 2 - 1.4); k.box(this.tube, w - 2, .9, 1.1, 0, y + ROWH - .9, -2.9); }
    /* price rails */
    this.rail = []; for (let r = 0; r < ROWS; r++) { const m = new T.MeshStandardMaterial({ color: '#fff', roughness: .35, emissive: '#fff', emissiveIntensity: .8 }); const p = new T.Mesh(new T.BoxGeometry(w, 7.6, 1.6), [inside, inside, inside, inside, m, inside]); p.position.set(0, rowY(r) + 3.8, -2.6); g.add(p); this.rail.push(m); }
    /* buttons */
    const face = (txt, ink, bg, core) => canvasTex(256, 64, (c, W, H) => { const a = c.createLinearGradient(0, 0, 0, H); a.addColorStop(0, bg[0]); a.addColorStop(.5, bg[1]); a.addColorStop(1, bg[0]); c.fillStyle = a; c.fillRect(0, 0, W, H); if (core) { const b = c.createRadialGradient(W / 2, H / 2, 4, W / 2, H / 2, W * .42); b.addColorStop(0, core); b.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = b; c.fillRect(0, 0, W, H); } if (txt) { c.font = fontOf('kaku', 38); c.fillStyle = ink; c.textAlign = 'center'; c.textBaseline = 'middle'; c.letterSpacing = '10px'; c.fillText(txt, W / 2 + 5, H / 2 + 2); } });
    this.btnTex = { off: () => face('', '', ['#23262c', '#3a3f48']), cold: () => face('', '', ['#1677d8', '#4db4ff'], 'rgba(235,250,255,.95)'), hot: () => face('', '', ['#d8391c', '#ff7a42'], 'rgba(255,244,220,.95)'), sold: () => face('売切', '#ff5a3c', ['#2a0c08', '#3c120c']), win: () => face('', '', ['#e0a010', '#ffd94a'], 'rgba(255,255,240,1)') };
    this.btnMat = {}; for (const [n, f] of Object.entries(this.btnTex)) { const map = f(); this.btnMat[n] = new T.MeshStandardMaterial({ map, emissiveMap: map, emissive: '#fff', emissiveIntensity: { off: .12, cold: 1.5, hot: 1.5, sold: 1.1, win: 2.2 }[n], roughness: .22 }); }
    const bw = o.btn || 8.6, bg = new T.RoundedBoxGeometry(bw, 2.1, 1.5, 3, .55), rim = new T.RoundedBoxGeometry(bw + .9, 2.9, .7, 2, .34); { const uv = bg.attributes.uv, p = bg.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / bw + .5, p.getY(i) / 2.1 + .5); }
    for (let i = 0; i < COLS * ROWS; i++) { const p = this.slotPos(i), b = new T.Mesh(bg, this.btnMat.off); b.position.set(p.x, p.y + 1.75, -1.5); g.add(b); k.geo(steel, rim.clone(), p.x, p.y + 1.75, -1.75); this.slots.push({ i, btn: b, press: 0, hop: 0, spin: 0, drink: null }); }
    /* glass */
    this.glass = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { uSky: { value: lin('#20304a') }, uK: { value: .5 } }, vertexShader: 'varying vec3 vP; varying vec3 vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vV = w.xyz - cameraPosition; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `varying vec3 vP, vV; uniform vec3 uSky; uniform float uK; void main(){ vec3 v = normalize(vV); vec3 r = vec3(v.x, v.y, -v.z); float fr = .035 + .6 * pow(1. - abs(v.z), 3.); float s = r.x * 1.7 + (vP.x + vP.y * .55) * .0075 - .62; float band = smoothstep(.0, .02, sin(s * 5.2)) * smoothstep(.55, .5, sin(s * 5.2)) * .5 + smoothstep(.93, .97, sin(s * 5.2 + 1.9)) * .35; vec3 c = uSky * fr * (1.2 + r.y) * 3. + uSky * band * .34; gl_FragColor = vec4(c * uK, 1.); }` });
    const gl = new T.Mesh(new T.PlaneGeometry(w + 1, h + 1), this.glass); gl.position.set(0, cy, -.7); gl.renderOrder = 5; g.add(gl);
    /* header sign */
    const sign = canvasTex(1536, 144, o.sign);
    this.signMat = new T.MeshStandardMaterial({ map: sign, emissiveMap: sign, emissive: '#fff', emissiveIntensity: .95, roughness: .3, transparent: !!o.signZ }); const sg = new T.Mesh(new T.PlaneGeometry(100, 9.4), this.signMat); sg.position.set(0, o.signY || 174.9, o.signZ || .12); g.add(sg);
    /* advert */
    const ad = canvasTex(1280, 640, o.ad);
    this.adMat = new T.MeshStandardMaterial({ map: ad, emissiveMap: ad, emissive: '#fff', emissiveIntensity: .55, roughness: .3 }); const adm = this.ad = new T.Mesh(new T.PlaneGeometry(61, 30.5), this.adMat); adm.position.set(-19.5, 54.4, .78); g.add(adm); k.box(ivory, 64, 33.5, 1.2, -19.5, 54.4, .1, 0, 0, 0, .5);
    /* payment console */
    k.box(dark, 34, 33.5, 1.6, 34, 54.4, .1, 0, 0, 0, .7);
    this.lcv = document.createElement('canvas'); this.lcv.width = 640; this.lcv.height = 224; this.ltex = new T.CanvasTexture(this.lcv); this.ltex.colorSpace = T.SRGBColorSpace; this.lcdMat = new T.MeshBasicMaterial({ map: this.ltex }); const lcd = new T.Mesh(new T.PlaneGeometry(29, 10.15), this.lcdMat); lcd.position.set(34, 63.8, .98); g.add(lcd);
    k.box(black, 15.4, 5.4, 1.6, 27, 53.4, .7, 0, 0, 0, .6); k.box(steel, 12.6, .5, 1, 27, 53.2, 1.3); this.billLed = glow('#43ff8a', 1.6); for (const x of [-4, 0, 4]) k.box(this.billLed, 1.4, .5, .3, 27 + x, 55, 1.5);
    k.cyl(steel, 4.3, 4.6, 1.2, 43, 52.6, 1.3, Math.PI / 2, 0, 0, 40); k.box(black, .55, 4.4, .5, 43, 52.6, 1.85); // coin slot
    this.lever = new T.Mesh(new T.RoundedBoxGeometry(5.6, 2.3, 2.6, 3, .8), steel); this.lever.position.set(43, 43.4, 1.7); g.add(this.lever); k.box(black, 7.4, 4.2, .8, 43, 43.4, .75, 0, 0, 0, .4);
    const small = canvasTex(1024, 1024, (c, W) => { const L = (t, x, y, z, col = '#f3efe4', al = 'center') => { c.font = fontOf('kaku', z); c.fillStyle = col; c.textAlign = al; c.textBaseline = 'middle'; c.fillText(t, x, y); }; const u = W / 34, X = (x) => (x - 17) * u, Y = (y) => (71.4 - y) * u; L('千円札', X(27), Y(57.4), 40); L('硬貨投入口'.slice(2), X(43), Y(58.6), 38); L('返却レバー', X(43), Y(46.9), 34);
      c.save(); c.translate(X(27), Y(44.6)); c.fillStyle = '#26282d'; c.beginPath(); c.roundRect(-8 * u, -4.6 * u, 16 * u, 9.2 * u, 26); c.fill(); c.strokeStyle = '#5b86ff'; c.lineWidth = 7; for (const r of [2, 3, 4]) { c.beginPath(); c.arc(-3.6 * u, 0, r * u * .62, -.9, .9); c.stroke(); } c.rotate(-.08); c.fillStyle = '#fffdf2'; c.fillRect(-4.8 * u, -2.6 * u, 10.8 * u, 5.4 * u); c.fillStyle = 'rgba(230,205,120,.75)'; c.fillRect(-1.2 * u, -3.4 * u, 3.4 * u, 1.5 * u); L('調整中', .6 * u, .5 * u, 74, '#1b1b1f'); c.restore(); });
    const sm = new T.Mesh(new T.PlaneGeometry(34, 34), new T.MeshStandardMaterial({ map: small, transparent: true, roughness: .6, emissiveMap: small, emissive: '#fff', emissiveIntensity: .3 })); sm.position.set(34, 54.4, 1.02); g.add(sm); this.smallMat = sm.material;
    /* delivery port */
    const px = -6, pw = 58; k.box(black, pw + 2, 20, .6, px, 24.5, -24); k.box(black, .6, 20, 20, px - pw / 2 - .8, 24.5, -14); k.box(black, .6, 20, 20, px + pw / 2 + .8, 24.5, -14); k.box(dark, pw + 2, .8, 21, px, 15.2, -14, .1); k.box(black, pw + 2, .8, 21, px, 34, -14);
    this.trayLamp = new T.PointLight('#fff0d8', 0, 60, 1.6); this.trayLamp.position.set(px, 31, -8); g.add(this.trayLamp);
    const flapTex = canvasTex(1024, 320, (c, W, H) => { c.fillStyle = 'rgba(16,17,20,.62)'; c.fillRect(0, 0, W, H); const a = c.createLinearGradient(0, 0, 0, H); a.addColorStop(0, 'rgba(255,255,255,.12)'); a.addColorStop(.3, 'rgba(255,255,255,.02)'); c.fillStyle = a; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(255,250,238,.95)'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = fontOf('dela', 74); c.fillText('取出口', W / 2, 122); c.font = fontOf('kaku', 34, 700); c.fillText(o.push || '▼ 押してください', W / 2, 214); });
    const fg = new T.PlaneGeometry(pw - .8, 17.6); fg.translate(0, -8.8, 0); this.flapMat = new T.MeshStandardMaterial({ map: flapTex, transparent: true, roughness: .16, side: T.DoubleSide }); this.flap = new T.Mesh(fg, this.flapMat); this.flap.position.set(px, 33.5, -2.4); this.flap.renderOrder = 4; g.add(this.flap); k.box(steel, pw, .8, .8, px, 33.9, -2);
    /* coin return */
    k.box(black, 17, 15, .5, 39.2, 23.6, -11); k.box(dark, 16, .7, 9, 39.2, 17.2, -6.4, .16); const cf = canvasTex(256, 224, (c, W, H) => { c.fillStyle = 'rgba(22,23,27,.7)'; c.fillRect(0, 0, W, H); c.fillStyle = '#f6f1e2'; c.font = fontOf('dela', 50); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('返却口', W / 2, H * .42); }); const cg = new T.PlaneGeometry(15, 13); cg.translate(0, -6.5, 0); this.cup = new T.Mesh(cg, new T.MeshStandardMaterial({ map: cf, transparent: true, roughness: .2, side: T.DoubleSide })); this.cup.position.set(39.2, 30, -2.2); this.cup.renderOrder = 4; g.add(this.cup);
    /* stickers nobody peels off */
    const stick = (w2, h2, x, y, rz, draw, z = .16) => { const m = new T.Mesh(new T.PlaneGeometry(w2, h2), new T.MeshStandardMaterial({ map: canvasTex(w2 * 40 | 0, h2 * 40 | 0, draw), roughness: .5 })); m.position.set(x, y, z); m.rotation.z = rz; g.add(m); return m; };
    const lab = (c, t, x, y, z, col, f = 'kaku', mw) => { c.font = fontOf(f, z); c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, x, y, mw); };
    stick(12.4, 4.4, 45.4, 35.2, .015, (c, W, H) => { c.fillStyle = '#1f7a45'; c.fillRect(0, 0, W, H); lab(c, '新500円玉、使えます', W / 2, H * .52, 48, '#fff', 'kaku', W * .92); });
    stick(6.4, 6.4, -47.8, 31.2, -.05, (c, W, H) => { c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.fillStyle = '#2d8f4e'; c.beginPath(); c.arc(W / 2, H * .4, W * .3, 0, 7); c.fill(); lab(c, '省エネ', W / 2, H * .41, 48, '#fff', 'kaku', W * .54); lab(c, '運転中'.slice(0, 2), W / 2, H * .84, 42, '#1b1b1f'); });
    this.addr = document.createElement('canvas'); this.addr.width = 560; this.addr.height = 300; this.atex = new T.CanvasTexture(this.addr); this.atex.colorSpace = T.SRGBColorSpace; const am = new T.Mesh(new T.PlaneGeometry(11.2, 6), new T.MeshStandardMaterial({ map: this.atex, roughness: .5 })); am.position.set(-45.3, 21.8, .16); g.add(am);
    /* side panels */
    const drawSide = this.drawSide = (c, W, H) => { c.fillStyle = BODY; c.fillRect(0, 0, W, H); if (o.side) return o.side(c, W, H); c.fillStyle = IV; c.fillRect(0, H * .8, W, H * .035); c.fillRect(0, H * .85, W, H * .012); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = fontOf('dela', 292); [...(o.word || 'のみもの')].forEach((s, i) => c.fillText(s, W / 2, 220 + i * 290)); }; const side = canvasTex(640, 1536, drawSide); const sidem = this.sideMat = weather(std('#fff', .4, 0, { map: side }), [.006, .07, .12, .2], .02); for (const s of [-1, 1]) { const m = new T.Mesh(new T.PlaneGeometry(58, 139), sidem); m.position.set(s * 55.08, 98, -38); m.rotation.y = s * Math.PI / 2; m.receiveShadow = true; g.add(m); }
    o.extra?.(this, k, g, { paint, ivory, dark, grey, steel, black, stick, lab }); k.build(g); this.lookout();
    /* today's pick tag */
    this.tag = stick(10.6, 2.9, 0, 0, .035, (c, W, H) => { c.fillStyle = '#ffdf2e'; c.fillRect(0, 0, W, H); c.strokeStyle = RED; c.lineWidth = 8; c.strokeRect(6, 6, W - 12, H - 12); lab(c, '本日のおすすめ', W / 2, H * .55, 54, RED, 'kaku', W * .88); }, -1.2);
    this.marks();
    for (const n of ['cold', 'hot', 'win']) this.btnMat['go' + n] = this.btnMat[n].clone();
    this.lines = 0; this.drawLcd();
    /* light spilling out of the display window */
    this.spill = new T.SpotLight('#eaf1ff', 0, 900, 1.12, .9, 1.35); this.spill.position.set(0, 128, -14); this.spill.target.position.set(0, 30, 160); this.spill.castShadow = this.q > 0; this.spill.shadow.mapSize.set(1024, 1024); this.spill.shadow.camera.near = 20; this.spill.shadow.bias = -.002; this.spill.shadow.radius = 5; g.add(this.spill, this.spill.target);
  }
  rails(list) { const n = this.cols, w = 392 * 8 / n; for (let r = 0; r < this.rows; r++) { const old = this.rail[r].map, tx = canvasTex(3136, 243, (c, W, H) => { c.fillStyle = '#f6f8fb'; c.fillRect(0, 0, W, H); c.textAlign = 'center'; c.textBaseline = 'middle'; for (let i = 0; i < n; i++) this.o.rail(c, i * w, w, list[r * n + i], H); }); this.rail[r].map = this.rail[r].emissiveMap = tx; this.rail[r].needsUpdate = true; if (old) old.dispose(); } }
  /** Fill the shelves. With animation, every column spins round to the other line-up. */
  stock(set, instant) {
    this.set = set; const o = this.o, list = this.list = o.shelves[set]; this.rails(list);
    this.slots.forEach((s, i) => { const p = this.slotPos(i), old = s.drink, fresh = o.item(list[i], { glow: this.canGlow ?? .42 }); fresh.scale.setScalar(this.scale); fresh.position.set(p.x, p.y + 7.9, o.iz || -9.4); fresh.rotation.y = 0; s.drink = fresh; s.d = list[i]; this.group.add(fresh); if (old) { if (instant) o.scrap(old); else { fresh.visible = false; s.swap = { old, t: -(i % this.cols) * .05 - (i / this.cols | 0) * .07 }; } } });
    this.buttons();
  }
  setTag(i) { const p = this.slotPos(i); this.tag.visible = i >= 0; if (i >= 0) this.tag.position.set(p.x, p.y + 5.9, -1.55); }
  setAddr(a) { const c = this.addr.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, 560, 300); c.fillStyle = '#1b6fc0'; c.fillRect(0, 0, 560, 74); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.font = fontOf('kaku', 40); c.fillText('この自販機の住所', 280, 39, 520); c.fillStyle = '#16171a'; c.font = fontOf('kaku', 50); c.fillText(a[0], 280, 138, 520); c.fillText(a[1], 280, 208, 520); c.font = fontOf('kaku', 26, 700); c.fillText('故障ではありません', 280, 268, 520); this.atex.needsUpdate = true; }
  buttons() { this.slots.forEach((s) => { const d = s.d, m = this.sold === s.i ? 'sold' : this.free ? 'win' : this.credit >= d.price ? (d.hot ? 'hot' : 'cold') : 'off'; s.btn.material = this.btnMat[this.pick === s.i && this.btnMat['go' + m] ? 'go' + m : m]; }); this.picked = this.pick; }
  drawLcd() {
    const c = this.lcv.getContext('2d'), W = 640, H = 224; c.fillStyle = '#140705'; c.fillRect(0, 0, W, H); c.save(); c.beginPath(); c.rect(12, 8, W - 24, 92); c.clip(); c.font = fontOf('dot', 74); c.fillStyle = '#ff9a2e'; c.textBaseline = 'middle'; const w = this.mw = c.measureText(this.msg).width; if (w < W - 40) { c.textAlign = 'center'; c.fillText(this.msg, W / 2, 56); } else { c.textAlign = 'left'; const x = W - 20 - this.mx; c.fillText(this.msg, x, 56); } c.restore();
    c.fillStyle = '#2a0f0a'; c.fillRect(12, 104, W - 24, 3); const on = '#ff3b24', off = 'rgba(255,60,36,.07)', r = this.reel; for (let i = 0; i < 4; i++) seg(c, r ? r.show[i] : ' ', 36 + i * 58, 128, 34, 72, r && r.flash ? '#ffd94a' : on, off); const s = String(this.credit).padStart(4, ' '); for (let i = 0; i < 4; i++) seg(c, s[i], 372 + i * 64, 124, 40, 80, on, off); c.fillStyle = '#ff9a2e'; c.font = fontOf('dot', 44); c.textAlign = 'center'; c.fillText('¥', 330, 166);
    c.fillStyle = 'rgba(0,0,0,.24)'; for (let y = 0; y < H; y += 4) c.fillRect(0, y, W, 1.4); this.ltex.needsUpdate = true;
  }
  /** Day or night: how hard the machine's own lamps have to work. */
  light(o) { this.canGlow = o.can; for (const s of this.slots) for (const m of s.drink.userData.mats) { if (m.emissiveMap) m.emissiveIntensity = o.can; } this.backMat.color.setScalar(o.back); this.lidMat.color.set('#dfe7f5').multiplyScalar(o.back * .8); this.tube.color.copy(lin('#f2f7ff')).multiplyScalar(o.tube); this.signMat.emissiveIntensity = o.sign; this.adMat.emissiveIntensity = o.ad; this.rail.forEach((m) => { m.emissiveIntensity = o.rail; }); this.spill.intensity = o.spill; this.lcdMat.color.setScalar(o.lcd || 1.5); this.glass.uniforms.uSky.value.set(o.glass); this.glass.uniforms.uK.value = o.glassK ?? .5; this.base = o; }
  update(dt, time) {
    if (this.picked !== this.pick) this.buttons(); const beat = .5 + .5 * Math.sin(time * 6.2); for (const n of ['cold', 'hot', 'win']) this.btnMat['go' + n].emissiveIntensity = 1.3 + beat * 2.6;
    this.point(dt, beat); const SCALE = this.scale, iz = this.o.iz || -9.4;
    for (const s of this.slots) {
      s.press = damp(s.press, this.pressed === s.i ? 1 : 0, 22, dt); s.btn.position.z = -1.5 - s.press * .8; const d = s.drink; s.hop = damp(s.hop, this.lean(s.i), 12, dt); const p = this.slotPos(s.i); if (!s.swap) { d.position.z = iz + s.hop * 3.6; d.position.y = p.y + 7.9 + s.hop * .7; d.rotation.y = s.hop * Math.sin(time * 1.6) * .32 + s.spin; const k = SCALE * (1 + s.hop * .09); d.scale.setScalar(k); }
      if (s.swap) { const w = s.swap; w.t += dt * 2.1; const t = clamp(w.t); if (t < .5) { w.old.rotation.y = ease.in(t * 2) * 6; w.old.scale.setScalar(SCALE * (1 - ease.in(t * 2) * .9)); } else { if (w.old) { this.o.scrap(w.old); w.old = null; } d.visible = true; const q = (t - .5) * 2; d.scale.setScalar(SCALE * (.1 + ease.back(q) * .9)); d.rotation.y = (1 - ease.out(q)) * -6; d.position.set(p.x, p.y + 7.9, iz); if (t >= 1) s.swap = null; } }
    }
    this.flapA = damp(this.flapA, this.flapT, 9, dt); this.flap.rotation.x = this.flapA; this.coinFlap = damp(this.coinFlap, 0, 5, dt); this.cup.rotation.x = this.coinFlap; this.lever.rotation.x = damp(this.lever.rotation.x, this.leverDown ? .5 : 0, 16, dt);
    if (this.mw > 600) { this.mx += dt * 210; if (this.mx > this.mw + 640) this.mx = 0; } this.lt = (this.lt || 0) + dt; if (this.lt > .045) { this.lt = 0; this.drawLcd(); }
    this.blink(dt, time); this.o.tick?.(this, dt, time);
    this.billLed.color.copy(lin('#43ff8a')).multiplyScalar(.7 + 1.2 * (Math.sin(time * 3) > 0 ? 1 : .25));
  }
}
