// Evening on a fictional lane in Higashiyama. Shop eaves, paving and light
// inspired by lumoplank, HigashiyamaStreets7228.jpg (CC0, Wikimedia Commons).
import { T, Kit, std, glow, weather, canvasTex, rng, TAU } from './gfx.js';

function kyoto(X) {
  const G = X.group, k = new Kit(), far = new Kit(), rnd = rng(1048);
  const wood = weather(std('#70402c'), [.01,.36,.1,.2], .08);
  const beam = weather(std('#3c2625'), [.04,.2,.1,.15], .08);
  const tile = weather(std('#343447', .39), [.02,.15,.15,.1]);
  const plaster = weather(std('#d5ad88'), [.02,.22,.07,.1], .12);
  const black = std('#1c1520', .33), bronze = std('#c68c44', .35, .43);
  const lamps = ['#ffb259','#ffd289','#ff8436','#ffd9a0'].map(c => glow(c, 1.42));
  const paper = glow('#ffc575', .83), ash = std('#484553');
  const group = (x, y, z, parent = G) => {
    const g = new T.Group(); parent.add(g); g.position.set(x,y,z); return g;
  };

  // The stepped roof profile rises at the corners. Geometry is modelled in
  // concentric square courses with separate ribs along the four hips.
  const tower = group(340, 0, -1230), pagoda = new Kit();
  tower.rotation.y = -.42;
  const lacquer = std('#773529'), slate = std('#292333',.74,0,{side:T.DoubleSide});
  for (let i = 0; i < 5; i++) {
    const y = 99 + i * 81, w = 124 - i * 9, e = w * .51;
    pagoda.box(lacquer, e*2, 69, e*2, 0, y-28, 0);
    for (const sign of [-1, 1]) {
      for (let j = -3; j <= 3; j++) {
        const x = j * e / 3;
        pagoda.box(beam, 5, 52, e*2.11, x, y-22, 0);
        pagoda.box(beam, e*2.11, 52, 5, 0, y-22, x);
        if (j < 3) pagoda.box(i%2 ? wood : paper, e*.24, 24, 1, x+e/6, y-25, sign*(e+1));
      }
      pagoda.box(beam, e*2.5, 5, 5, 0, y-49, sign*e*1.13);
      for (let j = -4; j <= 4; j++) {
        pagoda.box(beam, 3, 21, 3, j*e*.3, y-57, sign*e*1.13);
        pagoda.box(wood, 8, 8, 2*e*1.55, j*e*.27, y-6, 0);
      }
    }
    pagoda.box(beam, e*2.76, 7, e*2.76, 0, y-67, 0);
    for (let f = 0; f < 4; f++) {
      const roof = new T.PlaneGeometry(2, 1, 16, 5);
      const p = roof.attributes.position;
      for (let v = 0; v < p.count; v++) {
        const a = p.getX(v), t = p.getY(v)+.5, b = w*(1-t*(i===4?.97:.50));
        p.setXYZ(v, a*b, 17*a**4*(1-t)**2 + (i===4 ? 61 : 30)*t*t, b);
      }
      roof.computeVertexNormals();
      pagoda.geo(slate, roof, 0,y,0, 0,f*TAU/4);
      const sx = f < 2 ? 1 : -1, sz = f%2 ? 1 : -1;
      pagoda.tube(tile, [[sx*w, y+18, sz*w], [sx*w*.8, y+10, sz*w*.8],
        [sx*e, y+(i===4?17:31), sz*e], ...(i===4 ? [[0,y+62,0]] : [])], 3.6, 8, 6);
      pagoda.tube(beam, [-1,-.75,-.5,0,.5,.75,1].map(t =>
        f%2 ? [t*w,y+17*t**4,sx*w] : [sx*w,y+17*t**4,t*w]), 3.2, 16, 5);
      pagoda.ball(bronze, 3.2, w*sx, y+19, w*sz, 1, 7);
    }
  }
  pagoda.cyl(slate,1.8,5,124,0,537,0);
  for (let i=0; i<9; i++) pagoda.cyl(bronze, 10-i*.59, 10-i*.59, 3, 0,513+8*i,0);
  pagoda.ball(bronze,5,0,596,0,[1,1.9,1]);
  pagoda.build(tower,{cast:false});
  // Distant ridge and the roofs below the tower.
  for (let i=-5; i<=5; i++) {
    far.ball(ash, 570, i*490, -100, -2230, [1.3,.59+rnd()*.38,1], 14);
    const x = i*235, y = 103+rnd()*87, z = -965-rnd()*62;
    far.box(beam,239,y,172,x,y/2,z);
    far.box(tile,263,16,158,x,y,z+48,.38);
    for (let a=-4; a<=4; a++) far.box(rnd()<.6 ? paper : wood,17,30,3,x+a*22,y-57,z+87);
  }
  // Irregular, staggered stone paving. The pale granite strips lead into the lane.
  k.box(ash,1800,6,2200,0,-3.9,-425);
  const stone = ['#938580','#84797a','#968881','#8d8282'].map(c => weather(std(c,.55), [.019,.37,.24,.16], .22));
  for (let row=-19; row<=11; row++) {
    for (let x=-648 + rnd()*66; x<675;) {
      const w = 59+rnd()*39;
      k.box(stone[Math.floor(rnd()*4)],w-.88,3.9,37.1,x+w/2,-2-rnd()*.32,row*38); x += w;
    }
  }
  for (let i=0; i<18; i++) k.box(stone[0], 23, 5, 56, 260, -.75, -74-i*57);
  // Shops facing across the lane. Backlit sliding screens above timber rails.
  for (const s of [-1,1]) {
    // The tea house occupies the near left corner, down to z = -362.
    const firstZ = s===1 ? -177 : -475;
    for (let i=0; i<(s===1 ? 4 : 3); i++) {
      const h = [295,261,228,195][i] + (s===1 ? 0:25);
      const z=firstZ-225*i, x=s===1 ? 302+i*28 : 27-i*16;
      far.box(plaster,225,h,226,x+s*116,h/2,z);
      far.box(beam,227,140,226,x+s*115,70,z);
      for (let j=0; j<2; j++) {
        const y = j ? h : 146, p = j ? h-48 : 88;
        far.box(tile,123,13,241, x+s*8,y,z,0,0,.27*s);
        far.box(wood,5,9,241, x-47*s,y-19,z);
        for (let a=0; a<3; a++) {
          const b = z-72+a*72;
          far.box(lamps[(i+a*2+j)%4],4,59,58,x+2*s,p,b);
          for (let u=-2; u<=2; u++) far.box(beam,6,61,2,x,p,b+u*12);
          far.box(beam,7,4,60,x,p-7,b);
          far.box(wood,10,146,8,x,p,b+34);
        }
      }
      far.box(wood, 40, 4, 7,x-15*s,123,z+76);
      far.box(lamps[1], 17, 22, 17,x-32*s,107,z+76);
      for(const y of [94,120]) far.box(black,21,4,21,x-32*s,y,z+76);
    }
  }
  far.build(G,{cast:false});

  // Tea house: round tile ends, peeled cedar posts, glowing paper and battens.
  k.box(plaster, 626,460,260,-282,230,-232);
  k.box(beam, 625,206,7,-282,102,-100);
  k.box(stone[0],625,9,72,-282,4,-78);
  for (let x=-567; x<=27; x+=99) {
    k.box(wood,11,450,14,x,225,-94);
    if (x===27) break;
    for (const y of [105,315]) {
      k.box(y===315 ? paper : lamps[0],86,147,6,x+49,y,-95);
      for (let j=1; j<14; j++) k.box(beam,2,151,6,x+4+j*6.43,y,-90);
      for (let j=-3; j<=3; j++) k.box(wood,87,2.4,7,x+49,y+j*22,-89);
    }
  }
  for (const y of [28,181,202,241]) k.box(beam,626,11,18,-282,y,-91);
  // Paired recessed pulls on the sliding doors below the noren.
  for (const x of [-178,-164]) {
    k.box(wood,8,153,5,x,105,-83);
    k.box(bronze,4.2,18,1,x,85,-80);
    k.box(beam,2.7,15,1,x,85,-79.6);
  }
  for (const z of [-73,-67]) k.box(wood,197,1.5,2,-171,9,z);
  k.box(wood,625,10,115,-282,226,-62,.29);
  k.box(tile,631,7,120,-282,233,-62,.29);
  for (let i=0; i<50; i++) {
    const x=28-i*12.6;
    k.cyl(tile,4.2,4.2,121,x,236,-61,1.86,0,0,10);
    k.cyl(ash,4.8,4.8,3,x,218,-2,1.57);
    k.cyl(tile,3.2,3.2,3,x,218,-.9,1.57);
    if(i%2===0) k.box(beam,9,10,95,x,214,-54,.29);
  }
  // Ribbed chōchin. Two hand-painted characters on a glowing paper surface.
  const ch = glow('#fff',1.5,{map:canvasTex(768,512,(c,w,h)=>{
    const grad = c.createLinearGradient(0,0,0,h);
    ['#851528','#f54a26','#ff9b41','#fc4822','#8b101f'].forEach((v,i)=>grad.addColorStop(i/4,v));
    c.fillStyle=grad; c.fillRect(0,0,w,h);
    c.fillStyle='#26171c'; c.textAlign='center'; c.textBaseline='middle';
    c.font='900 154px "Hiragino Mincho ProN","Noto Serif JP",serif';
    for(const x of [w/4,w*.75]) { c.fillText('甘',x,179); c.fillText('味',x,340); }
    c.fillStyle='rgba(58,21,17,.34)';
    for(let i=0;i<h;i+=12) c.fillRect(0,i,w,3);
  })});
  for (const x of [-215,-424]) {
    k.cyl(black,.6,.6,29,x,192,-23);
    k.ball(ch,23,x,151,-23,[1,1.48,1],36);
    for(const y of [120,182]) k.cyl(black,13,13,7,x,y,-23);
    k.cyl(bronze,2,5,12,x,111,-23);
  }
  // Three folded noren panels share one continuous pattern.
  const cloth = std('#fff', .89, 0, {side:T.DoubleSide,map:canvasTex(900,540,(c,w,h)=>{
    c.fillStyle='#193b58'; c.fillRect(0,0,w,h);
    c.strokeStyle='#d7b876'; c.lineWidth=4;
    for(let j=0;j<4;j++) for(let i=-1;i<10;i++) for(let rad=8;rad<53;rad+=11) {
      c.beginPath(); c.arc(i*104+(j%2)*52,427+j*43,rad,Math.PI,TAU); c.stroke();
    }
    c.font='bold 174px "Hiragino Mincho ProN","Noto Serif JP",serif';
    c.fillStyle='#ffebbd'; c.textAlign='center'; c.textBaseline='middle';
    for(const [i,txt] of ['茶','屋'].entries()) c.fillText(txt,150+600*i,254);
    c.save(); c.translate(450,243); c.strokeStyle=c.fillStyle; c.lineWidth=10;
    c.beginPath(); c.arc(0,0,107,0,TAU); c.stroke();
    for(let j=0;j<5;j++) {
      c.rotate(TAU/5); c.beginPath(); c.ellipse(0,-52,27,38,0,0,TAU); c.fill();
    }
    c.restore();
    for(let i=0;i<5000;i++){ c.fillStyle='rgba(248,239,201,.18)'; c.fillRect(rnd()*w,rnd()*h,1,4); }
  })});
  k.cyl(wood,1.8,1.8,166,-142,196,-67,0,0,1.57);
  const curtains=[];
  for(let i=0;i<3;i++) {
    const geo=new T.PlaneGeometry(48,89,20,12), pos=geo.attributes.position, uv=geo.attributes.uv;
    for(let j=0;j<pos.count;j++) {
      const u=uv.getX(j), v=uv.getY(j);
      pos.setXYZ(j,pos.getX(j),pos.getY(j)-44.5,1.45*Math.sin(11*u+i)+.78*Math.cos(17*u+1.4*v));
      uv.setX(j,(u+i)/3);
    }
    geo.computeVertexNormals();
    const panel = new T.Mesh(geo,cloth);
    panel.castShadow=true; panel.position.set(-191+49*i,196,-67);
    G.add(panel); curtains.push(panel);
  }
  let lift=0, gust=0;
  X.spot('noren',[-142,148,-66],48,s=>s.paper(1.2),1.76,t=>{lift=t;});
  // A clear bell with a painted goldfish, bubbles, a clapper and a paper strip.
  const bell = group(-79,208,-15), b = new Kit();
  b.cyl(black,.38,.38,27,0,-13,0);
  b.ball(std('#9beeff',.13,.04,{transparent:true,opacity:.39}),9.4,0,-32,0,[1,1.03,1]);
  b.geo(paper,new T.TorusGeometry(7.6,.56,6,28),0,-37,0,1.57);
  b.cyl(black,.29,.29,21,0,-40,0); b.ball(bronze,1.8,0,-40,0);
  b.box(paper,8,23,.3,0,-59,0);
  const fish = glow('#ff431a',1.21);
  for(const y of [-32,-56]) {
    const z=y===-32 ? 9.4 : .5;
    b.ball(fish,2.2,-.65,y,z,[1.17,.84,.38]);
    b.cyl(fish,0,1.91,2.7,2.44,y,z,0,0,1.57,4);
    b.ball(black,.42,-1.56,y+.56,z+.78);
  }
  for(let j=0;j<3;j++) b.ball(lamps[3],.8,-4.1-j,-30+1.7*j,8.6);
  b.build(bell,{cast:false});
  X.spot('furin',[-79,165,-15],22,s=>s.bell(),2.6,t=>{gust=.46*Math.sin(26*t)*(1-t)**1.4;});

  // A drying wagasa. Every gore of oiled paper sits on its own bamboo rib.
  // The offset spray of white plum flowers turns with it when touched.
  const lean = group(168,53,-56); lean.rotation.set(-.27,-.36,0);
  const shade = group(0,0,0,lean), a = new Kit(), ribs=48, radius=54;
  const red = std('#b41a19',.58), bamboo = std('#753924'), ivory = std('#ffe6ad');
  const canopy = std('#fff',.58,0,{side:T.DoubleSide,map:canvasTex(1024,1024,c=>{
    c.translate(512,512);
    const disk=(x,y,r,color)=>{
      c.fillStyle=color; c.beginPath(); c.arc(x,y,r,0,TAU); c.fill();
    };
    for(const [r,col] of [[533,'#451f26'],[493,'#d93922'],[470,'#ffbd6c'],
      [463,'#c92117'],[443,'#932625'],[428,'#ea4128'],[169,'#ffce95'],
      [143,'#ef4e2b'],[119,'#ffe3b1'],[106,'#c22020'],[80,'#241b25']]) disk(0,0,r,col);
    for(let i=0;i<ribs;i++) {
      c.rotate(TAU/ribs); c.fillStyle='rgba(57,11,8,.23)'; c.fillRect(-6,0,12,512);
    }
    c.lineCap='round'; c.lineWidth=11; c.strokeStyle='#682c27';
    c.beginPath(); c.moveTo(355,383); c.quadraticCurveTo(194,207,279,-51);
    c.moveTo(244,229); c.quadraticCurveTo(186,140,66,164); c.stroke();
    for (const [x,y,r] of [[307,295,42],[263,192,31],[261,83,48],[307,16,26],[154,161,34],[110,212,20],[218,-42,20]]) {
      c.save(); c.translate(x,y); c.rotate(r);
      for(let i=0;i<5;i++) { c.rotate(TAU/5); disk(r*.8,0,r*.56,'#ffe9cb'); }
      disk(0,0,r*.28,'#f6ad52'); c.restore();
    }
  })});
  const disk = new T.RingGeometry(.1,radius,ribs,8);
  const verts=disk.attributes.position;
  const depth = t => 17*(1-t)**1.5;
  for(let j=0;j<verts.count;j++) verts.setZ(j,depth(Math.min(1,Math.hypot(verts.getX(j),verts.getY(j))/radius)));
  disk.computeVertexNormals();
  a.geo(canopy,disk);
  for(let i=0;i<ribs;i++) {
    const t=i*TAU/ribs, x=radius*Math.cos(t), y=radius*Math.sin(t);
    a.tube(bamboo,[0,.2,.4,.7,1].map(u=>[x*u,y*u,depth(u)+.21]),.22,7,4);
    a.ball(red,.43,x,y,0,1,5);
  }
  a.cyl(black,4,5,5,0,0,18,1.57);
  a.cyl(bronze,2,2,2,0,0,21,1.57);
  a.cyl(wood,1.1,1.1,82,0,0,-31,1.57);
  a.build(shade);
  X.spot('wagasa',[162,57,-42],50,s=>s.paper(1.37),1.85,t=>{
    shade.rotation.z=TAU*(1-(1-t)**3);
    lean.rotation.x=-.27+.12*Math.sin(t*Math.PI);
  });
  // Low bench, hand-tied bamboo screen and a path lamp by the corner.
  for (const x of [130,231]) k.box(beam,6,31,32,x,15,-123);
  for(let i=0;i<5;i++) k.box(wood,148,5,7,180,33,-136+8*i);
  const reed=std('#b67c43'), twine=std('#372524');
  for(let i=0;i<19;i++) {
    const x=127+i*7;
    k.cyl(i%3 ? reed : bamboo,3.4,3.6,77,x,39,-157,0,0,0,8);
    k.cyl(wood,3.6,3.6,1.6,x,58+rnd()*13,-157,0,0,0,8);
    if(i%3===0) for(const y of [23,67]) k.cyl(twine,3.7,3.7,4,x,y,-153,0,0,0,8);
  }
  for(const y of [23,67]) k.cyl(bamboo,2.6,2.6,139,190,y,-151,0,0,1.57);
  function andon(x,z) {
    k.box(beam,26,7,26,x,4,z);
    k.box(lamps[1],21,45,21,x,30,z);
    for(const y of [9,15,49,53]) k.box(beam,23,2,23,x,y,z);
    for(const i of [-1,1]) for(const j of [-1,1]) k.box(beam,2.3,51,2.3,x+11*i,30,z+11*j);
    k.box(beam,26,4,26,x,57,z);
    k.geo(black,new T.TorusGeometry(5,.7,6,24),x,60,z);
  }
  andon(116,-71); andon(-193,-30); andon(234,-45);
  // Long leaves in earthenware pots, framing both sides of the shop entrance.
  const greens=['#637339','#9eab4c','#405a32'].map(c=>std(c,.45,0,{side:T.DoubleSide}));
  for(const [x,z] of [[-231,-39],[-102,-51],[-267,-65],[265,-26]]) {
    k.cyl(tile,18,11,26,x,13,z);
    k.cyl(ash,20,19,4,x,24,z);
    k.cyl(black,18,18,2,x,26,z);
    for(let i=0;i<46;i++) {
      const leaf=new T.PlaneGeometry(1,1,2,7), v=leaf.attributes.position;
      const h=24+rnd()*49, reach=8+rnd()*25;
      for(let j=0;j<v.count;j++) {
        const u=v.getY(j)+.5, a=v.getX(j);
        v.setXYZ(j,a*7.4*Math.sin(Math.PI*u**1.46), h*u-1.15*reach*u**3, 6+reach*u*u+Math.abs(a));
      }
      leaf.computeVertexNormals();
      k.geo(greens[i%3],leaf,x,25,z,0,rnd()*TAU);
    }
  }
  k.build(G);
  return { update(dt,t) {
    const breeze=.023*Math.sin(t*1.6)+.017*Math.cos(3.6*t);
    bell.rotation.z=gust+breeze*1.95;
    bell.rotation.y=.34*Math.sin(t*1.3)+gust;
    curtains.forEach((panel,i)=>{
      const flutter=Math.sin(Math.PI*lift)**2*(.8+.27*Math.cos(10*lift+i*1.8));
      panel.rotation.x=-.035+breeze*Math.sin(t+i)-flutter;
    });
  }};
}

export const KYOTO = {
  id:'kyoto', build:kyoto, addr:['京都市東山区','茶屋の軒先'],
  walkStart:-42,
  hero:p=>({c:[p?1:18,107,0],w:244,h:258,fov:p?40:32,az:.025,y:104}),
  say:{
    hello:['おこしやす','歡迎光臨','Welcome to Kyoto'],
    thanks:['おおきに','多謝惠顧','Many thanks!'],
    need:['もう少しどす','還差一點喔','Just a little more'],
    win:['当たり！もう一本','中獎！再一罐','A winner! One more!'],
    idle:[['風鈴、鳴りました？','你有聽到風鈴嗎？','Did you hear the wind chime?'],
      ['ひと休みしませんか','坐下歇歇腳吧','Rest your feet awhile']]
  },
  snow:0,wet:.23,fog:['#9b7588',620,3280],dof:.043,thr:.95,exp:1.04,bloom:.079,sat:1.04,
  shade:[.94,.94,1.11,.74], light:[1.09,1,.93,.79],
  hemi:['#bec7ff','#926465',1.04],sun:['#ffcb95',1.05,[-450,340,310]],
  lampA:['#ffad56',10100,[-193,123,-4]],lampB:['#ffc169',6800,[115,61,-25]],env:.74,
  m:{can:.32,back:.8,tube:1.47,sign:.66,ad:.52,rail:.49,spill:7600,glass:'#554665'},
  sky:'vec3 sky(vec3 d){return mix(vec3(1.4,.49,.26),vec3(.084,.125,.39),smoothstep(.02,.35,d.y));}',
  panels:[['#d6ccff',2,0,1,6,5,6],['#ff984d',4,-6,1,-1,3,2],['#ffca7a',2,6,1,1,1,3]]
};
