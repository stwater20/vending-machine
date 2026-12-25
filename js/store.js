// What you have in your pocket and what you have tasted. Stays in this browser.
const KEY = 'corner-vending-1', fresh = () => ({ money: { 1000: 1, 500: 1, 100: 4, 50: 2, 10: 6 }, got: {}, bought: 0, dry: 0, bins: 0, muted: false, place: -1, day: '', under: 0, credit: 0, free: false });
let st = fresh(); try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && typeof o === 'object') { st = { ...st, ...o, money: { ...st.money, ...o.money }, got: { ...o.got } }; for (const k in st.money) st.money[k] = Math.max(0, Math.min(99, st.money[k] | 0)); st.credit = Math.max(0, Math.min(2000, st.credit | 0)); } } catch {}
export const store = st;
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {} };
export const purse = () => Object.entries(st.money).reduce((a, [v, n]) => a + v * n, 0);
export const VALUES = [10, 50, 100, 500, 1000];
/** Breaks an amount into as few coins as possible. */
export const coinsFor = (n) => { const out = []; for (const v of [500, 100, 50, 10]) while (n >= v) { out.push(v); n -= v; } return out; };
/** Which coins to feed in for at least n yen, or null when there is not enough. */
export function choose(n) {
  if (purse() < n) return null; const have = { ...st.money }, out = []; for (const v of [500, 100, 50, 10]) while (n >= v && have[v] > 0) { out.push(v); have[v]--; n -= v; }
  if (n > 0) { const v = VALUES.find((x) => x >= n && have[x] > 0); if (v) { out.push(v); n -= v; } else { const all = VALUES.slice().reverse(); for (const x of all) while (n > 0 && have[x] > 0) { out.push(x); have[x]--; n -= x; } } }
  return n <= 0 ? out : null;
}
export function today() { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; }
export const seedOf = (str) => { let h = 2166136261; for (const ch of str) h = Math.imul(h ^ ch.codePointAt(0), 16777619); return h >>> 0; };
