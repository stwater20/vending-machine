// A pair of officers from the neighbourhood cat patrol. Everything lives only for this scene.
import { T, Kit, std, glow, canvasTex, ease, dispose } from './gfx.js';

function badge(k, mat, x, y, z, r) {
  for (let n = 0; n < 5; n++) {
    const a = n * Math.PI * .4;
    k.cyl(mat, .04, r * .44, r, x + Math.sin(a) * r * .5, y + Math.cos(a) * r * .5, z, 0, 0, -a, 5);
  }
}

function sneaker(g) {
  const k = new Kit(), sole = std('#fff4dc'), red = std('#cd3424'), blue = std('#30597c'), ink = std('#272136');
  k.cyl(blue, 8, 11, 63, 49, -13, 8, -.18, 0, 1.23);
  k.cyl(std('#6698b2'), 9, 9, 6, 21, -3, 3, -.18, 0, 1.23);
  k.box(sole, 5, 36, 14, -2, 2, 0, 0, 0, -.09, 2.4);
  k.box(red, 11, 34, 13, 4, 2, 0, 0, 0, -.09, 4.5);
  k.box(red, 14, 18, 15, 12, -4, 0, 0, 0, 0, 4);
  k.ball(sole, 6.6, 4, 16, 0, [1, .88, 1]);
  k.cyl(sole, 4, 4, 1, 11, -6, 7.5, Math.PI / 2);
  badge(k, ink, 11, -6, 8, 3);
  for (let i = 0; i < 4; i++) {
    const y = 1 + i * 3, x = 15 - i * 2;
    k.tube(sole, [[x - 3, y, 6.9], [x + 3, y, 4], [x + 3, y, -4]], .74);
  }
  k.build(g);
}
function patrol(g) {
  const k = new Kit(), ink = std('#111827', .34), navy = std('#263a60'), sky = std('#8ac0ea');
  const gold = std('#ffbe3d', .27, .32), cream = std('#fff1d9'), silver = std('#9eacbc', .24, .6), pink = std('#ef837f');
  const black = glow('#191320'), white = glow('#ffffff');
  const ring = (x, y, z, r, thick) => k.geo(silver, new T.TorusGeometry(r, thick, 10, 40), x, y, z);
  for (const side of [-1, 1]) {
    const x = side * 27, fur = std(side === -1 ? '#f5ac54' : '#b3c0ca');
    // Double-breasted jacket and a peaked cap with a gold star.
    k.box(navy, 38, 32, 24, x, -27, -1, 0, 0, 0, 9);
    k.box(sky, 15, 12, 2, x, -19, 11, 0, 0, .78);
    k.box(ink, 4, 14, 2, x, -23, 12, 0, 0, 0, .9);
    k.box(gold, 9, 5, 2, x + side * 12, -22, 11, 0, 0, 0, .9);
    k.ball(fur, 20, x, 0, 0, [1.07, .9, .83]);
    k.ball(cream, 14, x, -6, 3, [1.37, .84, .98]);
    for (const d of [-1, 1]) {
      k.cyl(fur, .4, 9, 17, x + d * 16, 13, 0, 0, 0, -.38 * d, 4);
      k.cyl(pink, .2, 4, 10, x + d * 17, 14, 3, 0, 0, -.38 * d, 4);
      k.ball(black, 2.1, x + d * 8, .1, 15.2, [1, 1.35, .7]);
      k.ball(white, .57, x + d * 8 - .6, 1, 16.58);
      k.box(ink, 7, 1.5, 1.5, x + d * 8, 4.1, 15, 0, 0, .4 * d, .6);
      k.ball(pink, 1.7, x + d * 13, -4, 13.1, [1.54, .65, 1]);
      for (const j of [0, 1]) k.box(ink, 8, .54, .51, x + d * 18, -5 - j * 3, 11, 0, 0, (.18 - j * .4) * d);
      k.tube(ink, [[x, -4, 17.1], [x + 2 * d, -6, 17], [x + 4.4 * d, -5.5, 16.6]], .44, 9);
    }
    k.ball(ink, 1.4, x, -3.4, 17.1, [1.2, .82, .65]);
    k.cyl(navy, 16.8, 13.5, 7, x, 16, 3, .1, 0, -.045 * side);
    k.cyl(ink, 14.2, 14.8, 4, x, 10.6, 3, .1);
    k.cyl(gold, 14.8, 15, .9, x, 10.3, 3, .1);
    k.ball(ink, 14, x, 8.4, 10, [1, .13, .85]);
    badge(k, gold, x, 15, 19.3, 5.5);
    k.ball(cream, 6, x + side * 11, -30, 15);
    k.ball(cream, 6, x - side * 13, -18, 16);
    // Cuffs and short chain held between both officers.
    ring(side * 11, -26, 22, 7.8, 1.55);
    k.box(silver, 7, 5, 3, side * 11, -19, 22, 0, 0, 0, .9);
    k.ball(black, .87, side * 11, -19, 23.5);
    ring(side * 2, -27, 22, 2.4, .73);
  }
  k.box(ink, 102, 17, 8, 0, -44, 14, 0, 0, 0, 3);
  const mark = canvasTex(512, 128, c => {
    c.fillStyle = '#182334'; c.fillRect(0, 0, 512, 128); c.fillStyle = '#fff8e6';
    c.textAlign = 'center'; c.font = '900 98px Arial'; c.fillText('POLICE', 256, 98, 455);
  });
  k.geo(glow('#ffffff', 1, { map: mark }), new T.PlaneGeometry(44, 11), 0, -44, 18.1);
  const lamps = ['#ff2439', '#2580ff'].map((color, i) => {
    const light = new T.PointLight(color, 0, 90), lens = glow(color);
    light.position.set(i ? 36 : -36, -42, 36); g.add(light);
    k.box(lens, 23, 10, 6, light.position.x, -44, 18, 0, 0, 0, 2);
    k.box(white, 17, 1.1, 1, light.position.x, -42, 21, 0, 0, 0, .45);
    return { light, lens, base: lens.color.clone() };
  });
  k.build(g, { cast: false });
  return lamps;
}
export async function arrest({ M, V, snd }) {
  const root = new T.Group(), foot = new T.Group(), cops = new T.Group(), stars = new T.Group();
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const k = new Kit(), yellow = glow('#ffda35', 1.4), angle = M.group.rotation.z;
  sneaker(foot);
  const lamps = patrol(cops);
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5;
    k.box(yellow, i % 2 ? 2 : 4, 12 + i % 3 * 4, .8, Math.sin(a) * 25, Math.cos(a) * 25, 0, 0, 0, -a, .4);
  }
  k.build(stars); stars.position.set(0, 62, 33); cops.visible = stars.visible = false;
  root.add(cops, foot, stars); V.scene.add(root);
  try {
    if (!still) await V.tween(.34, e => {
      foot.position.set(62 * (1 - e), -29 + e * 91, 96 - 84 * e);
      foot.rotation.set(.2, -.78, -.87 + e * .59);
    }, ease.in);
    else foot.position.set(0, 62, 15);
    snd.gakon(); stars.visible = true;
    if (!still) { V.shake = .84; navigator.vibrate?.(35); }
    await V.tween(.47, (e, t) => {
      if (still) return;
      M.group.rotation.z = angle + Math.sin(t * 12) * .048 * (1 - t) ** 2;
      stars.scale.setScalar(.64 + e * .85); stars.rotation.z = .2 * e;
      foot.position.set(68 * e, 62 - 105 * e, 12 + 66 * e);
    }, ease.out);
    stars.visible = foot.visible = false; cops.visible = true;
    for (let i = 0; i < 4; i++) snd.tone(i % 2 ? 960 : 520, .49, .077, { type: 'triangle', to: i % 2 ? 500 : 990, when: .34 * i, atk: .11 });
    await V.tween(1.55, (_, t) => {
      const a = still ? 1 : ease.back(Math.min(1, t * 2));
      cops.position.set(0, -64 + 155 * a, 62); cops.rotation.z = (1 - a) * -.09;
      lamps.forEach(({ light, lens, base }, i) => {
        const f = still ? .5 : .5 + .5 * Math.sin(4 * Math.PI * t + i * Math.PI);
        light.intensity = 800 * f; lens.color.copy(base).multiplyScalar(.42 + 3 * f);
      });
    });
    snd.meow(); snd.metal(1440, .25, .08, .27);
    return () => dispose(root);
  } catch (e) { dispose(root); throw e; }
  finally { M.group.rotation.z = angle; }
}
