// A gift is a link. Everything it carries sits after the # and never reaches a server.
import { TOWN } from './around.js';
export const LIMIT = { name: 10, flavor: 14, who: 16, msg: 80 };
export const strip = (x, n) => [...String(x ?? '').normalize('NFC').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, ' ').replace(/\s+/g, ' ').trim()].slice(0, n).join('');
const b64 = (s) => { let b = ''; for (const x of new TextEncoder().encode(s)) b += String.fromCharCode(x); return btoa(b).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const un = (s) => new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)));

/** [version, what it is (each machine packs its own), place, from, to, message] */
export const encode = (K, { drink, place = 0, from = '', to = '', msg = '' }) => b64(JSON.stringify([1, K.pack(drink), place, strip(from, LIMIT.who), strip(to, LIMIT.who), strip(msg, LIMIT.msg)]));
export function decode(K, hash) {
  const m = /[#&]g=([A-Za-z0-9_-]{4,1200})/.exec(hash || ''); if (!m) return null;
  try { const a = JSON.parse(un(m[1])); if (!Array.isArray(a) || a[0] !== 1) return null; const drink = K.unpack(a[1]); return drink && { drink, place: Number.isInteger(a[2]) && a[2] >= 0 && a[2] < TOWN.length ? a[2] : 0, from: strip(a[3], LIMIT.who), to: strip(a[4], LIMIT.who), msg: strip(a[5], LIMIT.msg) }; } catch { return null; }
}
