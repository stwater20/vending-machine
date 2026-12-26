// The corner: coins in, can out, walk away slightly happier.
import { T, v3, clamp, damp, lerp, ease, TAU } from './gfx.js';
import { DRINKS, SHELVES, byId, custom } from './drinks.js';
import { loadFonts } from './label.js';
import { makeStudio, makeDrink, disposeDrink, labelTex, DIM } from './can.js';
import { Machine, FONTS_USED, slotPos, WIN, COLS, SCALE } from './machine.js';
import { World, PLACES, PLACE_FONTS } from './places.js';
import { View } from './view.js';
import { Sound } from './audio.js';
import { coinMesh, Puffs, COIN_FONTS } from './fx.js';
import { UI, $, nameOf, noteOf } from './ui.js';
import { store, save, purse, choose, coinsFor, today, seedOf } from './store.js';
import { encode, decode } from './gift.js';
import { s, cap, L, HOME } from './i18n.js';
import { postcard } from './card.js';

const snd = new Sound(), $stage = $('#stage'), cv = $('#cv'), portrait = () => cv.clientWidth < cv.clientHeight * .86, rnd = Math.random;
let V, M, W, ui, P, mode = 'hero', sel = -1, busy = false, tray = null, hold = null, gift = null, place = 0, puffs, daily = 0, quiet = 0, spin = null, cue = 0;

/* ---------- where the camera stands ---------- */
const HERO = [{ az: .13, y: 112, c: 106 }, { az: .16, y: 52, c: 106 }, { az: .12, y: 104, c: 108 }, { az: .12, y: 104, c: 108 }];
const shots = {
  hero: () => { const h = HERO[place], p = portrait(); return { c: [p ? 14 : 8, h.c, 0], w: p ? 170 : 150, h: p ? 198 : 226, fov: p ? 34 : 30, az: p ? h.az * .6 : h.az, y: h.y }; },
  // On a phone the price card may cover the hatch, never the drinks or the coin slot, so the camera can stay put while you choose.
  buy: () => portrait() ? { c: [0, 114.5, 0], w: 115, h: 139, fov: 27, az: .035, y: 108 } : { c: [0, 95, 0], w: 126, h: 184, fov: 27, az: .035, y: 108 },
  port: () => portrait() ? { c: [0, 58, 0], w: 104, h: 76, fov: 30, az: .05, y: 66 } : { c: [0, 44, 0], w: 124, h: 76, fov: 30, az: .05, y: 66 },
  hold: () => { const h = DIM[hold?.d.kind || 'can'].h; return { c: [0, 126, 120], w: 15, h: h + (portrait() ? 5 : 7), fov: 26, az: .02, y: 127.4, fr: 6, fs: 1 }; },
  bin: () => ({ c: [91, 60, -8], w: 74, h: 78, fov: 30, az: -.05, y: 74 }),
  under: () => portrait() ? { c: [-13, 21, 0], w: 62, h: 34, fov: 34, az: -.08, y: 8, fr: 30, fs: .12 } : { c: [-10, 12, 0], w: 84, h: 34, fov: 34, az: -.08, y: 9, fr: 30, fs: .12 },
};
let tall = 292; // the panel at its tallest while choosing
const DUR = { hero: 1.5, buy: 1.15, port: .8, hold: .75, bin: .9, under: 1.1 };
function layout() {
  const w = cv.clientWidth, h = cv.clientHeight, pn = ui.panel, p = portrait(), b = 52; let i;
  if (mode === 'hero') i = p ? { l: 0, r: 0, t: $('#hero .lead').offsetTop + $('#hero').offsetTop + $('#hero .lead').offsetHeight + 14, b: h - $('#hero').offsetTop - $('#hero .go').offsetTop + 4 } : { l: Math.min(w * .4, 640), r: w * .04, t: 44, b: h * .06 };
  else if (p && mode === 'buy') i = { l: 5, r: 5, t: 92, b: tall + 8 };
  else if (p) i = { l: 6, r: 6, t: b, b: pn.offsetHeight + 8 }; else i = { l: mode === 'buy' ? w * .06 : 24, r: pn.offsetWidth + 24, t: mode === 'hold' || mode === 'make' ? 56 : mode === 'buy' ? 62 : 30, b: mode === 'buy' ? 12 : 26 };
  V.ins = i;
}
function go(m, dur) { mode = m; ui.mode(m); ui.tip(''); M.over = -1; cue = 0; if (m !== 'buy') M.want = false; back(); layout(); V.go(shots[m === 'make' ? 'hold' : m](), dur ?? DUR[m] ?? 1); }

/* ---------- LED and captions ---------- */
function say(line, capt) { M.say(Array.isArray(line) ? line[0] : line); ui.caption(capt ?? (Array.isArray(line) ? cap(line) : '')); quiet = 0; }
const back = () => ui.stage.toggleAttribute('data-back', mode === 'make' || mode === 'under' || mode === 'bin' || (mode === 'hold' && !!hold && (hold.step > 0 || hold.given)));
function idle(dt) { quiet += dt; if (quiet < 9 || spin || mode === 'hold' || mode === 'make') return; const a = PLACES[place].say.idle; say(a[rnd() * a.length | 0]); if (mode === 'hero') ui.caption(''); }

/* ---------- money ---------- */
const slotAt = (v) => v === 1000 ? v3(27, 53.2, 1.4) : v3(43, 52.6, 2.2);
function money() { M.credit = store.credit; M.free = store.free; M.buttons(); ui.purse(store.credit); if (mode === 'buy') show(); save(); }
let flying = 0;
async function coin(v, from) {
  if (mode !== 'buy' || !store.money[v]) return; if (store.credit + v > 1990) { ui.toast(s('full')); snd.deny(); return; }
  store.money[v]--; flying += v; const r = from?.getBoundingClientRect?.(), cr = cv.getBoundingClientRect(), a = r && r.width ? V.at(r.left + r.width / 2 - cr.left, r.top + r.height / 2 - cr.top, 60) : V.at(cr.width / 2, cr.height * 1.05, 60), b = slotAt(v), o = coinMesh(v); V.scene.add(o); ui.purse(store.credit); navigator.vibrate?.(8);
  const mid = a.clone().lerp(b, .55).add(v3(0, 14, 26)), bill = v === 1000, turns = bill ? 0 : 2 + (rnd() * 2 | 0); await V.tween(.52, (e) => { o.position.set(0, 0, 0).addScaledVector(a, (1 - e) ** 2).addScaledVector(mid, 2 * e * (1 - e)).addScaledVector(b, e * e); o.rotation.set((1 - e) * (bill ? -.9 : 1.1), (1 - e) * turns * Math.PI + (bill ? 0 : e * Math.PI / 2), (1 - e) * .4); if (bill) o.rotation.x = -e * 1.45; }, ease.inOut);
  snd.coin(v); await V.tween(bill ? .5 : .16, (e) => { o.position.z = b.z - e * (bill ? 11 : 4); }, ease.lin); o.removeFromParent(); flying -= v; store.credit += v; money();
}
async function pay(need) {
  const list = choose(need); if (!list) { ui.toast(s('broke')); snd.deny(); return; } if (busy) return; busy = true; const run = []; for (const v of list) { run.push(coin(v, $(`.coin[data-v="${v}"]`))); await V.wait(.2); } await Promise.all(run); busy = false; money();
}
async function change() {
  if (!store.credit || busy) return; busy = true; M.leverDown = true; snd.clack(); await V.wait(.22); M.leverDown = false; const list = coinsFor(store.credit); store.credit = 0; money(); snd.change(list.length); M.coinFlap = .8;
  await Promise.all(list.map(async (v, i) => { await V.wait(.25 + i * .09); const o = coinMesh(v); V.scene.add(o); const el = $(`.coin[data-v="${v}"]`)?.getBoundingClientRect(), cr = cv.getBoundingClientRect(), b = el ? V.at(el.left + el.width / 2 - cr.left, el.top + el.height / 2 - cr.top, 60) : v3(40, 0, 80), a = v3(36 + rnd() * 6, 21, -2); await V.tween(.5, (e) => { o.position.lerpVectors(a, b, e); o.position.z += Math.sin(e * Math.PI) * 14; o.rotation.set(e * 5, e * 7, 0); }, ease.inOut); o.removeFromParent(); store.money[v]++; ui.purse(store.credit); })); busy = false; money();
}

/* ---------- choosing and buying ---------- */
const need = (d) => M.free ? 0 : Math.max(0, d.price - store.credit);
function show() { if (mode !== 'buy') return; const d = M.list[sel], n = d ? need(d) : 0; M.want = n > 0; if (!d) return ui.idle(M.set); ui.tag(d, { credit: store.credit, free: store.free, daily: sel === daily, list: n ? choose(n) : null }); const t = ui.panel.offsetHeight; if (portrait() && t && Math.abs(t - tall) > 6) { tall = t; layout(); V.reframe(); } }
function select(i) { if (i === sel) return; sel = i; M.pick = i; cue = 0; show(); }
async function buy(i = sel) {
  if (busy || mode !== 'buy' || i < 0) return; const d = M.list[i]; seen('pick'); select(i); if (need(d) > 0) { M.pressed = i; snd.deny(); setTimeout(() => { M.pressed = -1; }, 140); say(PLACES[place].say.need); ui.tray.classList.remove('nudge'); void ui.tray.offsetWidth; ui.tray.classList.add('nudge'); return; }
  busy = true; seen('push'); M.pressed = i; snd.button(); navigator.vibrate?.(14); const free = store.free; if (free) store.free = false; else store.credit -= d.price; store.bought++; store.under++; const out = fate(d, free); money(); await V.wait(.18); M.pressed = -1; M.pick = M.over = -1; sel = -1; ui.tell(s('dropping'), ''); go('port'); drop(out); await V.wait(.35); if (!free) roulette(); await V.wait(.5); busy = false;
}
/** What actually comes out. Mostly what you asked for. */
function fate(d, free) {
  if (free && (!store.got.kin || rnd() < .22)) return byId.kin; if (!d.special) return d;
  const local = DRINKS.find((x) => x.place === PLACES[place].id), hid = [byId.purin, byId.mu], r = rnd(); if (local && (!store.got[local.id] ? r < .6 : r < .22)) return local; const fresh = hid.filter((x) => !store.got[x.id]); if (fresh.length && r < .92) return fresh[rnd() * fresh.length | 0]; if (r < .45) return hid[rnd() * 2 | 0]; const any = DRINKS.filter((x) => !x.secret && !x.special); return any[rnd() * any.length | 0];
}
async function drop(d) {
  await V.wait(.42); snd.gakon(); const g = new T.Group(), k = makeDrink(d, { glow: .1 }), D = DIM[d.kind]; k.position.y = -D.h / 2; const lie = new T.Group(); lie.add(k); lie.rotation.z = Math.PI / 2 + .02; g.add(lie); g.scale.setScalar(SCALE); M.group.add(g); tray = { g, k, d }; const y = 15.9 + D.r * SCALE, a = (rnd() - .5) * .16; g.rotation.y = a; await V.wait(.09);
  V.shake = 1; navigator.vibrate?.([30, 40, 18]); M.trayLamp.intensity = 900; V.tween(.62, (e, t) => { const b = t < .3 ? 1 - (t / .3) ** 2 : t < .68 ? .22 * Math.sin((t - .3) / .38 * Math.PI) : .06 * Math.sin((t - .68) / .32 * Math.PI); g.position.set(-6 + (1 - e) * 3, y + Math.max(0, b) * 15, -11 + e * 1.4); lie.rotation.x = (1 - e) * 2.4; }, ease.out); await V.wait(.7); say(PLACES[place].say.thanks); if (tray) tray.down = true; cue = 0; if (mode === 'port') { ui.tell(nameOf(d), '', ui.btn(s('take'), take, 'main')); layout(); V.reframe(); }
}

/* ---------- the four digits ---------- */
async function roulette() {
  store.dry++; const win = store.dry >= 11 || rnd() < .11, d = rnd() * 10 | 0, r = win ? [d, d, d, d] : [0, 1, 2, 3].map(() => rnd() * 10 | 0); if (!win) { if (rnd() < .45) r[0] = r[1] = r[2] = d; if (r[0] === r[1] && r[1] === r[2] && r[2] === r[3]) r[3] = (r[3] + 1 + (rnd() * 8 | 0)) % 10; }
  const me = spin = {}; const R = M.reel = { show: ['8', '8', '8', '8'], flash: false }, at = [1.1, 1.7, 2.3, r[0] === r[1] && r[1] === r[2] ? 3.9 : 2.9]; let done = 0, t = 0, tk = 0; await V.tween(at[3], (e, k) => { if (spin !== me) return; t = k * at[3]; if (t - tk < .05) return; tk = t; while (done < 4 && t >= at[done] - .03) { R.show[done] = String(r[done]); snd.stop(done); done++; } for (let i = done; i < 4; i++) R.show[i] = String(rnd() * 10 | 0); if (mode !== 'hold') snd.tick(); }, ease.lin); if (spin !== me) return; R.show = r.map(String);
  if (win) { store.dry = 0; store.free = true; snd.win(); say(PLACES[place].say.win); ui.toast(s('win'), 4200); navigator.vibrate?.([40, 60, 40, 60, 90]); money(); if (mode === 'hold') refresh(); for (let i = 0; i < 14; i++) { R.flash = i % 2 === 0; await V.wait(.13); } } else if (mode !== 'hold') snd.lose(); await V.wait(1.2); if (spin === me) { M.reel = null; spin = null; }
}

/* ---------- in your hand ---------- */
function grab(d, from) {
  const g = new T.Group(), body = new T.Group(), k = makeDrink(d, { fine: true, glow: .05 }), D = DIM[d.kind]; k.position.y = -D.h / 2; body.add(k); g.add(body); V.scene.add(g); if (from) g.position.copy(from); else g.position.set(0, 126, 120);
  hold = { d, D, g, body, k, yaw: 0, pitch: 0, vy: 0, vp: 0, ty: 0, step: 0, shake: 0, level: 1, lift: v3(), lean: 0, busy: false, fresh: false }; const lq = k.userData.parts.liquid; if (lq) { hold.plane = new T.Plane(v3(0, -1, 0), 1e4); lq.material.clippingPlanes = [hold.plane]; lq.material.side = T.DoubleSide; } return hold;
}
async function take() {
  if (!tray || busy) return; busy = true; seen('take'); const { g, d } = tray; M.flapT = 1.25; snd.flap(); await V.wait(.26); const p = g.getWorldPosition(v3()); disposeDrink(tray.k); g.removeFromParent(); tray = null; M.trayLamp.intensity = 0; const h = grab(d, p); h.g.scale.setScalar(SCALE); h.body.rotation.z = Math.PI / 2; go('hold', .95); h.busy = true; ui.tell(nameOf(d), ''); snd.whoosh();
  await V.tween(.95, (e) => { h.g.position.set(lerp(p.x, 0, e), lerp(p.y, 126, e), lerp(p.z, 120, e) + Math.sin(e * Math.PI) * 26); h.body.rotation.z = (1 - e) * Math.PI / 2; h.yaw = (1 - e) * -5; h.g.scale.setScalar(lerp(SCALE, 1, e)); }, ease.inOut); M.flapT = 0; h.busy = false; busy = false;
  if (d.secret) { ui.toast(s('secretGot')); snd.fresh(); } if (gift) { ui.memo(gift); history.replaceState(null, '', location.pathname + location.search); } refresh();
}
const SIPS = 3;
function refresh() {
  if (!hold || mode !== 'hold') return; const { d, step } = hold, twist = d.kind === 'pet' || d.kind === 'spet' || d.kind === 'bcan', done = step > SIPS;
  const main = step === 0 ? [s(twist ? 'twist' : 'open'), open] : !done ? [s(step === 1 ? 'sip' : step === SIPS ? 'last' : 'sip2'), sip] : [s('toss'), toBin]; if (step === 0 && store.free) ui.caption(s('win'));
  ui.held(d, { step, fresh: hold.fresh, note: step > 1 ? (d.id === 'custom' ? s('mkNote') : noteOf(d)) : '', main, done }); back(); cue = 0; layout(); V.reframe();
}
const top = () => hold.body.localToWorld(v3(0, hold.D.h / 2, 0));
async function open() {
  const h = hold; if (!h || h.busy || h.step) return; h.busy = true; seen('open'); seen('turn'); const u = h.k.userData.parts, d = h.d, burst = d.fizz && h.shake > 1; h.ty = 0; V.tween(.35, (e) => { h.pitch = e * .5; }); await V.wait(.32);
  if (u.tab) { snd.tab(d.fizz); await V.tween(.16, (e) => { u.tab.rotation.x = -e * 1.15; u.tab.position.y = h.k.userData.h - .33 + e * .35; }); u.mouth.visible = true; if (d.fizz) puffs.fizz(top().add(v3(0, 0, 1.6)), burst ? 120 : 26, burst ? 1.7 : 1); await V.tween(.3, (e) => { u.tab.rotation.x = -1.15 + e * 1.05; u.tab.position.y = h.k.userData.h + .02 - e * .33; }); }
  else { snd.cap(); const y = u.cap.position.y; await V.tween(.55, (e) => { u.cap.rotation.y = e * 9; u.cap.position.y = y + e * .9; }, ease.lin); if (d.fizz) puffs.fizz(top(), burst ? 120 : 20, burst ? 1.7 : 1); await V.tween(.42, (e) => { u.cap.position.set(e * 9, y + .9 + Math.sin(e * 2.6) * 3 - e * e * 13, e * 5); u.cap.rotation.z = -e * 4; }, ease.lin); u.cap.visible = false; }
  if (burst) { ui.toast(s('shaken')); h.level = .55; navigator.vibrate?.([60, 30, 90]); } V.tween(.5, (e) => { h.pitch = .5 - e * .36; }); h.step = 1; h.busy = false; if (burst) h.step = 2, collect(); refresh();
}
function collect() { const d = hold.d; if (d.id === 'custom' || hold.counted) return; hold.counted = true; hold.fresh = !store.got[d.id]; store.got[d.id] = (store.got[d.id] | 0) + 1; ui.count(); save(); if (hold.fresh) setTimeout(() => snd.fresh(), 500); }
async function sip() {
  const h = hold; if (!h || h.busy || !h.step || h.step > SIPS) return; h.busy = true; seen('sip'); h.ty = 0; h.vy = 0; const last = h.step === SIPS, a = last ? 1.5 : 1.02 + h.step * .14, l0 = h.level, l1 = last ? 0 : 1 - h.step / SIPS * .92, p0 = h.pitch;
  await V.tween(.5, (e) => { h.lean = e * a; h.lift.set(0, -e * 1.5, e * 11); h.pitch = p0 * (1 - e); }); const n = last ? 4 : 2; for (let i = 0; i < n; i++) snd.gulp(i * .3); await V.tween(n * .3, (e, k) => { h.level = lerp(l0, Math.min(l0, l1), e); h.lift.y = -1.5 + Math.sin(k * n * TAU) * .16; }, ease.lin); await V.tween(.55, (e) => { h.lean = (1 - e) * a; h.lift.set(0, -(1 - e) * 1.5, (1 - e) * 11); h.pitch = e * .12; }); if (last) snd.ahh(); h.step++; h.busy = false; collect(); if (hold === h) refresh();
}
function letGo() { if (!hold) return; disposeDrink(hold.k); hold.g.removeFromParent(); hold = null; gift = null; ui.memo(null); }
function home() { if (busy) return; if (hold && hold.busy) return; letGo(); sel = -1; M.pick = -1; go('buy'); ui.idle(M.set); money(); const S = PLACES[place].say; say(store.free ? S.win : S.idle[rnd() * S.idle.length | 0]); if (tray) back2tray(); }
function back2tray() { go('port'); ui.tell(nameOf(tray.d), '', ui.btn(s('take'), take, 'main')); }

/* ---------- the bin with the googly eyes ---------- */
const isPet = (d) => d.kind === 'pet' || d.kind === 'spet';
async function toBin() {
  const h = hold; if (!h || h.busy || busy) return; h.busy = true; ui.memo(null); gift = null; go('bin'); mode = 'bin'; const a = h.g.position.clone(), b = h.rest = portrait() ? v3(91, 25, 34) : v3(113, 49, 30); ui.tell(s('which'), nameOf(h.d)); layout(); V.reframe(); await V.tween(.9, (e) => { h.g.position.lerpVectors(a, b, e); h.yaw = e * 6.28; h.pitch = 0; }, ease.inOut); h.yaw = 0; h.busy = false;
}
async function toss(i) {
  const h = hold; if (!h || h.busy || mode !== 'bin') return; h.busy = true; const a = h.rest.clone(), b = W.bin.localToWorld(W.bin.userData.holes[i].clone()), ok = isPet(h.d) === !!i; snd.bin(!!i);
  const from = h.g.position.clone(); await V.tween(.46, (e, k) => { h.g.position.lerpVectors(from, b, k); h.g.position.y += Math.sin(k * Math.PI) * 24; h.body.rotation.z = -k * 7; h.g.scale.setScalar(1 - k * .25); h.pitch = k * 1.4; }, ease.lin);
  if (ok) { h.g.visible = false; V.shake = .35; store.bins++; save(); ui.toast(`${s('right')} ・ ${s('recycled', { n: store.bins })}`); say(PLACES[place].say.thanks); await V.wait(.75); h.busy = false; home(); return; }
  h.g.visible = false; await V.wait(.45); h.g.visible = true; snd.flap(); snd.deny(); ui.toast(s('wrong')); await V.tween(.6, (e, k) => { h.g.position.lerpVectors(b, a, k); h.g.position.y += Math.sin(k * Math.PI) * 20; h.body.rotation.z = -7 + 7 * k; h.g.scale.setScalar(.75 + k * .25); h.pitch = 1.4 * (1 - k); }, ease.lin); h.body.rotation.z = 0; h.busy = false;
}

/* ---------- under the machine ---------- */
let dusty = null, groped = false;
function look() { if (busy || mode !== 'buy') return; sel = -1; M.pick = -1; go('under'); M.eyes.visible = true; groped = false; const poor = purse() + store.credit < 160; dusty = poor || store.under >= 3; ui.tell(s('look'), '', ui.btn(s('reach'), reach, 'main')); layout(); V.reframe(); }
async function reach() {
  if (busy || groped) return; busy = groped = true; seen('reach'); snd.shake(); await V.wait(.5); if (!dusty) { snd.meow(); ui.tell(s('none'), '', ui.btn(s('back'), home, 'main')); busy = false; return; }
  const n = purse() + store.credit < 160 ? [500, 100, 100, 50, 10] : rnd() < .3 ? [500] : rnd() < .5 ? [100, 50] : [100, 10, 10]; dusty = false; store.under = 0; snd.found(); await Promise.all(n.map(async (v, i) => { await V.wait(i * .13); const o = coinMesh(v); V.scene.add(o); const a = v3(-14 + i * 7, 2.2, -8), b = v3(-20 + i * 11, 10, 46); snd.metal(2300 + i * 200, .2, .04); await V.tween(.7, (e) => { o.position.lerpVectors(a, b, e); o.rotation.set((1 - e) * 1.5, e * 6.28, 0); }, ease.out); await V.wait(.9 - i * .1); o.removeFromParent(); store.money[v]++; })); ui.purse(store.credit); save(); ui.tell(s('found', { n: n.reduce((a, b) => a + b) }), '', ui.btn(s('back'), home, 'main')); busy = false;
}

/* ---------- a can with your name on it ---------- */
let order = null;
function make() {
  if (busy || mode !== 'buy') return; order = { name: '', flavor: '', tpl: 0, hot: 0, ...order }; const build = () => custom(order.tpl, order.name.trim() || s('mkNamePh'), order.flavor.trim() || s('mkFlavorPh'), order.hot); sel = -1; M.pick = -1; grab(build()); hold.preview = true; hold.g.scale.setScalar(.01); V.tween(.6, (e) => { hold && hold.g.scale.setScalar(Math.max(.01, e)); }, ease.back); hold.yaw = -3; go('make'); snd.whoosh();
  let t; ui.maker(order, () => { clearTimeout(t); t = setTimeout(() => { if (mode !== 'make' || !hold) return; const d = build(), m = hold.k.userData.parts.label.material, old = m.map; hold.d = d; hold.k.userData.d = d; m.map = m.emissiveMap = labelTex(d, 1024); m.metalness = d.metal; m.needsUpdate = true; old.dispose(); }, 130); }, () => { if (!hold || !order.name.trim()) { $('#f-n').focus(); ui.tray.classList.add('nudge'); $('#f-n').classList.add('miss'); return; } const d = build(); clearTimeout(t); const m = hold.k.userData.parts.label.material; m.map = m.emissiveMap = labelTex(d, 2048); m.metalness = d.metal; m.needsUpdate = true; hold.d = d; hold.k.userData.d = d; hold.preview = false; order.made = true; snd.gakon(); V.shake = .6; hold.vy = 9; snd.fresh(); say('特注缶 できました！', L === 'ja' ? '' : s('mkNote')); go('hold', .5); refresh(); }); layout(); V.reframe();
}

/* ---------- share ---------- */
const linkFor = (o) => `${location.origin}${HOME}#g=${encode({ drink: hold.d, place, ...o })}`;
function photo() {
  if (!hold || hold.busy) return; snd.shutter(); const f = $('#flash'); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on');
  // An arm's length selfie: the drink close up, the machine and the town behind it.
  const h = hold, keep = [h.yaw, h.pitch, h.g.position.clone()], big = h.D.h > 14, shot = { c: [-12, 98, 0], w: 150, h: 216, fov: 36, az: .1, y: HERO[place].y + 6, fr: 5, fs: .3 }, ins = { l: 0, r: 0, t: 30, b: 330 }, q = V.solve(shot, 1080, 1350, ins), c0 = V.cam.clone(); c0.fov = q.fov; c0.aspect = .8; c0.position.copy(q.p); c0.lookAt(q.t); c0.clearViewOffset(); c0.updateMatrixWorld(); const dist = big ? 64 : 46, t = Math.tan(q.fov * Math.PI / 360) * dist, p = v3((-.4 - q.sx) * t * .8, ((big ? .14 : .02) - q.sy) * t, -dist).applyMatrix4(c0.matrixWorld);
  h.g.position.copy(p); h.g.rotation.y = Math.atan2(q.p.x - p.x, q.p.z - p.z); h.pitch = .05; h.yaw = -.12; h.ty = null; pose(h); const spill = M.spill.castShadow; const c = V.capture(1080, 1350, { ...shot, f: dist }, ins); M.spill.castShadow = spill; [h.yaw, h.pitch] = keep; h.g.position.copy(keep[2]); h.g.rotation.y = 0; h.ty = 0; postcard(c, h.d, place, gift).toBlob((b) => ui.shot(b, h.d), 'image/jpeg', .92);
}

/* ---------- moving about ---------- */
async function visit(i) {
  if (busy || i === place) return; busy = true; const fx = V.post.mOut.uniforms.uFx.value; snd.ui(); await V.tween(.32, (e) => { fx.x = e; }); arrive(i); store.place = i; save(); go(mode === 'hero' ? 'hero' : mode, 0); snd.jingle(); await V.wait(.05); await V.tween(.5, (e) => { fx.x = 1 - e; }); busy = false;
}
/** The station sign steps aside while the title needs the wall. */
const aside = () => mode === 'hero' && !portrait() ? -300 : 0;
function arrive(i) { place = i; W.go(i); if (W.sign) W.sign.position.x = aside(); V.dof = PLACES[i].dof; snd.setPlace(PLACES[i].id); $stage.dataset.place = PLACES[i].id; ui.placed(i); say(PLACES[i].say.hello); if (mode === 'hero') ui.caption(''); }
function shelf(to) { if (busy || mode !== 'buy' || to === M.set) return; const n = 1 - M.set; sel = -1; M.pick = -1; M.stock(n); M.light(PLACES[place].m); tagDay(); snd.swap(); ui.slots(M.list); ui.idle(n); say(n ? '産地直送 はいりました' : 'いつもの どうぞ', L === 'ja' ? '' : s(n ? 'shelfB' : 'shelfA')); }
function tagDay() { daily = seedOf(today() + M.set) % 23; M.setTag(daily); }
async function begin() { if (mode !== 'hero') return; snd.start(); if (gift) { ui.idle(0); go('port', 1.4); ui.memo(null); ui.tell(gift.from ? s('got', { f: gift.from }) : s('gotAnon'), ''); drop(gift.drink); return; } go('buy', 1.5); ui.idle(M.set); say(PLACES[place].say.hello); money(); if (!store.credit && !store.free) { await V.wait(1.15); const c = store.credit || busy || mode !== 'buy' ? null : choose(100); if (c) coin(c[0], $(`.coin[data-v="${c[0]}"]`)); } }

/* ---------- hands ---------- */
function hit(x, y) {
  const p = V.at(x, y, -1); if (!p) return null;
  if (mode === 'bin') { const q = V.at(x, y, -8); if (q && q.y > 40 && q.y < 82) { if (Math.abs(q.x - 79) < 11.5) return { t: 'hole', i: 0 }; if (Math.abs(q.x - 102) < 11.5) return { t: 'hole', i: 1 }; } return null; }
  if (p.x > WIN.x0 && p.x < WIN.x1 && p.y > WIN.y0 && p.y < WIN.y1) { const c = clamp(Math.floor((p.x - WIN.x0) / (WIN.x1 - WIN.x0) * COLS), 0, 7), r = clamp(Math.floor((WIN.y1 - p.y) / (WIN.y1 - WIN.y0) * 3), 0, 2), i = r * COLS + c; return { t: 'slot', i, btn: p.y - slotPos(i).y < 4.2 }; }
  if (Math.abs(p.x) < 55 && p.y > 169 && p.y < 182) return { t: 'sign' }; if (p.x > 36.5 && p.x < 50 && p.y > 47.5 && p.y < 59) return { t: 'coin' }; if (p.x > 36 && p.x < 51 && p.y > 39.5 && p.y < 47.5) return { t: 'lever' }; if (p.x > 17 && p.x < 36 && p.y > 50 && p.y < 58) return { t: 'bill' }; if (p.x > 17 && p.x < 36 && p.y > 38 && p.y < 50) return { t: 'ic' };
  if (p.x > -52 && p.x < 13 && p.y > 38 && p.y < 71) return { t: 'ad' }; if (p.x > -36 && p.x < 24 && p.y > 13 && p.y < 36) return { t: 'port' }; if (p.x > 31 && p.x < 48 && p.y > 15 && p.y < 32) return { t: 'cup' }; if (Math.abs(p.x) < 56 && p.y < 12) return { t: 'under' }; return null;
}
function tap(x, y) {
  if (mode === 'hero') { begin(); return; } const h = hit(x, y); if (mode === 'under') { const q = V.at(x, y, 1.8); if (!busy && !groped && q && q.y < 13 && Math.hypot(q.x + 30, q.y - 4) > 5) reach(); else if (!busy) { snd.meow(); ui.toast(s('cat')); M.eyes.scale.y = .06; } return; } if (mode === 'port') { if (h && (h.t === 'port' || h.t === 'cup')) take(); return; } if (mode === 'bin') { if (h) toss(h.i); return; } if (mode !== 'buy' || !h) { if (mode === 'buy' && !busy) { sel = -1; M.pick = -1; show(); } return; }
  if (h.t === 'slot') { if (!h.btn && sel !== h.i) { snd.ui(); select(h.i); } else buy(h.i); } else if (h.t === 'sign') shelf(1 - M.set); else if (h.t === 'coin') { const c = choose(sel >= 0 ? Math.max(10, need(M.list[sel])) : 100); c ? coin(c[0], $(`.coin[data-v="${c[0]}"]`)) : look(); } else if (h.t === 'bill') store.money[1000] ? coin(1000, $('.coin.bill')) : ui.toast(s('bill')); else if (h.t === 'lever') store.credit ? change() : snd.clack(); else if (h.t === 'ic') { snd.deny(); say('調整中です', L === 'ja' ? '' : s('ic')); if (L === 'ja') ui.toast(s('ic')); } else if (h.t === 'ad') make(); else if (h.t === 'port') { snd.flap(); M.flapT = .7; setTimeout(() => { M.flapT = 0; }, 260); } else if (h.t === 'cup') { snd.clack(); M.coinFlap = .7; } else if (h.t === 'under') look();
}
function hands() {
  let d = null; const xy = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const TIP = { sign: 'shelf', ad: 'make', coin: 'tSlot', bill: 'tBill', lever: 'tLever', ic: 'tIc', port: 'tPort', cup: 'tCup', under: 'tUnder' };
  cv.addEventListener('pointerdown', (e) => { cue = 0; ui.tip(''); if (e.button) return; d = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, t: performance.now(), far: 0 }; if (mode === 'hold' || mode === 'make' || mode === 'bin') cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', (e) => { const [x, y] = xy(e); if (e.pointerType === 'mouse') { V.mx = x / cv.clientWidth * 2 - 1; V.my = y / cv.clientHeight * 2 - 1; } if (d) { const dx = e.clientX - d.lx, dy = e.clientY - d.ly; d.lx = e.clientX; d.ly = e.clientY; d.far += Math.abs(dx) + Math.abs(dy); if (mode === 'buy' && !busy && e.pointerType !== 'mouse' && d.far > 9) { const h = hit(x, y); if (h?.t === 'slot' && h.i !== sel) { navigator.vibrate?.(5); snd.tick(); select(h.i); } } else if (mode === 'bin' && hold && !hold.busy && d.far > 9) { const q = V.at(x, y, 34); if (q) hold.g.position.copy(q); d.carry = true; } if (hold && !hold.busy && (mode === 'hold' || mode === 'make')) { hold.ty = null; if (d.far > 60) seen('turn'); hold.vy = dx * .62; hold.yaw += dx * .0105; hold.pitch = clamp(hold.pitch + dy * .006, -.7, .9); if (!hold.step) { const f = Math.abs(dx) + Math.abs(dy); if (f > 26 && Math.sign(dx + dy) !== hold.sg) { hold.sg = Math.sign(dx + dy); hold.shake += .16; snd.shake(); } } } } else if (e.pointerType === 'mouse') { const h = hit(x, y); cv.style.cursor = mode === 'hold' || mode === 'make' ? 'grab' : h || mode === 'hero' ? 'pointer' : 'default'; const o = mode === 'buy' && !busy && h?.t === 'slot' ? h.i : -1; M.over = o; ui.tip(o >= 0 ? (o === sel ? '' : `${nameOf(M.list[o])}  ¥${M.list[o].price}`) : mode === 'buy' && h && TIP[h.t] ? s(TIP[h.t]) : '', x, y); } }); cv.addEventListener('pointerleave', () => { M.over = -1; ui.tip(''); });
  const up = (e) => { if (!d) return; const q = d; d = null; if (q.carry && hold && !hold.busy && mode === 'bin') { const h = e.type === 'pointerup' && hit(...xy(e)), a = hold.g.position.clone(), g = hold; if (h) toss(h.i); else V.tween(.3, (k) => { if (!g.busy) g.g.position.lerpVectors(a, g.rest, k); }, ease.out); return; } if (e.type === 'pointercancel') return; if (q.far < 9 && performance.now() - q.t < 700) { if (mode === 'hold' && hold) { if (!hold.busy) hold.step === 0 ? open() : hold.step <= SIPS ? sip() : null; } else tap(...xy(e)); } }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  addEventListener('keydown', (e) => { if (e.key !== 'Escape' || ui.dlg.open) return; if (['hold', 'make', 'bin', 'under'].includes(mode)) home(); });
}
/* ---------- where to touch next ---------- */
/** The one thing worth pointing at right now. Things you have done before wait much longer before they speak up. */
function next() {
  if (busy || ui.dlg.open) return null;
  if (mode === 'buy') { if (sel < 0) { const p = slotPos(daily); return ['pick', v3(p.x + 1, p.y + 9, 0), '']; } const d = M.list[sel], p = slotPos(sel); return need(d) ? null : ['push', v3(p.x, p.y + 1.4, 0), s('cPress')]; }
  if (mode === 'port') return tray?.down ? ['take', v3(-6, 22, 0), s('cTake')] : null;
  if (mode === 'under') return groped ? null : ['reach', v3(-8, 5, 2), s('reach')];
  if (mode === 'hold' && hold && !hold.busy) { if (!hold.step && !store.seen.turn) return ['turn', hold.g.position.clone().add(v3(0, -hold.D.h * .12, hold.D.r)), s('cTurn'), 'swipe']; if (!hold.step) return ['open', top(), s(hold.k.userData.parts.tab ? 'open' : 'twist')]; if (hold.step <= SIPS) return ['sip', top(), s('sip')]; } return null;
}
const seen = (k) => { if (!store.seen[k]) { store.seen[k] = 1; save(); } };
function pins(dt) {
  cue += dt; const buy = mode === 'buy'; M.ask = buy && !busy && sel < 0; const n = V.k >= 1 || buy ? next() : null, wait = n && (n[0] === 'pick' ? (store.seen.pick ? 4 : 1.2) : store.seen[n[0]] ? 9 : .7), at = (x, y, z = 0) => V.screen(v3(x, y, z));
  if (n && cue > wait) ui.point(V.screen(n[1]), n[2], n[3]); else ui.pin(ui.hand, null);
  const top0 = buy ? at(0, 184.500, -4) : null; if (top0) top0[1] = Math.max(top0[1], ui.tools.getBoundingClientRect().bottom - cv.getBoundingClientRect().top + 44); ui.pin(ui.tabs, top0); ui.pin(ui.adTag, buy && !(portrait() && sel >= 0) ? at(-48.6, 43.6, 1) : null); ui.pin(ui.led, buy || mode === 'port' ? at(18, 64, 1) : null);
  const bin = mode === 'bin' && hold && !hold.busy && V.k >= 1; for (const i of [0, 1]) { const at = (x, y) => V.screen(W.bin.localToWorld(W.bin.userData.holes[i].clone().add(v3(x, y, 0)))), o = bin ? at(0, 0) : null; ui.pin(ui.holes[i], o); ui.pin(ui.names[i], o && L !== 'ja' ? at(0, 8.2) : null); if (o) ui.holes[i].style.setProperty('--d', `${((at(6.6, 0)[0] - at(-6.6, 0)[0])).toFixed(1)}px`); }
}
function pose(h) { h.body.rotation.x = h.pitch + h.lean; h.k.rotation.y = h.yaw; h.g.updateMatrixWorld(); if (h.plane) { const y0 = h.body.getWorldPosition(v3()).y, c = Math.abs(Math.cos(h.body.rotation.x)), s2 = Math.abs(Math.sin(h.body.rotation.x)), span = h.D.h * .82 * c + h.D.r * 2 * s2; h.plane.constant = h.level > .995 ? 1e4 : y0 - h.D.h * .06 * c + (h.level - .5) * span; h.k.userData.parts.liquid.visible = h.level > .02; } }
function step(dt, t) {
  if (hold) { const h = hold; if (!h.busy) { h.yaw += h.vy * dt; h.vy = damp(h.vy, 0, 2.6, dt); if (h.ty != null) h.yaw = damp(h.yaw, h.ty + Math.sin(t * .7) * .22, 3, dt); h.shake = Math.max(0, h.shake - dt * .12); } else if (h.step) h.yaw = damp(h.yaw, Math.round(h.yaw / TAU) * TAU, 8, dt); if (mode === 'hold' || mode === 'make') { h.base ||= 0; if (!busy) h.g.position.set(h.lift.x, 126 + h.lift.y + Math.sin(t * 1.3) * .09, 120 + h.lift.z); } if (h.d.hot && h.step >= 1 && h.step <= SIPS && !h.lean && (h.st = (h.st || 0) + dt) > .11) { h.st = 0; puffs.steam(top()); } pose(h); }
  if (W.sign) W.sign.position.x = damp(W.sign.position.x, aside(), 2.6, dt);
  pins(dt); idle(dt); snd.life(dt, t); M.update(dt, t); W.update(dt, t); puffs.update(dt, V.H, V.cam);
}

/* ---------- opening time ---------- */
async function boot() {
  const q0 = new URLSearchParams(location.search), touch = matchMedia('(pointer: coarse)').matches, q = q0.has('q') ? clamp(+q0.get('q') | 0, 0, 2) : touch ? ((navigator.deviceMemory || 4) < 4 || (navigator.hardwareConcurrency || 4) < 6 ? 0 : 1) : (navigator.hardwareConcurrency || 8) < 6 ? 1 : 2;
  const ex = {}; for (const o of [FONTS_USED, PLACE_FONTS, COIN_FONTS]) for (const k in o) ex[k] = (ex[k] || '') + o[k]; ex.dot += '特注缶できましたいつものどうぞ産地直送はいり調整中です' + PLACES.map((p) => JSON.stringify(p.say)).join(''); gift = decode(location.hash); const extra = [...DRINKS]; if (gift?.drink.custom) extra.push(gift.drink);
  const fonts = loadFonts(DRINKS, ex, 5000); V = new View(cv, q); makeStudio(V.r); await fonts;
  ui = new UI({ ask: () => { cue = 99; M.wave = 0; snd.tick(); }, sound, album: () => { snd.ui(); ui.album(); }, place: visit, change, coin, under: look, shelf, make, toss, pay, buy: () => buy(), gift: () => { snd.ui(); ui.gift(hold.d, linkFor); hold.given = true; back(); }, photo, again: home, focus: (i) => { if (mode === 'buy') select(i); }, key: async (i) => { if (mode === 'hero') await begin(); if (mode !== 'buy') return; select(i); const n = need(M.list[i]); if (n) await pay(n); buy(i); } });
  M = new Machine(V.r, q); V.scene.add(M.group); W = new World(V.r, V.scene, q, M, V.post); puffs = new Puffs(V.scene); V.pre = (c, h) => W.pre(c, h); V.hooks.push(step); M.credit = store.credit; M.free = store.free; snd.on = !store.muted;
  // The page picked a place before the machine had loaded.
  V.resize(cv.clientWidth, cv.clientHeight); ui.mode('hero'); arrive(gift ? gift.place : Math.max(0, PLACES.findIndex((p) => p.id === $stage.dataset.place))); tagDay(); ui.slots(M.list); ui.idle(0); ui.count(); layout(); V.go(shots.hero(), 0);
  if (store.day !== today()) { if (store.day) { store.money[100] += 5; store.money[500] += 1; setTimeout(() => ui.toast(s('bonus', { n: 1000 })), 1800); } store.day = today(); } ui.purse(store.credit); save();
  if (gift) { $stage.classList.add('gifted'); $('#hero h1').textContent = gift.from ? s('got', { f: gift.from }) : s('gotAnon'); const l = $('#hero .lead'); l.textContent = gift.msg || nameOf(gift.drink); if (gift.to) $('#hero .kick').textContent = s('dear', { t: gift.to }); $('#start span').textContent = s('gotGo'); layout(); V.go(shots.hero(), 0); }
  hands(); for (const b of document.querySelectorAll('[data-town]')) b.addEventListener('click', () => { scrollTo({ top: 0 }); V.on = true; visit(+b.dataset.town); }); $('#start').addEventListener('click', begin); $stage.addEventListener('pointerdown', () => { if (!snd.ctx && mode !== 'hero') snd.start(); });
  let rs; new ResizeObserver(() => { clearTimeout(rs); rs = setTimeout(() => { if (!cv.clientWidth) return; V.shot = null; V.resize(cv.clientWidth, cv.clientHeight); layout(); V.go(shots[mode === 'make' ? 'hold' : mode](), 0); }, 60); }).observe(cv); let ph = 0; new ResizeObserver(() => { const n = ui.panel.offsetHeight; if (Math.abs(n - ph) > 3 && portrait() && mode !== 'hero') { ph = n; layout(); V.go(shots[mode === 'make' ? 'hold' : mode](), .5); } }).observe(ui.panel);
  new IntersectionObserver(([e]) => { V.on = e.isIntersecting; if (snd.ctx) snd.hold(!V.on || document.hidden); }, { threshold: .02 }).observe(cv); document.addEventListener('visibilitychange', () => { if (snd.ctx) snd.hold(document.hidden || !V.on); }); addEventListener('hashchange', () => { if (decode(location.hash)) location.reload(); });
  // The photo stays up until the first real frame is on the canvas, then one dissolves into the other.
  let shown = 0; const first = () => { if (++shown === 3) { V.hooks.splice(V.hooks.indexOf(first), 1); $stage.classList.add('ready'); } }; V.hooks.push(first); V.loop(); if (q0.has('dev')) Object.assign(window, { V, M, W, ui, store, G: { get mode() { return mode; }, get sel() { return sel; }, get hold() { return hold; }, get busy() { return busy; }, get tray() { return tray; }, begin, buy, take, open, sip, toBin, toss, home, look, make, visit, pay, coin, change, shelf, photo, select, roulette, reach, shots, snd, layout, go } });
}
function sound() { store.muted = !store.muted; snd.mute(store.muted); if (!store.muted) snd.start(); ui.sound(!store.muted); save(); }
boot().catch((e) => { console.error(e); $stage.classList.add('ready', 'dead'); const p = document.createElement('p'); p.className = 'dead-note'; p.textContent = s('error'); $stage.append(p); });
