// The house menu, the secrets, and the made-to-order templates.
import { W, TAU, t, vt, fill, grad, metal, circ, elli, rect, poly, rnd, seal, back, fillWave } from './label.js';
import { SPECIALS } from './local-drinks.js';
import { SITES } from './sites.js';

/* ---------- the drinks ---------- */
const D = [
  // ── top shelf: PET bottles, cold
  { id: 'asagiri', kind: 'pet', price: 160, vol: '500ml', liquid: '#b9a94a', cap: '#2f6b46', raw: '緑茶（霧の出た朝に摘む）',
    zh: ['朝霧', '綠茶', '第一口像起霧，喝到一半天就亮了。'], ja: ['朝霧', '緑茶', '寝ぼけた頭に霧がかかって、晴れる。'], en: ['Morning Mist', 'Green tea', 'Foggy at first. Clears up about halfway down.'],
    draw(c, H) {
      fill(c, grad(c, H, [0, '#eef3e6'], [.5, '#cfe0c2'], [1, '#7fa877']), H); const r = rnd(5);
      for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(-W / 2, H); for (let x = -W / 2; x <= W / 2; x += 16) c.lineTo(x, H * (.42 + k * .125) + Math.sin(x / W * TAU * (2 + k) + k * 2.1) * (30 - k * 3) + Math.sin(x / W * TAU * (5 + k * 2) + k) * 9); c.lineTo(W / 2, H); c.closePath(); const g = c.createLinearGradient(0, H * (.36 + k * .125), 0, H * (.72 + k * .12)); g.addColorStop(0, ['#9dbf97', '#7aa87c', '#568d62', '#35704b', '#1d5237'][k]); g.addColorStop(1, 'rgba(238,243,230,.0)'); c.fillStyle = g; c.fill(); }
      rect(c, -92, 0, 184, H, 'rgba(250,251,244,.94)'); vt(c, '朝霧', 0, H * .27, 158, 'yuji', '#1c4a31', { lead: 1.0 }); seal(c, '緑茶', 128, H * .16, 44, '#b7372a'); t(c, 'ASAGIRI', 0, H * .9, 22, 'shippo', '#1c4a31', { ls: 9 });
      back(c, H, this, '#17402b');
    } },
  { id: 'mugi', kind: 'pet', price: 160, vol: '500ml', liquid: '#8a4a18', cap: '#e8dcc0', raw: '大麦（日なた産）',
    zh: ['麥影', '麥茶', '跟阿嬤冰箱裡那壺一模一樣。'], ja: ['むぎの影', '麦茶', '祖母の家の冷蔵庫と、同じ味。'], en: ['Barley Shade', 'Barley tea', 'Exactly like the jug in grandma’s fridge.'],
    draw(c, H) {
      fill(c, '#e0a63c', H); const r = rnd(11);
      const ear = (x, h, col, lean) => { c.save(); c.translate(x, H + 8); c.transform(1, 0, lean, 1, 0, 0); c.strokeStyle = col; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -h); c.stroke(); for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { elli(c, s * 10, -h - i * 17 + 40, 8, 13, s * .5, col); c.lineWidth = 2; c.beginPath(); c.moveTo(s * 12, -h - i * 17 + 34); c.lineTo(s * 34, -h - i * 17 - 26); c.stroke(); } c.restore(); };
      for (let i = 0; i < 26; i++) ear(-512 + i * 40 + r() * 16, 110 + r() * 110, '#b97722', .95); for (let i = 0; i < 22; i++) ear(-500 + i * 47 + r() * 18, 100 + r() * 120, '#4a2a10', -.06);
      circ(c, 0, H * .42, 158, '#f6e7c4'); t(c, 'むぎの', 0, H * .27, 74, 'anti', '#4a2a10'); t(c, '影', 0, H * .53, 146, 'anti', '#4a2a10'); rect(c, 60, H * .66, 122, 44, '#c2402a', 22); t(c, '麦茶', 121, H * .714, 30, 'maru', '#fff');
      back(c, H, this, '#3a1f0a', '#f6e7c4');
    } },
  { id: 'mizu', kind: 'pet', price: 120, vol: '500ml', liquid: '#cfe8f2', cap: '#f4f7f8', clear: 1, raw: '山、雨、六十年',
    zh: ['標高1800', '天然水', '是水。從山上來的，水。'], ja: ['標高1800', '天然水', '水です。山から来た、水です。'], en: ['Elevation 1800', 'Spring water', 'It’s water. It came down a mountain. It’s water.'],
    draw(c, H) {
      fill(c, '#f3f8fa', H); c.lineWidth = 2.6; for (let k = 0; k < 15; k++) { c.strokeStyle = k % 5 === 0 ? '#1f6f9e' : '#8dbdd3'; c.lineWidth = k % 5 === 0 ? 4 : 2; c.beginPath(); for (let i = 0; i <= 160; i++) { const a = i / 160 * TAU, n = 1 + .16 * Math.sin(a * 3 + k * .16) + .08 * Math.sin(a * 5 - k * .3), q = 26 + k * 40; const x = Math.cos(a) * q * 1.35 * n + 110, y = H * .3 + Math.sin(a) * q * .74 * n; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
      poly(c, [[110, H * .23], [122, H * .3], [98, H * .3]], '#d8402b'); t(c, '1800', -2, H * .6, 172, 'anton', '#0f4f77', { sx: .92 }); t(c, 'm', 170, H * .7, 50, 'anton', '#0f4f77'); t(c, '山の水', -90, H * .28, 50, 'shippo', '#0f4f77'); t(c, '標高', -122, H * .42, 24, 'shippo', '#0f4f77'); rect(c, -160, H * .86, 320, 3, '#0f4f77'); t(c, 'NATURAL MINERAL WATER', 0, H * .92, 18, 'anton', '#0f4f77', { ls: 4 });
      back(c, H, this, '#0f4f77', '#f3f8fa');
    } },
  { id: 'shiroi', kind: 'pet', price: 160, vol: '500ml', liquid: '#eef0ea', cap: '#d8536c', raw: '乳酸菌、小指、また今度',
    zh: ['白色約定', '乳酸飲料', '甜甜的，有點酸。酸的是沒做到的那部分。'], ja: ['白い約束', '乳酸菌飲料', '甘くて少し酸っぱい。守れなかったぶんだけ。'], en: ['White Promise', 'Lactic drink', 'Sweet, slightly sour. The sour part is the one you didn’t keep.'],
    draw(c, H) {
      fill(c, '#fbfaf6', H); c.strokeStyle = '#d8536c'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(-512, H * .7); c.bezierCurveTo(-330, H * 1.05, -300, H * .3, -190, H * .66); c.bezierCurveTo(-130, H * .9, -60, H * .95, 0, H * .84); c.bezierCurveTo(70, H * .7, 96, H * .5, 46, H * .5); c.bezierCurveTo(4, H * .52, 30, H * .86, 130, H * .86); c.bezierCurveTo(280, H * .86, 330, H * .2, 512, H * .7); c.stroke();
      t(c, '白い', -66, H * .2, 92, 'kais', '#33506e'); t(c, '約束', 40, H * .42, 118, 'kais', '#33506e'); t(c, '乳酸菌飲料', -92, H * .6, 20, 'kaku', '#d8536c', { ls: 5 });
      back(c, H, this, '#33506e', '#fbfaf6');
    } },
  { id: 'karasu', kind: 'pet', price: 160, vol: '500ml', liquid: '#5a2a0e', cap: '#17171a', raw: '烏龍茶（鳥類不使用）',
    zh: ['烏鴉的烏龍茶', '烏龍茶', '跟烏鴉沒有關係，只是名字裡有牠。'], ja: ['烏の烏龍茶', '烏龍茶', 'カラスは関係ありません。'], en: ['Crow’s Oolong', 'Oolong tea', 'No crows were involved. There’s just one in the name.'],
    draw(c, H) {
      fill(c, '#17171b', H); circ(c, 66, H * .4, 134, '#d9b65a'); c.save(); c.globalAlpha = .35; for (let i = 0; i < 7; i++) rect(c, -512, H * (.7 + i * .05), 1024, 2, '#d9b65a'); c.restore();
      c.save(); c.translate(70, H * .5); c.scale(1.15, 1.15); c.fillStyle = '#17171b'; c.beginPath(); c.moveTo(-112, -34); c.quadraticCurveTo(-82, -66, -50, -58); c.quadraticCurveTo(10, -52, 50, 4); c.lineTo(112, 50); c.lineTo(70, 42); c.lineTo(84, 62); c.lineTo(40, 40); c.quadraticCurveTo(-12, 50, -42, 14); c.quadraticCurveTo(-60, -8, -64, -26); c.closePath(); c.fill(); circ(c, -62, -42, 4.6, '#d9b65a'); c.strokeStyle = '#17171b'; c.lineWidth = 6; c.beginPath(); c.moveTo(-6, 36); c.lineTo(-10, 74); c.moveTo(14, 38); c.lineTo(14, 74); c.moveTo(-230, 74); c.lineTo(170, 70); c.stroke(); c.restore();
      vt(c, '烏龍', -112, H * .25, 128, 'yuji', '#f3ead0', { lead: 1 }); vt(c, '烏の', -196, H * .2, 40, 'yuji', '#d9b65a'); t(c, 'KARASU NO OOLONG', 0, H * .9, 20, 'shippo', '#d9b65a', { ls: 7 });
      back(c, H, this, '#e8d9a8');
    } },
  { id: 'lemon', kind: 'pet', price: 160, vol: '500ml', liquid: '#f2e27a', cap: '#f5c400', raw: 'レモン、反論、はちみつ',
    zh: ['檸檬有話要說', '檸檬水', '酸是工作，甜是真心話。'], ja: ['レモンの言い分', 'レモン水', 'すっぱいのは仕事。甘いのは本音。'], en: ['The Lemon’s Side', 'Lemon water', 'Sour is the job. Sweet is off the record.'],
    draw(c, H) {
      fill(c, '#ffd21f', H); for (const [x, y, q] of [[-250, H * .86, 180], [300, H * .1, 160], [512, H, 120], [-512, H, 120]]) { circ(c, x, y, q, '#fff6c8'); circ(c, x, y, q * .9, '#ffe35c'); c.save(); c.translate(x, y); for (let i = 0; i < 10; i++) { c.rotate(TAU / 10); c.beginPath(); c.moveTo(0, -q * .1); c.quadraticCurveTo(q * .25, -q * .5, q * .2, -q * .78); c.quadraticCurveTo(0, -q * .9, -q * .2, -q * .78); c.quadraticCurveTo(-q * .25, -q * .5, 0, -q * .1); c.fillStyle = '#ffc800'; c.fill(); } c.restore(); }
      c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-186, H * .07, 372, H * .66, 40); c.fill(); poly(c, [[-120, H * .7], [-54, H * .7], [-150, H * .86]], '#fff'); t(c, 'レモンの', 0, H * .25, 80, 'dela', '#1b1a17', { mw: 330 }); t(c, '言い分', 0, H * .5, 108, 'dela', '#1b1a17', { mw: 330 }); t(c, 'すっぱいのは、仕事です。', 30, H * .87, 25, 'maru', '#1b1a17');
      back(c, H, this, '#1b1a17', '#ffe35c');
    } },
  { id: 'bench', kind: 'pet', price: 160, vol: '500ml', liquid: '#e6eef2', cap: '#1650c8', raw: '電解質、声出し、麦わら帽子',
    zh: ['BENCH 板凳', '運動飲料', '沒上場，但也流了汗。'], ja: ['BENCH', 'スポーツドリンク', '試合には出ていない。汗はかいた。'], en: ['BENCH', 'Sports drink', 'Didn’t play. Sweated anyway.'],
    draw(c, H) {
      fill(c, '#1650c8', H); c.save(); c.transform(1, 0, -.35, 1, 80, 0); for (let i = 0; i < 6; i++) rect(c, -700 + i * 52, 0, 26, H, 'rgba(255,255,255,.9)'); for (let i = 0; i < 6; i++) rect(c, 330 + i * 52, 0, 26, H, 'rgba(255,255,255,.9)'); c.restore();
      t(c, 'BENCH', 0, H * .42, 196, 'anton', '#fff', { sk: -.18, sx: .86 }); rect(c, -186, H * .7, 372, 15, '#fff', 3); rect(c, -150, H * .74, 15, 52, '#fff'); rect(c, 135, H * .74, 15, 52, '#fff'); t(c, '補欠のための水分補給', 0, H * .92, 24, 'kaku', '#ffe14a', { ls: 3 }); t(c, '18', 214, H * .2, 62, 'anton', '#ffe14a', { sk: -.18 });
      back(c, H, this, '#0b2f7a', '#fff');
    } },
  { id: 'sanji', kind: 'pet', price: 170, vol: '500ml', liquid: '#c08a5a', cap: '#8a4b2c', raw: '紅茶、牛乳、午後の日ざし',
    zh: ['三點的窗邊', '奶茶', '剛好有靠窗位子那天的味道。'], ja: ['三時の窓', 'ミルクティー', '窓ぎわの席が空いていた日の味。'], en: ['Window Seat, 3 PM', 'Milk tea', 'Tastes like the day the window seat was free.'],
    draw(c, H) {
      fill(c, '#d9b48c', H); for (const ox of [-512, 0, 512]) { c.save(); c.translate(ox + 20, 0); c.transform(1, 0, -.42, 1, 110, 0); for (const [x, y] of [[-170, .08], [-10, .08], [-170, .5], [-10, .5]]) rect(c, x, H * y, 146, H * .37, '#fff0d2'); c.restore(); }
      c.save(); c.globalAlpha = .28; c.strokeStyle = '#7a4a26'; c.lineWidth = 6; c.beginPath(); c.moveTo(196, H); c.quadraticCurveTo(160, H * .6, 206, H * .25); c.stroke(); for (let i = 0; i < 9; i++) elli(c, 186 + (i % 2 ? 34 : -26), H * (.86 - i * .07), 34, 13, i % 2 ? -.6 : .6 + 2.6, '#7a4a26'); c.restore();
      vt(c, '三時の窓', -8, H * .16, 90, 'shippo', '#5b2f17', { lead: 1.06 }); vt(c, 'ミルクティー', -106, H * .2, 26, 'shippo', '#5b2f17', { lead: 1.2 }); t(c, '3:00', 116, H * .87, 34, 'shippo', '#5b2f17');
      back(c, H, this, '#4a2611', '#f3dcb8');
    } },

  // ── middle shelf: cans, cold
  { id: 'ramune', kind: 'can', price: 140, vol: '350ml', metal: .25, fizz: 1, raw: '炭酸、ビー玉の記憶',
    zh: ['彈珠汽水前線', '彈珠汽水', '午後起，氣泡逐漸增強。'], ja: ['ラムネ前線', 'ラムネ', '午後から炭酸が強まるでしょう。'], en: ['Ramune Front', 'Ramune soda', 'Carbonation strengthening through the afternoon.'],
    draw(c, H) {
      fill(c, '#39a9dc', H); c.strokeStyle = 'rgba(255,255,255,.75)'; for (let k = 0; k < 13; k++) { c.lineWidth = k % 4 ? 2.4 : 5; for (const [cx, cy, ph] of [[-330, H * .3, 0], [330, H * .72, 2]]) { c.beginPath(); for (let i = 0; i <= 90; i++) { const a = i / 90 * TAU, q = 30 + k * 34, n = 1 + .13 * Math.sin(a * 2 + ph) + .06 * Math.sin(a * 3 + k * .2); const x = cx + Math.cos(a) * q * n, y = cy + Math.sin(a) * q * .8 * n; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } }
      t(c, '高', -330, H * .3, 60, 'dela', '#1c4fa8'); t(c, '低', 330, H * .72, 60, 'dela', '#d8402b');
      rect(c, -200, H * .25, 400, H * .42, '#fff'); t(c, 'ラムネ', 0, H * .37, 116, 'dela', '#0f3f94', { mw: 370 }); t(c, '前線', 0, H * .56, 104, 'dela', '#d8402b', { ls: 30 });
      const fy = (x) => H * .8 + Math.sin(x / 90) * 18; c.strokeStyle = '#0f3f94'; c.lineWidth = 9; c.beginPath(); for (let x = -512; x <= 512; x += 8) x === -512 ? c.moveTo(x, fy(x)) : c.lineTo(x, fy(x)); c.stroke(); for (let x = -490, i = 0; x < 500; x += 64, i++) i % 2 ? poly(c, [[x - 20, fy(x - 20)], [x + 20, fy(x + 20)], [x, fy(x) + 34]], '#1c4fa8') : (c.beginPath(), c.arc(x, fy(x), 19, Math.PI, 0), c.fillStyle = '#d8402b', c.fill()); t(c, '1016hPa', 0, H * .13, 30, 'dot', '#fff', { ls: 4 });
      back(c, H, this, '#0f3f94', '#e4f5fc');
    } },
  { id: 'cream', kind: 'can', price: 140, vol: '350ml', metal: .3, fizz: 1, raw: 'メロン風、アイス（不在）',
    zh: ['冰淇淋蘇打號', '哈密瓜蘇打', '沒有附冰淇淋，有附心情。'], ja: ['クリームソーダ号', 'メロンソーダ', 'アイスは乗っていません。気持ちは乗っています。'], en: ['S.S. Cream Soda', 'Melon soda', 'Ice cream not included. The feeling is.'],
    draw(c, H) {
      fill(c, grad(c, H, [0, '#8ee05a'], [.4, '#35b44a'], [1, '#0b7d3e']), H); const r = rnd(77); for (let i = 0; i < 120; i++) { const x = r() * W - 512, y = H * .34 + r() * H * .66, q = 4 + r() * r() * 22; circ(c, x, y, q, 'rgba(230,255,214,.18)', 'rgba(240,255,228,.6)', 2.4); }
      c.fillStyle = '#fffaf0'; c.beginPath(); c.moveTo(-512, 0); c.lineTo(512, 0); c.lineTo(512, H * .16); for (let i = 0; i < 16; i++) { const x = 512 - i * 64; c.quadraticCurveTo(x - 32, H * (.26 + (i % 3) * .05), x - 64, H * .16); } c.closePath(); c.fill(); circ(c, 128, H * .1, 40, '#d3202f'); circ(c, 116, H * .08, 9, '#ff9aa2'); c.strokeStyle = '#7a1220'; c.lineWidth = 5; c.beginPath(); c.moveTo(130, H * .04); c.quadraticCurveTo(140, -20, 170, -30); c.stroke();
      t(c, 'クリーム', 0, H * .42, 92, 'ramp', '#fff', { mw: 380 }); t(c, 'ソーダ号', 0, H * .6, 92, 'ramp', '#fff', { mw: 380 }); rect(c, -168, H * .74, 336, 48, '#d3202f', 24); t(c, '一等席・氷なし', 0, H * .78, 28, 'maru', '#fff', { ls: 3 });
      back(c, H, this, '#0b4d27', '#eefbe4');
    } },
  { id: 'orange', kind: 'can', price: 140, vol: '350ml', metal: .2, raw: 'オレンジ三割、夕焼け七割',
    zh: ['夕燒柳橙', '柳橙汁', '30% 果汁，70% 夕陽。'], ja: ['夕焼けオレンジ', 'オレンジジュース', '果汁30%、夕焼け70%。'], en: ['Sunset Orange', 'Orange juice', '30% juice, 70% sunset.'],
    draw(c, H) {
      const b = ['#5b2a6e', '#8f2f6b', '#c63d55', '#e65f3c', '#f58a2c', '#fbb034', '#fdd05a']; b.forEach((k, i) => { c.fillStyle = k; c.fillRect(-513, H * .74 / 7 * i, 1026, H * .74 / 7 + 1); });
      const hy = H * .74; c.save(); c.beginPath(); c.rect(-512, 0, 1024, hy); c.clip(); circ(c, 0, hy, 196, '#fff2c9'); circ(c, 0, hy, 182, '#ff9d1c'); c.translate(0, hy); c.strokeStyle = '#fff2c9'; c.lineWidth = 9; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(i * TAU / 12 + .13) * 182, Math.sin(i * TAU / 12 + .13) * 182); c.stroke(); } c.restore();
      c.fillStyle = '#26315f'; c.fillRect(-513, hy, 1026, H); for (let i = 0; i < 7; i++) rect(c, -190 + i * 22, hy + 14 + i * 19, 380 - i * 44, 8, i % 2 ? '#fbb034' : '#ff7a2c', 4);
      t(c, '夕焼け', 0, H * .17, 104, 'rock', '#fff', { mw: 380 }); t(c, 'オレンジ', 0, H * .34, 74, 'rock', '#ffe9b0', { mw: 380 });
      back(c, H, this, '#fff', 'rgba(38,49,95,.88)');
    } },
  { id: 'grape', kind: 'can', price: 140, vol: '350ml', metal: .3, raw: 'ぶどう、ぶどう、ぶどう、ぶどう、ぶどう、ぶどう、ぶどう',
    zh: ['葡萄八顆', '果粒葡萄汁', '數了，七顆。'], ja: ['ぶどう八粒', '果粒入りぶどう', '数えた。七粒だった。'], en: ['Eight Grapes', 'Grape with bits', 'Counted. Seven.'],
    draw(c, H) {
      fill(c, '#efe6f4', H); const g = (x, y, q) => { const k = c.createRadialGradient(x - q * .35, y - q * .4, q * .05, x, y, q); k.addColorStop(0, '#b77fe0'); k.addColorStop(.35, '#6d2f9e'); k.addColorStop(1, '#2c0f4a'); circ(c, x, y, q, k); elli(c, x - q * .34, y - q * .42, q * .2, q * .11, -.7, 'rgba(255,255,255,.75)'); };
      for (const ox of [-512, 0, 512]) for (const [x, y] of [[-118, .34], [0, .3], [118, .34], [-60, .52], [60, .52], [0, .7], [-118, .7]]) if (ox || true) g(ox + x, H * y, 66);
      c.setLineDash([12, 10]); circ(c, 118, H * .7, 62, null, '#6d2f9e', 5); c.setLineDash([]); c.strokeStyle = '#4b7a36'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, H * .19); c.lineTo(16, H * .06); c.stroke();
      t(c, 'ぶどう八粒', 0, H * .92, 62, 'moch', '#3c1560', { mw: 350 }); t(c, '？', 118, H * .7, 60, 'moch', '#6d2f9e'); t(c, '（目安）', 150, H * .84, 20, 'maru', '#3c1560');
      back(c, H, this, '#3c1560', '#efe6f4');
    } },
  { id: 'cola', kind: 'can', price: 130, vol: '350ml', metal: .15, fizz: 1, raw: '香料、茶色、しゅわしゅわ',
    zh: ['類似可樂的東西', '碳酸飲料', '有人問是不是可樂，會慢慢點頭的那種。'], ja: ['コーラのようなもの', '炭酸飲料', 'コーラかと聞かれたら、ゆっくりうなずく。'], en: ['Something Like Cola', 'Soft drink', 'If someone asks whether it’s cola, you nod. Slowly.'],
    draw(c, H) {
      fill(c, '#3a1c12', H); rect(c, -512, H * .06, 1024, 8, '#f2dfb6'); rect(c, -512, H * .93, 1024, 8, '#f2dfb6'); t(c, 'コーラ', 0, H * .25, 126, 'dela', '#f2dfb6', { mw: 380 }); t(c, 'の', -128, H * .5, 96, 'dela', '#f2dfb6'); t(c, 'ような', 58, H * .5, 90, 'dela', '#f2dfb6', { mw: 270 }); t(c, 'もの', 0, H * .75, 148, 'dela', '#f2dfb6', { mw: 380 });
      for (const s of [-1, 1]) { vt(c, 'だいたい合っている', s * 262, H * .16, 34, 'dela', '#a8653c', { lead: 1.26 }); }
      back(c, H, this, '#f2dfb6');
    } },
  { id: 'mukuchi', kind: 'bcan', price: 150, vol: '390ml', metal: .1, rough: .55, cap: '#0d0d0e', raw: 'コーヒー。以上。',
    zh: ['寡言', '無糖黑咖啡', '……。'], ja: ['無口', 'ブラック無糖', '……。'], en: ['Few Words', 'Black coffee', '…'],
    draw(c, H) { fill(c, '#121213', H); t(c, '無口', 0, H * .5, 60, 'shippo', '#f4f1ea', { ls: 14 }); t(c, '…', 0, H * .62, 34, 'shippo', '#8a867d'); t(c, 'BLACK', 0, H * .92, 17, 'shippo', '#8a867d', { ls: 10 }); back(c, H, this, '#6f6b63'); } },
  { id: 'bito', kind: 'short', price: 140, vol: '185g', metal: .75, rough: .28, raw: '砂糖（控えめに言って多い）、コーヒー',
    zh: ['微糖（與本公司相比）', '咖啡', '本公司平常很甜。'], ja: ['微糖（当社比）', 'コーヒー', '当社は、だいぶ甘い。'], en: ['Low Sugar (Compared to Us)', 'Coffee', 'We are usually very sweet.'],
    draw(c, H) {
      fill(c, metal(c, '#a87a2c', '#e6c06a', '#fff0b8'), H); rect(c, -512, 0, 1024, H * .13, '#1f1510'); rect(c, -512, H * .87, 1024, H * .13, '#1f1510'); rect(c, -512, H * .15, 1024, 5, '#1f1510'); rect(c, -512, H * .842, 1024, 5, '#1f1510');
      circ(c, 0, H * .5, 192, '#1f1510'); circ(c, 0, H * .5, 178, null, '#e6c06a', 4); t(c, "微糖", 0, H * .47, 158, "kaku", "#f6dd95", { mw: 330 }); t(c, '（当社比）', 0, H * .64, 40, 'kaku', '#f6dd95'); t(c, 'COFFEE', 0, H * .33, 30, 'anton', '#e6c06a', { ls: 10 }); t(c, 'PREMIUM-ISH', 0, H * .935, 28, 'anton', '#e6c06a', { ls: 8 }); t(c, 'SINCE LAST TUESDAY', 0, H * .065, 24, 'anton', '#e6c06a', { ls: 5 });
      back(c, H, this, '#1f1510');
    } },
  { id: 'zangyo', kind: 'slim', price: 210, vol: '250ml', metal: .45, rough: .3, fizz: 1, raw: 'カフェイン、アルギニン、あと少しだけ',
    zh: ['加班', '能量飲料', '喝完了。工作沒有。'], ja: ['残業', 'エナジードリンク', '飲んだ。終わらない。'], en: ['Overtime', 'Energy drink', 'Finished the can. Not the work.'],
    draw(c, H) {
      fill(c, '#141416', H); for (const y of [0, H * .9]) { c.save(); c.beginPath(); c.rect(-512, y, 1024, H * .1); c.clip(); for (let i = -14; i < 28; i++) poly(c, [[-512 + i * 64, y], [-480 + i * 64, y], [-540 + i * 64, y + H * .1], [-572 + i * 64, y + H * .1]], '#dfff1f'); c.restore(); }
      vt(c, '残業', 0, H * .34, 232, 'regg', '#dfff1f', { lead: 1.0 }); t(c, '23:47', 0, H * .165, 62, 'dot', '#ff4a36', { ls: 6 }); t(c, 'OVERTIME ENERGY', 0, H * .815, 38, 'anton', '#fff', { ls: 4 }); t(c, 'お先に失礼できません', 0, H * .868, 22, 'kaku', '#dfff1f');
      back(c, H, this, '#dfff1f');
    } },

  // ── bottom shelf: hot
  { id: 'shiruko', kind: 'short', price: 140, vol: '190g', hot: 1, metal: .2, raw: '小豆、砂糖、塩、餅（ありません）',
    zh: ['沒有麻糬的紅豆湯', '紅豆湯', '罐底有紅豆，麻糬只有傳聞。'], ja: ['餅なしおしるこ', 'おしるこ', '底に小豆。奥に、餅の気配。'], en: ['Red Bean Soup (No Mochi)', 'Oshiruko', 'Beans at the bottom. Mochi in spirit only.'],
    draw(c, H) {
      fill(c, '#6e1626', H); const r = rnd(31); for (let i = 0; i < 150; i++) { const x = r() * W - 512, y = r() * H, a = r() * 3; elli(c, x, y, 21, 14, a, i % 3 ? '#4d0c18' : '#8f2a38'); elli(c, x - 4, y - 4, 8, 2, a, 'rgba(255,220,200,.35)'); }
      elli(c, 0, H * .5, 186, 214, 0, '#f6ead6'); vt(c, 'おしるこ', 0, H * .245, 98, 'yuji', '#6e1626', { lead: .98 }); c.save(); c.translate(128, H * .75); c.rotate(-.2); rect(c, -62, -30, 124, 60, '#d8402b', 8); t(c, '餅なし', 0, 0, 36, 'dela', '#fff', { mw: 110 }); c.restore();
      back(c, H, this, '#5a0f1d', '#f6ead6');
    } },
  { id: 'corn', kind: 'short', price: 140, vol: '185g', hot: 1, metal: .2, raw: 'とうもろこし、牛乳、未練',
    zh: ['最後一粒', '玉米濃湯', '今天也倒不出來。'], ja: ['最後の一粒', 'コーンポタージュ', '今日も、出てこない。'], en: ['The Last Kernel', 'Corn potage', 'Still won’t come out.'],
    draw(c, H) {
      fill(c, '#fff3d0', H); const k = (x, y, s) => { c.beginPath(); c.moveTo(x, y + 26 * s); c.quadraticCurveTo(x - 24 * s, y + 8 * s, x - 21 * s, y - 14 * s); c.quadraticCurveTo(x, y - 34 * s, x + 21 * s, y - 14 * s); c.quadraticCurveTo(x + 24 * s, y + 8 * s, x, y + 26 * s); c.fillStyle = '#f7b500'; c.fill(); elli(c, x - 7 * s, y - 12 * s, 8 * s, 5 * s, -.5, '#ffe27a'); };
      for (let y = 0; y < 5; y++) for (let x = 0; x < 20; x++) k(-486 + x * 51.2 + (y % 2) * 25.6, 16 + y * 46, .98); rect(c, -512, H * .42, 1024, 6, '#2f7d3a');
      t(c, '最後の', -76, H * .53, 74, 'pott', '#2f5a1c', { mw: 230 }); t(c, '一粒', 28, H * .7, 128, 'pott', '#2f5a1c', { mw: 290 }); k(-134, H * .74, 1.5); t(c, 'コーンポタージュ', 0, H * .88, 32, 'maru', '#2f5a1c', { ls: 4 });
      back(c, H, this, '#2f5a1c', '#fff3d0');
    } },
  { id: 'cocoa', kind: 'short', price: 140, vol: '190g', hot: 1, metal: .05, rough: .6, raw: 'ココア、牛乳、二度寝',
    zh: ['毛毯可可', '可可', '比較像蓋的，不像喝的。'], ja: ['毛布ココア', 'ココア', '飲むというより、かぶる。'], en: ['Blanket Cocoa', 'Cocoa', 'Less a drink, more something to pull over your head.'],
    draw(c, H) {
      fill(c, '#5b3220', H); const u = 16, st = (x, y, col) => { c.strokeStyle = col; c.lineWidth = 6.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 5.4, y - 6); c.lineTo(x, y + 5); c.lineTo(x + 5.4, y - 6); c.stroke(); };
      const rows = Math.ceil(H / 14); for (let y = 0; y < rows; y++) for (let x = 0; x < 64; x++) { const q = y % 14, d = Math.abs((x % 8) - 3.5); let col = '#6b3c27'; if (q === 0 || q === 13) col = '#f1dfc3'; else if (q === 1 || q === 12) col = '#c23b2e'; else if (q > 2 && q < 11 && d + Math.abs(q - 6.5) < 4.2) col = d + Math.abs(q - 6.5) < 2 ? '#c23b2e' : '#f1dfc3'; st(-512 + x * u + 8, y * 14 + 6, col); }
      rect(c, -164, H * .27, 328, H * .46, '#f1dfc3', 14); c.setLineDash([12, 9]); c.strokeStyle = '#c23b2e'; c.lineWidth = 4; c.strokeRect(-150, H * .295, 300, H * .41); c.setLineDash([]); t(c, '毛布', 0, H * .44, 128, 'maru', '#5b3220'); t(c, 'ココア', 0, H * .62, 62, 'maru', '#c23b2e');
      back(c, H, this, '#5b3220', '#f1dfc3');
    } },
  { id: 'oden', kind: 'can', price: 300, vol: '280g', hot: 1, metal: .35, raw: 'こんにゃく、うずら卵、ちくわ、つゆ、串',
    zh: ['關東煮罐', '關東煮', '湯也喝完才算吃過。'], ja: ['おでん缶', 'おでん', '汁まで飲んで、一人前。'], en: ['Oden in a Can', 'Oden', 'It doesn’t count until you drink the broth.'],
    draw(c, H) {
      fill(c, '#1d2f5c', H); c.fillStyle = '#16244a'; for (let i = 0; i < 8; i++) c.fillRect(-512 + i * 128 - 2, 0, 4, H * .62); c.fillStyle = '#c9a063'; c.fillRect(-512, 0, 1024, 20); t(c, 'おでん', 0, H * .28, 138, 'pott', '#fff', { mw: 400 }); fillWave(c, H, H * .62, '#e8b35c');
      c.strokeStyle = '#f3deb0'; c.lineWidth = 9; c.beginPath(); c.moveTo(-226, H * .78); c.lineTo(236, H * .78); c.stroke(); poly(c, [[-180, H * .9], [-62, H * .9], [-121, H * .64]], '#8d8a86'); for (const [x, y] of [[-130, .82], [-108, .86], [-146, .87], [-118, .75]]) circ(c, x, H * y, 3, '#3a3835'); circ(c, 4, H * .78, 56, '#fff3d6'); circ(c, -12, H * .75, 12, '#fff'); rect(c, 78, H * .7, 108, H * .16, '#f7e6c4', 12); rect(c, 78, H * .7, 108, 20, '#b5682c', 10); rect(c, 78, H * .83, 108, 20, '#b5682c', 10);
      back(c, H, this, '#1d2f5c', '#f6ead6');
    } },
  { id: 'dashi', kind: 'short', price: 150, vol: '185g', hot: 1, metal: .15, raw: 'あご、昆布、うどん待ち',
    zh: ['可以喝的高湯', '高湯', '一直在等烏龍麵。沒來。'], ja: ['のむだし', 'だし', 'うどんを待っている。来ない。'], en: ['Drinkable Dashi', 'Fish broth', 'Waiting for the udon. No udon.'],
    draw(c, H) {
      fill(c, '#f5f0e2', H); c.save(); c.beginPath(); c.rect(-512, H * .62, 1024, H); c.clip(); for (let y = 0; y < 9; y++) for (let x = -1; x < 17; x++) { const px = -512 + x * 64 + (y % 2) * 32, py = H * .7 + y * 17; for (const [q, k] of [[32, '#f5f0e2'], [30, '#1f4e79'], [23, '#f5f0e2'], [19, '#1f4e79'], [12, '#f5f0e2'], [8, '#1f4e79']]) { c.beginPath(); c.arc(px, py, q, 0, TAU); c.fillStyle = k; c.fill(); } } c.restore();
      c.save(); c.translate(112, H * .47); c.rotate(-.42); c.fillStyle = '#1f4e79'; c.beginPath(); c.moveTo(-104, 0); c.quadraticCurveTo(-40, -30, 70, -5); c.lineTo(112, -32); c.lineTo(100, 4); c.lineTo(116, 40); c.lineTo(68, 9); c.quadraticCurveTo(-40, 28, -104, 0); c.fill(); poly(c, [[-40, -14], [40, -92], [18, -8]], '#6d97bd'); poly(c, [[-30, 12], [30, 70], [18, 8]], '#6d97bd'); circ(c, -80, -4, 5, '#f5f0e2'); c.restore();
      t(c, 'のむ', -118, H * .15, 62, 'yuji', '#c23b2e'); vt(c, 'だし', -58, H * .22 + 24, 168, 'yuji', '#15293d', { lead: .98 });
      back(c, H, this, '#15293d', '#f5f0e2');
    } },
  { id: 'yuzu', kind: 'spet', price: 150, vol: '280ml', hot: 1, liquid: '#f0c94a', cap: '#f08a1d', raw: 'ゆず、はちみつ、湯けむり',
    zh: ['柚子湯心情', '蜂蜜柚子', '甜度泡到肩膀。'], ja: ['ゆず湯気分', 'はちみつゆず', '肩まで浸かる甘さ。'], en: ['Yuzu Bath', 'Honey yuzu', 'Sweet, up to the shoulders.'],
    draw(c, H) {
      fill(c, '#fff4c9', H); fillWave(c, H, H * .66, '#8fcfd0'); const y = (x, q, s) => { circ(c, x, q, s, '#f7c21a'); circ(c, x - s * .3, q - s * .32, s * .2, '#ffe88a'); poly(c, [[x, q - s], [x + s * .5, q - s * 1.4], [x + s * .36, q - s * .86]], '#3f8a3a'); };
      c.fillStyle = '#9a6a42'; c.beginPath(); c.moveTo(24, H * .8); c.lineTo(24, H * .5); c.quadraticCurveTo(28, H * .36, 86, H * .37); c.lineTo(150, H * .39); c.quadraticCurveTo(206, H * .42, 206, H * .52); c.quadraticCurveTo(204, H * .62, 150, H * .61); c.lineTo(136, H * .8); c.closePath(); c.fill(); elli(c, 52, H * .37, 13, 17, -.2, '#7a5230'); circ(c, 118, H * .45, 6, '#2a180c'); elli(c, 196, H * .5, 9, 13, 0, '#5d3a20'); y(78, H * .27, 27); y(-150, H * .76, 32); y(-216, H * .84, 24); y(236, H * .82, 30); c.save(); c.globalAlpha = .92; fillWave(c, H, H * .75, '#a9dcdb'); c.restore();
      t(c, 'ゆず湯', -96, H * .29, 86, 'moch', '#d4570f', { mw: 230 }); t(c, '気分', -96, H * .52, 72, 'moch', '#d4570f', { mw: 200 });
      back(c, H, this, '#6b3a10', '#fff4c9');
    } },
  { id: 'neko', kind: 'short', price: 140, vol: '190g', hot: 1, metal: .1, raw: 'コーヒー、牛乳、待つ時間',
    zh: ['貓舌歐蕾', '咖啡歐蕾', '溫溫的。剛好。'], ja: ['猫舌オレ', 'カフェオレ', 'ぬるい。ちょうどいい。'], en: ['Cat-Tongue au Lait', 'Café au lait', 'Lukewarm. Perfect.'],
    draw(c, H) {
      fill(c, '#d8a978', H); for (const ox of [-512, 0, 512]) { c.save(); c.translate(ox, 0); poly(c, [[-190, H * .46], [-176, H * .1], [-66, H * .27]], '#fff6e6'); poly(c, [[190, H * .46], [176, H * .1], [66, H * .27]], '#7b4a2b'); poly(c, [[-166, H * .34], [-160, H * .18], [-108, H * .27]], '#f2a7a0'); poly(c, [[166, H * .34], [160, H * .18], [108, H * .27]], '#f2a7a0'); elli(c, 0, H * .5, 200, 168, 0, '#fff6e6'); c.save(); c.beginPath(); c.ellipse(0, H * .5, 200, 168, 0, 0, TAU); c.clip(); elli(c, 130, H * .3, 130, 120, .4, '#7b4a2b'); c.restore(); c.strokeStyle = '#2a1a10'; c.lineWidth = 10; c.lineCap = 'round'; for (const s of [-1, 1]) { c.beginPath(); c.arc(s * 88, H * .49, 27, Math.PI * 1.08, Math.PI * 1.92); c.stroke(); c.lineWidth = 4; for (const k of [-1, 0, 1]) { c.beginPath(); c.moveTo(s * 128, H * .57 + k * 14); c.lineTo(s * 216, H * .565 + k * 27); c.stroke(); } c.lineWidth = 10; } poly(c, [[-14, H * .545], [14, H * .545], [0, H * .575]], '#d86a62'); c.lineWidth = 7; c.beginPath(); c.moveTo(-44, H * .6); c.quadraticCurveTo(-20, H * .645, 0, H * .595); c.quadraticCurveTo(20, H * .645, 44, H * .6); c.stroke(); c.beginPath(); c.roundRect(-22, H * .622, 44, 58, 22); c.fillStyle = '#ee7d78'; c.fill(); c.restore(); }
      t(c, '猫舌オレ', 0, H * .885, 92, 'dela', '#3b2010', { mw: 372 }); t(c, 'ぬるめ', 178, H * .115, 34, 'maru', '#fff', { rot: .2 });
      back(c, H, this, '#3b2010', '#fff6e6');
    } },
  { id: 'nazo', kind: 'can', price: 100, vol: '？', metal: .85, rough: .25, special: 1,
    zh: ['出來什麼是什麼', '？？？', ''], ja: ['なにがでるかな', '？？？', ''], en: ['Mystery Can', '???', ''],
    draw(c, H) { fill(c, metal(c, '#8f959c', '#d6dade', '#ffffff'), H); for (let i = 0; i < 8; i++) t(c, '？', -448 + i * 128, H * (i % 2 ? .14 : .9), 88, 'dela', 'rgba(216,64,43,.22)', { rot: i % 2 ? .3 : -.25 }); t(c, '？', 0, H * .43, 330, 'dela', '#d8402b'); t(c, 'なにがでるかな', 0, H * .82, 42, 'moch', '#23262b', { mw: 340 }); } },

  // ── not on the shelf
  { id: 'kibi', kind: 'can', price: 100, vol: '350ml', secret: 1, place: 'snow', metal: .15, raw: 'とうきび、牛乳、なまら寒い朝',
    zh: ['玉米牛奶', '小樽限定', '這裡的人把玉米叫做「とうきび」。'], ja: ['とうきびミルク', '小樽限定', 'トウモロコシを、ここではこう呼ぶ。'], en: ['Tōkibi Milk', 'Otaru only', 'Tōkibi is what they call corn up here.'],
    draw(c, H) {
      fill(c, '#fdfbf3', H); const r = rnd(9); c.fillStyle = '#1d1c1c'; for (const [x, y, a, b] of [[-420, .2, 90, 60], [-250, .7, 80, 100], [-480, .85, 70, 50], [250, .16, 80, 60], [420, .5, 90, 110], [300, .86, 80, 44], [-190, .1, 50, 36]]) { c.beginPath(); for (let i = 0; i <= 20; i++) { const g = i / 20 * TAU, n = 1 + .22 * Math.sin(g * 3 + x); const px = x + Math.cos(g) * a * n, py = H * y + Math.sin(g) * b * n; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.fill(); }
      c.save(); c.translate(0, H * .4); c.rotate(.32); elli(c, 0, 0, 72, 172, 0, '#f7b500'); for (let y = -7; y <= 7; y++) for (let x = -2; x <= 2; x++) if (Math.abs(x) * 27 < 66 * Math.sqrt(1 - (y / 7.8) ** 2)) rect(c, x * 27 - 12, y * 22 - 10, 24, 20, y % 2 ? '#ffd048' : '#ffc21f', 7); c.fillStyle = '#3d8b3d'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(0, 190); c.quadraticCurveTo(s * 130, 100, s * 92, -50); c.quadraticCurveTo(s * 50, 80, 0, 190); c.fill(); } c.restore();
      t(c, 'とうきび', 0, H * .78, 92, 'moch', '#c23b2e', { st: '#fdfbf3', lw: 22, mw: 370 }); t(c, 'ミルク', 0, H * .92, 60, 'moch', '#1d1c1c', { st: '#fdfbf3', lw: 16 }); back(c, H, this, '#1d1c1c', '#fdfbf3');
    } },
  { id: 'mix', kind: 'can', price: 100, vol: '350ml', secret: 1, place: 'rain', metal: .2, raw: 'みかん、桃、バナナ、牛乳、おまけ',
    zh: ['綜合果汁', '大阪限定', '別搖，已經混好了。'], ja: ['ミックスジュース', '大阪限定', 'ふらんといて。もう混ざっとる。'], en: ['Mixed Juice', 'Osaka only', 'Don’t shake it. It’s already mixed.'],
    draw(c, H) {
      fill(c, '#ffb68a', H); const P = ['#ffe27a', '#ff8f6b', '#fff1d0', '#f86f5c']; for (let k = 0; k < 9; k++) { c.beginPath(); for (let i = 0; i <= 128; i++) { const x = -512 + i * 8; c.lineTo(x, H * k / 8 + Math.sin(x / 1024 * TAU * 3 + k * .8) * 34); } c.lineTo(512, H); c.lineTo(-512, H); c.closePath(); c.fillStyle = P[k % 4]; c.fill(); }
      circ(c, 0, H * .46, 186, '#fffaf0'); circ(c, 0, H * .46, 172, null, '#e2452f', 6); t(c, 'ミックス', 0, H * .37, 88, 'rock', '#e2452f', { mw: 310 }); t(c, 'ジュース', 0, H * .54, 74, 'rock', '#e2452f', { mw: 300 }); t(c, 'なにわ純喫茶風', 0, H * .67, 26, 'maru', '#7a2a1c'); rect(c, -170, H * .85, 340, 54, '#e2452f', 27); t(c, 'もう混ざっとる', 0, H * .897, 34, 'dela', '#fff', { mw: 300 }); back(c, H, this, '#7a2a1c', '#fffaf0');
    } },
  { id: 'banpei', kind: 'can', price: 100, vol: '350ml', secret: 1, place: 'rice', metal: .2, fizz: 1, raw: '晩白柚（入りきらず）、炭酸',
    zh: ['晚白柚汽水', '熊本限定', '最難的是把它塞進罐子裡。'], ja: ['晩白柚ソーダ', '熊本限定', '缶に入れるのが、いちばん大変だった。'], en: ['Banpeiyu Soda', 'Kumamoto only', 'The hard part was fitting it in the can.'],
    draw(c, H) {
      fill(c, '#2f8f4e', H); for (const ox of [-512, 0, 512]) { const g = c.createRadialGradient(ox - 90, H * .3, 30, ox, H * .52, 330); g.addColorStop(0, '#fbf7a0'); g.addColorStop(.6, '#e8dc4c'); g.addColorStop(1, '#a9b12c'); circ(c, ox, H * .54, 262, g); } const r = rnd(3); for (let i = 0; i < 420; i++) { const x = r() * 1024 - 512, y = r() * H; circ(c, x, y, 2.4, 'rgba(130,130,20,.28)'); } poly(c, [[-4, H * .1], [80, -14], [118, 30], [20, H * .12]], '#1f6b37');
      vt(c, '晩白柚', 0, H * .27, 138, 'dela', '#1d4d2b', { lead: .98 }); rect(c, 92, H * .66, 104, 104, '#d8402b', 52); t(c, 'でかい', 144, H * .752, 34, 'dela', '#fff', { mw: 92 }); t(c, 'SODA', -140, H * .84, 40, 'anton', '#1d4d2b', { rot: -Math.PI / 2 }); back(c, H, this, '#1d4d2b', '#f2ee9a');
    } },
  { id: 'shima', kind: 'can', price: 100, vol: '350ml', secret: 1, place: 'sea', metal: .3, fizz: 1, raw: 'レモン、海、連絡船の時刻表',
    zh: ['小島檸檬水', '瀨戶內限定', '有幾座島，就有幾分酸。'], ja: ['島レモネード', '瀬戸内限定', '島の数だけ、すっぱい。'], en: ['Island Lemonade', 'Setouchi only', 'One sour note per island.'],
    draw(c, H) {
      fill(c, grad(c, H, [0, '#fdf0c0'], [.42, '#f8d9a0'], [.43, '#2f86a8'], [1, '#0d4566']), H); circ(c, 0, H * .4, 104, '#ffd21f'); poly(c, [[-116, H * .4], [-98, H * .37], [-98, H * .43]], '#ffd21f'); poly(c, [[120, H * .4], [98, H * .36], [98, H * .44]], '#ffd21f');
      for (const [x, w, h, k] of [[-430, 150, 60, '#5f9b86'], [-220, 210, 92, '#3f7d6c'], [230, 240, 108, '#3f7d6c'], [440, 160, 66, '#5f9b86'], [-20, 120, 34, '#2c6457'], [512, 100, 50, '#3f7d6c'], [-512, 100, 50, '#3f7d6c']]) { c.beginPath(); c.moveTo(x - w / 2, H * .47); c.quadraticCurveTo(x - w * .1, H * .47 - h * 1.7, x + w / 2, H * .47); c.closePath(); c.fillStyle = k; c.fill(); }
      c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 4; for (let i = 0; i < 30; i++) { const x = -500 + (i * 173) % 1000, y = H * (.52 + (i % 9) * .05); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 12, y - 8, x + 24, y); c.quadraticCurveTo(x + 36, y + 8, x + 48, y); c.stroke(); } t(c, '島', -98, H * .69, 158, 'yuji', '#fff'); t(c, 'レモ', 74, H * .63, 74, 'yuji', '#ffe36a'); t(c, 'ネード', 82, H * .78, 74, 'yuji', '#ffe36a', { mw: 200 }); back(c, H, this, '#0d4566', '#fdf0c0');
    } },
  { id: 'purin', kind: 'short', price: 100, vol: '190g', secret: 1, metal: .1, raw: '卵、牛乳、カラメル、遠心力',
    zh: ['搖搖布丁', '隱藏款', '搖過頭，變成飲料了。'], ja: ['ふるプリン', 'かくれ商品', 'ふりすぎて、飲み物になった。'], en: ['Shake-It Pudding', 'Hidden item', 'Shook it too much. Now it’s a drink.'],
    draw(c, H) {
      fill(c, '#ffd86b', H); c.fillStyle = '#6b2f12'; c.beginPath(); c.moveTo(-512, 0); c.lineTo(512, 0); c.lineTo(512, H * .24); for (let i = 0; i < 8; i++) { const x = 512 - i * 128; c.bezierCurveTo(x - 20, H * (.24 + (i % 3) * .1), x - 60, H * (.3 + (i % 2) * .12), x - 64, H * .24); c.bezierCurveTo(x - 72, H * .16, x - 110, H * .17, x - 128, H * .24); } c.closePath(); c.fill();
      [...'ふるプリン'].forEach((ch, i) => t(c, ch, [-104, 62, -140, 0, 136][i], H * [.47, .5, .7, .68, .71][i], 134, 'moch', '#6b2f12', { rot: [-.22, .18, .14, -.12, .2][i] })); t(c, '10回ふってください', 0, H * .92, 34, 'maru', '#6b2f12'); back(c, H, this, '#6b2f12', '#fff0be');
    } },
  { id: 'mu', kind: 'can', price: 100, vol: '0ml', secret: 1, metal: .05, rough: .5, raw: '',
    zh: ['無', '隱藏款', '很輕。是空的。'], ja: ['無', 'かくれ商品', '軽い。からだ。'], en: ['Nothing', 'Hidden item', 'Very light. It’s empty.'],
    draw(c, H) { fill(c, '#f6f5f2', H); t(c, '無', 0, H * .5, 40, 'shippo', '#77746c'); } },
  { id: 'kin', kind: 'short', price: 0, vol: '185g', secret: 1, metal: 1, rough: .18, raw: '金箔（気持ち）、砂糖、運',
    zh: ['金的微糖', '中獎限定', '只有中獎的人知道有多甜。'], ja: ['金の微糖', '当たり限定', '当たった人しか知らない甘さ。'], en: ['Golden Low Sugar', 'Winners only', 'Only winners know how sweet it is.'],
    draw(c, H) {
      fill(c, metal(c, '#b8862b', '#f0c64f', '#fff3b0'), H); c.save(); c.translate(0, H * .47); for (let i = 0; i < 48; i++) { c.rotate(TAU / 48); poly(c, [[-7, -200], [7, -200], [18, -640], [-18, -640]], 'rgba(255,248,200,.5)'); } c.restore(); c.strokeStyle = '#8a1a14'; circ(c, 0, H * .47, 190, '#8a1a14'); circ(c, 0, H * .47, 174, null, '#f7dd86', 5); t(c, '当', 0, H * .46, 210, 'dela', '#f7dd86'); t(c, '金の微糖', 0, H * .9, 74, 'dela', '#8a1a14', { mw: 340 }); back(c, H, this, '#6b1410');
    } },
];

for (const [k, v] of Object.entries({ ramune: 'marble-run', mukuchi: 'coffee', bito: 'coffee', zangyo: 'cant-write-my-paper', orange: 'city-soundscape', sanji: 'sunlight', mizu: 'central-mountain-range', nazo: 'gacha-sho' })) D.find((d) => d.id === k).site = v;
export const DRINKS = [...D, ...SITES, ...SPECIALS];
export const byId = Object.fromEntries(DRINKS.map((d) => [d.id, d]));
export const SHELVES = [D.filter((d) => !d.secret), SITES];
export const COLLECT = DRINKS.filter((d) => !d.special);

/* ---------- made to order: six house templates for a can with your name on it ---------- */
const big = (c, s, H, col, o = {}) => { const n = [...s].length, y = o.y || .5; if (n <= 2) t(c, s, 0, H * y, 190, 'kaku', col, { mw: 380 }); else if (n <= 5) t(c, s, 0, H * y, 118, 'kaku', col, { mw: 390 }); else { const a = [...s], m = a.lastIndexOf(' ') > 0 ? a.lastIndexOf(' ') : Math.ceil(n / 2); t(c, a.slice(0, m).join('').trim(), 0, H * (y - .09), 96, 'kaku', col, { mw: 390 }); t(c, a.slice(m).join('').trim(), 0, H * (y + .09), 96, 'kaku', col, { mw: 390 }); } };
export const TEMPLATES = [
  { id: 'showa', dot: '#d8402b', draw(c, H, n, f) { fill(c, '#f6ead6', H); for (const y of [.06, .82]) rect(c, -512, H * y, 1024, H * .12, '#d8402b'); rect(c, -512, H * .2, 1024, 6, '#d8402b'); rect(c, -512, H * .79, 1024, 6, '#d8402b'); big(c, n, H, '#d8402b'); t(c, f, 0, H * .88, 40, 'kaku', '#f6ead6', { mw: 380 }); t(c, '特注', 0, H * .12, 40, 'kaku', '#f6ead6', { ls: 16 }); } },
  { id: 'fizz', dot: '#28a6d9', draw(c, H, n, f) { fill(c, grad(c, H, [0, '#7fd6f2'], [1, '#1277b8']), H); const r = rnd(8); for (let i = 0; i < 130; i++) circ(c, r() * 1024 - 512, r() * H, 3 + r() * r() * 34, 'rgba(255,255,255,.16)', 'rgba(255,255,255,.55)', 2.4); big(c, n, H, '#fff', { y: .47 }); t(c, f, 0, H * .72, 44, 'kaku', '#fff', { mw: 370 }); } },
  { id: 'coffee', dot: '#c79a45', metal: .75, draw(c, H, n, f) { fill(c, metal(c, '#a87a2c', '#e6c06a', '#fff0b8'), H); circ(c, 0, H * .5, 216, '#1f1510'); circ(c, 0, H * .5, 201, null, '#e6c06a', 5); big(c, n, H, '#f6dd95', { y: .47 }); t(c, f, 0, H * .69, 34, 'kaku', '#e6c06a', { mw: 260 }); } },
  { id: 'tea', dot: '#3f7f56', draw(c, H, n, f) { D[0].draw.call({ ...D[0], ja: ['', '', ''] }, c, H); rect(c, -210, 0, 420, H, '#fafbf4'); big(c, n, H, '#1c4a31', { y: .45 }); t(c, f, 0, H * .72, 40, 'kaku', '#1c4a31', { mw: 370 }); rect(c, -36, H * .82, 72, 72, '#b7372a', 8); t(c, '茶', 0, H * .884, 48, 'kaku', '#fff'); } },
  { id: 'power', dot: '#dfff1f', metal: .4, draw(c, H, n, f) { fill(c, '#141416', H); for (let i = -14; i < 28; i++) { poly(c, [[-512 + i * 64, 0], [-480 + i * 64, 0], [-540 + i * 64, H * .12], [-572 + i * 64, H * .12]], '#dfff1f'); poly(c, [[-512 + i * 64, H * .88], [-480 + i * 64, H * .88], [-540 + i * 64, H], [-572 + i * 64, H]], '#dfff1f'); } big(c, n, H, '#dfff1f', { y: .47 }); t(c, f, 0, H * .74, 44, 'kaku', '#fff', { mw: 380 }); } },
  { id: 'milk', dot: '#f2a0ae', draw(c, H, n, f) { fill(c, '#fff', H); for (const [x, y, q] of [[-420, .2, 120], [-230, .85, 110], [250, .1, 110], [430, .7, 140], [230, .95, 80], [-512, .7, 80], [512, .1, 70]]) circ(c, x, H * y, q, '#f8c4cd'); big(c, n, H, '#c8485f', { y: .47 }); t(c, f, 0, H * .72, 42, 'kaku', '#33506e', { mw: 370 }); } },
];

export const custom = (tpl, name, flavor, hot) => { const T = TEMPLATES[tpl] || TEMPLATES[0]; return { id: 'custom', kind: 'can', price: 300, vol: '350ml', hot: hot ? 1 : 0, fizz: hot ? 0 : 1, metal: T.metal || .15, custom: { tpl, name, flavor }, zh: [name, flavor, ''], ja: [name, flavor, ''], en: [name, flavor, ''], draw(c, H) { T.draw(c, H, name, flavor); } }; };
