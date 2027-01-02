// The corner: coins in, can out, walk away slightly happier.
import { T, v3, clamp, damp, lerp, ease, dispose, TAU } from './gfx.js';
import { loadFonts } from './label.js';
import { makeStudio } from './can.js';
import { KINDS, kindOf, pathOf } from './kinds.js';
import { World, PLACES, PLACE_FONTS } from './places.js';
import { View } from './view.js';
import { Sound } from './audio.js';
import { coinMesh, Puffs, COIN_FONTS } from './fx.js';
import { UI, $, nameOf, noteOf } from './ui.js';
import { arrest } from './trouble.js';
import { store, reserveCoin, save, purse, choose, coinsFor, today, seedOf } from './store.js';
import { siteOf, leave, collect as paid } from './errands.js';
import { encode, decode } from './gift.js';
import { s, cap, L, words } from './i18n.js';
import { postcard } from './card.js';
import { FOUND, ALL } from './around.js';

const snd = new Sound(), $stage = $('#stage'), cv = $('#cv'), portrait = () => cv.clientWidth < cv.clientHeight * .86, rnd = Math.random;
let K, V, M, W, ui, mode = 'hero', sel = -1, busy = false, tray = null, hold = null, gift = null, place = 0, puffs, daily = 0, quiet = 0, spin = null, cue = 0;

/** What a machine may touch while it does its own thing. */
const X = { get V() { return V; }, get M() { return M; }, get W() { return W; }, get ui() { return ui; }, get puffs() { return puffs; }, get hold() { return hold; }, get mode() { return mode; }, get tray() { return tray; }, get town() { return PLACES[place]; }, get portrait() { return portrait(); }, snd, store, seen: (k) => seen(k), collect: () => collect(), refresh: () => refresh(), say: (...a) => say(...a), go: (...a) => go(...a), grab: (d) => grab(d), frame: () => { layout(); V.reframe(); }, home: () => home() };

/* ---------- where the camera stands ---------- */
const HERO = [{ az: .13, y: 112, c: 106 }, { az: .16, y: 52, c: 106, x: 44 }, { az: .12, y: 104, c: 108 }, { az: .12, y: 104, c: 108 }, { az: .13, y: 88, c: 106 }, { az: .12, y: 96, c: 111, x: 35 }];
const shots = {
  hero: () => { const h = HERO[place], p = portrait(), custom = PLACES[place].hero;
    if (custom) return typeof custom === 'function' ? custom(p) : custom;
    return { c: [p ? h.x ?? 14 : 8, h.c, 0], w: p ? 170 : 150, h: p ? 198 : 226, fov: p ? 34 : 30, az: p ? h.az * .6 : h.az, y: h.y }; },
  // On a phone the price card may cover the hatch, never the drinks or the coin slot, so the camera can stay put while you choose.
  buy: () => portrait() ? { c: [0, 114.5, 0], w: 115, h: 139, fov: 27, az: .035, y: 108 } : { c: [0, 95, 0], w: 126, h: 184, fov: 27, az: .035, y: 108 },
  busted: () => ({ c: [0, 91, 10], w: 151, h: 184, fov: 31, az: .025, y: 99 }),
  port: () => portrait() ? { c: [0, 58, 0], w: 104, h: 76, fov: 30, az: .05, y: 66 } : { c: [0, 44, 0], w: 124, h: 76, fov: 30, az: .05, y: 66 },
  hold: () => { const D = hold?.D || { h: 12.2 }, [w, h] = D.view || [15, D.h]; return { c: [0, 126, 120], w, h: h + (portrait() ? 5 : 7), fov: 26, az: .02, y: 127.4, fr: Math.max(6, (D.view?.[0] || 0) * .8), fs: 1 }; },
  bin: () => ({ c: [91, 60, -8], w: 74, h: 78, fov: 30, az: -.05, y: 74 }),
  walk: () => {
    const scenic = PLACES[place].walkStart != null;
    if (scenic && portrait()) return { c: [pan, 118, 0], w: 226, h: 268, fov: 46, az: .014, y: 108, fs: .008, ...PLACES[place].walkLens };
    return { c: [pan, 128, 0], w: 60, h: portrait() ? 256 : 262, fov: 32, az: .03, y: 112, fs: scenic ? .008 : .03 };
  },
  under: () => portrait() ? { c: [-13, 21, 0], w: 62, h: 34, fov: 34, az: -.08, y: 8, fr: 30, fs: .12 } : { c: [-10, 12, 0], w: 84, h: 34, fov: 34, az: -.08, y: 9, fr: 30, fs: .12 },
};
let tall = 292; // the panel at its tallest while choosing
const shotOf = (m) => {
  const n = m === 'make' ? 'hold' : m === 'jam' ? 'buy' : m;
  if (n === 'hero' && PLACES[place].id === 'parking') {
    // Leave room for the vacancy light next to the cabinet, even on a phone.
    return { c: [29, 111, 0], w: portrait() ? 216 : 244, h: 264, fov: 32, az: .07, y: 98 };
  }
  return M.shots?.[n]?.(portrait(), M) ?? shots[n === 'work' ? 'port' : n]();
};
const DUR = { walk: 1.2, work: 1, hero: 1.5, buy: 1.15, port: .8, hold: .75, bin: .9, under: 1.1 };
function layout() {
  const w = cv.clientWidth, h = cv.clientHeight, pn = ui.panel, p = portrait(), b = 52; let i;
  if (mode === 'hero') i = p ? { l: 0, r: 0, t: $('#hero .lead').offsetTop + $('#hero').offsetTop + $('#hero .lead').offsetHeight + 14, b: h - $('#hero').offsetTop - $('#hero .go').offsetTop + 4 } : { l: Math.min(w * .4, 640), r: w * .04, t: 44, b: h * .06 };
  else if (p && mode === 'buy') i = { l: 5, r: 5, t: 92, b: tall + 8 };
  else if (p) i = { l: 6, r: 6, t: b, b: pn.offsetHeight + 8 }; else i = { l: mode === 'buy' ? w * .06 : 24, r: pn.offsetWidth + 24, t: mode === 'hold' || mode === 'make' ? 56 : mode === 'buy' ? 62 : 30, b: mode === 'buy' ? 12 : 26 };
  V.ins = i;
}
function go(m, dur) { mode = m; ui.mode(m); ui.tip(''); M.over = -1; cue = 0; if (m !== 'buy') M.want = false; back(); layout(); V.go(shotOf(m), dur ?? DUR[m] ?? 1); }

/* ---------- LED and captions ---------- */
function say(line, capt) { M.say(Array.isArray(line) ? line[0] : line); ui.caption(capt ?? (Array.isArray(line) ? cap(line) : '')); quiet = 0; }
const back = () => ui.stage.toggleAttribute('data-back', mode === 'make' || mode === 'walk' || mode === 'under' || mode === 'bin' || (mode === 'hold' && !!hold && !hold.busy && (hold.step > 0 || !!hold.given)));
function idle(dt) { quiet += dt; if (quiet < 9 || mode === 'jam' || mode === 'busted' || spin || mode === 'hold' || mode === 'make' || mode === 'work') return; const a = [...PLACES[place].say.idle, ...(K.idle || [])]; say(a[rnd() * a.length | 0]); if (mode === 'hero') ui.caption(''); }

/* ---------- money ---------- */
const slotAt = (v) => (v === 1000 ? M.at.bill : M.at.coin).clone();
function money() { M.credit = store.credit; M.free = store.free; M.buttons(); ui.purse(store.credit); if (mode === 'buy') show(); save(); }
let flying = 0;
async function coin(v, from, automatic = false) {
  if (mode !== 'buy' || coming || (busy && !automatic) || !store.money[v]) return; if (store.credit + flying + v > 1990) { ui.toast(s('full')); snd.deny(); return; }
  const token = reserveCoin(v); flying += v; const r = from?.getBoundingClientRect?.(), cr = cv.getBoundingClientRect(), a = r && r.width ? V.at(r.left + r.width / 2 - cr.left, r.top + r.height / 2 - cr.top, 60) : V.at(cr.width / 2, cr.height * 1.05, 60), b = slotAt(v), o = coinMesh(v); V.scene.add(o); ui.purse(store.credit); navigator.vibrate?.(8);
  const mid = a.clone().lerp(b, .55).add(v3(0, 14, 26)), bill = v === 1000, turns = bill ? 0 : 2 + (rnd() * 2 | 0); await V.tween(.52, (e) => { o.position.set(0, 0, 0).addScaledVector(a, (1 - e) ** 2).addScaledVector(mid, 2 * e * (1 - e)).addScaledVector(b, e * e); o.rotation.set((1 - e) * (bill ? -.9 : 1.1), (1 - e) * turns * Math.PI + (bill ? 0 : e * Math.PI / 2), (1 - e) * .4); if (bill) o.rotation.x = -e * 1.45; }, ease.inOut);
  snd.coin(v); await V.tween(bill ? .5 : .16, (e) => { o.position.z = b.z - e * (bill ? 11 : 4); }, ease.lin); o.removeFromParent(); flying -= v;
  if (!bill && !stuck && Math.random() < .05) stuck = token;
  else token.settle(true);
  money();
  if (!flying && stuck) jam();
}
// Only one coin can jam at a time, even if a handful lands together.
let stuck = null, clearArrest = null;
function jam() {
  snd.tone(470, .48, .11, { to: 67, type: 'triangle' });
  snd.tone(158, .27, .14, { to: 230, when: .26 });
  ui.tell(s('swallowed', { n: stuck.value }), s('burp'),
    ui.btn(s('refund', { n: stuck.value }), refund), ui.btn(s('kick'), kick, 'soft'));
  go('jam', .42);
  ui.card.querySelector('button').focus({ preventScroll: true });
}
function unstick() {
  if (!stuck) return;
  const n = stuck.value;
  stuck.settle(false); stuck = null;
  money(); snd.change(1); M.coinFlap = .8;
  ui.toast(s('spit', { n }));
}
function resume() {
  clearArrest?.(); clearArrest = null; go('buy', .75); money();
  say(PLACES[place].say.hello);
}
async function refund() {
  if (busy || mode !== 'jam') return;
  busy = true; M.leverDown = true; snd.clack();
  await V.wait(.24); M.leverDown = false; unstick(); busy = false; resume();
}
async function kick() {
  if (busy || flying || coming || (mode !== 'buy' && mode !== 'jam')) return;
  busy = true; unstick();
  ui.tell(s('thump'), s('witness')); go('busted', .5);
  try {
    clearArrest = await arrest(X);
    ui.tell(s('caught'), s('charge' + Math.floor(rnd() * 3)), ui.btn(s('sorry'), resume));
    ui.card.querySelector('button').focus({ preventScroll: true });
  } catch (error) { console.error(error); resume(); }
  finally { busy = false; }
}

async function pay(need) {
  if (busy || coming || flying || mode !== 'buy') return;
  const list = choose(need); if (!list) { ui.toast(s('broke')); snd.deny(); return; } busy = true; const run = []; for (const v of list) { run.push(coin(v, $(`.coin[data-v="${v}"]`), true)); await V.wait(.2); } await Promise.all(run); busy = false; money();
}
async function change() {
  if (flying || coming || mode !== 'buy' || !store.credit || busy) return; busy = true; M.leverDown = true; snd.clack(); await V.wait(.22); M.leverDown = false; const list = coinsFor(store.credit);
  // Commit the full return before animating it, so reloading cannot lose change.
  store.credit = 0;
  for (const v of list) store.money[v]++;
  money(); snd.change(list.length); M.coinFlap = .8;
  await Promise.all(list.map(async (v, i) => { await V.wait(.25 + i * .09); const o = coinMesh(v); V.scene.add(o); const el = $(`.coin[data-v="${v}"]`)?.getBoundingClientRect(), cr = cv.getBoundingClientRect(), b = el ? V.at(el.left + el.width / 2 - cr.left, el.top + el.height / 2 - cr.top, 60) : v3(40, 0, 80), a = M.at.cup.clone().add(v3((rnd() - .5) * 6, 0, 0)); await V.tween(.5, (e) => { o.position.lerpVectors(a, b, e); o.position.z += Math.sin(e * Math.PI) * 14; o.rotation.set(e * 5, e * 7, 0); }, ease.inOut); o.removeFromParent(); })); busy = false;
}

/* ---------- pocket money ---------- */
/** Paid on the way back in: a link to one of the other sites was followed, and now this page is in front again. */
function payday() {
  if (document.hidden || !ui) return; const n = paid(); if (!n) return; ui.purse(store.credit); if (mode === 'buy') show(); snd.change(Math.min(9, Math.ceil(n / 100))); ui.toast(s('earned', { n }), 3600);
  if (ui.dlg.open && ui.dlg.classList.contains('errands')) { const b = $('.body', ui.dlg), y = b.scrollTop; ui.errands(); $('.body', ui.dlg).scrollTop = y; }
}
function errands() {
  const out = (e) => { if (e.type === 'auxclick' && e.button !== 1) return; const h = siteOf(e.target.closest?.('a[href]')); if (h && leave(h)) setTimeout(() => { if (document.hasFocus()) payday(); }, 1500); };
  addEventListener('click', out); addEventListener('auxclick', out); document.addEventListener('visibilitychange', payday); addEventListener('focus', payday); addEventListener('pageshow', payday); payday();
}

/* ---------- choosing and buying ---------- */
const need = (d) => M.free ? 0 : Math.max(0, d.price - store.credit);
function show() { if (mode !== 'buy') return; const d = M.list[sel], n = d ? need(d) : 0; M.want = n > 0; if (!d) return ui.idle(M.set); ui.tag(d, { credit: store.credit, free: store.free, daily: sel === daily, list: n ? choose(n) : null }); const t = ui.panel.offsetHeight; if (portrait() && t && Math.abs(t - tall) > 6) { tall = t; layout(); V.reframe(); } }
function select(i) { if (i === sel) return; sel = i; M.pick = i; cue = 0; show(); }
async function buy(i = sel) {
  if (busy || coming || flying || mode !== 'buy' || !(i >= 0)) return; const d = M.list[i]; seen('pick'); select(i); if (need(d) > 0) { M.pressed = i; snd.deny(); setTimeout(() => { M.pressed = -1; }, 140); say(PLACES[place].say.need); ui.tray.classList.remove('nudge'); void ui.tray.offsetWidth; ui.tray.classList.add('nudge'); return; }
  busy = true; seen('push'); M.pressed = i; K.press ? K.press(X) : snd.button(); navigator.vibrate?.(14); const free = store.free; if (free) store.free = false; else store.credit -= d.price; store.bought++; store.under++; const out = K.fate(d, free, { got: store.got, town: PLACES[place].id, store }); money(); await V.wait(.18); M.pressed = -1; M.pick = M.over = -1; sel = -1; if (K.work) await K.work(X, out, i); ui.tell(s('dropping'), ''); go('port'); drop(out); await V.wait(.35); if (K.reel && !free) roulette(); await V.wait(.5); busy = false;
}
async function drop(d) {
  const g = new T.Group(), k = K.make(d, { glow: .1 }), D = K.dim(d), lie = new T.Group(); k.position.y = -D.h / 2; lie.add(k); g.add(lie); g.scale.setScalar(M.scale); g.visible = false; M.group.add(g); tray = { g, k, d, D, lie };
  if (K.land) await K.land(X, tray); else {
    await V.wait(.42); snd.gakon(); g.visible = true; lie.rotation.z = Math.PI / 2 + .02; const p = M.at.tray, y = p.y + D.r * M.scale; g.rotation.y = (rnd() - .5) * .16; await V.wait(.09);
    V.shake = 1; navigator.vibrate?.([30, 40, 18]); M.trayLamp.intensity = 900; V.tween(.62, (e, t) => { const b = t < .3 ? 1 - (t / .3) ** 2 : t < .68 ? .22 * Math.sin((t - .3) / .38 * Math.PI) : .06 * Math.sin((t - .68) / .32 * Math.PI); g.position.set(p.x + (1 - e) * 3, y + Math.max(0, b) * 15, p.z + e * 1.4); lie.rotation.x = (1 - e) * 2.4; }, ease.out); await V.wait(.7);
  }
  say(K.thanks || PLACES[place].say.thanks); if (tray) tray.down = true; cue = 0; if (mode === 'port') { ui.tell(K.hush ? s('dropped') : nameOf(d), '', ui.btn(s('take'), take, 'main')); layout(); V.reframe(); }
}

/* ---------- the four digits ---------- */
async function roulette() {
  store.dry++; const win = store.dry >= 11 || rnd() < .11, d = rnd() * 10 | 0, r = win ? [d, d, d, d] : [0, 1, 2, 3].map(() => rnd() * 10 | 0); if (!win) { if (rnd() < .45) r[0] = r[1] = r[2] = d; if (r[0] === r[1] && r[1] === r[2] && r[2] === r[3]) r[3] = (r[3] + 1 + (rnd() * 8 | 0)) % 10; }
  const me = spin = {}; const R = M.reel = { show: ['8', '8', '8', '8'], flash: false }, at = [1.1, 1.7, 2.3, r[0] === r[1] && r[1] === r[2] ? 3.9 : 2.9]; let done = 0, t = 0, tk = 0; await V.tween(at[3], (e, k) => { if (spin !== me) return; t = k * at[3]; if (t - tk < .05) return; tk = t; while (done < 4 && t >= at[done] - .03) { R.show[done] = String(r[done]); snd.stop(done); done++; } for (let i = done; i < 4; i++) R.show[i] = String(rnd() * 10 | 0); if (mode !== 'hold') snd.tick(); }, ease.lin); if (spin !== me) return; R.show = r.map(String);
  if (win) { store.dry = 0; store.free = true; snd.win(); say(PLACES[place].say.win); ui.toast(s('win'), 4200); navigator.vibrate?.([40, 60, 40, 60, 90]); money(); if (mode === 'hold') refresh(); for (let i = 0; i < 14; i++) { R.flash = i % 2 === 0; await V.wait(.13); } } else if (mode !== 'hold') snd.lose(); await V.wait(1.2); if (spin === me) { M.reel = null; spin = null; }
}

/* ---------- in your hand ---------- */
function grab(d, from) {
  const g = new T.Group(), body = new T.Group(), k = K.make(d, { fine: true, glow: .05 }), D = K.dim(d); k.position.y = -D.h / 2; body.add(k); g.add(body); V.scene.add(g); if (from) g.position.copy(from); else g.position.set(0, 126, 120);
  hold = { d, D, g, body, k, steps: K.steps(d), yaw: 0, pitch: D.tilt || 0, rest0: D.tilt || 0, vy: 0, vp: 0, ty: 0, step: 0, shake: 0, lift: v3(), lean: 0, busy: false, fresh: false }; K.hello?.(hold, X); return hold;
}
async function take() {
  if (!tray || busy) return; busy = true; seen('take'); const { g, d } = tray; M.flapT = M.o.flap ?? 1.25; snd.flap(); await V.wait(.26); const p = g.getWorldPosition(v3()); const S = g.scale.x, z = tray.lie.rotation.z; K.scrap(tray.k); g.removeFromParent(); tray = null; M.trayLamp.intensity = 0; const h = grab(d, p); h.g.scale.setScalar(S); h.body.rotation.z = z; go('hold', .95); h.busy = true; ui.tell(K.hush ? s('dropped') : nameOf(d), ''); snd.whoosh();
  await V.tween(.95, (e) => { h.g.position.set(lerp(p.x, 0, e), lerp(p.y, 126, e), lerp(p.z, 120, e) + Math.sin(e * Math.PI) * 26); h.body.rotation.z = (1 - e) * z; h.yaw = (1 - e) * -5; h.pitch = e * h.rest0; h.g.scale.setScalar(lerp(S, 1, e)); }, ease.inOut); M.flapT = 0; h.busy = false; busy = false;
  if (d.secret && !K.hush) { ui.toast(s('secretGot')); snd.fresh(); } if (gift) { ui.memo(gift); history.replaceState(null, '', location.pathname + location.search); } refresh();
}
function refresh() {
  if (!hold || mode !== 'hold') return; const { d, step, steps } = hold, st = steps[step], bites = steps.filter((x) => x.bite).length; if (!step && store.free) ui.caption(s('win'));
  ui.held(d, { step, fresh: hold.fresh, hide: K.hush && !step, pips: st?.bite ? [bites - steps.slice(step).filter((x) => x.bite).length, bites] : null, note: hold.counted || (hold.step && d.id === 'custom') ? (d.id === 'custom' ? s('mkNote') : noteOf(d)) : '', main: st ? [s(st.t), act] : [s(typeof K.done.t === 'function' ? K.done.t(d) : K.done.t), finish], done: !st }); back(); cue = 0; layout(); V.reframe();
}
/** One step with whatever is in your hand: open it, sip it, bite it, shake it. */
async function act() {
  const h = hold; if (!h || h.busy) return; const st = h.steps[h.step]; if (!st) return; h.busy = true; back(); seen(st.k); const n = await st.run(h, X); h.step += n ?? 1; h.busy = false; if (hold === h) refresh();
}
async function finish() { const h = hold; if (!h || h.busy || busy) return; if (K.done.bin) return toBin(); h.busy = busy = true; back(); ui.memo(null); gift = null; await K.done.run(h, X); h.busy = busy = false; home(); }
function collect() { const d = hold.d; if (d.id === 'custom' || hold.counted) return; hold.counted = true; hold.fresh = !store.got[d.id]; store.got[d.id] = (store.got[d.id] | 0) + 1; ui.count(); save(); if (hold.fresh) setTimeout(() => snd.fresh(), 500); }
function letGo() { if (!hold) return; K.scrap(hold.k); hold.g.removeFromParent(); hold = null; gift = null; ui.memo(null); }
function home() { if (busy) return; if (hold && hold.busy) return; letGo(); sel = -1; M.pick = -1; go('buy'); ui.idle(M.set); money(); const S = PLACES[place].say; say(store.free ? S.win : S.idle[rnd() * S.idle.length | 0]); if (tray) back2tray(); }
function back2tray() { go('port'); ui.tell(K.hush ? s('dropped') : nameOf(tray.d), '', ui.btn(s('take'), take, 'main')); }

/* ---------- the bin with the googly eyes ---------- */
async function toBin() {
  const h = hold; if (!h || h.busy || busy) return; h.busy = true; ui.memo(null); gift = null; go('bin'); mode = 'bin'; const a = h.g.position.clone(), b = h.rest = portrait() ? v3(91, 25, 34) : v3(113, 49, 30); ui.tell(s('which'), nameOf(h.d)); layout(); V.reframe(); await V.tween(.9, (e) => { h.g.position.lerpVectors(a, b, e); h.yaw = e * 6.28; h.pitch = 0; }, ease.inOut); h.yaw = 0; h.busy = false;
}
async function toss(i) {
  const h = hold; if (!h || h.busy || mode !== 'bin') return; h.busy = true; const a = h.rest.clone(), b = W.bin.localToWorld(W.bin.userData.holes[i].clone()), ok = K.done.bin(h.d) === i; snd.bin(!!i || K.id !== 'drink');
  const from = h.g.position.clone(); await V.tween(.46, (e, k) => { h.g.position.lerpVectors(from, b, k); h.g.position.y += Math.sin(k * Math.PI) * 24; h.body.rotation.z = -k * 7; h.g.scale.setScalar(1 - k * .25); h.pitch = k * 1.4; }, ease.lin);
  if (ok) { h.g.visible = false; V.shake = .35; store.bins++; save(); ui.toast(`${s('right')} ・ ${s('recycled', { n: store.bins })}`); say(PLACES[place].say.thanks); await V.wait(.75); h.busy = false; home(); return; }
  h.g.visible = false; await V.wait(.45); h.g.visible = true; snd.flap(); snd.deny(); ui.toast(s('wrong')); await V.tween(.6, (e, k) => { h.g.position.lerpVectors(b, a, k); h.g.position.y += Math.sin(k * Math.PI) * 20; h.body.rotation.z = -7 + 7 * k; h.g.scale.setScalar(.75 + k * .25); h.pitch = 1.4 * (1 - k); }, ease.lin); h.body.rotation.z = 0; h.busy = false;
}

/* ---------- under the machine ---------- */
let dusty = null, groped = false;
function look() { if (busy || coming || flying || mode !== 'buy') return; sel = -1; M.pick = -1; go('under'); M.eyes.visible = true; groped = false; const poor = purse() + store.credit < 160; dusty = poor || store.under >= 3; ui.tell(s('look'), '', ui.btn(s('reach'), reach, 'main')); layout(); V.reframe(); }
async function reach() {
  if (busy || groped) return; busy = groped = true; seen('reach'); snd.shake(); await V.wait(.5); if (!dusty) { snd.meow(); ui.tell(s('none'), '', ui.btn(s('back'), home, 'main')); busy = false; return; }
  const n = purse() + store.credit < 160 ? [500, 100, 100, 50, 10] : rnd() < .3 ? [500] : rnd() < .5 ? [100, 50] : [100, 10, 10]; dusty = false; store.under = 0; snd.found(); await Promise.all(n.map(async (v, i) => { await V.wait(i * .13); const o = coinMesh(v); V.scene.add(o); const a = v3(-14 + i * 7, 2.2, -8), b = v3(-20 + i * 11, 10, 46); snd.metal(2300 + i * 200, .2, .04); await V.tween(.7, (e) => { o.position.lerpVectors(a, b, e); o.rotation.set((1 - e) * 1.5, e * 6.28, 0); }, ease.out); await V.wait(.9 - i * .1); o.removeFromParent(); store.money[v]++; })); ui.purse(store.credit); save(); ui.tell(s('found', { n: n.reduce((a, b) => a + b) }), '', ui.btn(s('back'), home, 'main')); busy = false;
}

/* ---------- a look around ---------- */
let pan = 0, panTo = 0, spotId = '';
/** How far the camera may slide: the wider the screen, the less there is left to see. */
const reachOf = () => { const i = V.ins, half = 128 * (V.cw - i.l - i.r) / Math.max(1, V.ch - i.t - i.b); return Math.max(30, 244 - half); };
const slide = (x) => { const r = reachOf(); panTo = clamp(x, -r, r); };
const walkStart = () => portrait() ? PLACES[place].walkStart ?? 0 : 0;
const street = () => W.spots.map((q) => q.id);
function walk() { if (busy || coming || flying || (mode !== 'buy' && !(mode === 'hero' && location.hash === '#walk' && !gift))) return; snd.ui(); seen('walk'); ui.walkB.classList.remove('new'); sel = -1; M.pick = -1; pan = panTo = walkStart(); spotId = ''; mode = 'walk'; ui.around(street()); go('walk'); }
function poke(i) {
  const q = W.spots[i]; if (mode !== 'walk' || busy || !q) return; seen('pan'); cue = 0; W.poke(q, snd); navigator.vibrate?.(10); const first = !store.spots[q.id]; spotId = q.id;
  if (first) { store.spots[q.id] = 1; const all = W.spots.every((o) => store.spots[o.id]); store.money[100] += FOUND / 100; if (all) store.money[500] += ALL / 500; ui.purse(store.credit); save(); ui.toast(s(all ? 'walkAll' : 'walkPay', { n: all ? ALL : FOUND }), all ? 3600 : 2200); setTimeout(() => { if (all) snd.win(); else snd.found(); }, 500); }
  ui.around(street(), q.id);
}
/** The glowing thing under your finger, if there is one. */
function spotAt(x, y) { let best = -1, low = Infinity; W.spots.forEach((q, i) => { const p = q.at(V.cam.position), a = V.screen(p), b = V.screen(p.clone().add(v3(0, q.r, 0))), d = Math.hypot(a[0] - x, a[1] - y); if (d < Math.max(34, Math.abs(b[1] - a[1])) && d < low) { low = d; best = i; } }); return best; }
function stroll(dt) {
  if (mode !== 'walk') { for (const d of ui.dots) ui.pin(d, null); return; } if (Math.abs(panTo - pan) > .02) { pan = damp(pan, panTo, 9, dt); const b = V.solve(V.shot = shots.walk()); if (V.k < 1) V.b = b; else V.cur = b; }
  W.spots.forEach((q, i) => { const p = V.k >= 1 && V.screen(q.at(V.cam.position)); ui.pin(ui.dots[i], p && p[0] > 12 && p[0] < V.cw - 12 && p[1] > 74 ? p : null); });
}

/* ---------- a can with your name on it ---------- */
function make() { if (busy || coming || flying || mode !== 'buy' || !K.maker) return; sel = -1; M.pick = -1; K.maker(X); layout(); V.reframe(); }

/* ---------- share ---------- */
const linkFor = (o) => `${location.origin}${pathOf(K.id)}#g=${encode(K, { drink: hold.d, place, ...o })}`;
function photo() {
  if (!hold || hold.busy) return; snd.shutter(); const f = $('#flash'); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on');
  // An arm's length selfie: the drink close up, the machine and the town behind it.
  const h = hold, keep = [h.yaw, h.pitch, h.g.position.clone()], size = h.D.size || h.D.h, shot = { c: [-12, 98, 0], w: 150, h: 216, fov: 36, az: .1, y: shots.hero().y + 6, fr: 5, fs: .3 }, ins = { l: 0, r: 0, t: 30, b: 330 }, q = V.solve(shot, 1080, 1350, ins), c0 = V.cam.clone(); c0.fov = q.fov; c0.aspect = .8; c0.position.copy(q.p); c0.lookAt(q.t); c0.clearViewOffset(); c0.updateMatrixWorld(); const dist = Math.max(40, 46 + (size - 12.2) * 2.1), t = Math.tan(q.fov * Math.PI / 360) * dist, p = v3((-.4 - q.sx) * t * .8, ((size > 14 ? .14 : .02) - q.sy) * t, -dist).applyMatrix4(c0.matrixWorld);
  h.g.position.copy(p); h.g.rotation.y = Math.atan2(q.p.x - p.x, q.p.z - p.z); h.pitch = h.rest0 ? h.rest0 * .8 : .05; h.yaw = -.12; h.ty = null; pose(h); const spill = M.spill.castShadow; const c = V.capture(1080, 1350, { ...shot, f: dist }, ins); M.spill.castShadow = spill; [h.yaw, h.pitch] = keep; h.g.position.copy(keep[2]); h.g.rotation.y = 0; h.ty = 0; postcard(c, h.d, place, gift, K).toBlob((b) => ui.shot(b, h.d), 'image/jpeg', .92);
}

/* ---------- moving about ---------- */
async function visit(i) {
  if (busy || flying || coming || ['jam', 'busted'].includes(mode) || i === place) return; busy = true; const fx = V.post.mOut.uniforms.uFx.value; snd.ui(); await V.tween(.32, (e) => { fx.x = e; }); arrive(i); store.place = i; save();
  const url = new URL(location.href);
  if (url.searchParams.has('place')) {
    url.searchParams.set('place', PLACES[i].id);
    history.replaceState(history.state, '', url);
  } if (mode === 'walk') { pan = panTo = walkStart(); spotId = ''; ui.around(street()); } go(mode === 'hero' ? 'hero' : mode, 0); snd.jingle(); await V.wait(.05); await V.tween(.5, (e) => { fx.x = 1 - e; }); busy = false;
}
/** The station sign steps aside while the title needs the wall. */
const aside = () => mode === 'hero' && !portrait() ? -300 : 0;
function arrive(i) { place = i; W.go(i); if (W.sign) W.sign.position.x = aside(); V.dof = PLACES[i].dof; snd.setPlace(PLACES[i].id); $stage.dataset.place = PLACES[i].id; ui.placed(i); say(PLACES[i].say.hello); if (mode === 'hero') ui.caption(''); }
function shelf(to) { if (busy || coming || flying || mode !== 'buy' || to === M.set || K.shelves.length < 2) return; const n = 1 - M.set; sel = -1; M.pick = -1; M.stock(n); M.light(PLACES[place].m); tagDay(); snd.swap(); ui.slots(M.list); ui.idle(n); say(n ? '産地直送 はいりました' : 'いつもの どうぞ', L === 'ja' ? '' : s(n ? 'shelfB' : 'shelfA')); }
function tagDay() { daily = K.tagged(seedOf(today() + M.set)); M.setTag(daily); }
async function begin() { if (mode !== 'hero') return; snd.start(); if (gift) { ui.idle(0); go('port', 1.4); ui.memo(null); ui.tell(gift.from ? s('got', { f: gift.from }) : s('gotAnon'), ''); drop(gift.drink); return; } go('buy', 1.5); ui.idle(M.set); say(PLACES[place].say.hello); money(); if (!store.credit && !store.free) { await V.wait(1.15); const c = store.credit || flying || busy || mode !== 'buy' ? null : choose(100); if (c) coin(c[0], $(`.coin[data-v="${c[0]}"]`)); } }

/* ---------- another machine on the same corner ---------- */
let coming = '';
const here = () => KINDS.find((k) => k !== 'drink' && new RegExp(`/${k}/`).test(location.pathname)) || 'drink';
const ready = async (id) => { const k = await kindOf(id); await loadFonts(k.draws || [], k.fonts || {}, 3500); return k; };
/** The words under the machine come from that machine's own page. */
const leaf = async (id) => { try { const q = await fetch(pathOf(id)); return q.ok ? new DOMParser().parseFromString(await q.text(), 'text/html') : null; } catch { return null; } };
function turn(d) {
  if (!d) return;
  document.title = d.title;
  const meta = 'meta[name="description"],link[rel="canonical"],link[hreflang],meta[property^="og:"],meta[name^="twitter:"],script[type="application/ld+json"]';
  document.head.querySelectorAll(meta).forEach(n => n.remove());
  document.head.append(...d.head.querySelectorAll(meta));
  for (const q of ['#hero .kick', '#hero h1', '#hero .lead', '#start span', '#start i', '#bar .lang']) { const a = $(q), b = d.querySelector(q); if (a && b) a.innerHTML = b.innerHTML; } cv.setAttribute('aria-label', d.querySelector('#cv').getAttribute('aria-label')); const m = $('main'); for (const e of [...m.children]) if (e.id !== 'stage') e.remove(); m.append(...[...d.querySelectorAll('main > section')].filter((e) => e.id !== 'stage')); links();
}
async function swap(id, push = true) {
  if (busy || flying || mode === 'jam' || mode === 'busted' || coming || id === K.id || (hold && hold.busy) || spin) return; coming = id; ui.coming(id); snd.ui(); let k, d; try { [k, d] = await Promise.all([ready(id), leaf(id)]); if (!d) throw new Error('Missing page for ' + id); } catch (e) { console.error(e); coming = ''; ui.coming(''); location.href = pathOf(id); return; } busy = true; const fx = V.post.mOut.uniforms.uFx.value; await V.tween(.3, (e) => { fx.x = e; });
  if (tray) { K.scrap(tray.k); tray = null; } letGo(); if ($stage.classList.contains('gifted')) { $stage.classList.remove('gifted'); history.replaceState(null, '', location.pathname); } const m = mode === 'hero' ? 'hero' : 'buy'; sel = -1; dress(k); if (push) history.pushState(null, '', pathOf(id) + location.search); turn(d); W.relight(); M.credit = store.credit; M.free = store.free; tagDay(); ui.placed(place); ui.slots(M.list); ui.idle(0); ui.count(); go(m, 0); money(); snd.swap(); await V.wait(.08); await V.tween(.5, (e) => { fx.x = 1 - e; }); busy = false; coming = ''; ui.coming(''); say(PLACES[place].say.hello); if (mode === 'hero') ui.caption('');
}
/** Take the old machine away, plug the new one in. */
function dress(k) { if (M) dispose(M.group); W?.bin.userData.label(k.bin); K = k; words(k.words); M = k.rig(V.r, V.q); V.scene.add(M.group); if (W) { W.machine = M; W.bin.visible = !M.mate; } $stage.dataset.kind = k.id; ui?.dress(k); }
function links() { for (const b of document.querySelectorAll('main [data-town]')) b.addEventListener('click', () => { scrollTo({ top: 0 }); V.on = true; visit(+b.dataset.town); }); for (const a of document.querySelectorAll('main > section:not(#stage) a[data-k]')) a.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); scrollTo({ top: 0 }); V.on = true; swap(a.dataset.k); }); }

/* ---------- hands ---------- */
function hit(x, y) {
  if (mode === 'walk') { const i = spotAt(x, y); return i < 0 ? null : { t: 'spot', i }; } const p = V.at(x, y, -1); if (!p) return null;
  if (mode === 'bin') { const q = V.at(x, y, -8); if (q && q.y > 40 && q.y < 82) { if (Math.abs(q.x - 79) < 11.5) return { t: 'hole', i: 0 }; if (Math.abs(q.x - 102) < 11.5) return { t: 'hole', i: 1 }; } return null; }
  return M.hit(p);
}
function tap(x, y) {
  if (mode === 'jam' && hit(x, y)?.t === 'lever') { refund(); return; }
  if (mode === 'hero') { begin(); return; } if (mode === 'work') return; const h = hit(x, y); if (mode === 'walk') { if (h) poke(h.i); else { const p = V.at(x, y, 10); if (p && Math.abs(p.x) < 46 && p.y > 0 && p.y < 185) home(); } return; } if (mode === 'under') { const q = V.at(x, y, 1.8); if (!busy && !groped && q && q.y < 13 && Math.hypot(q.x + 30, q.y - 4) > 5) reach(); else if (!busy) { snd.meow(); ui.toast(s('cat')); M.eyes.scale.y = .06; } return; } if (mode === 'port') { if (h && (h.t === 'port' || h.t === 'cup')) take(); return; } if (mode === 'bin') { if (h) toss(h.i); return; } if (mode !== 'buy' || !h) { if (mode === 'buy' && !busy) { sel = -1; M.pick = -1; show(); } return; }
  if (h.t === 'slot') { if (!h.btn && sel !== h.i) { snd.ui(); select(h.i); } else buy(h.i); } else if (h.t === 'sign') { if (K.shelves.length > 1) shelf(1 - M.set); else snd.ui(); } else if (h.t === 'coin') { const c = choose(sel >= 0 ? Math.max(10, need(M.list[sel])) : 100); c ? coin(c[0], $(`.coin[data-v="${c[0]}"]`)) : look(); } else if (h.t === 'bill') store.money[1000] ? coin(1000, $('.coin.bill')) : ui.toast(s('bill')); else if (h.t === 'lever') store.credit ? change() : snd.clack(); else if (h.t === 'ic') { snd.deny(); say('調整中です', L === 'ja' ? '' : s('ic')); if (L === 'ja') ui.toast(s('ic')); } else if (h.t === 'ad') { if (K.maker) make(); else K.poke?.(X, h); } else if (K.poke?.(X, h)) return; else if (h.t === 'port') { snd.flap(); M.flapT = .7; setTimeout(() => { M.flapT = 0; }, 260); } else if (h.t === 'cup') { snd.clack(); M.coinFlap = .7; } else if (h.t === 'under') look();
}
function hands() {
  let d = null; const xy = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const TIP = { sign: () => K.shelves.length > 1 && 'shelf', ad: () => K.maker && 'make', coin: 'tSlot', bill: 'tBill', lever: 'tLever', ic: 'tIc', port: 'tPort', cup: 'tCup', under: 'tUnder' };
  const tipOf = (t) => { const v = K.tips?.[t] ?? TIP[t]; return typeof v === 'function' ? v() : v; };
  cv.addEventListener('pointerdown', (e) => { cue = 0; ui.tip(''); if (e.button) return; if (mode === 'work') { cv.setPointerCapture(e.pointerId); K.touch?.('down', ...xy(e), X); return; } d = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, t: performance.now(), far: 0 }; if (mode === 'hold' || mode === 'make' || mode === 'bin' || mode === 'walk') cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', (e) => { const [x, y] = xy(e); if (e.pointerType === 'mouse') { V.mx = x / cv.clientWidth * 2 - 1; V.my = y / cv.clientHeight * 2 - 1; } if (mode === 'work') { K.touch?.('move', x, y, X); return; } if (d) { const dx = e.clientX - d.lx, dy = e.clientY - d.ly; d.lx = e.clientX; d.ly = e.clientY; d.far += Math.abs(dx) + Math.abs(dy); if (mode === 'walk') { if (d.far > 9) { slide(panTo - dx * 256 / Math.max(1, V.ch - V.ins.t - V.ins.b) * 1.15); if (d.far > 60) seen('pan'); } } else if (mode === 'buy' && !busy && e.pointerType !== 'mouse' && d.far > 9) { const h = hit(x, y); if (h?.t === 'slot' && h.i !== sel) { navigator.vibrate?.(5); snd.tick(); select(h.i); } } else if (mode === 'bin' && hold && !hold.busy && d.far > 9) { const q = V.at(x, y, 34); if (q) hold.g.position.copy(q); d.carry = true; } if (hold && !hold.busy && (mode === 'hold' || mode === 'make')) { hold.ty = null; if (d.far > 60) seen('turn'); hold.vy = dx * .62; hold.yaw += dx * .0105; hold.pitch = clamp(hold.pitch + dy * .006, hold.rest0 - .7, hold.rest0 + .9); if (!hold.step && K.shake) { const f = Math.abs(dx) + Math.abs(dy); if (f > 26 && Math.sign(dx + dy) !== hold.sg) { hold.sg = Math.sign(dx + dy); hold.shake += .16; snd.shake(); } } } } else if (e.pointerType === 'mouse') { const h = hit(x, y); cv.style.cursor = mode === 'hold' || mode === 'make' || mode === 'work' || (mode === 'walk' && !h) ? 'grab' : h || mode === 'hero' ? 'pointer' : 'default'; const o = mode === 'buy' && !busy && h?.t === 'slot' ? h.i : -1; M.over = o; ui.tip(o >= 0 ? (o === sel ? '' : `${nameOf(M.list[o])}  ¥${M.list[o].price}`) : mode === 'buy' && h && tipOf(h.t) ? s(tipOf(h.t)) : '', x, y); } }); cv.addEventListener('pointerleave', () => { M.over = -1; ui.tip(''); });
  const up = (e) => { if (mode === 'work') { K.touch?.('up', ...xy(e), X); return; } if (!d) return; const q = d; d = null; if (q.carry && hold && !hold.busy && mode === 'bin') { const h = e.type === 'pointerup' && hit(...xy(e)), a = hold.g.position.clone(), g = hold; if (h) toss(h.i); else V.tween(.3, (k) => { if (!g.busy) g.g.position.lerpVectors(a, g.rest, k); }, ease.out); return; } if (e.type === 'pointercancel') return; if (q.far < 9 && performance.now() - q.t < 700) { if (mode === 'hold' && hold) { act(); } else tap(...xy(e)); } }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  addEventListener('keydown', (e) => { if (mode === 'walk' && !ui.dlg.open && /^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); seen('pan'); slide(panTo + (e.key === 'ArrowLeft' ? -46 : 46)); return; } if (e.key !== 'Escape' || ui.dlg.open) return; if (mode === 'jam') refund(); else if (mode === 'busted' && !busy) resume(); else if (['walk', 'hold', 'make', 'bin', 'under'].includes(mode)) home(); });
}
/* ---------- where to touch next ---------- */
/** The one thing worth pointing at right now. Things you have done before wait much longer before they speak up. */
function next() {
  if (ui.dlg.open || (busy && mode !== 'work')) return null;
  if (mode === 'buy') { if (sel < 0) return ['pick', M.aim('pick', daily), '']; const d = M.list[sel]; return need(d) ? null : ['push', M.aim('push', sel), s('cPress')]; }
  if (mode === 'walk') return store.seen.pan ? null : ['pan', v3(pan, 92, 60), s('walkCue'), 'swipe'];
  if (mode === 'port') return tray?.down ? ['take', M.at.hatch, s('cTake')] : null;
  if (mode === 'work') return K.cue?.(X) || null;
  if (mode === 'under') return groped ? null : ['reach', v3(-8, 5, 2), s('reach')];
  if (mode === 'hold' && hold && !hold.busy) { const st = hold.steps[hold.step]; if (!hold.step && !store.seen.turn && !K.hush) return ['turn', hold.g.position.clone().add(v3(0, -hold.D.h * .12, hold.D.r)), s('cTurn'), 'swipe']; return st ? [st.k, K.grip(hold, st), s(st.t)] : null; } return null;
}
const seen = (k) => { if (!store.seen[k]) { store.seen[k] = 1; save(); } };
function pins(dt) {
  cue += dt; const buy = mode === 'buy'; M.ask = buy && !busy && sel < 0; const n = V.k >= 1 || buy ? next() : null;
  const wait = n && (n[0] === 'pick' ? (store.seen.pick ? 4 : 1.2) : store.seen[n[0]] ? 9 : .7);
  if (n && cue > wait) ui.point(V.screen(n[1]), n[2], n[3]); else ui.pin(ui.hand, null);
  const pt = (p) => p ? V.screen(p) : null, top0 = buy && K.tabs ? pt(M.at.tabs) : null; if (top0) top0[1] = Math.max(top0[1], ui.tools.getBoundingClientRect().bottom - cv.getBoundingClientRect().top + 44); ui.pin(ui.tabs, top0); ui.pin(ui.adTag, buy && K.maker && !(portrait() && sel >= 0) ? pt(M.at.ad) : null); let lp = buy || mode === 'port' ? pt(M.at.lcd) : null; if (lp && (lp[0] < 136 || lp[0] > cv.clientWidth || lp[1] < 40)) lp = null; ui.pin(ui.led, lp); if (lp) ui.room(Math.round(lp[0]) - 18);
  const bin = mode === 'bin' && hold && !hold.busy && V.k >= 1; for (const i of [0, 1]) { const at = (x, y) => V.screen(W.bin.localToWorld(W.bin.userData.holes[i].clone().add(v3(x, y, 0)))), o = bin ? at(0, 0) : null; ui.pin(ui.holes[i], o); ui.pin(ui.names[i], o && L !== 'ja' ? at(0, 8.2) : null); if (o) ui.holes[i].style.setProperty('--d', `${((at(6.6, 0)[0] - at(-6.6, 0)[0])).toFixed(1)}px`); }
}
function pose(h) { h.body.rotation.x = h.pitch + h.lean; h.k.rotation.y = h.yaw; h.g.updateMatrixWorld(); K.pose?.(h, X); }
function step(dt, t) {
  if (hold) { const h = hold; if (!h.busy) { h.yaw += h.vy * dt; h.vy = damp(h.vy, 0, 2.6, dt); if (h.ty != null) h.yaw = damp(h.yaw, h.ty + Math.sin(t * .7) * .22, 3, dt); h.shake = Math.max(0, h.shake - dt * .12); } else if (h.step) h.yaw = damp(h.yaw, Math.round(h.yaw / TAU) * TAU, 8, dt); if (mode === 'hold' || mode === 'make') { h.base ||= 0; if (!busy) h.g.position.set(h.lift.x, 126 + h.lift.y + Math.sin(t * 1.3) * .09, 120 + h.lift.z); } const sp = !h.busy || h.step ? K.steam?.(h) : null; if (sp && (h.st = (h.st || 0) + dt) > .11) { h.st = 0; for (const p of [].concat(sp)) puffs.steam(p); } K.live?.(h, dt, t, X); pose(h); }
  if (W.sign) W.sign.position.x = damp(W.sign.position.x, aside(), 2.6, dt);
  stroll(dt); pins(dt); idle(dt); snd.life(dt, t); M.update(dt, t); W.update(dt, t); puffs.update(dt, V.H, V.cam);
}

/* ---------- opening time ---------- */
async function boot() {
  const q0 = new URLSearchParams(location.search), touch = matchMedia('(pointer: coarse)').matches, q = q0.has('q') ? clamp(+q0.get('q') | 0, 0, 2) : touch ? ((navigator.deviceMemory || 4) < 4 || (navigator.hardwareConcurrency || 4) < 6 ? 0 : 1) : (navigator.hardwareConcurrency || 8) < 6 ? 1 : 2;
  K = await kindOf($stage.dataset.kind); words(K.words); const ex = {}; for (const o of [K.fonts, PLACE_FONTS, COIN_FONTS]) for (const k in o) ex[k] = (ex[k] || '') + o[k]; ex.dela = (ex.dela || '') + ($stage.dataset.ink || ''); ex.dot = (ex.dot || '') + '特注缶できましたいつものどうぞ産地直送はいり調整中です' + PLACES.map((p) => JSON.stringify(p.say)).join('') + JSON.stringify(K.idle || ''); gift = decode(K, history.state?.g || location.hash); const list = [...(K.draws || [])]; if (gift?.drink.custom && K.draws) list.push(gift.drink);
  const fonts = loadFonts(list, ex, 5000); V = new View(cv, q); makeStudio(V.r); await fonts;
  ui = new UI({ ask: () => { cue = 99; M.wave = 0; snd.tick(); }, sound, album: () => { snd.ui(); ui.album(); }, errands: () => { snd.ui(); ui.errands(); }, place: visit, kind: swap, change, coin, kick, under: look, walk, poke, shelf, make, toss, pay, buy: () => buy(), gift: () => { snd.ui(); ui.gift(hold.d, linkFor); hold.given = true; back(); }, photo, again: home, focus: (i) => { if (mode === 'buy') select(i); }, key: async (i) => { if (mode === 'hero') await begin(); if (mode !== 'buy') return; select(i); const n = need(M.list[i]); if (n) await pay(n); buy(i); } });
  dress(K); W = new World(V.r, V.scene, q, M, V.post); W.bin.userData.label(K.bin); W.bin.visible = !M.mate; puffs = new Puffs(V.scene); V.pre = (c, h) => W.pre(c, h); V.hooks.push(step); M.credit = store.credit; M.free = store.free; snd.on = !store.muted;
  // The page picked a place before the machine had loaded.
  V.resize(cv.clientWidth, cv.clientHeight); ui.mode('hero'); arrive(gift ? gift.place : Math.max(0, PLACES.findIndex((p) => p.id === $stage.dataset.place))); tagDay(); ui.slots(M.list); ui.idle(0); ui.count(); layout(); V.go(shotOf('hero'), 0);
  if (store.day !== today()) { if (store.day) { store.money[100] += 5; store.money[500] += 1; setTimeout(() => ui.toast(s('bonus', { n: 1000 })), 1800); } store.day = today(); } ui.purse(store.credit); save();
  if (gift) { $stage.classList.add('gifted'); $('#hero h1').textContent = gift.from ? s('got', { f: gift.from }) : s('gotAnon'); const l = $('#hero .lead'); l.textContent = gift.msg || nameOf(gift.drink); if (gift.to) $('#hero .kick').textContent = s('dear', { t: gift.to }); $('#start span').textContent = s('gotGo'); layout(); V.go(shotOf('hero'), 0); }
  hands(); links(); errands(); addEventListener('popstate', () => { const id = here(); if (id !== K.id) { if (busy || flying || coming || spin || hold?.busy || mode === 'busted' || mode === 'jam') location.reload(); else swap(id, false); } }); $('#start').addEventListener('click', begin); $stage.addEventListener('pointerdown', () => { if (!snd.ctx && mode !== 'hero') snd.start(); });
  let rs; new ResizeObserver(() => { clearTimeout(rs); rs = setTimeout(() => { if (!cv.clientWidth) return; V.shot = null; V.resize(cv.clientWidth, cv.clientHeight); layout(); V.go(shotOf(mode), 0); }, 60); }).observe(cv); let ph = 0; new ResizeObserver(() => { const n = ui.panel.offsetHeight; if (Math.abs(n - ph) > 3 && portrait() && mode !== 'hero') { ph = n; layout(); V.go(shotOf(mode), .5); } }).observe(ui.panel);
  new IntersectionObserver(([e]) => { V.on = e.isIntersecting; if (snd.ctx) snd.hold(!V.on || document.hidden); }, { threshold: .02 }).observe(cv); document.addEventListener('visibilitychange', () => { if (snd.ctx) snd.hold(document.hidden || !V.on); }); addEventListener('hashchange', () => { if (decode(K, location.hash)) location.reload(); });
  // The photo stays up until the first real frame is on the canvas, then one dissolves into the other.
  let shown = 0; const first = () => { if (++shown === 3) { V.hooks.splice(V.hooks.indexOf(first), 1); $stage.classList.add('ready'); } }; V.hooks.push(first); V.loop(); if (!gift && location.hash === '#walk') walk(); if (q0.has('dev')) Object.assign(window, { V, M, W, ui, store, G: { get mode() { return mode; }, get sel() { return sel; }, get hold() { return hold; }, get busy() { return busy; }, get tray() { return tray; }, X, begin, buy, take, act, finish, swap, get K() { return K; }, toBin, toss, home, look, walk, poke, slide, make, visit, pay, coin, change, kick, refund, shelf, photo, select, roulette, reach, shots, snd, layout, go } });
}
function sound() { store.muted = !store.muted; snd.mute(store.muted); if (!store.muted) snd.start(); ui.sound(!store.muted); save(); }
boot().catch((e) => { console.error(e); $stage.classList.add('ready', 'dead'); const p = document.createElement('p'); p.className = 'dead-note'; p.textContent = s('error'); $stage.append(p); });
