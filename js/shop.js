// The café and florist share a six-window case. Each shop sets its own display pose.
import { glow, std, dispose as scrap, ease } from './gfx.js';
import { fontOf } from './label.js';
import { Cabinet, FONTS_USED } from './machine.js';
import { s } from './i18n.js';

export function letter(c, text, x, y, size, color, width, font = 'dela') {
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = color;
  c.font = fontOf(font, size); c.fillText(text, x, y, width);
}
class Shop extends Cabinet {
  shots = { hero: (phone) => ({ c: [phone ? 10 : 6, 109, 0], w: phone ? 156 : 148, h: 235, fov: 32, az: phone ? .07 : .14, y: 115 }) };
  light(o) { super.light({ ...o, back: o.back * .76, rail: o.rail * .8 }); }
}

export function shop({ id, items, make, dim, cabinet, words, glyphs, ...game }) {
  const { paint, trim } = cabinet, names = items.map(d => d.ja[0]).join('');
  const shelves = [items];
  const options = {
    cols: 3, rows: 2, shelves, scrap, btn: 16, flap: -1.35, iz: -9,
    item: (d, opt) => make(d, { ...opt, shelf: true }),
    rail(c, x, w, d) {
      const ink = d.accent || d.ribbon;
      c.fillStyle = ink; c.fillRect(x, 0, w, 243);
      c.fillStyle = trim; c.fillRect(x + 5, 6, w - 10, 231);
      letter(c, d.ja[0], x + w * .35, 81, 80, paint, w * .6);
      letter(c, '¥' + d.price, x + w * .82, 81, 92, ink, w * .26, 'kaku');
    },
    back(c, w, h) {
      for (let i = 0; i < 6; i++) {
        const x = i % 3 * w / 3, y = Math.floor(i / 3) * h / 2;
        const wash = c.createLinearGradient(0, y, 0, y + h / 2);
        wash.addColorStop(0, trim); wash.addColorStop(.65, items[i].paper || '#ffe4ad'); wash.addColorStop(1, paint);
        c.fillStyle = wash; c.fillRect(x, y, w / 3 + 1, h / 2 + 1);
        c.fillStyle = paint; c.fillRect(x - 3, y, 6, h / 2);
        c.strokeStyle = '#fff9'; c.lineWidth = 6; c.beginPath();
        c.roundRect(x + 20, y + 26, w / 3 - 40, h / 2 - 52, [144,144,0,0]); c.stroke();
      }
    },
    ...cabinet,
  };
  return {
    id, shelves, all: items, collect: items, dim: () => dim, make, scrap, words,
    fonts: { ...FONTS_USED, dela: FONTS_USED.dela + names + glyphs, kaku: FONTS_USED.kaku + glyphs },
    rig: (r, q) => new Shop(r, q, options), tagged: n => n % items.length,
    fate: d => d, album: () => [[s('catalogue'), items]],
    pack: d => d.id, unpack: id => items.find(d => d.id === id) || null,
    tips: { ad: 'tAd' },
    poke(X, h) { if (h.t !== 'ad') return false; X.snd.ui(); X.ui.toast(s('tAd')); return true; },
    done: { t: 'again', async run(h, { V, snd }) {
      snd.paper(.4); await V.tween(.45, e => { h.lift.y = -22 * e; h.lean = -.18 * e; }, ease.in);
    } },
    ...game,
  };
}

// Brass beading and warm bulbs around the shop window.
export function lights(k, y, width, n) {
  const brass = std('#daa455', .32, .56), bulb = glow('#fff2ad', 2.5);
  for (let i = 0; i < n; i++) {
    const x = width * (i / (n - 1) - .5);
    k.cyl(brass, 1.25, 1.5, .8, x, y, .65, Math.PI / 2);
    k.ball(bulb, .98, x, y, 1.1, 1, 10);
  }
}
