// Drawing kit for the labels. Canvas 2D: x = 0 is the front of the can, y runs down.
export const TAU = Math.PI * 2;
export const W = 1024;
export const KINDS = { can: 572, short: 592, slim: 764, pet: 430, bcan: 545, spet: 410, peakpet: 351, fawnpet: 324 };

/* ---------- type ---------- */
const F = {
  dela: '"Dela Gothic One"', yuji: '"Yuji Syuku"', shippo: '"Shippori Mincho B1"', maru: '"Zen Maru Gothic"', rock: '"RocknRoll One"', ramp: '"Rampart One"',
  regg: '"Reggae One"', pott: '"Potta One"', kais: '"Kaisei Decol"', moch: '"Mochiy Pop One"', anti: '"Zen Antique"', anton: '"Anton"', dot: '"DotGothic16"', kaku: '"Zen Kaku Gothic New"', tc: '"Noto Sans TC"',
};
const WEIGHT = { shippo: 800, maru: 900, kais: 700, kaku: 900, tc: 900 };
const FALL = ', "Hiragino Sans", "Noto Sans JP", "Noto Sans TC", sans-serif';
export const fontOf = (k, size, w) => `${w || WEIGHT[k] || 400} ${size}px ${F[k]}${FALL}`;
const used = {}; // family -> characters, collected by a dry run so only those glyphs are downloaded
let dry = false;

export function t(c, s, x, y, size, k, color, o = {}) {
  if (dry) { const u = used[k] = used[k] || new Set(); for (const ch of s) u.add(ch); return; }
  c.save(); c.font = fontOf(k, size, o.w); c.fillStyle = color; c.textAlign = o.al || 'center'; c.textBaseline = 'middle'; c.translate(x, y); if (o.rot) c.rotate(o.rot); if (o.sx) c.scale(o.sx, 1);
  if (o.sk) c.transform(1, 0, o.sk, 1, 0, 0);
  if (o.ls) c.letterSpacing = o.ls + 'px';
  if (o.st) { c.lineJoin = 'round'; c.strokeStyle = o.st; c.lineWidth = o.lw || size * .16; c.strokeText(s, 0, 0, o.mw); }
  if (color) c.fillText(s, 0, 0, o.mw); c.restore();
}
/** Vertical setting: one glyph at a time, long marks turned upright. */
export function vt(c, s, x, y, size, k, color, o = {}) {
  const step = size * (o.lead || 1.04); [...s].forEach((ch, i) => { const turn = 'ー〜～（）()—'.includes(ch); t(c, ch, x, y + step * i + (turn ? size * .02 : 0), size, k, color, { ...o, rot: turn ? Math.PI / 2 : 0 }); });
}

/* ---------- shapes ---------- */
export const fill = (c, col, H) => { c.fillStyle = col; c.fillRect(-W / 2 - 1, -1, W + 2, H + 2); };
export const grad = (c, H, ...s) => { const g = c.createLinearGradient(0, 0, 0, H); s.forEach(([p, k]) => g.addColorStop(p, k)); return g; };
export const metal = (c, a, b, d) => { const g = c.createLinearGradient(-W / 2, 0, W / 2, 0); for (let i = 0; i <= 8; i++) g.addColorStop(i / 8, [a, b, d, b][i % 4]); return g; };
export const circ = (c, x, y, r, f, s, lw = 4) => { c.beginPath(); c.arc(x, y, r, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
export const elli = (c, x, y, a, b, r, f) => { c.beginPath(); c.ellipse(x, y, a, b, r, 0, TAU); c.fillStyle = f; c.fill(); };
export const rect = (c, x, y, w, h, f, r = 0) => { c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = f; c.fill(); };
export const poly = (c, pts, f) => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fillStyle = f; c.fill(); };
export const rnd = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
export const seal = (c, s, x, y, z, col, k = 'yuji', ink = '#fff') => { rect(c, x - z / 2, y - z / 2, z, z * (s.length > 1 ? s.length * .86 : 1), col, z * .12); vt(c, s, x, y + (s.length > 1 ? -z * .02 : 0), z * .74, k, ink); };

/** Ingredients, barcode and recycling mark: the side nobody reads. */
export function back(c, H, d, ink = '#222', bg = null) {
  c.save(); c.translate(-W / 2, 0); const h = Math.min(H * .74, 400), y0 = (H - h) / 2;
  for (const side of [0, W]) {
    c.save(); c.translate(side, 0); if (bg) rect(c, -170, y0, 340, h, bg, 6);
    const px = Math.min(19, h / 17); let y = y0 + px * 1.4; const line = (a, b) => { t(c, a, -156, y, px * .8, 'kaku', ink, { al: 'left', w: 700 }); t(c, b, -156 + px * 4.6, y, px * .8, 'kaku', ink, { al: 'left', w: 500, mw: 312 - px * 4.6 }); y += px * 1.36; };
    line('品名', d.ja[1]); line('原材料名', d.raw || '水、砂糖、気持ち／香料'); line('内容量', d.vol); line('賞味期限', '思い出したときに'); line('保存方法', '人にあげないこと'); line('販売者', '角の自販機');
    y += px * .3; c.fillStyle = bg ? '#fff' : 'rgba(255,255,255,.92)'; c.fillRect(-156, y, 176, Math.min(64, y0 + h - y - 10)); c.fillStyle = '#111'; const r = rnd(d.id.length * 977 + d.price); let x = -148; while (x < 8) { const w = 1.6 + Math.floor(r() * 3) * 1.8; c.fillRect(x, y + 6, w, Math.min(50, y0 + h - y - 24)); x += w + 2 + r() * 4; }
    c.strokeStyle = ink; c.lineWidth = 3.4; c.beginPath(); c.arc(88, y + 32, 24, .5, TAU - .3); c.stroke(); poly(c, [[106, y + 6], [118, y + 26], [98, y + 24]], ink); t(c, d.kind.endsWith('pet') ? 'PET' : d.kind === 'short' ? 'スチール' : 'アルミ', 88, y + 33, d.kind === 'short' ? 10 : 13, 'kaku', ink);
    c.restore();
  }
  c.restore();
}

export function fillWave(c, H, y, col) { c.fillStyle = col; c.beginPath(); c.moveTo(-512, H); for (let x = -512; x <= 512; x += 8) c.lineTo(x, y + Math.sin(x / 1024 * TAU * 8) * 9); c.lineTo(512, H); c.closePath(); c.fill(); }

/* ---------- painting and fonts ---------- */
export function paint(d, w = 1024) {
  const H = KINDS[d.kind], cv = document.createElement('canvas'), k = w / W; cv.width = w; cv.height = Math.round(H * k); const c = cv.getContext('2d'); c.scale(k, k); c.translate(W / 2, 0); d.draw(c, H); return cv;
}
const q = (f, w, text) => `https://fonts.googleapis.com/css2?family=${f.replace(/"/g, '').replace(/ /g, '+')}${w ? ':wght@' + w : ''}&display=swap${text ? '&text=' + encodeURIComponent(text) : ''}`;
/** Loads only the glyphs the labels use. Resolves early if the network is slow; labels then use system fonts. */
export async function loadFonts(list, extra = {}, limit = 6000) {
  dry = true; const fake = new Proxy({}, { get: (o, k) => k in o ? o[k] : (k === 'createLinearGradient' || k === 'createRadialGradient') ? () => ({ addColorStop() {} }) : () => {}, set: (o, k, v) => { o[k] = v; return true; } });
  for (const d of list) d.draw(fake, KINDS[d.kind]); dry = false;
  for (const [k, s] of Object.entries(extra)) { const u = used[k] = used[k] || new Set(); for (const ch of s) u.add(ch); }
  const jobs = Object.entries(used).map(async ([k, set]) => {
    const text = [...set].join(''), ws = k === 'kaku' ? [500, 700, 900] : k === 'tc' ? [700, 900] : [WEIGHT[k] || 400]; const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = q(F[k], WEIGHT[k] ? ws.join(';') : '', text);
    await new Promise((ok) => { l.onload = ok; l.onerror = ok; document.head.append(l); }); await Promise.all(ws.map((w) => document.fonts.load(`${w} 40px ${F[k]}`, text).catch(() => {})));
  });
  await Promise.race([Promise.all(jobs), new Promise((r) => setTimeout(r, limit))]);
}
