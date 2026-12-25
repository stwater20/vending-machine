// The picture people post: the can in your hand, the machine behind it, a price tag underneath.
import { fontOf } from './label.js';
import { L, s } from './i18n.js';
import { PLACES } from './places.js';
const UIF = L === 'ja' ? '"Zen Kaku Gothic New", "Hiragino Sans", "Noto Sans JP", sans-serif' : L === 'zh' ? '"Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif' : '"Zen Kaku Gothic New", "Noto Sans TC", "Helvetica Neue", sans-serif';
const f = (z, w = 900) => `${w} ${z}px ${UIF}`;
function wrap(c, t, w, max) { const out = []; let l = ''; const bits = /[a-z]/i.test(t) && L === 'en' ? t.split(/(\s+)/) : [...t]; for (const b of bits) { if (c.measureText(l + b).width > w && l.trim()) { out.push(l.trim()); l = b.trimStart(); } else l += b; } if (l.trim()) out.push(l.trim()); if (out.length > max) { out.length = max; out[max - 1] = out[max - 1].replace(/.{1,2}$/, '…'); } const NO = /^[。、，．！？」』）・ー]/; for (let i = 1; i < out.length; i++) while (NO.test(out[i]) && out[i - 1].length > 1) { out[i - 1] += out[i][0]; out[i] = out[i].slice(1); } return out.filter(Boolean); }
/** Draws the tag over a 1080×1350 render and hands the canvas back. */
export function postcard(cv, d, place, gift) {
  const c = cv.getContext('2d'), W = cv.width, H = cv.height, x = 64, w = W - 128, y = H - 372, h = 308; c.textBaseline = 'alphabetic'; c.fillStyle = 'rgba(10,8,6,.28)'; c.fillRect(x + 10, y + 12, w, h); c.fillStyle = '#fbf6e9'; c.fillRect(x, y, w, h); const col = d.hot ? '#d8391c' : '#1a6fc4'; c.fillStyle = col; c.fillRect(x, y, w, 58); c.fillStyle = '#fff'; c.font = fontOf('dela', 32); c.textAlign = 'left'; c.fillText(d.hot ? 'あったか〜い' : 'つめた〜い', x + 28, y + 41); c.font = f(26, 700); c.textAlign = 'right'; c.fillText(`${s('places')[place]}・${s('scenes')[place]}`, x + w - 28, y + 39);
  c.textAlign = 'left'; c.fillStyle = '#16171a'; const nm = d[L][0]; let z = 74; c.font = f(z); const room = w - 56 - 210; while (c.measureText(nm).width > room && z > 40) c.font = f(z -= 2); c.fillText(nm, x + 28, y + 142); c.textAlign = 'right'; c.fillStyle = '#d8391c'; c.font = fontOf('anton', 84); c.fillText(d.id === 'custom' ? '特注' : `¥${d.price}`, x + w - 28, y + 148);
  c.textAlign = 'left'; c.fillStyle = '#3c3a35'; c.font = f(32, 500); const note = d.id === 'custom' ? d.custom.flavor : gift?.msg || d[L][2]; wrap(c, note, w - 56, 2).forEach((l, i) => c.fillText(l, x + 28, y + 200 + i * 44)); c.fillStyle = '#8a8478'; c.font = f(24, 700); c.fillText(`${s('name')}　vending-machine.sectools.tw`, x + 28, y + h - 18); return cv;
}
