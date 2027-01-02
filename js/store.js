// What you have in your pocket and what you have tasted. Stays in this browser.
const KEY = 'corner-vending-1', fresh = () => ({ money: { 1000: 6, 500: 4, 100: 16, 50: 4, 10: 20 }, got: {}, bought: 0, dry: 0, bins: 0, muted: false, place: -1, day: '', under: 0, credit: 0, free: false, seen: {}, went: {}, owed: 0, spots: {} });
let st = fresh(); try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && typeof o === 'object') { st = { ...st, ...o, money: { ...st.money, ...o.money }, got: { ...o.got }, seen: { ...o.seen }, went: { ...o.went }, spots: { ...o.spots } }; for (const k in st.money) st.money[k] = Math.max(0, Math.min(99, st.money[k] | 0)); st.credit = Math.max(0, Math.min(2000, st.credit | 0)); st.owed = Math.max(0, Math.min(50000, st.owed | 0)); } } catch {}
export const store = st;
export function readSpots() {
  try { return JSON.parse(localStorage.getItem(KEY))?.spots || {}; }
  catch { return store.spots; }
}
// Keep coins in the saved wallet until the slot accepts them. A refresh during a
// throw or a jam then returns precisely those coins, even if another save runs.
const pending = new Set();
export function reserveCoin(value) {
  const token = { value, settle(accepted) {
    if (!pending.delete(token)) return;
    if (accepted) st.credit += value;
    else st.money[value]++;
  } };
  st.money[value]--; pending.add(token);
  return token;
}
export function save() {
  const money = { ...st.money };
  for (const t of pending) money[t.value]++;
  try { localStorage.setItem(KEY, JSON.stringify({ ...st, money })); } catch {}
}
export const purse = () => Object.entries(st.money).reduce((a, [v, n]) => a + v * n, 0);
export const VALUES = [10, 50, 100, 500, 1000];
/** Breaks an amount into as few coins as possible. */
export const coinsFor = (n) => { const out = []; for (const v of [500, 100, 50, 10]) while (n >= v) { out.push(v); n -= v; } return out; };
/** Which coins to feed in for at least n yen: close to exact, and not a fistful. Null when there is not enough. */
export function choose(n) {
  if (n <= 0 || purse() < n) return null; const V = [1000, 500, 100, 50, 10]; let best = null, low = Infinity;
  const walk = (k, rest, list) => { if (rest <= 0) { const c = -rest + list.length * 1.5 + Math.max(0, list.length - 6) * 40; if (c < low) { low = c; best = list; } return; } if (k === 5) return; const v = V[k], most = Math.min(st.money[v], Math.ceil(rest / v)); for (let i = most; i >= 0; i--) walk(k + 1, rest - i * v, [...list, ...Array(i).fill(v)]); };
  walk(0, n, []); return best;
}
export function today() { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; }
export const seedOf = (str) => { let h = 2166136261; for (const ch of str) h = Math.imul(h ^ ch.codePointAt(0), 16777619); return h >>> 0; };
