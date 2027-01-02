// The paper parts: price tag, coin tray, small dialogs. Everything typed by a person goes through textContent.
import { s, L } from './i18n.js';
import { store, purse, VALUES } from './store.js';
import { ERRANDS, FIRST, AGAIN, TOTAL, urlOf, worth, wentTo, anywhere } from './errands.js';
import { coinArt, billArt, SIZE } from './fx.js';
import { KINDS, pathOf } from './kinds.js';
import { LIMIT } from './gift.js';
import { nameAt, lineAt, stampBook, TOWN } from './around.js';

export const $ = (q, r = document) => r.querySelector(q);
/** el('div.a.b', {on: fn, ...attrs}, ...children) */
export function el(tag, at = {}, ...kids) {
  const [t, ...cl] = tag.split('.'), e = document.createElement(t || 'div'); if (cl.length) e.className = cl.join(' ');
  for (const [k, v] of Object.entries(at)) { if (v == null || v === false) continue; if (k === 'on') e.addEventListener('click', v); else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'text') e.textContent = v; else e.setAttribute(k, v === true ? '' : v); }
  for (const c of kids.flat(4)) if (c != null && c !== false) e.append(c); return e;
}
const P = { eye: '<path d="M2 12s3.600-6.500 10-6.500S22 12 22 12s-3.600 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="2.800"/>', up: '<path d="M12 20V5M5 11.500L12 4.500l7 7"/>', sound: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path class="w" d="M16.500 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12"/><path class="x" d="M17 9.500l5 5m0-5l-5 5"/>', book: '<path d="M8 3h8l1.500 3v13.500a1.500 1.500 0 0 1-1.500 1.500H8a1.500 1.500 0 0 1-1.500-1.500V6L8 3zM6.500 7h11M9.500 12.500l2 2 3.500-4"/>', gift: '<path d="M4 10h16v10H4zM3 6.500h18V10H3zM12 6.500V20M12 6.500C9 6.500 7 5.500 7 4s2.500-2 5 2.500C14.500 2 17 2.500 17 4s-2 2.500-5 2.500z"/>', photo: '<path d="M3 7.500h4L8.500 5h7L17 7.500h4V19H3z"/><circle cx="12" cy="13" r="3.600"/>', x: '<path d="M5 5l14 14M19 5L5 19"/>', shelf: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>', back: '<path d="M14.500 5L7.500 12l7 7"/>', pin: '<path d="M12 21s-6.500-6.200-6.500-11a6.500 6.500 0 0 1 13 0c0 4.800-6.500 11-6.500 11z"/><circle cx="12" cy="10" r="2.300"/>', down: '<path d="M7 10l5 5 5-5"/>', pen: '<path d="M5 19l1-4L16.500 4.500l3 3L9 18z"/>' };
const HAND = '<svg viewBox="0 0 48 48" width="54" height="54" aria-hidden="true"><path d="M16.500 27.500V8.200a3.600 3.600 0 0 1 7.200 0V20a3.200 3.200 0 0 1 6.200.7v1a3.100 3.100 0 0 1 6 .9v1.200a3 3 0 0 1 5.700 1.200V33c0 7-4.600 11.500-11.600 11.500h-2.600c-5 0-8-2-10.600-6.200L10 28.400c-1.900-3.100 2-6 4.600-3.500z" fill="#fff" stroke="#16171a" stroke-width="2.600" stroke-linejoin="round"/><path d="M23.700 21v5M29.900 22v4.500M35.900 24v3.500" stroke="#16171a" stroke-width="2.200" stroke-linecap="round" fill="none"/></svg>';
export { TOWN };
export const icon = (n) => { const w = document.createElement('span'); w.className = 'ic ic-' + n; w.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`; return w; };
export const imgOf = (d) => `/img/d/${d.id}.webp`;
let K = null; // the machine on show
export const nameOf = (d) => d[L][0], typeOf = (d) => d[L][1], noteOf = (d) => d[L][2];
const urls = {}; const art = (v) => urls[v] ||= (v === 1000 ? billArt(300) : coinArt(v, 160)).toDataURL();

export class UI {
  constructor(on) {
    this.on = on; const st = this.stage = $('#stage'); this.hero = $('#hero');
    this.snd = el('button.chip', { type: 'button', on: () => on.sound() }, icon('sound')); this.alb = el('button.chip.wide', { type: 'button', on: () => on.album() }, icon('book'), this.albN = el('b'));
    this.alb.setAttribute('aria-label', s('album')); this.walkB = el('button.chip.walkchip', { type: 'button', 'aria-label': s('walk'), title: s('walk'), on: () => on.walk() }, icon('eye'), el('span', { text: s('walk') })); this.walkB.classList.toggle('new', !store.seen.walk); this.tools = el('div.tools', {}, this.walkB, this.alb, this.snd); $('#bar').append(this.tools);
    const towns = (cls, done) => el('div.' + cls, { role: 'group', 'aria-label': s('place') }, s('places').map((n, i) => el('button', { type: 'button', 'data-i': i, on: () => { done?.(); on.place(i); } }, el('img', { src: `/img/s-${TOWN[i]}.webp`, alt: '', width: 240, height: 180 }), el('span', {}, el('b', { text: n }), el('small', { text: s('scenes')[i] })))));
    this.row = $('#row'); this.shop = el('div.menu-kinds', { role: 'group', 'aria-label': s('kind') }, [...this.row.children].map((a) => a.cloneNode(true))); for (const a of [...this.row.children, ...this.shop.children]) a.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); this.where(false); this.which(false); on.kind(a.dataset.k); });
    this.whatB = el('button.chip.where', { type: 'button', 'aria-expanded': 'false', on: () => { this.where(false); this.which(); } }, this.whatN = el('b'), icon('down'));
    this.menu = towns('menu-towns', () => this.where(false));
    this.menu.append(el('a.stamp-link', { href: pathOf('guide') }, el('strong', { text: '✦' }), s('stamps') + ' →'));
    this.whereB = el('button.chip.where', { type: 'button', 'aria-expanded': 'false', 'aria-label': s('place'), on: () => { this.which(false); this.where(); } }, icon('pin'), this.whereN = el('b'), icon('down'));
    this.backB = el('button.chip.backchip', { type: 'button', on: () => on.again() }, icon('back'), el('span', { text: s('toM') })); $('#bar .brand').after(this.backB, el('div.wherebox.whatbox', {}, this.whatB, this.shop), el('div.wherebox', {}, this.whereB, this.menu)); addEventListener('pointerdown', (e) => { if (!e.target.closest?.('.wherebox')) { this.where(false); this.which(false); } }); addEventListener('keydown', (e) => { if (e.key === 'Escape') { this.where(false); this.which(false); } });
    this.pins = el('div.pins', {}, this.tabs = el('div.pin.p-tabs', {}, el('div.tabs', { role: 'group' })), this.adTag = el('div.pin.p-ad', {}, el('button.pop', { type: 'button', on: () => on.make() }, icon('pen'), this.adT = el('span'))), this.led = el('div.pin.p-led', {}, this.ledT = el('p.cap', { 'aria-live': 'polite' })),
      this.holes = [0, 1].map((i) => el('div.pin.p-hole', {}, el('button.hole', { type: 'button', on: () => on.toss(i) }))), this.names = [0, 1].map((i) => el('div.pin.p-name', {}, el('button.name.n' + i, { type: 'button', tabindex: -1, on: () => on.toss(i) }))));
    this.dots = [0, 1, 2].map((i) => el('div.pin.p-dot', {}, el('button.dot', { type: 'button', on: () => on.poke(i) }))); this.pins.append(...this.dots);
    this.hand = el('div.pin.p-hand', { 'aria-hidden': 'true' }, el('i.rip'), this.handI = el('span.fing'), this.handT = el('b')); this.handI.innerHTML = HAND; this.tipEl = el('p.tip', { 'aria-hidden': 'true' });
    this.card = el('div.card'); this.coins = el('div.coins'); this.trayTop = el('div.traytop', {}, el('span', { text: s('tray') }), this.sum = el('b'), el('button.earn', { type: 'button', text: s('earn'), on: () => this.on.errands() }), el('button.boot', { type: 'button', text: s('kick'), on: on.kick }), this.back = el('button.lever', { type: 'button', on: () => on.change() }, s('change'))); this.tray = el('div.tray', {}, this.trayTop, this.coins);
    this.panel = el('aside.panel', {}, this.card, this.tray); this.list = el('ol.sr', { 'aria-label': s('pick') }); this.toastEl = el('p.toast', { role: 'status' }); this.paper = el('div.memo', { hidden: true });
    this.drag(); st.append(this.pins, this.paper, this.panel, this.hand, this.tipEl, this.list, this.toastEl); this.dlg = el('dialog.sheet', { onclick: (e) => { if (e.target === this.dlg) this.dlg.close(); } }); document.body.append(this.dlg); this.sound(!store.muted);
  }
  /** Everything on screen that depends on which machine this is. */
  dress(k) {
    K = k; const on = this.on, i = KINDS.indexOf(k.id); this.whatN.textContent = s('kinds')[i]; this.whatB.setAttribute('aria-label', `${s('kind')}: ${s('kinds')[i]}`); for (const a of [...this.row.children, ...this.shop.children]) a.dataset.k === k.id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    for (const row of [this.row, this.shop]) {
      const a = row.querySelector('[aria-current]'); row.scrollLeft = a.offsetLeft + (a.offsetWidth - row.clientWidth) / 2;
    }
    this.alb.setAttribute('aria-label', s('album')); this.alb.title = s('album'); this.tabs.firstChild.setAttribute('aria-label', s('shelf')); this.tabs.firstChild.replaceChildren(...(k.tabs || []).map((t, j) => el('button', { type: 'button', on: () => on.shelf(j) }, s(t)))); this.adT.textContent = k.maker ? s('adTag') : '';
    this.holes.forEach((h, j) => h.firstChild.setAttribute('aria-label', s(j ? 'binPet' : 'binCan'))); this.names.forEach((h, j) => { h.firstChild.textContent = s(j ? 'binB' : 'binA'); }); this.backB.lastChild.textContent = s('toM'); this.list.setAttribute('aria-label', s('pick')); this.card.dataset.id = '';
  }
  coming(id) { for (const a of [...this.row.children, ...this.shop.children]) a.classList.toggle('coming', a.dataset.k === id); }
  which(v = this.whatB.getAttribute('aria-expanded') !== 'true') { this.whatB.setAttribute('aria-expanded', v); this.shop.classList.toggle('on', v); if (v) this.toastEl.classList.remove('on'); }
  mode(m) { this.stage.dataset.mode = m; document.documentElement.dataset.mode = m; }
  sound(v) { this.snd.classList.toggle('off', !v); this.snd.setAttribute('aria-label', s(v ? 'soundOff' : 'soundOn')); this.snd.title = s(v ? 'soundOff' : 'soundOn'); }
  count() { const n = K.collect.filter((d) => store.got[d.id]).length; this.albN.textContent = `${n}/${K.collect.length}`; return n; }
  placed(i) { for (const b of this.menu.querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.i == i); this.whereN.textContent = s('places')[i]; }
  where(v = this.whereB.getAttribute('aria-expanded') !== 'true') { this.whereB.setAttribute('aria-expanded', v); this.menu.classList.toggle('on', v); if (v) this.toastEl.classList.remove('on'); }
  shelfOn(n) { [...this.tabs.firstChild.children].forEach((b, i) => b.setAttribute('aria-pressed', i === n)); }
  /** What the display just said, in your language. It leaves on its own. */
  /** The caption hangs to the left of the display: never wider than the space there. */
  room(w) { if (w !== this.rw) { this.rw = w; this.ledT.style.setProperty('--room', Math.max(120, w) + 'px'); } }
  caption(t) { clearTimeout(this.ct); if (t) this.ledT.textContent = t; this.ledT.classList.toggle('on', !!t); if (t) this.ct = setTimeout(() => this.ledT.classList.remove('on'), 5200); }
  /** Pins follow a point in the world; null puts one away. */
  pin(e, xy) { const on = !!xy; if (e.pinned !== on) { e.pinned = on; e.classList.toggle('on', on); } if (on) e.style.transform = `translate(${xy[0].toFixed(1)}px,${xy[1].toFixed(1)}px)`; }
  point(xy, text = '', how = 'tap') { if (xy && (this.handK !== text + how)) { this.handK = text + how; this.handT.textContent = text; this.handT.hidden = !text; this.hand.dataset.how = how; } if (xy) this.hand.classList.toggle('flip', xy[0] > this.stage.clientWidth * .56); this.pin(this.hand, xy); }
  tip(t, x, y) { if (this.tipT !== t) { this.tipT = t; this.tipEl.classList.toggle('on', !!t); if (t) this.tipEl.textContent = t; } if (t) this.tipEl.style.transform = `translate(${x}px,${y}px)`; }
  /** Coins can be thrown at the machine as well as tapped. */
  drag() {
    let d = null; const end = (e) => { if (!d) return; const q = d; d = null; if (!q.g) return; this.held1 = true; setTimeout(() => { this.held1 = false; }, 60); if (e.type === 'pointerup' && e.clientY < this.tray.getBoundingClientRect().top - 6) { this.on.coin(q.v, q.g); q.g.remove(); } else { q.g.style.transition = 'transform .25s'; q.g.style.transform = `translate(${q.x}px,${q.y}px)`; setTimeout(() => q.g.remove(), 250); } };
    this.coins.addEventListener('pointerdown', (e) => { const b = e.target.closest('.coin'); if (!b || b.disabled || e.button) return; d = { v: +b.dataset.v, x: e.clientX, y: e.clientY, src: b.querySelector('img') }; });
    addEventListener('pointermove', (e) => { if (!d) return; if (!d.g) { if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 9) return; const w = d.src.getBoundingClientRect().width; d.g = el('img.ghost', { src: d.src.src, alt: '' }); d.g.style.width = w + 'px'; this.stage.append(d.g); } d.g.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; }); addEventListener('pointerup', end); addEventListener('pointercancel', end); this.coins.addEventListener('click', (e) => { if (this.held1) { e.stopPropagation(); e.preventDefault(); } }, true);
  }
  toast(t, ms = 2600) { this.toastEl.textContent = t; this.toastEl.classList.add('on'); clearTimeout(this.tt); this.tt = setTimeout(() => this.toastEl.classList.remove('on'), ms); }
  purse(credit = 0) {
    const m = store.money; this.sum.textContent = `¥${purse()}`; this.back.disabled = !credit; this.back.textContent = credit ? `${s('change')} ¥${credit}` : s('change'); const row = [];
    for (const v of [...VALUES].reverse()) { const n = m[v]; const b = el('button.coin' + (v === 1000 ? '.bill' : ''), { type: 'button', 'data-v': v, disabled: !n, 'aria-label': `${s('put', { n: v })} (×${n})`, on: (e) => this.on.coin(v, e.currentTarget) }); if (v !== 1000) b.style.setProperty('--d', SIZE[v] / 26.5); const k = Math.min(n, 3); for (let i = 0; i < Math.max(1, k); i++) { const im = el('img', { src: art(v), alt: '', draggable: 'false' }); im.style.setProperty('--i', i); b.append(im); } b.append(el('i', { text: n > 1 ? `×${n}` : '' })); row.push(b); }
    this.coins.replaceChildren(...row, purse() + credit < 100 && !store.free ? el('button.under', { type: 'button', on: () => this.on.under() }, el('span', { text: s('broke') }), el('b', { text: s('look') })) : '', purse() + credit < 100 && !store.free ? el('button.under', { type: 'button', on: () => this.on.errands() }, el('span', { text: s('earnOr') }), el('b', { text: s('earnGo') })) : '');
  }
  /** The coins that would settle it stand up. */
  want(list) { const n = {}; for (const v of list || []) n[v] = 1; for (const b of this.coins.querySelectorAll('.coin')) b.classList.toggle('want', !!n[b.dataset.v]); }
  strip(d) { const b = K.band(d); return el('div.strip.' + b.tone, {}, el('span', { lang: 'ja', text: b.ja }), L === 'ja' || !b.tr ? null : el('small', { text: b.tr })); }
  pic(d) { return d.id === 'custom' ? el('div.pic.lab', {}, this.flat(d)) : el('div.pic' + (K.id !== 'drink' ? '.k-' + K.id : /pet|bcan/.test(d.kind) ? '' : '.tin'), {}, el('img', { src: K.icon ? K.icon(d) : imgOf(d), alt: '', width: 132, height: 240, decoding: 'async' })); }
  flat(d) { const c = document.createElement('canvas'); c.width = 200; c.height = 286; const x = c.getContext('2d'), H = 572, k = 286 / H; x.scale(k, k); x.translate(200, 0); d.draw(x, H); return c; }
  title(d) { const ja = d.ja[0]; return [el('h2', { text: nameOf(d) }), L !== 'ja' && d.id !== 'custom' && ja !== nameOf(d) ? el('p.ja', { lang: 'ja', text: ja }) : null]; }
  idle(set) { this.shelfOn(set); this.want(null); this.card.className = 'card ask'; this.card.replaceChildren(el('button.askb', { type: 'button', on: () => this.on.ask() }, icon('up'), el('span', {}, el('b', { text: s(store.free ? 'win' : 'cPick') }), el('small', { text: s('cSlide') })))); }
  tag(d, { credit, free, daily, list }) {
    const n = K.had ? K.had(d) : store.got[d.id] | 0, need = free ? 0 : Math.max(0, d.price - credit), tone = K.band(d).tone, same = this.card.dataset.id === d.id && this.card.classList.contains('buy'); this.card.className = `card buy t-${tone}` + (same ? ' same' : ''); this.card.dataset.id = d.id; this.want(need ? list : null);
    const go = !need ? el('button.btn.push' + (free ? '.win' : '.' + tone), { type: 'button', on: () => this.on.buy() }, el('span', { text: s(free ? 'free' : 'push') })) : list ? el('button.btn.main.pay', { type: 'button', on: () => this.on.pay(need) }, el('span.cs', { 'aria-hidden': 'true' }, list.slice(0, 5).map((v) => el('img' + (v === 1000 ? '.b' : ''), { src: art(v), alt: '' }))), el('span', { text: s('put', { n: list.reduce((a, b) => a + b, 0) }) }), list.reduce((a, b) => a + b, 0) === need ? null : el('small', { text: s('short', { n: need }) })) : el('button.btn.main', { type: 'button', on: () => this.on.under() }, el('span', { text: s('look') }), el('small', { text: s('short', { n: need }) }));
    this.card.replaceChildren(this.strip(d), this.pic(d), el('div.txt', {}, this.title(d), el('p.type', { text: d.vol ? `${typeOf(d)}・${d.vol}` : typeOf(d) }), el('p.sub', { text: d.sub ? d.sub[L] : daily ? s('daily') : n ? s('drunk', { n }) : s('notyet') }), d.site ? el('p.farm', {}, el('span', { text: s('from') + ' ' }), el('a', { href: `https://${d.site}.sectools.tw/`, target: '_blank', rel: 'noopener', text: `${d.site}.sectools.tw` })) : null), el('p.price', {}, el('span', { text: '¥' }), String(free ? 0 : d.price)), go);
  }
  tell(title, sub, ...btns) { this.card.className = 'card say'; this.card.replaceChildren(el('div.txt', {}, el('h2', { text: title }), sub ? el('p', { text: sub }) : null), btns.length ? el('div.row', {}, btns) : ''); }
  /** Out on the street: what there is to find here, and what you have just touched. */
  around(list, id) {
    const known = (q) => !!store.spots[q], n = list.filter(known).length; this.card.className = 'card say street'; this.card.dataset.id = '';
    this.dots.forEach((d, i) => { const q = list[i]; d.classList.toggle('been', known(q)); d.firstChild.setAttribute('aria-label', known(q) ? nameAt(q) : s('walkNew')); });
    this.card.replaceChildren(el('div.txt', {}, el('h2', { text: id ? nameAt(id) : s('walk') }), el('p', { text: id ? lineAt(id) : s(matchMedia('(pointer: coarse)').matches ? 'walkSub' : 'walkSubM') })), el('ul.finds', { 'aria-label': `${n}/${list.length}` }, list.map((q) => el('li' + (known(q) ? '.on' : '') + (q === id ? '.now' : ''), { text: known(q) ? nameAt(q) : '？', 'aria-label': known(q) ? null : s('walkNew') }))));
    const book = stampBook(store.spots);
    const town = this.stage.dataset.place;
    const local = K.id === 'drink' && n === list.length && K.all.find(d => d.place === town);
    if (local && !store.got[local.id]) this.card.append(el('p.reward', { text: s('localReward', { d: nameOf(local) }) }));
    this.card.append(el('div.walk-links', {},
      document.querySelector('.city-links a[href="' + pathOf(town) + '"]') ? el('a.book', { href: pathOf(town), text: s('realTown') + ' →' }) : null,
      el('a.book', { href: pathOf('guide') + '#' + town, text: s('stamps') + '  ' + book.count + '/' + book.towns.length + ' →' })));
  }
  btn(text, fn, cls = 'main', ic) { return el('button.btn.' + cls, { type: 'button', on: fn }, ic ? icon(ic) : null, el('span', { text })); }
  /** In your hand: what it is, then what it tasted like. */
  held(d, { step, fresh, note, main, done, pips, hide }) {
    this.card.className = `card held t-${K.band(d).tone}`; const go = this.btn(main[0], main[1], 'main'); if (pips) go.append(el('span.pips', { 'aria-label': s('left', { n: pips[1] - pips[0] }) }, Array.from({ length: pips[1] }, (_, i) => el('i' + (i < pips[0] ? '.gone' : '')))));
    if (hide) { this.card.replaceChildren(el('div.txt', {}, el('h2', { text: s('dropped') }), el('p.type', { text: s('unopened') })), el('div.row', {}, go)); return; }
    this.card.replaceChildren(this.strip(d), el('div.txt', {}, this.title(d), el('p.type', { text: d.id === 'custom' ? `${d.custom.flavor || s('custom')}・${d.vol}` : d.vol ? `${typeOf(d)}・${d.vol}` : typeOf(d) }), note ? el('p.note', { text: note }) : null, fresh ? el('p.stamp', { text: s('fresh') }) : null, note && d.site ? el('p.farm', {}, el('a', { href: `https://${d.site}.sectools.tw/`, target: '_blank', rel: 'noopener', text: `${s('visit')}：${d.site}.sectools.tw` })) : null), el('div.row', {}, go, this.btn(s('gift'), () => this.on.gift(), 'soft', 'gift'), this.btn(s('photo'), () => this.on.photo(), 'soft', 'photo')));
  }
  memo(g) { this.paper.hidden = !g; if (g) this.paper.replaceChildren(g.to ? el('p.to', { text: s('dear', { t: g.to }) }) : '', g.msg ? el('p.msg', { text: g.msg }) : '', g.from ? el('p.by', { text: s('sign', { f: g.from }) }) : ''); }
  slots(list) { this.list.replaceChildren(...list.map((d, i) => el('li', {}, el('button', { type: 'button', onfocus: () => this.on.focus(i), on: () => this.on.key(i) }, `${nameOf(d)} ¥${d.price}`)))); }
  open(cls, title, ...body) { this.dlg.className = 'sheet ' + cls; this.dlg.replaceChildren(el('header', {}, el('h2', { text: title }), el('button.chip', { type: 'button', 'aria-label': s('close'), on: () => this.dlg.close() }, icon('x'))), el('div.body', {}, body)); if (!this.dlg.open) this.dlg.showModal(); this.dlg.querySelector('.body').scrollTop = 0; }
  album() {
    const n = this.count(), left = K.collect.length - n, cell = (d) => { const k = store.got[d.id] | 0; return el('li' + (k ? '.on' : ''), {}, el('img', { src: K.icon ? K.icon(d) : imgOf(d), alt: '', loading: 'lazy', width: 132, height: 240 }), el('b', { text: k || !d.secret ? nameOf(d) : '？' }), el('small', { text: k ? s('times', { n: k }) : d.secret ? '' : typeOf(d) }), k ? el('p', { text: noteOf(d) }) : null); };
    const sec = (t, l, sub) => [el('h3', { text: t }), sub ? el('p.sub', { text: sub }) : null, el('ul.shelf.k-' + K.id, {}, l.map(cell))];
    this.open('album', s('album'), el('p.lead', { text: left ? s('albumLead', { a: n, b: left }) : s('albumAll') }), store.bins && K.id === 'drink' ? el('p.sub', { text: s('recycled', { n: store.bins }) }) : null, K.album().map((a) => sec(...a)));
  }
  /** Where to go for pocket money. Every link here is an ordinary link; main.js notices which ones pay. */
  errands() {
    const k = { zh: 1, ja: 2, en: 3 }[L], coin = (n) => el('span.pay', {}, el('img', { src: art(n), alt: '' }), el('b', { text: `¥${n}` })), go = (h, cls, ...kids) => el('a.' + cls, { href: urlOf(h), target: '_blank', rel: 'noopener' }, kids);
    const job = (x) => { const n = worth(x[0]); return el('li', {}, go(x[0], 'job' + (n ? '' : '.done'), el('span.jt', {}, el('b', { text: x[k] }), el('small', { text: `${x[0]}.sectools.tw` })), n ? coin(n) : el('em', { text: s('earnDone') }))); }, any = anywhere();
    this.open('errands', s('earnTitle'), el('p.lead', { text: s('earnLead', { a: FIRST, b: AGAIN }) }), any ? go(any, 'btn.main', el('span', { text: s('earnAny') })) : null, el('p.sub.gone', { text: s('earnGone', { n: wentTo(), m: TOTAL }) }), ERRANDS.map(([g, l]) => [el('h3', { text: g[k - 1] }), el('ul.jobs', {}, l.map(job))]));
  }
  field(k, label, max, ph, val, area) { const i = el(area ? 'textarea' : 'input', { id: 'f-' + k, maxlength: max * 2, placeholder: ph, autocomplete: 'off', rows: area ? 2 : null, type: area ? null : 'text' }); i.value = val || ''; i.addEventListener('input', () => { const a = [...i.value]; if (a.length > max && !i.composing) i.value = a.slice(0, max).join(''); }); return [el('label', { for: 'f-' + k, text: label }), i]; }
  gift(d, make) {
    const [a, to] = this.field('to', s('gTo'), LIMIT.who, ''), [b, from] = this.field('from', s('gFrom'), LIMIT.who, '', this.me), [c, msg] = this.field('msg', s('gMsg'), LIMIT.msg, s('gMsgPh'), '', true), out = el('input.link', { readonly: true, 'aria-label': 'URL' }), upd = () => { this.me = from.value; out.value = make({ to: to.value, from: from.value, msg: msg.value }); }; for (const x of [to, from, msg]) x.addEventListener('input', upd); upd();
    const words = () => s('giftText', { d: nameOf(d) }), copy = this.btn(s('gCopy'), () => this.copy(out.value, out), navigator.share ? 'soft' : 'main'), share = navigator.share ? this.btn(s('gShare'), async () => { try { await navigator.share({ title: s('name'), text: words(), url: out.value }); } catch {} }, 'main') : null;
    this.open('gift', s('gTitle'), el('div.gd', {}, this.pic(d), el('div.f', {}, el('div.two', {}, el('div', {}, a, to), el('div', {}, b, from)), c, msg)), out, el('div.row', {}, share, copy), el('p.sub', { text: s('gPriv') }));
  }
  async copy(t, inp) { try { await navigator.clipboard.writeText(t); this.toast(s('copied')); this.dlg.querySelector('.row .btn:last-child span')?.replaceChildren(s('copied')); } catch { inp?.focus(); inp?.select(); this.toast(s('copyFail')); } }
  shot(blob, d) {
    const url = URL.createObjectURL(blob), name = `vending-machine-${d.id}.jpg`.replace(/[^\w.-]/g, '-'), file = new File([blob], name, { type: blob.type }), can = navigator.canShare?.({ files: [file] }), text = `${s('pText', { d: nameOf(d) })} ${location.origin}${pathOf(K.id)}`;
    this.open('shot', s('pTitle'), el('img.print', { src: url, alt: s('pText', { d: nameOf(d) }), width: 1080, height: 1350 }), el('div.row', {}, can ? this.btn(s('gShare'), async () => { try { await navigator.share({ files: [file], text }); } catch {} }, 'main') : null, el('a.btn.' + (can ? 'soft' : 'main'), { href: url, download: name }, el('span', { text: s('pSave') })))); this.dlg.addEventListener('close', () => setTimeout(() => URL.revokeObjectURL(url), 4000), { once: true });
  }
  /** Order form for a can with a name on it. */
  maker(v, change, done) {
    this.card.className = 'card make'; const [a, nm] = this.field('n', s('mkName'), LIMIT.name, s('mkNamePh'), v.name), [b, fl] = this.field('fl', s('mkFlavor'), LIMIT.flavor, s('mkFlavorPh'), v.flavor); const fire = () => { v.name = nm.value; v.flavor = fl.value; change(v); }; nm.addEventListener('input', fire); fl.addEventListener('input', fire);
    const pick = (list, key, get) => el('div.pick', { role: 'group', 'aria-label': s(key === 'tpl' ? 'mkStyle' : 'mkTemp') }, list.map((t, i) => { const e = el('button.' + (key === 'tpl' ? 'sw' : 'tp' + i), { type: 'button', 'aria-pressed': String(get === i), on: (ev) => { v[key] = i; for (const x of ev.currentTarget.parentNode.children) x.setAttribute('aria-pressed', x === ev.currentTarget); change(v); } }, key === 'tpl' ? this.flat(K.custom(i, '', '', 0)) : null, el('span', { text: t })); return e; }));
    this.card.replaceChildren(el('h2', { text: s('make') }), a, nm, b, fl, el('span.lb', { text: s('mkStyle') }), pick(s('mkDesign'), 'tpl', v.tpl), pick([s('cold'), s('hot')], 'hot', v.hot), el('div.row', {}, this.btn(s('mkDone'), done)));
  }
}
