// The paper parts: price tag, coin tray, small dialogs. Everything typed by a person goes through textContent.
import { s, L, HOME } from './i18n.js';
import { store, purse, VALUES } from './store.js';
import { coinArt, billArt, SIZE } from './fx.js';
import { COLLECT, SHELVES, TEMPLATES } from './drinks.js';
import { LIMIT } from './gift.js';

export const $ = (q, r = document) => r.querySelector(q);
/** el('div.a.b', {on: fn, ...attrs}, ...children) */
export function el(tag, at = {}, ...kids) {
  const [t, ...cl] = tag.split('.'), e = document.createElement(t || 'div'); if (cl.length) e.className = cl.join(' ');
  for (const [k, v] of Object.entries(at)) { if (v == null || v === false) continue; if (k === 'on') e.addEventListener('click', v); else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'text') e.textContent = v; else e.setAttribute(k, v === true ? '' : v); }
  for (const c of kids.flat(4)) if (c != null && c !== false) e.append(c); return e;
}
const P = { sound: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path class="w" d="M16.500 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12"/><path class="x" d="M17 9.500l5 5m0-5l-5 5"/>', book: '<path d="M8 3h8l1.500 3v13.500a1.500 1.500 0 0 1-1.500 1.500H8a1.500 1.500 0 0 1-1.500-1.500V6L8 3zM6.500 7h11M9.500 12.500l2 2 3.500-4"/>', gift: '<path d="M4 10h16v10H4zM3 6.500h18V10H3zM12 6.500V20M12 6.500C9 6.500 7 5.500 7 4s2.500-2 5 2.500C14.500 2 17 2.500 17 4s-2 2.500-5 2.500z"/>', photo: '<path d="M3 7.500h4L8.500 5h7L17 7.500h4V19H3z"/><circle cx="12" cy="13" r="3.600"/>', x: '<path d="M5 5l14 14M19 5L5 19"/>', shelf: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>' };
export const icon = (n) => { const w = document.createElement('span'); w.className = 'ic ic-' + n; w.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`; return w; };
export const imgOf = (d) => `/img/d/${d.id}.webp`;
export const nameOf = (d) => d[L][0], typeOf = (d) => d[L][1], noteOf = (d) => d[L][2];
const urls = {}; const art = (v) => urls[v] ||= (v === 1000 ? billArt(300) : coinArt(v, 160)).toDataURL();

export class UI {
  constructor(on) {
    this.on = on; const st = this.stage = $('#stage'); this.hero = $('#hero');
    this.led = el('p.cap', { 'aria-live': 'polite' });
    this.snd = el('button.chip', { type: 'button', on: () => on.sound() }, icon('sound')); this.alb = el('button.chip.wide', { type: 'button', on: () => on.album() }, icon('book'), this.albN = el('b'));
    this.alb.setAttribute('aria-label', s('album')); this.tools = el('div.tools', {}, this.alb, this.snd); $('#bar').append(this.tools);
    this.spots = el('div.spots', { role: 'group', 'aria-label': s('place') }, s('places').map((n, i) => el('button', { type: 'button', 'data-i': i, on: () => on.place(i) }, el('b', { text: n }), el('small', { text: s('scenes')[i] }))));
    this.card = el('div.card'); this.coins = el('div.coins'); this.trayTop = el('div.traytop', {}, el('span', { text: s('tray') }), this.sum = el('b'), this.back = el('button.lever', { type: 'button', on: () => on.change() }, s('change'))); this.tray = el('div.tray', {}, this.trayTop, this.coins);
    this.panel = el('aside.panel', {}, this.card, this.tray); this.list = el('ol.sr', { 'aria-label': s('pick') }); this.toastEl = el('p.toast', { role: 'status' }); this.paper = el('div.memo', { hidden: true });
    st.append(this.spots, this.led, this.paper, this.panel, this.list, this.toastEl); this.dlg = el('dialog.sheet', { onclick: (e) => { if (e.target === this.dlg) this.dlg.close(); } }); document.body.append(this.dlg); this.sound(!store.muted);
  }
  mode(m) { this.stage.dataset.mode = m; document.documentElement.dataset.mode = m; }
  sound(v) { this.snd.classList.toggle('off', !v); this.snd.setAttribute('aria-label', s(v ? 'soundOff' : 'soundOn')); this.snd.title = s(v ? 'soundOff' : 'soundOn'); }
  count() { const n = COLLECT.filter((d) => store.got[d.id]).length; this.albN.textContent = `${n}/${COLLECT.length}`; return n; }
  placed(i) { for (const b of this.spots.children) b.setAttribute('aria-pressed', b.dataset.i == i); }
  caption(t) { this.led.textContent = t || ''; this.led.classList.toggle('on', !!t); }
  toast(t, ms = 2600) { this.toastEl.textContent = t; this.toastEl.classList.add('on'); clearTimeout(this.tt); this.tt = setTimeout(() => this.toastEl.classList.remove('on'), ms); }
  purse(credit = 0) {
    const m = store.money; this.sum.textContent = `¥${purse()}`; this.back.disabled = !credit; const row = [];
    for (const v of [...VALUES].reverse()) { const n = m[v]; const b = el('button.coin' + (v === 1000 ? '.bill' : ''), { type: 'button', 'data-v': v, disabled: !n, 'aria-label': `${s('put', { n: v })} (×${n})`, on: (e) => this.on.coin(v, e.currentTarget) }); if (v !== 1000) b.style.setProperty('--d', SIZE[v] / 26.5); const k = Math.min(n, 3); for (let i = 0; i < Math.max(1, k); i++) { const im = el('img', { src: art(v), alt: '', draggable: 'false' }); im.style.setProperty('--i', i); b.append(im); } b.append(el('i', { text: n > 1 ? `×${n}` : '' })); row.push(b); }
    this.coins.replaceChildren(...row, purse() + credit < 100 ? el('button.under', { type: 'button', on: () => this.on.under() }, el('span', { text: s('broke') }), el('b', { text: s('look') })) : '');
  }
  strip(d) { return el('div.strip.' + (d.special ? 'odd' : d.hot ? 'hot' : 'cold'), {}, el('span', { lang: 'ja', text: d.special ? '？？？' : d.hot ? 'あったか〜い' : 'つめた〜い' }), L === 'ja' || d.special ? null : el('small', { text: s(d.hot ? 'hot' : 'cold') })); }
  pic(d) { return d.id === 'custom' ? el('div.pic.lab', {}, this.flat(d)) : el('div.pic' + (/pet|bcan/.test(d.kind) ? '' : '.tin'), {}, el('img', { src: imgOf(d), alt: '', width: 132, height: 240, decoding: 'async' })); }
  flat(d) { const c = document.createElement('canvas'); c.width = 200; c.height = 286; const x = c.getContext('2d'), H = 572, k = 286 / H; x.scale(k, k); x.translate(200, 0); d.draw(x, H); return c; }
  title(d) { const ja = d.ja[0]; return [el('h2', { text: nameOf(d) }), L !== 'ja' && d.id !== 'custom' && ja !== nameOf(d) ? el('p.ja', { lang: 'ja', text: ja }) : null]; }
  idle(set) { this.card.className = 'card idle'; this.card.replaceChildren(el('div.txt', {}, el('h2', { text: s(store.free ? 'win' : 'pick') }), el('p', { text: s('pickSub') })), el('div.row', {}, el('button.btn.soft', { type: 'button', on: () => this.on.shelf() }, icon('shelf'), el('span', { text: s(set ? 'shelfA' : 'shelfB') })), el('button.btn.soft', { type: 'button', on: () => this.on.make() }, el('span', { text: s('make') })))); }
  tag(d, { credit, free, daily }) {
    const n = store.got[d.id] | 0, need = free ? 0 : Math.max(0, d.price - credit); this.card.className = 'card buy'; const go = el('button.btn.main' + (need ? '' : '.lit'), { type: 'button', on: () => need ? this.on.pay(need) : this.on.buy() }, need ? [el('span', { text: s('pay') }), el('small', { text: s('short', { n: need }) })] : el('span', { text: s(free ? 'free' : 'push') }));
    this.card.replaceChildren(this.strip(d), this.pic(d), el('div.txt', {}, this.title(d), el('p.type', { text: `${typeOf(d)}・${d.vol}` }), el('p.sub', { text: daily ? s('daily') : n ? s('drunk', { n }) : s('notyet') }), d.site ? el('p.farm', {}, el('span', { text: s('from') + ' ' }), el('a', { href: `https://${d.site}.sectools.tw/`, target: '_blank', rel: 'noopener', text: `${d.site}.sectools.tw` })) : null), el('p.price', {}, el('span', { text: '¥' }), String(free ? 0 : d.price)), go);
  }
  tell(title, sub, ...btns) { this.card.className = 'card say'; this.card.replaceChildren(el('div.txt', {}, el('h2', { text: title }), sub ? el('p', { text: sub }) : null), btns.length ? el('div.row', {}, btns) : ''); }
  btn(text, fn, cls = 'main', ic) { return el('button.btn.' + cls, { type: 'button', on: fn }, ic ? icon(ic) : null, el('span', { text })); }
  /** In your hand: what it is, then what it tasted like. */
  held(d, { step, fresh, note, main, done }) {
    this.card.className = 'card held'; const acts = [this.btn(main[0], main[1], done ? 'main' : 'main.lit')];
    this.card.replaceChildren(this.strip(d), el('div.txt', {}, this.title(d), el('p.type', { text: d.id === 'custom' ? `${d.custom.flavor || s('custom')}・${d.vol}` : `${typeOf(d)}・${d.vol}` }), note ? el('p.note', { text: note }) : el('p.sub', { text: step ? '' : s('turn') }), fresh ? el('p.stamp', { text: s('fresh') }) : null, note && d.site ? el('p.farm', {}, el('a', { href: `https://${d.site}.sectools.tw/`, target: '_blank', rel: 'noopener', text: `${s('visit')}：${d.site}.sectools.tw` })) : null), el('div.row', {}, acts, this.btn(s('gift'), () => this.on.gift(), 'soft', 'gift'), this.btn(s('photo'), () => this.on.photo(), 'soft.icon', 'photo'), done ? this.btn(s('again'), () => this.on.again(), 'text') : null)); this.card.querySelector('.icon')?.setAttribute('aria-label', s('photo'));
  }
  memo(g) { this.paper.hidden = !g; if (g) this.paper.replaceChildren(g.to ? el('p.to', { text: s('dear', { t: g.to }) }) : '', g.msg ? el('p.msg', { text: g.msg }) : '', g.from ? el('p.by', { text: s('sign', { f: g.from }) }) : ''); }
  slots(list) { this.list.replaceChildren(...list.map((d, i) => el('li', {}, el('button', { type: 'button', onfocus: () => this.on.focus(i), on: () => this.on.key(i) }, `${nameOf(d)} ¥${d.price}`)))); }
  open(cls, title, ...body) { this.dlg.className = 'sheet ' + cls; this.dlg.replaceChildren(el('header', {}, el('h2', { text: title }), el('button.chip', { type: 'button', 'aria-label': s('close'), on: () => this.dlg.close() }, icon('x'))), el('div.body', {}, body)); if (!this.dlg.open) this.dlg.showModal(); this.dlg.querySelector('.body').scrollTop = 0; }
  album() {
    const n = this.count(), left = COLLECT.length - n, cell = (d) => { const k = store.got[d.id] | 0; return el('li' + (k ? '.on' : ''), {}, el('img', { src: imgOf(d), alt: '', loading: 'lazy', width: 132, height: 240 }), el('b', { text: k || !d.secret ? nameOf(d) : '？' }), el('small', { text: k ? s('times', { n: k }) : d.secret ? '' : typeOf(d) }), k ? el('p', { text: noteOf(d) }) : null); };
    const sec = (t, l, sub) => [el('h3', { text: t }), sub ? el('p.sub', { text: sub }) : null, el('ul.shelf', {}, l.map(cell))], hid = COLLECT.filter((d) => d.secret);
    this.open('album', s('album'), el('p.lead', { text: left ? s('albumLead', { a: n, b: left }) : s('albumAll') }), store.bins ? el('p.sub', { text: s('recycled', { n: store.bins }) }) : null, sec(s('shelfA'), SHELVES[0].filter((d) => !d.special)), sec(s('shelfB'), SHELVES[1]), sec(s('albumSecret', { n: hid.length }), hid, s('albumHint')));
  }
  field(k, label, max, ph, val, area) { const i = el(area ? 'textarea' : 'input', { id: 'f-' + k, maxlength: max * 2, placeholder: ph, autocomplete: 'off', rows: area ? 2 : null, type: area ? null : 'text' }); i.value = val || ''; i.addEventListener('input', () => { const a = [...i.value]; if (a.length > max && !i.composing) i.value = a.slice(0, max).join(''); }); return [el('label', { for: 'f-' + k, text: label }), i]; }
  gift(d, make) {
    const [a, to] = this.field('to', s('gTo'), LIMIT.who, ''), [b, from] = this.field('from', s('gFrom'), LIMIT.who, '', this.me), [c, msg] = this.field('msg', s('gMsg'), LIMIT.msg, s('gMsgPh'), '', true), out = el('input.link', { readonly: true, 'aria-label': 'URL' }), upd = () => { this.me = from.value; out.value = make({ to: to.value, from: from.value, msg: msg.value }); }; for (const x of [to, from, msg]) x.addEventListener('input', upd); upd();
    const words = () => s('giftText', { d: nameOf(d) }), copy = this.btn(s('gCopy'), () => this.copy(out.value, out), navigator.share ? 'soft' : 'main'), share = navigator.share ? this.btn(s('gShare'), async () => { try { await navigator.share({ title: s('name'), text: words(), url: out.value }); } catch {} }, 'main') : null;
    this.open('gift', s('gTitle'), el('div.gd', {}, this.pic(d), el('div.f', {}, el('div.two', {}, el('div', {}, a, to), el('div', {}, b, from)), c, msg)), out, el('div.row', {}, share, copy), el('p.sub', { text: s('gPriv') }));
  }
  async copy(t, inp) { try { await navigator.clipboard.writeText(t); this.toast(s('copied')); this.dlg.querySelector('.row .btn:last-child span')?.replaceChildren(s('copied')); } catch { inp?.focus(); inp?.select(); this.toast(s('copyFail')); } }
  shot(blob, d) {
    const url = URL.createObjectURL(blob), name = `vending-machine-${d.id}.jpg`, file = new File([blob], name, { type: blob.type }), can = navigator.canShare?.({ files: [file] }), text = `${s('pText', { d: nameOf(d) })} ${location.origin}${HOME}`;
    this.open('shot', s('pTitle'), el('img.print', { src: url, alt: s('pText', { d: nameOf(d) }), width: 1080, height: 1350 }), el('div.row', {}, can ? this.btn(s('gShare'), async () => { try { await navigator.share({ files: [file], text }); } catch {} }, 'main') : null, el('a.btn.' + (can ? 'soft' : 'main'), { href: url, download: name }, el('span', { text: s('pSave') })))); this.dlg.addEventListener('close', () => setTimeout(() => URL.revokeObjectURL(url), 4000), { once: true });
  }
  /** Order form for a can with a name on it. */
  maker(v, change, done, quit) {
    this.card.className = 'card make'; const [a, nm] = this.field('n', s('mkName'), LIMIT.name, s('mkNamePh'), v.name), [b, fl] = this.field('fl', s('mkFlavor'), LIMIT.flavor, s('mkFlavorPh'), v.flavor); const fire = () => { v.name = nm.value; v.flavor = fl.value; change(v); }; nm.addEventListener('input', fire); fl.addEventListener('input', fire);
    const pick = (list, key, get) => el('div.pick', { role: 'group', 'aria-label': s(key === 'tpl' ? 'mkStyle' : 'mkTemp') }, list.map((t, i) => { const e = el('button.' + (key === 'tpl' ? 'sw' : 'tp' + i), { type: 'button', 'aria-pressed': get === i, on: (ev) => { v[key] = i; for (const x of ev.currentTarget.parentNode.children) x.setAttribute('aria-pressed', x === ev.currentTarget); change(v); } }, el('span', { text: t })); if (key === 'tpl') e.style.setProperty('--c', TEMPLATES[i].dot); return e; }));
    this.card.replaceChildren(el('h2', { text: s('make') }), a, nm, b, fl, el('span.lb', { text: s('mkStyle') }), pick(s('mkDesign'), 'tpl', v.tpl), pick([s('cold'), s('hot')], 'hot', v.hot), el('div.row', {}, this.btn(s('mkDone'), done), this.btn(s('again'), quit, 'text')));
  }
}
