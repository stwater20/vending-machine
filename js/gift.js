// A gift is a link. Everything it carries sits after the # and never reaches a server.
import { byId, TEMPLATES, custom } from './drinks.js';
export const LIMIT = { name: 10, flavor: 14, who: 16, msg: 80 };
const strip = (x, n) => [...String(x ?? '').normalize('NFC').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, ' ').replace(/\s+/g, ' ').trim()].slice(0, n).join('');
export const clean = strip;
const b64 = (s) => { let b = ''; for (const x of new TextEncoder().encode(s)) b += String.fromCharCode(x); return btoa(b).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const un = (s) => new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)));

/** [version, drink id or [template, hot, name, flavour], place, from, to, message] */
export function encode({ drink, place = 0, from = '', to = '', msg = '' }) {
  const c = drink.custom, d = c ? [c.tpl, drink.hot ? 1 : 0, strip(c.name, LIMIT.name), strip(c.flavor, LIMIT.flavor)] : drink.id;
  return b64(JSON.stringify([1, d, place, strip(from, LIMIT.who), strip(to, LIMIT.who), strip(msg, LIMIT.msg)]));
}
export function decode(hash) {
  const m = /[#&]g=([A-Za-z0-9_-]{4,1200})/.exec(hash || ''); if (!m) return null;
  try {
    const a = JSON.parse(un(m[1])); if (!Array.isArray(a) || a[0] !== 1) return null; let drink;
    if (Array.isArray(a[1])) { const [t, h, n, f] = a[1]; const name = strip(n, LIMIT.name); if (!name) return null; drink = custom(Number.isInteger(t) && t >= 0 && t < TEMPLATES.length ? t : 0, name, strip(f, LIMIT.flavor), h === 1); }
    else if (typeof a[1] === 'string' && Object.hasOwn(byId, a[1]) && !byId[a[1]].special) drink = byId[a[1]]; else return null;
    return { drink, place: Number.isInteger(a[2]) && a[2] >= 0 && a[2] < 4 ? a[2] : 0, from: strip(a[3], LIMIT.who), to: strip(a[4], LIMIT.who), msg: strip(a[5], LIMIT.msg) };
  } catch { return null; }
}
