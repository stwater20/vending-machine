// The second shelf: 24 drinks, each grown on another SecTools.tw site.
import { TAU, t, vt, fill, grad, metal, circ, elli, rect, poly, rnd, seal, back, fillWave } from './label.js';

const line = (c, pts, col, w, close) => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); if (close) c.closePath(); c.strokeStyle = col; c.lineWidth = w; c.lineJoin = c.lineCap = 'round'; c.stroke(); };

export const SITES = [
  // ── top shelf
  { id: 'cheek', kind: 'pet', price: 160, vol: '頰袋ふたつ分', site: 'hamster', liquid: '#f3ead8', cap: '#e8932f', raw: 'ひまわりの種、牛乳、あとで食べる分',
    zh: ['頰囊牛奶', '葵花籽牛奶', '先塞著，晚點再喝。'], ja: ['ほおぶくろミルク', 'ひまわりの種ミルク', 'いったん詰めて、あとで飲む。'], en: ['Cheek Pouch Milk', 'Sunflower seed milk', 'Stuff it in now. Drink it later.'],
    draw(c, H) {
      fill(c, '#ffe3b0', H); for (const ox of [-512, 0, 512]) { c.save(); c.translate(ox, H * .5); for (const s of [-1, 1]) { elli(c, s * 116, -130, 40, 44, s * .4, '#e5a24e'); elli(c, s * 116, -126, 22, 27, s * .4, '#f7bfae'); } elli(c, 0, 0, 176, 150, 0, '#e9ac5a'); elli(c, 0, 66, 226, 118, 0, '#fff4df'); elli(c, 0, -60, 40, 100, 0, '#fff4df'); for (const s of [-1, 1]) { circ(c, s * 74, -26, 21, '#1f1410'); circ(c, s * 67, -34, 7, '#fff'); elli(c, s * 128, 44, 34, 20, 0, '#ffc4ae'); } elli(c, 0, 6, 13, 9, 0, '#e98a83'); line(c, [[-20, 30], [0, 18], [20, 30]], '#8a5a2c', 5); c.restore(); }
      const seed = (x, y, a) => { c.save(); c.translate(x, y); c.rotate(a); elli(c, 0, 0, 11, 23, 0, '#2d2622'); for (const k of [-5, 0, 5]) rect(c, k - 1.2, -16, 2.4, 32, '#efe6d5', 1); c.restore(); }; for (const [x, y, a] of [[-250, .2, .4], [-262, .8, -.5], [258, .16, -.3], [250, .84, .6], [-330, .5, .1], [330, .5, -.2]]) seed(x, H * y, a);
      t(c, 'ほおぶくろ', 0, H * .72, 68, 'moch', '#7a3d10', { mw: 330 }); t(c, 'ミルク', 0, H * .89, 50, 'moch', '#c4561c'); back(c, H, this, '#5b3414', '#fff4df');
    } },
  { id: 'packet', kind: 'pet', price: 120, vol: '1500バイト', site: 'packet', liquid: '#d6ecf4', cap: '#0b63ce', clear: 1, raw: '水、ヘッダ20バイト、チェックサム',
    zh: ['TTL 64', '封包水', '中途掉了三滴，沒有重傳。'], ja: ['TTL 64', 'パケット水', '途中で三滴ロスト。再送なし。'], en: ['TTL 64', 'Packet water', 'Three drops lost in transit. No retransmission.'],
    draw(c, H) {
      fill(c, '#eaf4fb', H); const N = [[-460, .3], [-330, .74], [-190, .24], [190, .24], [330, .7], [460, .3]]; line(c, N.map(([x, y]) => [x, H * y]), '#0b63ce', 7); for (const [x, y] of N) { circ(c, x, H * y, 21, '#eaf4fb', '#0b63ce', 8); } rect(c, -160, H * .1, 320, H * .8, '#0b63ce', 14); rect(c, -146, H * .1 + 14, 292, H * .8 - 28, '#eaf4fb', 6); poly(c, [[-146, H * .1 + 14], [146, H * .1 + 14], [0, H * .36]], '#cfe3f5'); line(c, [[-146, H * .1 + 14], [0, H * .36], [146, H * .1 + 14]], '#0b63ce', 5);
      t(c, 'TTL', -78, H * .57, 74, 'anton', '#0b63ce'); t(c, '64', 58, H * .56, 128, 'anton', '#ff5a1f'); t(c, '10.0.0.1 → のど', 0, H * .8, 27, 'dot', '#0b3c7a'); back(c, H, this, '#0b3c7a', '#eaf4fb');
    } },
  { id: 'dusk', kind: 'pet', price: 160, vol: '89.1MHz', site: 'city-soundscape', liquid: '#a3562a', cap: '#2b2350', raw: '紅茶、雨の音ふた匙、波の音ひと匙',
    zh: ['暮聲', '晚霞紅茶', '雨聲兩匙，海浪一匙。'], ja: ['暮声', '夕暮れ紅茶', '雨の音ふた匙、波の音ひと匙。'], en: ['Dusk FM', 'Twilight tea', 'Two spoons of rain, one of waves.'],
    draw(c, H) {
      fill(c, grad(c, H, [0, '#2b2350'], [.45, '#8a3f6c'], [.72, '#ef7d55'], [1, '#ffc46b']), H); for (let i = 0; i < 65; i++) { const x = -512 + i * 16, k = i % 5 === 0; rect(c, x - 1.5, H * .74, 3, k ? 40 : 22, 'rgba(255,240,215,.9)'); if (k && i % 10 === 0) t(c, String(76 + i / 5 * 1.5 | 0), x, H * .92, 20, 'dot', '#fff0d7'); } rect(c, 60, H * .66, 6, H * .24, '#ff3d2e'); circ(c, 63, H * .66, 10, '#ff3d2e');
      for (let i = 0; i < 40; i++) { const x = -500 + i * 25.6, h = 10 + Math.abs(Math.sin(i * .9) * Math.sin(i * .23 + 1)) * 80; rect(c, x, H * .4 - h / 2, 9, h, 'rgba(255,220,190,.2)', 4); } t(c, '暮', -84, H * .36, 176, 'shippo', '#fff3df'); t(c, '声', 88, H * .4, 150, 'shippo', '#fff3df'); t(c, 'DUSK FM', 0, H * .1, 26, 'dot', '#ffc46b', { ls: 8 }); back(c, H, this, '#fff3df', 'rgba(43,35,80,.86)');
    } },
  { id: 'icemilk', kind: 'pet', price: 160, vol: '大杯', site: 'breakfast', liquid: '#c89a6e', cap: '#e83b4e', raw: '紅茶、奶精、阿姨的記憶力',
    zh: ['大冰奶', '早餐店奶茶', '喝完請預留十分鐘。'], ja: ['大冰奶', '台湾の朝ごはん屋ミルクティー', '飲んだら、十分ほど予定を空けること。'], en: ['Large Iced Milk Tea', 'Taiwanese breakfast-shop style', 'Keep the next ten minutes free.'],
    draw(c, H) {
      fill(c, '#fff6e2', H); for (let i = 0; i < 16; i++) { rect(c, -512 + i * 64, 0, 64, H * .24, i % 2 ? '#fff' : '#e83b4e'); c.beginPath(); c.arc(-480 + i * 64, H * .24, 32, 0, Math.PI); c.fillStyle = i % 2 ? '#fff' : '#e83b4e'; c.fill(); } rect(c, -512, H * .9, 1024, H, '#1f8a5b');
      t(c, '大', -122, H * .56, 150, 'tc', '#e83b4e'); t(c, '冰', 0, H * .59, 128, 'tc', '#1b6fb8'); t(c, '奶', 118, H * .56, 142, 'tc', '#e83b4e'); t(c, '帥哥美女，老樣子？', 0, H * .82, 32, 'tc', '#5a3418', { mw: 340 }); for (const s of [-1, 1]) { rect(c, s * 246 - 34, H * .42, 68, 118, '#d9b48c', 10); rect(c, s * 246 - 40, H * .4, 80, 14, '#fff', 6); rect(c, s * 246 + 4, H * .3, 9, 60, '#e83b4e', 4); } back(c, H, this, '#5a3418', '#fff6e2');
    } },
  { id: 'umi', kind: 'pet', price: 160, vol: '水槽1/40000', site: 'aquarium', liquid: '#4fc3cf', cap: '#ff7a2f', raw: '海、塩、おさかなの許可',
    zh: ['海水（不能喝）', '海水', '真的不能喝。魚在用。'], ja: ['海水（飲めません）', '海水', '本当に飲めません。魚が使っています。'], en: ['Seawater (Do Not Drink)', 'Seawater', 'Really. The fish are using it.'],
    draw(c, H) {
      fill(c, grad(c, H, [0, '#7fe0e0'], [.5, '#22a7bd'], [1, '#0c5f86']), H); c.save(); c.globalAlpha = .22; for (let i = 0; i < 9; i++) poly(c, [[-500 + i * 130, 0], [-450 + i * 130, 0], [-560 + i * 130, H], [-680 + i * 130, H]], '#fff'); c.restore();
      const clown = (x, y, s, f) => { c.save(); c.translate(x, y); c.scale(s * f, s); poly(c, [[-62, 0], [-108, -36], [-100, 0], [-108, 36]], '#ff7a2f'); elli(c, 0, 0, 74, 44, 0, '#ff7a2f'); c.save(); c.beginPath(); c.ellipse(0, 0, 74, 44, 0, 0, TAU); c.clip(); for (const q of [-48, -4, 34]) { rect(c, q - 12, -60, 24, 120, '#1b1b1f'); rect(c, q - 8, -60, 16, 120, '#fff'); } c.restore(); poly(c, [[-20, -38], [16, -66], [30, -36]], '#ff7a2f'); circ(c, 54, -8, 8, '#1b1b1f'); circ(c, 56, -10, 3, '#fff'); c.restore(); };
      for (const [x, h, k] of [[-300, 150, 0], [-276, 110, 1], [290, 170, 2], [318, 120, 0], [-150, 70, 1], [166, 60, 2]]) { c.strokeStyle = ['#1f8f5f', '#37b36f', '#157a54'][k]; c.lineWidth = 15; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, H + 8); c.bezierCurveTo(x - 34, H - h * .4, x + 34, H - h * .7, x, H - h); c.stroke(); } clown(108, H * .2, .74, -1); clown(-214, H * .34, .5, 1);
      t(c, '海水', -34, H * .44, 148, 'dela', '#fff', { mw: 300 }); rect(c, -150, H * .67, 300, 62, '#ffdf2e', 8); t(c, '飲めません', 0, H * .742, 46, 'dela', '#1b1b1f', { mw: 280 }); back(c, H, this, '#083f5c', '#dff6f6');
    } },
  { id: 'meter', kind: 'pet', price: 85, vol: '1.25km', site: 'taxi', liquid: '#f4cf3a', cap: '#1a1a1c', raw: '走行距離、待ち時間、深夜割増',
    zh: ['夜間加成', '計程車檸檬茶', '每喝一口，跳五塊。'], ja: ['深夜割増', 'タクシーレモンティー', 'ひとくちごとに、メーターが上がる。'], en: ['Night Surcharge', 'Taxi lemon tea', 'The meter ticks with every sip.'],
    draw(c, H) {
      fill(c, '#ffc71f', H); for (let y = 0; y < 2; y++) for (let i = 0; i < 32; i++) if ((i + y) % 2) { rect(c, -512 + i * 32, y * 26, 32, 26, '#1a1a1c'); rect(c, -512 + i * 32, H - 52 + y * 26, 32, 26, '#1a1a1c'); }
      rect(c, -178, H * .2, 356, H * .3, '#1a1a1c', 14); t(c, '00085', 0, H * .355, 118, 'dot', '#ff3b24', { mw: 320 }); t(c, '深夜', -98, H * .66, 98, 'kaku', '#1a1a1c', { mw: 190 }); t(c, '割増', 98, H * .66, 98, 'kaku', '#1a1a1c', { mw: 190 }); t(c, 'TAXI 23:00-06:00', 0, H * .82, 27, 'anton', '#1a1a1c', { ls: 4 }); back(c, H, this, '#1a1a1c', '#ffe28a');
    } },
  { id: 'truck', kind: 'pet', price: 160, vol: '専用袋5L', site: 'tpe-trash-countdown', liquid: '#cfe7a0', cap: '#f2b705', raw: '電解質、少女の祈り、サンダル',
    zh: ['垃圾車來了', '衝刺運動飲料', '聽到音樂，用跑的。'], ja: ['ごみ収集車が来た', 'ダッシュ用スポーツドリンク', '音楽が聞こえたら、走る。'], en: ['The Garbage Truck Is Here', 'Sprint drink', 'When you hear the music, run.'],
    draw(c, H) {
      fill(c, '#7fd0c4', H); rect(c, -512, H * .8, 1024, H, '#4b5157'); for (let i = 0; i < 12; i++) rect(c, -500 + i * 88, H * .895, 46, 7, '#f6f1e2'); c.save(); c.translate(92, H * .58); rect(c, -56, -104, 170, 156, '#f2b705', 12); rect(c, 60, -104, 54, 156, '#d79b00', 10); rect(c, -132, -58, 80, 110, '#fff6df', 12); rect(c, -122, -46, 44, 44, '#2c4a55', 6); for (const x of [-92, 62]) { circ(c, x, 58, 27, '#1d1f22'); circ(c, x, 58, 11, '#b9bfc4'); } rect(c, -44, -132, 60, 24, '#fff6df', 4); c.restore();
      const n = (x, y, s) => { circ(c, x, y, 11 * s, '#1d1f22'); rect(c, x + 7 * s, y - 50 * s, 5 * s, 50 * s, '#1d1f22'); poly(c, [[x + 7 * s, y - 50 * s], [x + 32 * s, y - 38 * s], [x + 32 * s, y - 24 * s], [x + 7 * s, y - 34 * s]], '#1d1f22'); }; n(-70, H * .2, 1); n(-22, H * .13, .8); n(212, H * .2, .9); n(250, H * .13, .7);
      t(c, '垃圾車', -78, H * .36, 78, 'tc', '#c23b2e', { mw: 210, st: '#fff6df', lw: 14 }); t(c, '來了！', -108, H * .56, 66, 'tc', '#1d1f22', { mw: 180, st: '#fff6df', lw: 14 }); back(c, H, this, '#1d1f22', '#e6f7f3');
    } },
  { id: 'eve', kind: 'pet', price: 160, vol: '三日と半分', site: 'taiwan-holiday-countdown', liquid: '#ef8fa6', cap: '#ffffff', raw: 'もも、有給申請、期待',
    zh: ['連假前一晚', '白桃茶', '最好喝的時間是今天晚上。'], ja: ['連休前夜', '白桃ティー', 'いちばんおいしいのは、今夜。'], en: ['Night Before the Holidays', 'White peach tea', 'Best consumed tonight. By Sunday it’s flat.'],
    draw(c, H) {
      fill(c, '#ffd9d3', H); for (let d = 0; d < 32; d++) { const x = -512 + (d % 16) * 64, y = d < 16 ? .08 : .8; rect(c, x + 5, H * y, 54, H * .13, d % 7 > 4 ? '#e8455a' : '#fff', 6); } rect(c, -132, H * .1, 264, H * .82, '#fff', 14); rect(c, -132, H * .1, 264, H * .17, '#e8455a', 14); rect(c, -132, H * .2, 264, H * .07, '#e8455a'); for (const s of [-1, 1]) { circ(c, s * 70, H * .1, 14, '#ffd9d3'); rect(c, s * 70 - 6, H * .02, 12, 44, '#9aa0a8', 6); }
      t(c, 'あした', 0, H * .19, 40, 'maru', '#fff', { ls: 6 }); t(c, '連休', 0, H * .47, 118, 'maru', '#e8455a', { mw: 240 }); t(c, '前夜', 0, H * .73, 96, 'maru', '#3b2c3a', { mw: 230 }); for (const [x, y, q] of [[-210, .5, 46], [214, .52, 52]]) { const g = c.createRadialGradient(x - 14, H * y - 16, 4, x, H * y, q); g.addColorStop(0, '#fff0e4'); g.addColorStop(1, '#f58c9a'); circ(c, x, H * y, q, g); elli(c, x + 20, H * y - q, 24, 10, -.5, '#6fa85a'); } back(c, H, this, '#7a2436', '#fff');
    } },

  // ── middle shelf
  { id: 'typhoon', kind: 'can', price: 140, vol: '7級風', site: 'typhoon', metal: .25, fizz: 1, raw: '低気圧、炭酸、祈り',
    zh: ['颱風假', '暴風蘇打', '風速不夠，明天照常上班。'], ja: ['台風休み', '暴風ソーダ', '風速が足りず、明日は通常出勤。'], en: ['Typhoon Day', 'Storm soda', 'Not windy enough. Work as usual tomorrow.'],
    draw(c, H) {
      fill(c, '#0d4a6b', H); for (const ox of [-512, 0, 512]) { c.save(); c.translate(ox, H * .4); for (let a = 0; a < 3; a++) { c.rotate(TAU / 3); for (let k = 0; k < 5; k++) { c.beginPath(); for (let i = 0; i <= 60; i++) { const q = 30 + i * 4.2, g = i * .075 + k * .11; const x = Math.cos(g) * q, y = Math.sin(g) * q * .84; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.strokeStyle = ['#ffffff', '#cfeaf2', '#8cc8da', '#4f9dba', '#2b7698'][k]; c.lineWidth = 17 - k * 2; c.lineCap = 'round'; c.stroke(); } } circ(c, 0, 0, 30, '#0d4a6b'); c.restore(); }
      rect(c, -176, H * .66, 352, H * .25, '#ffdf2e', 10); t(c, '颱風假', 0, H * .762, 104, 'tc', '#d42a1f', { mw: 326 }); t(c, '全台照常上班上課', 0, H * .872, 27, 'tc', '#1b1b1f', { mw: 320 }); back(c, H, this, '#0d4a6b', '#e2f2f6');
    } },
  { id: 'coaster', kind: 'can', price: 140, vol: '一千株', site: 'stockcoaster', metal: .3, fizz: 1, raw: 'りんご、炭酸、損切りできない心',
    zh: ['暴漲暴跌汽水', '蘋果汽水', '往上是氣泡，往下是胃。'], ja: ['乱高下サイダー', 'りんごサイダー', '上がるのは泡。下がるのは胃。'], en: ['Volatility Cider', 'Apple soda', 'Up is bubbles. Down is your stomach.'],
    draw(c, H) {
      fill(c, '#10141f', H); c.strokeStyle = '#222a3c'; c.lineWidth = 2; for (let i = 0; i <= 16; i++) { c.beginPath(); c.moveTo(-512 + i * 64, 0); c.lineTo(-512 + i * 64, H); c.stroke(); } for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(-512, i * 64); c.lineTo(512, i * 64); c.stroke(); }
      const f = (x) => H * .4 - Math.sin((x + 512) / 1024 * TAU * 2) * 96 - Math.sin((x + 512) / 1024 * TAU * 5) * 34; for (let i = 0; i < 40; i++) { const x = -500 + i * 25.6, a = f(x - 12), b = f(x + 12), up = b < a; rect(c, x - 1.5, Math.min(a, b) - 24, 3, Math.abs(a - b) + 48, up ? '#ff4136' : '#1fbf75'); rect(c, x - 8, Math.min(a, b), 16, Math.max(5, Math.abs(a - b)), up ? '#ff4136' : '#1fbf75'); line(c, [[x, f(x) + 30], [x, H * .66]], '#39435c', 2); }
      const p = []; for (let x = -512; x <= 512; x += 8) p.push([x, f(x) - 44]); line(c, p, '#ffd23f', 8); for (let i = 0; i < 3; i++) { const x = -52 + i * 46, y = f(x) - 64, a = Math.atan2(f(x + 6) - f(x - 6), 12); c.save(); c.translate(x, y); c.rotate(a); rect(c, -20, -16, 40, 28, ['#ff4136', '#fff', '#ff4136'][i], 8); circ(c, 0, -24, 9, '#ffd9b0'); c.restore(); }
      t(c, '乱高下', 0, H * .76, 118, 'rock', '#fff', { mw: 380 }); t(c, 'サイダー', 0, H * .92, 56, 'rock', '#ffd23f', { mw: 300 }); back(c, H, this, '#c9d2e6', '#1a2132');
    } },
  { id: 'button', kind: 'can', price: 140, vol: '1回', site: 'button', metal: .2, raw: 'さくらんぼ、好奇心',
    zh: ['沒用按鈕', '櫻桃汽水', '按了。沒事。又按了。'], ja: ['役に立たないボタン', 'さくらんぼソーダ', '押した。何もない。もう一回押した。'], en: ['Useless Button', 'Cherry soda', 'Pressed it. Nothing. Pressed it again.'],
    draw(c, H) {
      fill(c, '#f1eee7', H); for (const y of [0, H - 34]) for (let i = 0; i < 34; i++) poly(c, [[-540 + i * 34, y + 34], [-523 + i * 34, y + 34], [-498 + i * 34, y], [-515 + i * 34, y]], '#1b1b1f'); elli(c, 0, H * .48, 176, 128, 0, '#b9b4a8'); elli(c, 0, H * .46, 170, 122, 0, '#d9d4c8'); elli(c, 0, H * .46, 136, 96, 0, '#8f130f'); const g = c.createRadialGradient(-40, H * .3, 10, 0, H * .4, 150); g.addColorStop(0, '#ff8478'); g.addColorStop(.5, '#e5271c'); g.addColorStop(1, '#b3150e'); elli(c, 0, H * .41, 134, 92, 0, g); elli(c, -44, H * .33, 44, 16, -.3, 'rgba(255,255,255,.55)');
      t(c, '押しても', 0, H * .135, 44, 'dela', '#1b1b1f', { mw: 260 }); t(c, '何も起きません', 0, H * .8, 62, 'dela', '#1b1b1f', { mw: 350 }); back(c, H, this, '#1b1b1f', '#fff');
    } },
  { id: 'aircon', kind: 'can', price: 140, vol: '1.1冷凍トン', site: 'aircon', metal: .35, fizz: 1, raw: 'ミント、炭酸、電気代',
    zh: ['26 度', '薄荷蘇打', '媽媽說不准再低了。'], ja: ['26度', 'ミントソーダ', 'これ以上は、母が許さない。'], en: ['26 Degrees', 'Mint soda', 'Mum says it doesn’t go any lower.'],
    draw(c, H) {
      fill(c, grad(c, H, [0, '#f4fdfb'], [1, '#9be3d6']), H); c.strokeStyle = 'rgba(25,150,140,.45)'; c.lineCap = 'round'; for (let i = 0; i < 9; i++) { c.lineWidth = 9; const y = H * (.3 + i * .08); c.beginPath(); for (let x = -512; x <= 512; x += 10) { const v = y + Math.sin(x / 1024 * TAU * 4 + i * .5) * 14; x === -512 ? c.moveTo(x, v) : c.lineTo(x, v); } c.stroke(); } rect(c, -512, 0, 1024, H * .17, '#fff'); rect(c, -512, H * .165, 1024, 7, '#c8d6d4'); for (let i = 0; i < 4; i++) rect(c, -512, H * .03 + i * 17, 1024, 4, '#dfe8e6');
      rect(c, -164, H * .28, 328, H * .46, '#0f3b3a', 24); t(c, '26', -26, H * .505, 236, 'dot', '#8dffe9', { mw: 230 }); t(c, '℃', 122, H * .4, 62, 'dot', '#8dffe9'); t(c, 'つよめ・自動・おやすみ', 0, H * .82, 28, 'maru', '#0f3b3a', { mw: 320 }); t(c, '冷房', 0, H * .92, 40, 'maru', '#0b8c80', { ls: 22 }); back(c, H, this, '#0f3b3a', '#fff');
    } },
  { id: 'pass', kind: 'can', price: 140, vol: '8文字以上', site: 'password', metal: .3, raw: '大文字、小文字、数字、記号、涙',
    zh: ['P@ssw0rd', '青蘋果汽水', '強度：弱。口感：強。'], ja: ['P@ssw0rd', '青りんごソーダ', '強度：弱。のどごし：強。'], en: ['P@ssw0rd', 'Green apple soda', 'Strength: weak. Flavour: strong.'],
    draw(c, H) {
      fill(c, '#07140d', H); const r = rnd(42), ch = '01アカサタナ#$%&*+?<>'; for (let x = 0; x < 32; x++) { const n = 4 + r() * 14 | 0; for (let y = 0; y < 18; y++) { const k = ch[r() * ch.length | 0]; if (Math.abs(x * 32 - 496) < 200 && y > 4 && y < 14) continue; t(c, k, -496 + x * 32, 16 + y * 33, 25, 'dot', y === n ? '#d9ffe6' : y < n ? `rgba(45,220,110,${.12 + .5 * y / n})` : 'rgba(45,220,110,.07)'); } }
      rect(c, -200, H * .3, 400, 104, '#0c2417', 14); c.strokeStyle = '#2ddc6e'; c.lineWidth = 5; c.beginPath(); c.roundRect(-200, H * .3, 400, 104, 14); c.stroke(); t(c, 'P@ssw0rd', 0, H * .392, 74, 'dot', '#d9ffe6', { mw: 370 }); for (let i = 0; i < 5; i++) rect(c, -200 + i * 82, H * .54, 72, 20, i ? '#1d3a2a' : '#ff4a36', 6); t(c, '強度', -110, H * .7, 62, 'kaku', '#d9ffe6', { mw: 130 }); t(c, '弱', 92, H * .7, 136, 'kaku', '#ff4a36'); back(c, H, this, '#2ddc6e', '#07140d');
    } },
  { id: 'twin', kind: 'can', price: 140, vol: '350ml / 350ml', site: 'parallel', metal: .2, raw: 'ぶどう／レモン（どちらかは選べません）',
    zh: ['另一個我', '平行汽水', '另一個我選了茶。'], ja: ['もう一人のわたし', 'パラレルソーダ', 'もう一人のわたしは、お茶を選んだ。'], en: ['The Other Me', 'Parallel soda', 'The other me picked tea.'],
    draw(c, H) {
      fill(c, '#ff8f5a', H); rect(c, 0, -2, 514, H + 4, '#24407e'); const half = (col, bg, x0, sun) => { c.save(); c.beginPath(); c.rect(x0, 0, 512, H); c.clip(); if (sun) { circ(c, 0, H * .4, 150, col); } else { circ(c, 0, H * .4, 150, col); circ(c, 54, H * .35, 138, bg); circ(c, 0, H * .4, 150, null, col, 6); } c.restore(); }; half('#ffe9a8', '#ff8f5a', -512, 1); half('#dfe8ff', '#24407e', 0, 0); rect(c, -4, 0, 8, H, '#fffaf0');
      const man = (s, k) => { c.save(); c.translate(s * 84, H * .47); circ(c, 0, -44, 19, k); rect(c, -17, -22, 34, 62, k, 12); rect(c, -15, 34, 12, 50, k, 5); rect(c, 3, 34, 12, 50, k, 5); c.restore(); }; man(-1, '#8a2f16'); man(1, '#dfe8ff'); vt(c, 'わたし', -178, H * .64, 0, 'kais', '#fff'); t(c, 'わたし', -104, H * .76, 58, 'kais', '#8a2f16', { mw: 180 }); t(c, 'わたし', 104, H * .76, 58, 'kais', '#dfe8ff', { mw: 180 }); t(c, 'もう一人の', 0, H * .9, 0, 'kais', '#fff'); t(c, 'A', -104, H * .89, 32, 'shippo', '#8a2f16'); t(c, 'B', 104, H * .89, 32, 'shippo', '#dfe8ff'); back(c, H, this, '#24407e', '#fffaf0');
    } },
  { id: 'rev2', kind: 'short', price: 140, vol: '修正版4', site: 'still-under-review', metal: .15, rough: .5, raw: 'コーヒー、追加実験、皮肉',
    zh: ['審稿人二號', '黑咖啡', '苦。建議再煮兩年。'], ja: ['査読者2', 'ブラックコーヒー', '苦い。あと二年、煮詰めることを推奨。'], en: ['Reviewer 2', 'Black coffee', 'Bitter. Recommends two more years of brewing.'],
    draw(c, H) {
      fill(c, '#fbf8f0', H); const r = rnd(12); for (let i = 0; i < 22; i++) { const y = 26 + i * 26; for (const [a, w] of [[-512, 240], [-250, 200], [60, 200], [280, 230]]) rect(c, a, y, w * (r() > .8 ? .5 : .96), 7, '#cfcabd', 3); } rect(c, -206, H * .2, 412, H * .52, '#fbf8f0'); t(c, 'Reviewer', 0, H * .31, 84, 'shippo', '#1b1b1f', { mw: 350 }); t(c, '#2', 0, H * .52, 178, 'shippo', '#1b1b1f');
      const red = '#d42a1f'; c.save(); c.rotate(-.05); t(c, '新規性は？', -150, H * .82, 46, 'regg', red, { mw: 220 }); t(c, 'なぜ？？', 150, H * .15, 46, 'regg', red, { mw: 180 }); c.restore(); line(c, [[-190, H * .4], [-60, H * .385], [60, H * .4], [190, H * .385]], red, 6); c.strokeStyle = red; c.lineWidth = 7; c.beginPath(); c.ellipse(4, H * .52, 142, 96, -.08, .2, TAU + .4); c.stroke(); t(c, '要追加実験', 0, H * .93, 46, 'kaku', red, { mw: 300 }); back(c, H, this, '#1b1b1f', '#fff');
    } },
  { id: 'limit', kind: 'slim', price: 210, vol: '100%使用済み', site: 'five-hour-temple', metal: .4, rough: .3, fizz: 1, raw: 'カフェイン、トークン、参拝',
    zh: ['五小時宮', '能量飲料', '額度已用完，五小時後再渴。'], ja: ['五時間待ち', 'エナジードリンク', '上限に達しました。五時間後に、また喉を渇かせてください。'], en: ['Rate Limited', 'Energy drink', 'Limit reached. Please be thirsty again in 5 hours.'],
    draw(c, H) {
      fill(c, '#a81e18', H); c.fillStyle = '#c9302a'; for (let y = 0; y < 14; y++) for (let x = 0; x < 16; x++) if ((x + y) % 2) { circ(c, -480 + x * 64, y * 58, 20, null, 'rgba(240,190,80,.22)', 4); } poly(c, [[-250, H * .15], [-196, H * .06], [196, H * .06], [250, H * .15]], '#e8b84a'); rect(c, -214, H * .15, 428, 14, '#7a120e'); for (const s of [-1, 1]) rect(c, s * 190 - 13, H * .15, 26, H * .78, '#e8b84a'); rect(c, -118, H * .2, 236, H * .7, '#fff8e6', 6); rect(c, -104, H * .212, 208, H * .676, null, 4); c.strokeStyle = '#a81e18'; c.lineWidth = 5; c.strokeRect(-104, H * .214, 208, H * .672);
      t(c, '第五十籤', 0, H * .262, 34, 'yuji', '#a81e18', { mw: 180 }); vt(c, '五時間', 0, H * .355, 108, 'yuji', '#1b1b1f', { lead: 1.0 }); t(c, '待ち', 0, H * .775, 66, 'yuji', '#a81e18'); rect(c, -84, H * .845, 168, 13, '#e6d9bd', 6); rect(c, -84, H * .845, 168, 13, '#d42a1f', 6); t(c, '100%', 142, H * .5, 0, 'dot', '#fff'); for (const s of [-1, 1]) { rect(c, s * 256 - 26, H * .28, 52, 78, '#ffd36b', 24); vt(c, '宮', s * 256, H * .33, 34, 'yuji', '#a81e18'); } back(c, H, this, '#7a120e', '#fff8e6');
    } },

  // ── bottom shelf, hot
  { id: 'noodle', kind: 'short', price: 160, vol: '一人前（麺別）', site: 'beef-noodle-4am', hot: 1, metal: .2, raw: '牛すじ、豆板醤、眠気',
    zh: ['半夜四點牛肉湯', '紅燒牛肉湯', '麵在另一罐。'], ja: ['午前四時の牛肉麺', '台湾牛肉スープ', '麺は、別の缶にあります。'], en: ['4 AM Beef Noodle Soup', 'Taiwanese beef broth', 'The noodles are in a different can.'],
    draw(c, H) {
      fill(c, '#1a1430', H); const r = rnd(6); for (let i = 0; i < 60; i++) circ(c, r() * 1024 - 512, r() * H * .5, 1 + r() * 2.6, '#ffe9b0'); t(c, '04:00', 0, H * .16, 108, 'dot', '#ff5a36', { mw: 300 }); for (const x of [-70, 0, 70]) { c.strokeStyle = 'rgba(255,240,220,.6)'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, H * .5); c.bezierCurveTo(x - 24, H * .43, x + 24, H * .38, x, H * .3); c.stroke(); }
      elli(c, 0, H * .57, 190, 42, 0, '#fff6e6'); elli(c, 0, H * .57, 172, 33, 0, '#8c2a12'); c.fillStyle = '#fff6e6'; c.beginPath(); c.moveTo(-190, H * .57); c.quadraticCurveTo(-170, H * .86, -80, H * .87); c.lineTo(80, H * .87); c.quadraticCurveTo(170, H * .86, 190, H * .57); c.ellipse(0, H * .57, 190, 42, 0, 0, Math.PI); c.fill(); for (const [x, y] of [[-80, .565], [-20, .575], [60, .56]]) rect(c, x - 30, H * y - 14, 60, 24, '#5a1a0c', 9); for (const [x, y] of [[10, .55], [104, .572], [-126, .57]]) circ(c, x, H * y, 9, '#5fae4a'); t(c, '牛肉麺', 0, H * .74, 88, 'pott', '#c23b2e', { mw: 260 }); t(c, '（麺は入っていません）', 0, H * .94, 30, 'maru', '#ffe9b0', { mw: 340 }); back(c, H, this, '#1a1430', '#fff6e6');
    } },
  { id: 'pot', kind: 'can', price: 300, vol: '全員分', site: 'hotpot', hot: 1, metal: .3, raw: '白菜、だれかの芋、責任',
    zh: ['甩鍋湯', '火鍋湯', '是誰加的芋頭？不是我。'], ja: ['なすりつけ鍋', '鍋スープ', '里芋を入れたのは誰？ わたしではない。'], en: ['Blame Pot', 'Hotpot broth', 'Who put taro in this? Wasn’t me.'],
    draw(c, H) {
      fill(c, '#c22f1c', H); for (let i = 0; i < 16; i++) rect(c, -512 + i * 64, H * .93, 32, H, '#ffd25a'); c.save(); c.translate(0, H * .6); for (const s of [-1, 1]) { c.strokeStyle = '#2a1a16'; c.lineWidth = 19; c.beginPath(); c.arc(s * 186, 8, 28, 0, TAU); c.stroke(); } c.fillStyle = '#2a1a16'; c.beginPath(); c.moveTo(-180, -10); c.quadraticCurveTo(-164, 104, -70, 112); c.lineTo(70, 112); c.quadraticCurveTo(164, 104, 180, -10); c.closePath(); c.fill(); elli(c, 0, -12, 182, 44, 0, '#4a302a'); elli(c, 0, -12, 164, 35, 0, '#f3b14a'); for (const [x, y, q, k] of [[-100, -20, 24, '#fff1d6'], [-44, -4, 21, '#e8734a'], [14, -24, 25, '#b79bc4'], [70, -6, 22, '#fff1d6'], [112, -22, 19, '#5fae4a'], [-128, 0, 15, '#5fae4a']]) circ(c, x, y, q, k); rect(c, -6, -40, 40, 10, '#8d6fa0', 5); c.restore();
      line(c, [[-150, H * .28], [-60, H * .5]], '#e8c98a', 11); line(c, [[-118, H * .26], [-40, H * .5]], '#e8c98a', 11); line(c, [[166, H * .27], [70, H * .5]], '#e8c98a', 11); line(c, [[190, H * .32], [92, H * .52]], '#e8c98a', 11); t(c, '甩鍋', 0, H * .19, 150, 'tc', '#ffd25a', { mw: 330 }); t(c, '私じゃない', 0, H * .72, 40, 'kaku', '#ffd25a', { mw: 220 }); t(c, 'なすりつけ鍋', 0, H * .885, 46, 'dela', '#fff', { mw: 300 }); back(c, H, this, '#7a150a', '#fff1d6');
    } },
  { id: 'hole', kind: 'short', price: 140, vol: '毎月190g', site: 'subscription', hot: 1, metal: .1, rough: .5, raw: 'ココア、規約、小さな文字',
    zh: ['取消不掉的可可', '訂閱制可可', '本罐將於下個月自動續喝。'], ja: ['解約できないココア', '月額制ココア', 'この缶は来月、自動で更新されます。'], en: ['Cocoa You Can’t Cancel', 'Subscription cocoa', 'This can renews automatically next month.'],
    draw(c, H) {
      fill(c, '#0c0a14', H); const r = rnd(21); for (let i = 0; i < 130; i++) circ(c, r() * 1024 - 512, r() * H, .8 + r() * 2.2, '#fff4dc'); for (const ox of [0]) { c.save(); c.translate(ox, H * .41); c.scale(1, .42); for (let k = 26; k > 0; k--) circ(c, 0, 0, 74 + k * 6.6, null, `hsl(${18 + k},${90 - k}%,${74 - k * 2.2}%)`, 7); c.restore(); circ(c, 0, H * .4, 82, '#000'); circ(c, 0, H * .4, 88, null, '#ffd9a0', 6); c.save(); c.translate(0, H * .41); c.scale(1, .42); c.beginPath(); for (let k = 26; k > 0; k--) { c.strokeStyle = `hsl(${18 + k},${90 - k}%,${74 - k * 2.2}%)`; c.lineWidth = 7; c.beginPath(); c.arc(0, 0, 74 + k * 6.6, .12, Math.PI - .12); c.stroke(); } c.restore(); }
      for (const [x, y, a] of [[-186, .16, .3], [170, .2, -.4], [-226, .62, -.2], [220, .6, .5]]) { c.save(); c.translate(x, H * y); c.rotate(a); rect(c, -36, -22, 72, 44, '#f3e6c8', 6); t(c, '¥390', 0, 1, 24, 'anton', '#5b3220'); c.restore(); } t(c, '解約できない', 0, H * .7, 62, 'dela', '#fff4dc', { mw: 370 }); t(c, 'ココア', 0, H * .83, 82, 'dela', '#ffb45a', { mw: 260 }); t(c, '解約はこちら（ページが見つかりません）', 0, H * .94, 18, 'kaku', '#a79c8a', { mw: 340 }); back(c, H, this, '#fff4dc', '#1a1626');
    } },
  { id: 'mantou', kind: 'short', price: 140, vol: '饅頭1個分', site: 'discharge', hot: 1, metal: .1, rough: .6, raw: '大豆、水、起床ラッパ',
    zh: ['再 47 顆饅頭', '軍旅豆漿', '數饅頭的日子，配豆漿。'], ja: ['あと47個', '豆乳', '蒸しパンを数えて、除隊を待つ。'], en: ['47 Buns to Go', 'Barracks soy milk', 'You count the days in steamed buns. This goes with them.'],
    draw(c, H) {
      fill(c, '#5b6236', H); const r = rnd(4); for (let i = 0; i < 46; i++) elli(c, r() * 1024 - 512, r() * H, 40 + r() * 60, 18 + r() * 28, r() * 3, ['#454b28', '#727a45', '#3a3f22'][i % 3]); rect(c, -190, H * .1, 380, H * .8, '#ece3c6', 4); for (let k = 0; k < 9; k++) for (let j = 0; j < 5; j++) { const x = -160 + (k % 5) * 70, y = H * (.2 + (k / 5 | 0) * .13); j < 4 ? rect(c, x + j * 11, y - 24, 5, 48, '#3a3f22', 2) : line(c, [[x - 8, y + 17], [x + 44, y - 17]], '#3a3f22', 5); } rect(c, 120, H * .33 - 24, 5, 48, '#3a3f22', 2); rect(c, 131, H * .33 - 24, 5, 48, '#3a3f22', 2);
      const b = (x, y, q) => { c.beginPath(); c.moveTo(x - q, y + q * .46); c.quadraticCurveTo(x - q * 1.02, y - q * .8, x, y - q * .84); c.quadraticCurveTo(x + q * 1.02, y - q * .8, x + q, y + q * .46); c.closePath(); c.fillStyle = '#fffdf4'; c.fill(); c.strokeStyle = '#c9bd96'; c.lineWidth = 4; c.stroke(); }; b(-108, H * .56, 58); t(c, '47', 72, H * .56, 156, 'anton', '#a8321f'); t(c, 'あと', -110, H * .69, 38, 'dela', '#3a3f22'); t(c, '個', 160, H * .62, 0, 'dela', '#3a3f22'); t(c, '饅頭豆漿', 0, H * .81, 66, 'tc', '#3a3f22', { mw: 330 }); back(c, H, this, '#ece3c6', '#3a3f22');
    } },
  { id: 'regret', kind: 'short', price: 150, vol: '1通', site: 'we-regret-to-inform-you', hot: 1, metal: .05, rough: .55, raw: 'ほうじ茶、定型文、益々のご活躍',
    zh: ['很遺憾通知您', '焙茶', '茶很優秀，惟本期名額有限。'], ja: ['お祈り茶', 'ほうじ茶', '大変すばらしいお茶でしたが、今回はご縁がなく。'], en: ['We Regret to Inform You', 'Roasted tea', 'An excellent tea. Unfortunately, space was limited.'],
    draw(c, H) {
      fill(c, '#f3efe6', H); rect(c, -512, 0, 1024, 26, '#23262b'); rect(c, -512, H - 26, 1024, 26, '#23262b'); rect(c, -200, H * .1, 400, H * .8, '#fffdf8', 2); c.strokeStyle = '#23262b'; c.lineWidth = 3; c.strokeRect(-190, H * .117, 380, H * .766); t(c, '貴殿の益々のご活躍を', 0, H * .19, 31, 'shippo', '#23262b', { mw: 340 }); t(c, 'お祈り', 0, H * .39, 138, 'shippo', '#23262b', { mw: 350 }); t(c, '茶', -4, H * .64, 128, 'shippo', '#23262b'); t(c, '申し上げます', 0, H * .81, 40, 'shippo', '#23262b', { mw: 300 }); c.save(); c.translate(126, H * .64); c.rotate(-.18); circ(c, 0, 0, 52, null, '#d42a1f', 7); t(c, '不採用', 0, 0, 30, 'shippo', '#d42a1f', { mw: 84 }); c.restore(); back(c, H, this, '#23262b', '#fffdf8');
    } },
  { id: 'tenpai', kind: 'spet', price: 150, vol: '13枚', site: 'mahjong', hot: 1, liquid: '#a8842c', cap: '#f4efe0', raw: '緑茶、あと一枚、徹夜',
    zh: ['聽牌茶', '綠茶', '差一口就胡了。'], ja: ['リーチ茶', '緑茶', 'あとひとくちで、あがり。'], en: ['Ready-Hand Tea', 'Mahjong-night green tea', 'One sip away from winning.'],
    draw(c, H) {
      fill(c, '#0f6b4a', H); const r = rnd(2); c.save(); c.globalAlpha = .16; for (let i = 0; i < 900; i++) rect(c, r() * 1024 - 512, r() * H, 2, 7, i % 2 ? '#fff' : '#003'); c.restore(); const tile = (x, y, s, a, ch, col) => { c.save(); c.translate(x, y); c.rotate(a); rect(c, -s * .4, -s * .5 + 9, s * .8, s, '#d9a441', s * .1); rect(c, -s * .4, -s * .54, s * .8, s, '#fffaf0', s * .1); if (ch) t(c, ch, 0, -s * .03, s * .66, 'yuji', col); c.restore(); };
      tile(-104, H * .4, 178, -.09, '聽', '#1b1b1f'); tile(60, H * .42, 178, .06, '茶', '#0f6b4a'); tile(176, H * .74, 92, .5, '中', '#d42a1f'); tile(-222, H * .78, 84, -.5, '發', '#0f6b4a'); tile(240, H * .24, 76, .9, '', ''); tile(-262, H * .22, 76, .3, '東', '#1b1b1f'); rect(c, -150, H * .77, 270, 24, '#fffaf0', 12); circ(c, -15, H * .77 + 12, 8, '#d42a1f'); t(c, 'リーチ', -15, H * .92, 38, 'dela', '#ffe08a', { ls: 4 }); back(c, H, this, '#0b4a34', '#fffaf0');
    } },
  { id: 'terminal', kind: 'short', price: 140, vol: '12駅', site: 'train', hot: 1, metal: .3, raw: 'カフェラテ、ひざの上のかばん',
    zh: ['坐到終點站', '拿鐵', '睡過頭也沒關係，這班有到。'], ja: ['終点まで', 'カフェラテ', '寝過ごしても大丈夫。終点です。'], en: ['To the Last Stop', 'Latte', 'Overslept? Don’t worry. It ends here anyway.'],
    draw(c, H) {
      fill(c, '#f0e3c4', H); rect(c, -512, H * .3, 1024, H * .4, '#c8452c'); for (let i = 0; i < 16; i++) { const x = -512 + i * 64; if (Math.abs(x + 32) < 190) continue; rect(c, x + 7, H * .35, 50, H * .17, '#23404d', 8); rect(c, x + 11, H * .36, 18, H * .15, 'rgba(255,240,200,.75)', 5); } rect(c, -512, H * .62, 1024, 9, '#f0e3c4'); rect(c, -512, H * .7, 1024, 22, '#3b3631'); for (let i = 0; i < 30; i++) rect(c, -512 + i * 36, H * .78, 18, 12, '#8b7b62');
      rect(c, -162, H * .11, 324, H * .66, '#f0e3c4', 40); rect(c, -150, H * .13, 300, H * .62, '#c8452c', 32); rect(c, -128, H * .24, 256, H * .2, '#23404d', 14); rect(c, -4, H * .24, 8, H * .2, '#c8452c'); poly(c, [[-108, H * .25], [-60, H * .25], [-100, H * .43], [-124, H * .43]], 'rgba(255,255,255,.35)'); rect(c, -92, H * .152, 184, 42, '#1b1b1f', 6); t(c, '終点', 0, H * .19, 36, 'dot', '#ffb02e', { ls: 8 }); for (const s of [-1, 1]) { circ(c, s * 106, H * .53, 20, '#fff3c4'); circ(c, s * 106, H * .53, 20, null, '#8a2a18', 5); } rect(c, -150, H * .62, 300, 9, '#f0e3c4'); t(c, '1226', 0, H * .54, 34, 'anton', '#f0e3c4', { ls: 5 }); t(c, '終点まで', 0, H * .905, 78, 'rock', '#23404d', { mw: 340 }); back(c, H, this, '#23404d', '#fff8e6');
    } },
  { id: 'phish', kind: 'short', price: 150, vol: '添付1件', site: 'bosucall', hot: 1, metal: .2, raw: 'かつお、不審なリンク、緊急',
    zh: ['釣魚信高湯', '柴魚高湯', '「您的包裹無法配……」不要點。'], ja: ['釣りメールのだし', 'かつおだし', '「お荷物のお届けに…」押さないで。'], en: ['Phishing Broth', 'Bonito broth', '“Your parcel could not be del—” Don’t click.'],
    draw(c, H) {
      fill(c, '#12355b', H); fillWave(c, H, H * .3, '#1f5f92'); fillWave(c, H, H * .62, '#174a75'); line(c, [[56, -4], [56, H * .22]], '#fff8e6', 4); c.strokeStyle = '#e8c04a'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(56, H * .22); c.lineTo(56, H * .5); c.arc(18, H * .5, 38, 0, Math.PI * .95); c.stroke(); poly(c, [[-26, H * .52], [-4, H * .47], [-14, H * .54]], '#e8c04a');
      c.save(); c.translate(-20, H * .38); c.rotate(-.12); rect(c, -122, -72, 244, 144, '#fff8e6', 8); line(c, [[-122, -70], [0, 22], [122, -70]], '#c9b98a', 7); circ(c, 112, -66, 27, '#e8352a'); t(c, '1', 112, -65, 34, 'dela', '#fff'); t(c, '至急', -4, 44, 44, 'kaku', '#e8352a'); c.restore(); t(c, '釣りメール', 0, H * .73, 82, 'dela', '#fff8e6', { mw: 370 }); t(c, 'の　だし', 0, H * .885, 66, 'dela', '#e8c04a', { mw: 240 }); back(c, H, this, '#12355b', '#fff8e6');
    } },
];
