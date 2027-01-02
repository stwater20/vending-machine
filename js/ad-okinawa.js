// Original two-to-one cabinet poster. Keep the headline and action clear at 190 px.
export function okinawaAd(c, W, H) {
  c.save();
  c.scale(W / 1280, H / 640);
  const cream = '#fff4cd', sun = '#ffbd29', red = '#ed392a', coral = '#ff712a';
  const ink = '#093b48', sea = '#009697', light = '#67ddcf';
  function shape(color, draw) {
    c.beginPath(); draw(); c.closePath(); c.fillStyle = color; c.fill();
  }
  function disc(color, x, y, r) {
    shape(color, () => c.arc(x, y, r, 0, Math.PI * 2));
  }
  function bloom(x, y, size, angle) {
    c.save(); c.translate(x, y); c.rotate(angle); c.scale(size, size);
    for (let i = 0; i < 5; i++) {
      shape(red, () => {
        c.moveTo(0, 0);
        c.bezierCurveTo(-34, -48, -97, -111, -46, -154);
        c.bezierCurveTo(-21, -176, -1, -155, 12, -165);
        c.bezierCurveTo(65, -189, 112, -109, 62, -63);
        c.quadraticCurveTo(21, -29, 0, 0);
      });
      c.rotate(2 * Math.PI / 5);
    }
    disc(ink, 0, 0, 43);
    c.strokeStyle = sun; c.lineWidth = 12;
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(38, -18, 64, -93); c.stroke();
    for (const [u,v] of [[48,-90],[73,-104],[83,-82],[62,-68]]) disc(sun, u, v, 11);
    c.restore();
  }

  c.fillStyle = cream; c.fillRect(0, 0, 1280, 640);
  disc(sun, 201, 180, 146);
  shape(ink, () => {
    c.moveTo(0, 209); c.lineTo(75, 169); c.lineTo(112, 181);
    c.lineTo(155, 228); c.lineTo(202, 245); c.lineTo(278, 315);
    c.lineTo(0, 323);
  });
  // Long sweeps of sea, with short broken crests in the lee of the island.
  for (const [color, y] of [[light,281],[sea,353],[ink,525]]) {
    shape(color, () => {
      c.moveTo(0, y);
      c.bezierCurveTo(362, y - 40, 572, y + 123, 872, y + 74);
      c.quadraticCurveTo(1100, y + 34, 1280, y + 59);
      c.lineTo(1280, 640); c.lineTo(0, 640);
    });
  }
  for (const [x, y, w] of [[33,308,132],[182,338,86],[501,415,179],[572,465,128],[487,526,76],[1102,587,129]]) {
    shape(cream, () => {
      c.moveTo(x, y); c.quadraticCurveTo(x + w * .42, y - 19, x + w, y + 6);
      c.quadraticCurveTo(x + w * .43, y + 14, x, y);
    });
  }

  // A tilted, unlettered can with a matching flower on its paper band.
  c.save(); c.translate(366, 330); c.rotate(.19);
  shape(ink, () => {
    c.moveTo(-93,-214); c.lineTo(93,-214); c.lineTo(93,-183); c.lineTo(116,-149);
    c.lineTo(116,169); c.lineTo(91,210); c.lineTo(-91,210); c.lineTo(-116,169);
    c.lineTo(-116,-149); c.lineTo(-93,-183);
  });
  shape(cream, () => {
    c.moveTo(-80,-180); c.lineTo(80,-180); c.lineTo(101,-145); c.lineTo(101,165);
    c.lineTo(79,195); c.lineTo(-79,195); c.lineTo(-101,165); c.lineTo(-101,-145);
  });
  c.fillStyle = cream; c.fillRect(-81,-202,162,10);
  c.fillStyle = coral; c.fillRect(-101,-143,202,48); c.fillRect(-101,112,202,47);
  bloom(0, 7, .49, -.22);
  c.restore();

  shape(ink, () => {
    c.moveTo(124, 508); c.quadraticCurveTo(252, 578, 356, 578);
    c.quadraticCurveTo(253, 700, 124, 508);
  });
  bloom(127, 493, 1.02, -.19);
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = ink; c.font = '900 144px "Hiragino Sans", sans-serif';
  c.fillText('名前入り缶', 882, 184, 717);
  shape(cream, () => {
    c.arc(818, 462, 95, Math.PI / 2, Math.PI * 1.5);
    c.arc(1122, 462, 95, -Math.PI / 2, Math.PI / 2);
  });
  c.fillStyle = ink; c.font = '900 100px "Hiragino Sans", sans-serif';
  c.fillText('つくる', 921, 460, 289);
  c.lineWidth = 18; c.strokeStyle = red;
  c.beginPath(); c.moveTo(1081,462); c.lineTo(1169,462);
  c.moveTo(1127,420); c.lineTo(1169,462); c.lineTo(1127,504); c.stroke();
  c.restore();
}
