// A Tokyo coin lot at blue hour. Original labels, architecture and props.
// Reference photographs, creators and licence links are listed on the walk guide.
import { T, Kit, std, glow, weather, canvasTex, rng, TAU } from './gfx.js';

function tokyo(X) {
  const G = X.group, k = new Kit(), r = rng(446);
  const dark = std('#182335', .44), iron = weather(std('#879aa7', .47, .42), [.035, .1, .15, .25]);
  const enamel = std('#ede8d9', .34, .24), blue = std('#15518b', .3, .2), yellow = std('#ffc938', .45);
  const glass = std('#102131', .12, .34), lamp = glow('#fff4d5', 2), stop = glow('#ff4316', 1.6);
  const text = (c, value, x, y, px, col, max) => {
    c.fillStyle = col; c.textBaseline = 'middle'; c.textAlign = 'center';
    c.font = '900 ' + px + 'px "Hiragino Sans","Noto Sans JP","PingFang TC",sans-serif';
    c.fillText(value, x, y, max || 500);
  };
  const print = (w, h, draw, lum = 1) => glow('#fff', lum, { map: canvasTex(w, h, draw) });
  // Neon above an office district. Recessed windows, rooftop plant and railway wires.
  const wall = ['#5a5864','#393e50','#5f646e','#3b4554'].map(c=>std(c));
  const panes = ['#ffd698','#ffc483','#b9d9ff','#8ed6e5','#384566','#202a3d'].map(c=>glow(c,.86));
  for (let i = -7; i <= 7; i++) {
    const x = i * 318, z = -1160 - r() * 480, h = 490 + Math.floor(r() * 14) * 84;
    k.box(wall[(i+7)%4], 305, h, 230, x, h / 2, z - 115);
    k.box(dark, 124, 38, 72, x - 42, h + 19, z - 53);
    k.cyl(iron, 1.8, 3.2, 80, x + 80, h + 40, z - 32);
    k.ball(stop, 3.6, x + 80, h + 80, z - 32);
    for (let y = 65; y < h - 20; y += 84) {
      k.box(dark, 302, 52, 5, x, y, z);
      for (let j=-2;j<=2;j++) k.plane(panes[r() < .68 ? 4+(r()*2|0) : r()*4|0], 43, 40, x + 56*j, y, z + 3);
    }
  }
  for (let i=0;i<8;i++) k.wire(dark, [-960, 396+i*13, -294], [1080, 473+i*18, -286], 60 + r()*166, 1.25);
  for (let i=0;i<3;i++) {
    const x=-532+i*531;
    k.box(wall[1], 528, 290, 200, x, 145, -905);
    k.box(dark, 530, 13, 22, x, 293, -800);
    for(let j=0;j<5;j++) {
      k.box(dark, 87, 106, 8, x-207+104*j, 186, -801);
      for(const d of [-1,1]) k.plane(panes[r()*5|0], 36, 95, x-207+104*j+20*d, 186, -796);
    }
    for(const y of [111,120,139,151]) k.box(iron, 530, 4, 4, x, y, -766);
    for(let j=-12;j<=12;j++) k.box(iron, 2, 40, 2, x+j*21, 130, -766);
  }
  const vertical = print(168, 840, c=>{
    c.fillStyle='#702345';c.fillRect(0,0,168,840);
    [...'スナック月'].forEach((s,i)=>text(c,s,84,100+i*159,124,'#ffe8bc',146));
  },1.6);
  k.box(dark, 78, 360, 48, -442, 290, -755);
  k.plane(vertical,70,350,-442,290,-729);
  // A glistening asphalt surface with patched paint and a chain-link boundary.
  const mir=X.mirror(), road=std('#393849',.58);
  road.userData.pars='uniform sampler2D uMir; uniform mat4 uMirM;';
  road.userData.uniforms={uMir:{value:mir.texture},uMirM:{value:mir.matrix}};
  weather(road,[.01,.18,.2,0],.35,`
    vec4 mp=uMirM*vec4(vWp,1.);
    float puddle=smoothstep(.35,.67,texture2D(uNz,vWp.xz*.003).r);
    vec2 uv=mp.xy/mp.w+(n2.rg-.5)*vec2(.009,.032);
    vec3 c=textureLod(uMir,uv,2.8-puddle*1.3).rgb;
    totalEmissiveRadiance+=c*(.06+.28*puddle)*pow(1.-abs(normalize(cameraPosition-vWp).y),2.);
  `);
  const floor=new T.Mesh(new T.PlaneGeometry(3600,3600),road);
  floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;G.add(floor);mir.hide=[floor];
  const paint=weather(std('#f4edcf'),[.09,.17,.26,.15]);
  for(let i=-4;i<=4;i++) {
    const x=i*205;
    k.box(paint,9,.23,465,x,.08,-413);
    k.box(paint,120,.23,9,x,.08,-182);
    for(const a of [-1,1]) {
      k.box(iron,52,12,16,x+102+a*57,6,-590,0,0,0,3);
      k.box(yellow,14,5,1,x+102+a*57,7,-581);
    }
  }
  k.box(yellow,660,.35,8,103,.1,54);
  for (let x=-510; x<144; x+=108) {
    k.cyl(iron,2.6,2.6,144,x,72,-108);
    k.ball(iron,2.8,x,144,-108);
    k.box(iron,108,4,4,x+54,142,-108);
    k.box(iron,108,10,9,x+54,5,-108);
  }
  const wire=print(128,128,c=>{
    c.lineWidth=6;c.strokeStyle='#707e8d';
    c.beginPath();c.moveTo(0,0);c.lineTo(128,128);c.moveTo(0,128);c.lineTo(128,0);c.stroke();
  },.54);
  wire.map.wrapS=wire.map.wrapT=T.RepeatWrapping;wire.map.repeat.set(49,10);
  wire.alphaTest=.35;k.plane(wire,648,130,-186,75,-108);
  // A pair of small kei vans parked nose-out behind the fence.
  for (const x of [-287,344]) {
    const color=x<0?std('#92b9bf',.22,.4):enamel;
    k.box(color,161,108,290,x,75,-436,0,0,0,21);
    k.box(color,154,90,247,x,132,-446,0,0,0,25);
    k.box(glass,141,58,224,x,137,-427,-.14,0,0,11);
    k.box(dark,150,21,9,x,44,-291,0,0,0,5);
    k.box(yellow,37,21,3,x,47,-285,0,0,0,2);
    for(const d of [-1,1]){
      k.cyl(dark,27,27,20,x+d*65,27,-351,0,0,Math.PI/2);
      k.box(lamp,29,16,5,x+d*54,82,-291,0,0,0,2);
      k.box(color,23,16,14,x+81*d,122,-343,0,0,0,4);
    }
  }
  // Parking tariff lightbox. The little availability window has two separate lamps.
  const rates = print(512,896,c=>{
    c.fillStyle='#093c8d';c.fillRect(0,0,512,896);
    text(c,'月 極 じ ゃ な い 駐 車 場',256,41,34,'#fff',462);
    c.fillStyle='#ffc92e';c.fillRect(23,80,466,8);
    text(c,'P',158,247,320,'#ffdc34');
    text(c,'24h',393,144,69,'#fff');
    text(c,'よぞらパーク',256,430,57,'#fff');
    ['08–22 時   20分 100円','22–08 時   60分 100円','夜間最大   500円'].forEach((t,i)=>{
      c.fillStyle=i===2?'#ffe484':'#fff9ed';c.fillRect(20,490+96*i,472,86);
      text(c,t,256,535+96*i,i===2?54:44,i===2?'#932214':'#142345',456);
    });
    text(c,'←  入 口    全 6 台',256,835,49,'#fff');
  },1.25);
  const vacancy=(s,tint)=>print(192,192,c=>{
    c.fillStyle='#091426';c.fillRect(0,0,192,192);text(c,s,96,98,151,tint);
    c.fillStyle='#081b253b';for(let i=0;i<192;i+=6)c.fillRect(0,i,192,2);
  },2);
  const empty=vacancy('空','#46ffab'), full=vacancy('満','#ff543a');
  k.box(iron,34,4,28,100,2,-55);k.box(iron,9,190,9,100,95,-55);
  k.box(enamel,80,139,15,100,158,-53,0,0,0,1.4);k.plane(rates,76,134,100,158,-45.2);
  k.box(iron,58,5,22,100,231,-48,0,0,0,1);k.box(lamp,51,1,7,100,228,-41);
  const sign=new T.Mesh(new T.PlaneGeometry(23,23),empty);
  sign.position.set(119,184,-44.8);G.add(sign);
  // Meter with a green canopy, coin return and receipt printer.
  const green=std('#15875f',.42), keys=print(256,350,c=>{
    c.fillStyle='#fff2c3';c.fillRect(0,0,256,350);text(c,'料金精算',128,37,42,'#212933');
    c.fillStyle='#152634';c.fillRect(16,70,224,57);text(c,'¥ 100',149,100,46,'#ff7742');
    for(let i=0;i<12;i++){
      const x=i%3*52+21,y=151+Math.floor(i/3)*46;
      c.fillStyle='#374656';c.fillRect(x,y,44,38);text(c,i<9?String(i+1):['戻','0','訂'][i-9],x+22,y+20,28,'#fff');
    }
    c.fillStyle='#f0762d';c.fillRect(188,151,50,178);text(c,'円',212,238,32,'#fff');
  });
  for(const x of [150,210]) k.cyl(iron,2,2,188,x,94,-81);
  k.box(green,70,6,83,180,189,-46,-.21,0,0,2);
  k.box(green,70,12,4,180,193,-6,0,0,0,1);
  k.box(lamp,60,2,7,180,189,-13);
  k.box(iron,44,149,33,180,74.5,-45,0,0,0,2);
  k.box(blue,40,145,4,180,74,-28,0,0,0,1);k.plane(keys,34,48,180,119,-25.7);
  k.box(dark,42,28,11,180,79,-24,0,0,0,1.5);
  k.box(yellow,28,2,2,180,85,-18);k.box(dark,21,14,4,180,48,-26);
  const slip=new T.Mesh(new T.PlaneGeometry(19,30),std('#fffce6',.86,0,{side:T.DoubleSide}));
  slip.geometry.translate(0,-15,0);slip.position.set(180,84,-17);slip.rotation.x=-.33;slip.scale.y=.04;G.add(slip);
  // Compact red machine with independently modelled stock, push buttons and a hatch.
  const red=std('#bf302d',.35,.24), back=glow('#f6f2d9',1.2), mint=glow('#35ffb0',1.4);
  k.box(dark,71,6,44,-104,3,-46);
  k.box(red,79,152,56,-104,79,-46,0,0,0,3);
  k.box(dark,73,85,8,-104,108,-18,0,0,0,2);k.plane(back,70,82,-104,108,-13.7);
  const art = ['SODA','ラムネ','ゆず','珈琲','お茶'].map((name,i)=>print(128,224,c=>{
    c.fillStyle=['#ca2622','#087ad0','#ffa31d','#341c1b','#288843'][i];c.fillRect(0,0,128,224);
    c.fillStyle='#fffbd6'; c.fillRect(0,8,128,5); c.fillRect(0,203,128,5);
    c.save();c.translate(64,107);c.rotate(-.31);
    c.fillRect(-104,-27,208,59);
    text(c,name,0,3,41,['#aa1614','#0453a6','#913b07','#33150e','#115923'][i],111);
    c.restore();
    for (const [x,y,rad] of [[23,42,7],[99,164,10],[79,183,5]]) {
      c.beginPath();c.arc(x,y,rad,0,TAU);c.fill();
    }
  },.96));
  const bands=['#f23528','#418bd8','#ffc028','#6d402f','#6bc181'].map(s=>std(s,.36,.18,{emissive:s,emissiveIntensity:.24}));
  for(let i=0;i<3;i++) {
    const y=76+27*i;
    k.box(dark,72,7,12,-104,y-5,-10);
    k.box(lamp,68,1,3,-104,y+19,-8);
    for(let j=0;j<7;j++){
      const x=-134+10*j,h=13+(j+i)%3*2;
      k.cyl(bands[(j+3*i)%5],3.3,3.3,h,x,y+h/2-1,-9);
      k.cyl(enamel,3.35,3.35,1.3,x,y+h-1,-9);
      k.geo(art[(j+3*i)%5],new T.CylinderGeometry(3.34,3.34,h-1.5,9,1,true,-1.13,2.26),x,y+h/2-1,-9);
      k.ball(mint,1,x,y-5,-3.8,[2.9,.85,1],9);
    }
  }
  const price=print(540,252,c=>{
    c.fillStyle='#fff4c3';c.fillRect(0,0,540,252);
    text(c,'いつでも',270,47,64,'#112449');text(c,'100円',270,160,172,'#d52e19');
  });
  k.plane(price,43,20,-117,51,-17.6);
  k.box(dark,23,45,6,-81,39,-17,0,0,0,2);k.cyl(iron,5,5,2,-81,50,-13,Math.PI/2);
  k.box(dark,1,6,1,-81,50,-11);k.box(dark,45,19,6,-117,24,-17,0,0,0,2);
  k.box(iron,26,3,3,-117,14,-13);
  const can=new T.Mesh(new T.CylinderGeometry(4,4,15,16),bands[2]);
  can.rotation.z=Math.PI/2;can.position.set(-117,24,-21);G.add(can);
  k.build(G);
  X.spot('hundred',[-104,109,-4],37,s=>s.gakon(),1.9,t=>{
    const a=Math.sin(Math.PI*t);
    can.position.set(-117+14*Math.sin(TAU*t),23+21*Math.abs(Math.sin(t*13))*a,-21+29*a);can.rotation.x=15*t;
  });
  X.spot('parking',[104,176,-43],32,s=>s.beep(),2.8,t=>{sign.material=t<.98?full:empty;});
  X.spot('meter',[180,97,-18],29,s=>s.clack(),2,t=>{slip.scale.y=.04+.96*Math.sin(t*Math.PI)**.45;});
  // Retain the inactive lamp for disposal when the scene changes.
  const spare=sign.clone();spare.material=full;spare.visible=false;G.add(spare);
  const update=()=>{spare.material=sign.material===empty?full:empty;};
  return {update};
}

export const PARKING = {
  id:'parking', build:tokyo, addr:['東京都豊島区','駐車場の入口'],
  say:{hello:['空いてますよ','還有空位喔','There’s a free spot'],thanks:['安全運転で！','開車小心！','Drive safely!'],
    need:['小銭が足りません','零錢不夠喔','A little more change'],win:['当たり！もう一本','中獎！再一罐','Winner! One more!'],
    idle:[['精算はお隣で','繳停車費請到隔壁','Pay for parking next door'],['車は売ってません','這裡沒有賣車喔','No cars for sale here']]},
  snow:0,wet:.51,fog:['#545378',530,3100],dof:.07,thr:.86,exp:1.06,bloom:.088,sat:1.07,
  shade:[.9,.98,1.12,.8],light:[1.08,1,.95,.85],hemi:['#becbff','#756284',1.02],sun:['#fbcaaa',.88,[-470,410,320]],
  lampA:['#ffb46e',8200,[-135,165,26]],lampB:['#76d8ff',11000,[126,175,23]],env:.78,
  m:{can:.34,back:.8,tube:1.55,sign:.7,ad:.48,rail:.52,spill:8000,glass:'#475975'},
  sky:'vec3 sky(vec3 d){return mix(vec3(.66,.25,.27),vec3(.045,.085,.29),smoothstep(-.1,.46,d.y));}',
  panels:[['#b4bfff',2,0,1,6,5,6],['#ff7042',4,-6,1,-1,3,2],['#6bfbff',3,6,4,1,1,3]]
};
