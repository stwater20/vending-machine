// The drink machine: cans and bottles, two shelves, a lucky draw and a can with your name on it.
import { T, TAU, v3, lerp, ease, clamp } from './gfx.js';
import { fujiAd, naraAd } from './local-drinks.js';
import { stampBook } from './around.js';
import { sapporoAd } from './ad-sapporo.js';
import { kyotoAd } from './ad-kyoto.js';
import { okinawaAd } from './ad-okinawa.js';
import { DRINKS, SHELVES, COLLECT, TEMPLATES, byId, custom } from './drinks.js';
import { fontOf } from './label.js';
import { makeDrink, disposeDrink, labelTex, DIM } from './can.js';
import { Cabinet, FONTS_USED } from './machine.js';
import { strip, LIMIT } from './gift.js';
import { s, L } from './i18n.js';

const RED = '#c5301c', $ = (q) => document.querySelector(q), rnd = Math.random;
const isPet = (d) => d.kind.endsWith('pet'), top = (h) => h.body.localToWorld(v3(0, h.D.h / 2, 0));
const cabinet = {
  cols: 8, rows: 3, scale: 1.16, paint: RED, shelves: SHELVES, item: makeDrink, scrap: disposeDrink,
  sign: (c, W, H) => { c.fillStyle = '#fff6e2'; c.fillRect(0, 0, W, H); const s = (t, x, a, f, col, z) => { c.font = fontOf(f, z); c.fillStyle = col; c.textAlign = a; c.textBaseline = 'middle'; c.fillText(t, x, H / 2 + 4); }; s('かどの自販機', W / 2, 'center', 'dela', RED, 92); s('つめた〜い', 44, 'left', 'dela', '#1b6fc0', 50); s('あったか〜い', W - 44, 'right', 'dela', '#d8402b', 50); c.fillStyle = '#1b6fc0'; c.fillRect(0, H - 9, W / 2, 9); c.fillStyle = '#d8402b'; c.fillRect(W / 2, H - 9, W / 2, 9); },
  ad: (c, W, H) => { c.fillStyle = '#ffd22e'; c.fillRect(0, 0, W, H); c.save(); c.translate(W * .79, H * .5); for (let i = 0; i < 24; i++) { c.rotate(Math.PI / 12); c.fillStyle = 'rgba(255,255,255,.36)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(900, -56); c.lineTo(900, 56); c.fill(); } c.restore();
      c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillStyle = '#16171a'; c.font = fontOf('dela', 104); c.fillText('あなたの', 60, 148); c.fillText('名前、', 60, 280); c.font = fontOf('dela', 112); c.fillStyle = RED; c.fillText('缶にします。', 60, 416, 660); c.fillStyle = '#16171a'; c.beginPath(); c.roundRect(60, 508, 470, 78, 39); c.fill(); c.fillStyle = '#ffd22e'; c.font = fontOf('kaku', 42); c.fillText('特注、一本から → 押す', 96, 549, 400);
      c.save(); c.translate(W * .79, H * .52); c.rotate(.12); const cw = 236, ch = 430; c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(20, ch / 2 + 14, 150, 26, 0, 0, 7); c.fill(); const m = c.createLinearGradient(-cw / 2, 0, cw / 2, 0); m.addColorStop(0, '#9b2413'); m.addColorStop(.25, '#ee5a3e'); m.addColorStop(.6, '#d8402b'); m.addColorStop(1, '#8e1f10'); c.fillStyle = m; c.beginPath(); c.roundRect(-cw / 2, -ch / 2, cw, ch, 26); c.fill(); const al = c.createLinearGradient(-cw / 2, 0, cw / 2, 0); al.addColorStop(0, '#8d9298'); al.addColorStop(.3, '#fff'); al.addColorStop(1, '#8d9298'); c.fillStyle = al; c.beginPath(); c.roundRect(-cw / 2 + 14, -ch / 2 - 18, cw - 28, 34, 10); c.fill(); c.beginPath(); c.roundRect(-cw / 2 + 14, ch / 2 - 14, cw - 28, 28, 10); c.fill(); c.fillStyle = '#fff6e2'; c.beginPath(); c.roundRect(-cw / 2, -92, cw, 184, 0); c.fill(); c.strokeStyle = RED; c.lineWidth = 5; c.setLineDash([16, 12]); c.strokeRect(-92, -64, 184, 128); c.setLineDash([]); c.fillStyle = RED; c.font = fontOf('dela', 104); c.textAlign = 'center'; c.fillText('？', 0, 6); c.restore(); },
  rail(c, x, w, d) { const sp = d.special; c.fillStyle = sp ? '#e0a010' : d.hot ? '#d8391c' : '#1a6fc4'; c.fillRect(x + 5, 6, w - 10, 78); c.fillStyle = '#fff'; c.font = fontOf('dela', 50); c.fillText(sp ? '？？？' : d.hot ? 'あったか〜い' : 'つめた〜い', x + w / 2, 47, w - 34); c.fillStyle = '#16171a'; c.font = fontOf('kaku', 66); c.fillText('¥' + d.price, x + w / 2, 122); },
};

const localPaint = {
  fuji: { paint:'#cc3727', ink:'#9c2d25', light:'#fff4d5', word:'河口湖', sign:'富士山　湖畔売店', ad:fujiAd },
  nara: { paint:'#533327', ink:'#1c583e', light:'#fff5dc', word:'鹿のまち', sign:'奈良　木かげの店', ad:naraAd },
  sapporo: { paint:'#124876', ink:'#1c548b', light:'#fff7d9', word:'さっぽろ', sign:'札幌　雪の売店', ad:sapporoAd },
  kyoto: { paint:'#f1ddce', ink:'#a63258', light:'#fff3d8', word:'東山茶屋', sign:'京の茶屋　東山', ad:kyotoAd },
  okinawa: { paint:'#098e8d', ink:'#007474', light:'#fff4cb', word:'めんそーれ', sign:'島のソーダ屋', ad:okinawaAd }
};
// Redraw on the existing canvases, including when a visitor returns to a regular red cabinet.
function repaint(tex, draw) {
  const cv=tex.image, c=cv.getContext('2d');
  if (c.reset) c.reset(); else cv.width = cv.width;
  draw(c,cv.width,cv.height);tex.needsUpdate=true;
}
class DrinkCabinet extends Cabinet {
  setAddr(addr, id) {
    super.setAddr(addr);
    const local=localPaint[id];
    if(this.local===local)return;
    this.local=local;
    this.paint.color.set(local?.paint||RED);
    repaint(this.adMat.map,local?.ad||cabinet.ad);
    repaint(this.signMat.map,local ? (c,w,h)=>{
      c.fillStyle=local.ink;c.fillRect(0,0,w,h);
      c.fillStyle=local.light;c.textAlign='center';c.textBaseline='middle';
      c.font='900 100px "Hiragino Sans",sans-serif';c.fillText(local.sign,w/2,h/2+5,800);
      for(const side of [-1,1]){
        const x=w/2+side*527;
        c.fillRect(x-148,h/2-4,296,8);
        c.save();c.translate(x+side*195,h/2);c.rotate(Math.PI/4);c.fillRect(-18,-18,36,36);c.restore();
      }
    } : cabinet.sign);
    repaint(this.sideMat.map,local ? (c,w,h)=>{
      c.fillStyle=local.ink;c.fillRect(0,0,w,h);
      c.strokeStyle=local.light;c.lineWidth=14;c.strokeRect(30,30,w-60,h-60);
      c.fillStyle=local.light;c.font='900 226px "Hiragino Sans",sans-serif';c.textAlign='center';c.textBaseline='middle';
      [...local.word].forEach((ch,i)=>c.fillText(ch,w/2, h/2+262*(i-(local.word.length-1)/2)));
    } : this.drawSide);
  }
}

/** Pull the tab or twist the cap. A shaken soda has its own opinion. */
async function open(h, X) {
  const { V, snd, puffs } = X, u = h.k.userData.parts, d = h.d, burst = d.fizz && h.shake > 1; h.ty = 0; X.seen('turn'); V.tween(.35, (e) => { h.pitch = e * .5; }); await V.wait(.32);
  if (d.kind === 'fawnpet') {
    await V.tween(.68, e => { u.cap.rotation.x = .45 * Math.sin(Math.PI*e); }, ease.inOut);
  }
  if (u.tab) { snd.tab(d.fizz); await V.tween(.16, (e) => { u.tab.rotation.x = -e * 1.15; u.tab.position.y = h.k.userData.h - .33 + e * .35; }); u.mouth.visible = true; if (d.fizz) puffs.fizz(top(h).add(v3(0, 0, 1.6)), burst ? 120 : 26, burst ? 1.7 : 1); await V.tween(.3, (e) => { u.tab.rotation.x = -1.15 + e * 1.05; u.tab.position.y = h.k.userData.h + .02 - e * .33; }); }
  else { snd.cap(); const y = u.cap.position.y; await V.tween(.55, (e) => { u.cap.rotation.y = e * 9; u.cap.position.y = y + e * .9; }, ease.lin); if (d.fizz) puffs.fizz(top(h), burst ? 120 : 20, burst ? 1.7 : 1); await V.tween(.42, (e) => { u.cap.position.set(e * 9, y + .9 + Math.sin(e * 2.6) * 3 - e * e * 13, e * 5); u.cap.rotation.z = -e * 4; }, ease.lin); u.cap.visible = false; }
  if (burst) { X.ui.toast(s('shaken')); h.level = .55; navigator.vibrate?.([60, 30, 90]); } V.tween(.5, (e) => { h.pitch = .5 - e * .36; }); if (burst) { X.collect(); return 2; }
}
async function sip(h, X) {
  const { V, snd } = X; h.ty = 0; h.vy = 0; const last = h.step === 3, a = last ? 1.5 : 1.02 + h.step * .14, l0 = h.level, l1 = last ? 0 : 1 - h.step / 3 * .92, p0 = h.pitch;
  await V.tween(.5, (e) => { h.lean = e * a; h.lift.set(0, -e * 1.5, e * 11); h.pitch = p0 * (1 - e); }); const n = last ? 4 : 2; for (let i = 0; i < n; i++) snd.gulp(i * .3); await V.tween(n * .3, (e, k) => { h.level = lerp(l0, Math.min(l0, l1), e); h.lift.y = -1.5 + Math.sin(k * n * TAU) * .16; }, ease.lin); await V.tween(.55, (e) => { h.lean = (1 - e) * a; h.lift.set(0, -(1 - e) * 1.5, (1 - e) * 11); h.pitch = e * .12; }); if (last) snd.ahh(); X.collect();
}

/* ---------- a can with your name on it ---------- */
let order = null;
function maker(X) {
  const { V, ui, snd } = X; order = { name: '', flavor: '', tpl: 0, hot: 0, ...order }; const build = () => custom(order.tpl, order.name.trim() || s('mkNamePh'), order.flavor.trim() || s('mkFlavorPh'), order.hot), h = X.grab(build()); h.preview = true; h.g.scale.setScalar(.01); V.tween(.6, (e) => { h.g.scale.setScalar(Math.max(.01, e)); }, ease.back); h.yaw = -3; X.go('make'); snd.whoosh(); const dress = (d, res) => { const m = h.k.userData.parts.label.material, old = m.map; h.d = d; h.k.userData.d = d; m.map = m.emissiveMap = labelTex(d, res); m.metalness = d.metal; m.needsUpdate = true; old.dispose(); };
  let t; ui.maker(order, () => { clearTimeout(t); t = setTimeout(() => { if (X.mode === 'make' && X.hold === h) dress(build(), 1024); }, 130); }, () => { if (X.hold !== h) return; if (!order.name.trim()) { $('#f-n').focus(); ui.tray.classList.add('nudge'); $('#f-n').classList.add('miss'); return; } clearTimeout(t); dress(build(), 2048); h.preview = false; snd.gakon(); V.shake = .6; h.vy = 9; snd.fresh(); X.say('特注缶 できました！', L === 'ja' ? '' : s('mkNote')); X.go('hold', .5); X.refresh(); });
}

export default {
  id: 'drink', shelves: SHELVES, all: DRINKS, collect: COLLECT, fonts: FONTS_USED, tabs: ['shelfA', 'shelfB'], reel: true, words: {}, maker, custom, TEMPLATES, draws: DRINKS,
  rig: (r, q) => new DrinkCabinet(r, q, cabinet), make: makeDrink, scrap: disposeDrink, dim: (d) => DIM[d.kind],
  tagged: (n) => n % 23,
  /** What actually comes out. Mostly what you asked for. */
  fate(d, free, { got, town, store }) {
    const local = d.special && DRINKS.find(x => x.place === town);
    if (local && !got[local.id] && stampBook(store.spots).towns.some(t => t.town === town && t.done)) return local;
    if (free && (!got.kin || rnd() < .22)) return byId.kin; if (!d.special) return d;
    const hid = [byId.purin, byId.mu], r = rnd(); if (local && (!got[local.id] ? r < .6 : r < .22)) return local; const fresh = hid.filter((x) => !got[x.id]); if (fresh.length && r < .92) return fresh[rnd() * fresh.length | 0]; if (r < .45) return hid[rnd() * 2 | 0]; const any = DRINKS.filter((x) => !x.secret && !x.special); return any[rnd() * any.length | 0];
  },
  hello(h) { const lq = h.k.userData.parts.liquid; h.level = 1; if (lq) { h.plane = new T.Plane(v3(0, -1, 0), 1e4); lq.material.clippingPlanes = [h.plane]; lq.material.side = T.DoubleSide; } },
  steps: (d) => [{ k: 'open', t: isPet(d) || d.kind === 'bcan' ? 'twist' : 'open', run: open }, { k: 'sip', t: 'sip', bite: 1, run: sip }, { k: 'sip', t: 'sip2', bite: 1, run: sip }, { k: 'sip', t: 'last', bite: 1, run: sip }], grip: top, done: { t: 'toss', bin: (d) => isPet(d) ? 1 : 0 },
  shake: true,
  /** Keep the drink level while the bottle tips. */
  pose(h) { if (!h.plane) return; const y0 = h.body.getWorldPosition(v3()).y, c = Math.abs(Math.cos(h.body.rotation.x)), q = Math.abs(Math.sin(h.body.rotation.x)), span = h.D.h * .82 * c + h.D.r * 2 * q; h.plane.constant = h.level > .995 ? 1e4 : y0 - h.D.h * .06 * c + (h.level - .5) * span; h.k.userData.parts.liquid.visible = h.level > .02; },
  steam: (h) => h.d.hot && h.step >= 1 && h.step <= 3 && !h.lean ? top(h) : null,
  band: (d) => ({ ja: d.special ? '？？？' : d.hot ? 'あったか〜い' : 'つめた〜い', tr: d.special ? '' : s(d.hot ? 'hot' : 'cold'), tone: d.special ? 'odd' : d.hot ? 'hot' : 'cold' }),
  album: () => { const hid = COLLECT.filter((d) => d.secret); return [[s('shelfA'), SHELVES[0].filter((d) => !d.special)], [s('shelfB'), SHELVES[1]], [s('albumSecret', { n: hid.length }), hid, s('albumHint')]]; },
  /** A made-to-order can travels inside the link; everything else is just its id. */
  pack: (d) => { const c = d.custom; return c ? [c.tpl, d.hot ? 1 : 0, strip(c.name, LIMIT.name), strip(c.flavor, LIMIT.flavor)] : d.id; },
  unpack(a) { if (Array.isArray(a)) { const [t, h, n, f] = a, name = strip(n, LIMIT.name); return name ? custom(Number.isInteger(t) && t >= 0 && t < TEMPLATES.length ? t : 0, name, strip(f, LIMIT.flavor), h === 1) : null; } return typeof a === 'string' && Object.hasOwn(byId, a) && !byId[a].special ? byId[a] : null; },
};
