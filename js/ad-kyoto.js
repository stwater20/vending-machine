// Kyoto shop panel, with an indigo wave pattern and a single goldfish.
export function kyotoAd(c,W,H) {
  c.save();
  c.scale(W/1280,H/640);
  const ink='#182348', blue='#354b7a', ivory='#fff3ce', gold='#eeb85f';
  const red='#e83b22', darkRed='#ae2121', coral='#ff7740';
  const disk=(x,y,r,colour)=>{
    c.fillStyle=colour; c.beginPath(); c.arc(x,y,r,0,2*Math.PI); c.fill();
  };
  const arc=(x,y,r,colour,width)=>{
    c.strokeStyle=colour; c.lineWidth=width;
    c.beginPath(); c.arc(x,y,r,Math.PI,2*Math.PI); c.stroke();
  };
  const label=(text,x,y,size,colour)=>{
    c.fillStyle=colour;
    c.font='900 '+size+'px "Hiragino Sans", sans-serif';
    c.textAlign='center'; c.textBaseline='middle';
    c.fillText(text,x,y);
  };
  const blossom=(x,y,r,colour,centre)=>{
    c.save(); c.translate(x,y);
    for(let i=0;i<5;i++){
      disk(0,-.55*r,.45*r,colour); c.rotate(2*Math.PI/5);
    }
    disk(0,0,.22*r,centre); c.restore();
  };
  function waves(left,right,y,rows,r,ground,thread) {
    for(let j=0;j<rows;j++) {
      for(let x=left+j%2*r;x<right+r;x+=2*r) {
        disk(x,y,r,ground);
        for(let a=.25;a<=1;a+=.22) arc(x,y,r*a,thread,r*.084);
      }
      y+=.66*r;
    }
  }

  // The large moon doubles as the light behind the can.
  c.fillStyle=ink; c.fillRect(0,0,1280,640);
  disk(1120,311,360,gold);
  c.fillStyle='#ffdb89';
  c.fillRect(1001,134,290,20); c.fillRect(1158,172,122,12);
  waves(-95,1375,606,4,98,ink,blue);
  for(const y of [15,625]){
    c.fillStyle=gold; c.fillRect(0,y-4,1280,8);
  }
  blossom(1205,273,48,ivory,red);
  blossom(1244,349,21,red,gold);

  // An enamel name can with rolled metal seams and a plum crest.
  c.save(); c.translate(1002,320); c.rotate(.19);
  c.beginPath();
  c.moveTo(-143,-266); c.lineTo(143,-266);
  c.bezierCurveTo(140,-228,171,-238,171,-194);
  c.lineTo(171,208); c.bezierCurveTo(171,243,143,241,143,266);
  c.quadraticCurveTo(0,286,-143,266);
  c.bezierCurveTo(-143,241,-171,243,-171,208);
  c.lineTo(-171,-194); c.bezierCurveTo(-171,-238,-140,-228,-143,-266);
  c.closePath();
  c.strokeStyle=ink; c.lineWidth=20; c.stroke();
  c.save(); c.clip();
  c.fillStyle=ivory; c.fillRect(-180,-280,360,560);
  c.fillStyle=red; c.fillRect(-180,-270,360,77);
  c.fillStyle=gold; c.fillRect(-180,-185,360,12);
  waves(-220,218,181,6,56,ink,gold);
  disk(0,-20,127,red); disk(0,-20,115,ivory);
  label('京',0,-15,172,ink);
  blossom(104,89,35,red,ivory);
  const sheen=c.createLinearGradient(-171,0,171,0);
  for(const [u,v] of [[0,'#2d18395c'],[.16,'#ffffff50'],[.25,'#ffffff00'],[.73,'#2d183900'],[1,'#2d183981']]) sheen.addColorStop(u,v);
  c.fillStyle=sheen; c.fillRect(-175,-280,350,560);
  c.restore();
  for(const y of [-266,263]) {
    c.fillStyle=ink; c.fillRect(-154,y-15,308,31);
    c.fillStyle='#bbc8cf'; c.fillRect(-145,y-8,290,17);
    c.fillStyle='white'; c.fillRect(-121,y-8,151,10);
  }
  c.restore();

  label('お名前缶',383,174,170,'#84373d');
  label('お名前缶',383,162,170,ivory);
  // Wide, high contrast lettering survives the cabinet's 190-pixel panel.
  c.lineCap='round'; c.strokeStyle=ivory; c.lineWidth=173;
  c.beginPath(); c.moveTo(151,395); c.lineTo(395,395); c.stroke();
  label('作る',236,400,119,ink);
  c.strokeStyle=red; c.lineWidth=24; c.lineJoin='round';
  c.beginPath(); c.moveTo(368,395); c.lineTo(436,395);
  c.moveTo(404,359); c.lineTo(440,395); c.lineTo(404,431); c.stroke();

  // A fan tail crossing the wave repeat, with three hand-drawn fin rays.
  c.save(); c.translate(639,406); c.rotate(.12);
  c.beginPath();
  c.moveTo(35,-62);
  c.bezierCurveTo(100,-80,153,-147,210,-122);
  c.bezierCurveTo(154,-95,201,-62,115,-31);
  c.bezierCurveTo(188,-50,218,9,293,-14);
  c.bezierCurveTo(257,62,208,68,125,37);
  c.bezierCurveTo(180,92,155,144,232,148);
  c.bezierCurveTo(77,182,123,49,22,76);
  c.bezierCurveTo(-115,126,-150,-25,-55,-67);
  c.bezierCurveTo(-39,-107,27,-114,62,-104);
  c.quadraticCurveTo(37,-87,35,-62);
  c.closePath();
  c.lineWidth=12; c.strokeStyle=ivory; c.stroke(); c.fillStyle=red; c.fill();
  c.strokeStyle=coral; c.lineWidth=13; c.beginPath();
  c.moveTo(54,-19); c.quadraticCurveTo(128,-34,154,-83);
  c.moveTo(83,0); c.quadraticCurveTo(198,33,236,17);
  c.moveTo(63,32); c.quadraticCurveTo(132,48,141,107); c.stroke();
  c.fillStyle=gold; c.beginPath(); c.moveTo(-16,-17);
  c.quadraticCurveTo(37,-20,58,40); c.quadraticCurveTo(-7,46,-16,-17); c.fill();
  disk(-60,-14,25,ivory); disk(-65,-14,16,ink); disk(-69,-19,6,ivory);
  c.strokeStyle=darkRed; c.lineWidth=8;
  c.beginPath(); c.moveTo(-25,-29); c.quadraticCurveTo(-15,8,-38,30); c.stroke();
  c.restore();
  for(const [x,y,r] of [[537,336,13],[508,286,20]]) {
    disk(x,y,r,ivory); disk(x,y,r*.59,ink);
  }
  c.restore();
}
