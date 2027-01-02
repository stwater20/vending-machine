// A fluted custard with a piped rosette and real cut faces under each spoonful.
import { T, TAU, v3, std, ease, Kit, clamp } from './gfx.js';
import { goods, once, art } from './stuff.js';
import { lathe } from './can.js';
import { ITEMS } from './d-pudding.js';
import { shop, letter, lights } from './shop.js';
import { s } from './i18n.js';

const BROWN = '#582412', IVORY = '#fff1cb', RED = '#ad3016';
const dim = { h: 10.8, r: 7.05, size: 16, tilt: .38, view: [18.2, 15.4] };
const profile = [[0,0],[3.98,0],[4.18,.06],[4.22,.19],[4.17,.4],[3.55,3.74],[3.46,3.96],[0,3.96]];
const glaze = [[0,3.91],[3.5,3.91],[3.46,4.05],[3.35,4.16],[3.18,4.19],[0,4.19]];

// A separate mould and topping for every dessert. Profiles are measured from the plate.
// Each cut uses the very same radius as the outside, including the square cake's corners.
const moulds = {
  'p-classic': { profile, glaze, radius: a => 1 + .041 * Math.cos(12 * a), drips: true },
  'p-berry': {
    profile: [[0,0],[3.45,0],[4,.28],[4.22,1],[4.19,2.15],[3.84,3.24],[3.23,4],[2.17,4.65],[.92,4.96],[0,5.02]],
    radius: () => 1,
  },
  'p-tea': {
    profile: [[0,0],[4.6,0],[4.54,.61],[3.57,2.1],[2.21,4.96],[1.62,5.75],[0,5.75]],
    glaze: [[0,4.3],[2.58,4.3],[2.25,5.02],[1.7,5.86],[1.37,5.92],[0,5.92]],
    radius: a => 1+.06*Math.sin(9*a)+.035*Math.sin(17*a),
  },
  'p-cocoa': {
    profile: [[0,0],[3.5,0],[3.5,.71],[3.3,.9],[3.3,3.16],[3.17,3.41],[0,3.41]],
    glaze: [[0,3.28],[3.3,3.28],[3.27,3.53],[3.04,3.65],[0,3.65]],
    radius: a => 1/(Math.cos(a)**8 + (.88*Math.sin(a))**8)**.125,
  },
  'p-orange': {
    profile: [[0,0],[2.54,0],[3.36,.4],[3.92,1.24],[4.22,2.66],[4.09,3.7],[3.62,4.62],[2.58,5.4],[1.45,5.72],[.55,5.57],[0,5.46]],
    radius: a => .98-.045*Math.cos(10*a),
  },
  'p-soda': {
    profile: [[0,0],[1.3,0],[2.51,.6],[3.2,1.5],[3.64,2.57],[3.72,3.67],[3.34,4.96],[2.78,5.72],[1.6,6.46],[0,6.76]],
    glaze: [[0,5.1],[3.31,5.1],[2.83,5.83],[1.66,6.54],[.64,6.83],[0,6.87]],
    radius: () => 1,
  },
};
function wedge(d,outline,start,size,count) {
  const pts=outline.map(([r,y])=>new T.Vector2(r,y));
  const geo=new T.LatheGeometry(pts,count,start,size), p=geo.attributes.position;
  for (let i=0;i<p.count;i++) {
    const a=start+size*Math.floor(i/pts.length)/count, f=moulds[d.id].radius(a);
    p.setX(i,p.getX(i)*f);p.setZ(i,p.getZ(i)*f);
    if(d.id==='p-tea' && outline===moulds[d.id].glaze && i%pts.length===1){
      const edge=Math.sin(7*a+.4)*.35 + Math.cos(14*a)*.15;
      p.setXYZ(i,p.getX(i)*(1-edge*.18),4.3+edge,p.getZ(i)*(1-edge*.18));
    }
  }
  geo.computeVertexNormals();return geo;
}
function cream() {
  const path = [];
  for (let i = 0; i <= 100; i++) {
    const t = i / 100, a = 16.5 * t, r = 1.43 * (1 - t);
    path.push(v3(Math.cos(a) * r + .48 * t ** 12, .43 + 2.25 * t + .54 * t ** 9, Math.sin(a) * r));
  }
  const curve = new T.CatmullRomCurve3(path), tube = new T.TubeGeometry(curve, 126, .7, 24);
  const p = tube.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = Math.floor(i / 25) / 126, mid = curve.getPointAt(t);
    const a = TAU * (i % 25) / 24, f = (.96 + .16 * Math.cos(6 * a - t * 8)) * (1 - t ** 9);
    const v = v3().fromBufferAttribute(p,i).sub(mid).multiplyScalar(f).add(mid); p.setXYZ(i,v.x,v.y,v.z);
  }
  tube.computeVertexNormals(); return tube;
}
// Decorations travelling with the spoonful they sit on.
function garnish(d, pieces, skin, parts) {
  const prop=new Kit(), actor=parts.actor=new T.Group();
  (d.id==='p-soda'||d.id==='p-orange' ? pieces[0] : pieces.at(-1)).add(actor);
  const dark=skin({color:'#401d1a',roughness:.27}), red=skin({color:'#ce1b2a',roughness:.24});
  const white=skin({color:'#fff6d8'}), gold=skin({color:'#ffbd1e',roughness:.26});
  const green=skin({color:'#388342'}), pink=skin({color:'#ff6684'}), tea=skin({color:'#702534'});
  const k=new Kit(),front=new Kit(),last=pieces.at(-1);
  const oval=(body,m,x,y,z,rx,ry,rz,a=0)=>body.geo(m,new T.SphereGeometry(1,20,16),x,y,z,0,0,a,[rx,ry,rz]);
  const makeCream=(x,y,z,size)=>{
    const swirl=new T.Mesh(once('p-cream',cream),white);
    swirl.position.set(x,y,z);swirl.scale.setScalar(size);last.add(swirl);
  };
  if(d.id==='p-classic'){
    makeCream(-.27,4.19,-.16,1);
    k.ball(red,1.04,.66,6.71,.46,[1,.92,1],32);
    k.tube(dark,[[.67,7.45,.5],[.74,8.12,.51],[1.22,9.09,.32],[1.95,9.57,.15]],.066);
    for(const a of [-.6,.38])k.geo(green,new T.SphereGeometry(1,16,8),-1.72,5,.06,.04,a,-.49,[1.34,.1,.46]);
  } else if(d.id==='p-berry'){
    // A strawberry rabbit. Almond ears, chocolate eyes and little marshmallow feet.
    for(const s of [-1,1]){
      oval(prop,white,s*1.53,6.33,-.77,.86,2.49,.62,-s*.28);
      oval(prop,pink,s*1.6,6.64,-.28,.44,1.65,.27,-s*.28);
      front.ball(dark,.24,s*1.22,2.88,3.77,[.92,1.42,1]);
      front.ball(white,.078,s*1.22-.055,3.02,3.95);
      oval(front,pink,s*1.96,2.17,3.72,.49,.24,.16);
      oval(front,white,s*1.53,.54,3.67,.77,.59,.94);
      front.tube(dark,[[0,2.28,4.17],[.28*s,2.01,4.22],[.52*s,2.19,4.18]],.065);
    }
    front.ball(red,.2,0,2.41,4.16,[1.15,.73,.72]);
    makeCream(-.4,4.61,.78,.51);
    k.ball(red,.86,.09,5.87,1.29,[1,1.17,1]);
    for(let i=0;i<40;i++){
      const y=i/20-1,r=.86*Math.sqrt(1-y*y);
      k.ball(gold,.05,.09+r*Math.sin(i*2.4),5.87+y,1.29+r*Math.cos(i*2.4),[.9,1.5,.9],6);
    }
    for(let i=0;i<7;i++)k.geo(green,new T.SphereGeometry(1,10,6),.09,6.8,1.29,0,i*TAU/7,-.22,[.64,.08,.17]);
  } else if(d.id==='p-tea'){
    // Matcha Mt Fuji, a red wafer sun and cherry blossoms above the snowline.
    prop.cyl(red,1.72,1.72,.3,2.32,6.34,-1.8,Math.PI/2,0,0,44);
    prop.box(dark,.16,3,.14,2.32,4.11,-1.81);
    for(let i=0;i<5;i++){
      const a=i*TAU/5;
      oval(k,pink,-1.65+.62*Math.sin(a),5.13+.62*Math.cos(a),1.27,.35,.52,.23,-a);
    }
    k.ball(gold,.33,-1.65,5.13,1.54);
    for(let i=0;i<9;i++)front.ball(tea,.42,4.55*Math.sin(i*.22-.88),.34+(i%2)*.16,4.55*Math.cos(i*.22-.88),[1.28,.88,.9]);
    for(let i=0;i<3;i++)k.ball(white,.5,-3.06+i*.87,4.55+.2*(i%2),-.75,[1.47,.83,1]);
  } else if(d.id==='p-cocoa'){
    // A chocolate locomotive, with biscuit wheels, a candy chimney and cream steam.
    const biscuit=skin({color:'#d68340'});
    k.box(dark,3.25,2.95,3.55,-1.85,5.04,-1.45,0,0,0,.26);
    k.box(biscuit,3.86,.28,4,-1.85,6.47,-1.45,0,0,0,.11);
    k.box(dark,4.05,.48,4.08,-1.85,6.78,-1.45,0,0,0,.18);
    k.box(gold,1.83,1.57,.19,-1.85,5.11,.36,0,0,0,.09);
    k.box(dark,.16,1.61,.19,-1.85,5.11,.43);
    k.cyl(dark,.74,.55,1.96,1.9,4.34,-.55);
    k.cyl(biscuit,.93,.87,.53,1.9,5.41,-.55);
    for(let i=0;i<3;i++)prop.ball(white,.47+i*.18,1.9+.38*Math.sin(i*3-1),6.1+i*1.12,-.55);
    for (const x of [-2.48,0,2.48]){
      front.cyl(biscuit,1.12,1.12,.48,x,1.29,3.5,Math.PI/2,0,0,32);
      front.cyl(dark,.84,.84,.52,x,1.29,3.53,Math.PI/2,0,0,32);
      front.ball(gold,.21,x,1.29,3.92);
    }
    front.box(red,5.4,.25,.21,0,1.18,3.92,0,0,.03,.1);
    front.box(biscuit,7.33,.26,.22,0,2.98,3.31);
  } else if(d.id==='p-orange'){
    // Whole mandarin with a spiral of candied peel.
    k.cyl(green,.23,.29,1.48,.16,6.08,-.12,0,0,-.29);
    oval(k,green,1.54,6.87,-.02,1.85,.71,.24,.41);
    k.tube(white,[[.32,6.37,.16],[1.34,6.77,.23],[2.4,7.25,.11]],.048);
    const peel=[];
    for(let j=0;j<=38;j++){
      const a=.11*j-1.45,r=4.75+.67*Math.sin(j/8);
      peel.push([r*Math.sin(a),4.38-j*.095,r*Math.cos(a)]);
    }
    prop.tube(gold,peel,.22,72);
    for(const s of [-1,1])oval(front,white,-1+s*.48,3.96,3.72,.14,.44,.11,-.48);
    for(let i=0;i<6;i++)k.ball(white,.57,-2.91+i*.69,.59,-3.13,[1.04,1,.92]);
  } else {
    // A blue planet with edible rings, sugar stars and milk bubbles.
    for(const [r,w,m] of [[5.38,.25,gold],[5.94,.088,white]])prop.geo(m,new T.TorusGeometry(r,w,10,84),0,3.5,0,1.4,.36,-.43);
    const star=new T.Shape();
    for(let i=0;i<10;i++){const a=TAU*i/10,r=i%2?.56:1.36;star[i?'lineTo':'moveTo'](r*Math.sin(a),r*Math.cos(a));}
    k.geo(gold,new T.ExtrudeGeometry(star,{depth:.34,bevelSize:.075,bevelThickness:.07,bevelSegments:3}),.2,7.48,0,.1,.12,-.26);
    for(let i=0;i<9;i++){
      const a=i*2.4;
      k.ball(i%3?white:gold,.12+i%4*.055,2.72*Math.sin(a),5.88+.2*Math.cos(i),2.72*Math.cos(a));
    }
    prop.ball(pink,.61,-4.63,5.86,1);prop.ball(white,.31,4.7,2.3,2);
  }
  prop.build(actor);front.build(pieces[0]);k.build(last);
}
function saucer(d, skin, add) {
  add(once('p-china',()=>lathe([[.01,.12],[4,.12],[4,0],[4.25,0],[4.38,.34],[5.25,.51],[6.93,1.18],[7,1.32],[6.9,1.45],[6.56,1.48],[5.2,.94],[4.8,.88],[.01,.88]],{seg:88})), skin({color:({'p-berry':'#ffd4e7','p-tea':'#963924','p-cocoa':'#35778b','p-orange':'#ffffe1','p-soda':'#273560'})[d.id]||IVORY,roughness:.22}));
  const rim = skin({color:'#d89c39',metalness:.56,roughness:.23});
  for (const [rad,y] of [[6.81,1.47],[5.54,1.09]]) {
    const ring = add(once('p-rim'+rad,()=>new T.TorusGeometry(rad,.055,6,88)),rim); ring.rotation.x = Math.PI/2; ring.position.y=y;
  }
  const map = art('p-cat'+d.id,512,512,(c,w,h)=>{
    c.fillStyle = '#fff4d8'; c.fillRect(0,0,w,h);
    c.fillStyle=d.accent; c.beginPath(); c.moveTo(122,194); c.lineTo(126,74); c.lineTo(220,134); c.lineTo(292,134); c.lineTo(386,74); c.lineTo(390,194); c.fill();
    c.beginPath(); c.ellipse(256,226,144,110,0,0,TAU); c.fill();
    c.strokeStyle=IVORY; c.lineWidth=12; c.lineCap='round';
    for(const x of [201,311]) { c.beginPath(); c.arc(x,224,19,Math.PI,TAU); c.stroke(); }
    for(const x of [238,274]) { c.beginPath(); c.arc(x,243,18,0,Math.PI); c.stroke(); }
    const stamp=['またね','♡','富士山','出発！','みかん','★'][ITEMS.indexOf(d)];
    letter(c,stamp,256,397,60,d.accent,240);
  });
  const face=add(once('p-cat',()=>new T.CircleGeometry(4.6,72)),skin({map})); face.rotation.x=-Math.PI/2; face.position.y=.899;
}
function make(d,{fine=false,glow=0,shelf=false}={}) {
  const {g,u,skin,add} = goods(d,{...dim,fine},glow);
  saucer(d,skin,add);
  const dessert=u.parts.dessert=new T.Group(); dessert.position.y=.91; g.add(dessert);
  const custard=skin({color:d.custard,roughness:.32,side:T.DoubleSide}), jam=skin({color:d.sauce,roughness:.14,side:T.DoubleSide});
  const pieces=u.parts.pieces=[];
  const {profile: body,glaze: cap,radius,drips}=moulds[d.id];
  const layers=[[body,custard,'flan']];
  if(cap)layers.push([cap,jam,'glaze']);
  for(let j=0;j<(fine?3:1);j++) {
    const piece=new T.Group(), span=fine?TAU/3:TAU, start=(j-.5)*span;
    pieces.push(piece); dessert.add(piece);
    for (const [shape,m,tag] of layers) {
      const key=d.id+'-'+tag;
      piece.add(new T.Mesh(once(key+fine+j,()=>wedge(d,shape,start,span,fine?60:108)),m));
      if(fine)for(const a of [start,start+span]){
        const edge=radius(a);
        const geo=once(key+'-slice'+a,()=>new T.ShapeGeometry(new T.Shape(shape.map(([r,y])=>new T.Vector2(r*edge,y)))));
        const cut=new T.Mesh(geo,m);cut.rotation.y=a-Math.PI/2;piece.add(cut);
      }
    }
    if(drips) for (let i=0;i<(fine?3:9);i++) {
      const a=start+(i+.35)*TAU/9,len=.26+.9*(.5+.5*Math.sin(a*4));
      const drop=new T.Mesh(once('p-drip',()=>new T.SphereGeometry(1,14,10)),jam);
      const r=(3.53+.09*len)*radius(a);drop.position.set(r*Math.sin(a),3.98-len*.44,r*Math.cos(a));
      drop.scale.set(.19,len*.61,.14);drop.rotation.order='YXZ';drop.rotation.set(-.18,a,0);piece.add(drop);
    }
  }
  garnish(d,pieces,skin,u.parts);
  if(fine) {
    const steel=skin({color:'#f4f2df',metalness:.87,roughness:.2,envMapIntensity:1.6}), k=new Kit();
    k.ball(steel,1,0,0,0,[1.56,.32,2.12],32); k.box(steel,.59,.22,8,0,.58,-5.6,.14,0,0,.1);
    k.ball(steel,1,0,1.1,-9.65,[.64,.17,1.43]);
    const spoon=u.parts.spoon=new T.Group(); k.build(spoon); g.add(spoon); spoon.visible=false;
  }
  if (shelf) { const display = new T.Group(); display.userData=u; display.add(g); g.rotation.x=.34; g.position.y=2.35; g.scale.z=.62; return display; }
  return g;
}
function wobble(d,t,a) {
  const w = Math.sin(t * 24) * Math.exp(-t*3.4) * a;
  d.scale.set(1+w,1-w*1.35,1+w); d.rotation.z=.63*w;
}
// Every sweet gets a different first gesture before the three spoonfuls.
const tricks = {'p-berry':'hop','p-cocoa':'whistle','p-orange':'peel','p-tea':'sunrise','p-soda':'orbit'};
async function jiggle(h,{V,snd}) {
  const name=tricks[h.d.id], {dessert,actor}=h.k.userData.parts;
  h.ty=0; h.vy=0;
  if(name==='whistle'){
    snd.tone(710,.69,.078,{to:842,atk:.11});
    snd.tone(916,.68,.054,{to:1054,atk:.14});
    for(let j=0;j<3;j++)snd.burst(1300,.55,.21,.09,'bandpass',.18+j*.25,.58);
  }else if(name==='peel') snd.paper(.78);
  else if(name==='sunrise')snd.bell();
  else if(name==='orbit')snd.chime();
  else snd.pop();
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  await V.tween(reduced ? .25 : 1.3,(e,t)=>{
    if(reduced)return;
    const up=Math.sin(Math.PI*t)**2;
    wobble(dessert,t,name ? .08 : .19);
    if(name==='hop'){
      dessert.position.y=.91+2.25*Math.abs(Math.sin(t*TAU))*(1-t);
      dessert.rotation.z+=.13*Math.sin(t*TAU);
      actor.rotation.z=.16*Math.sin(t*TAU*2)*up;
    }else if(name==='sunrise'){
      actor.position.set(-4.63*up,1.5*Math.sin(TAU*t)**2,0);
    }else if(name==='whistle'){
      actor.position.set(-.46*up,up*1.27,0);actor.scale.y=1+.15*up;
      dessert.position.x=.96*Math.sin(TAU*t)*up;
    }else if(name==='peel'){
      actor.rotation.y=e*TAU;actor.position.y=3.66*e;actor.scale.setScalar(1+up*.12);
      actor.scale.y=1-e;
    }else if(name==='orbit'){
      actor.rotation.y=TAU*e;actor.rotation.z=.31*Math.sin(TAU*t);
    }
  });
  if(name==='peel')actor.visible=false;
  dessert.position.set(0,.91,0);dessert.scale.setScalar(1);dessert.rotation.z=0;
}
async function scoop(h,X) {
  const {V,snd}=X, {spoon,dessert,pieces}=h.k.userData.parts, j=h.step-1, piece=pieces[j];
  const a = [0,2.1,-2.1][j], x = Math.sin(a)*2.2, z = Math.cos(a)*2.2;
  h.ty=0; h.vy=0; spoon.visible=true; spoon.rotation.y=-1.15;
  await V.tween(.48,e=>{spoon.position.set(x+7*(1-e),1.12+6*(1-e)**2,z+1.9*(1-e)); spoon.rotation.z=.42*(1-e);});
  snd.chin();
  await V.tween(.86,(e,t)=>{
    const k=clamp((t-.52)/.48), dx=1.4*Math.sin(e*3.14)-x*e;
    piece.scale.setScalar(1-.96*k); piece.position.set(dx + x*k,5*e,9*e - z*(e-k));
    spoon.position.set(x+dx,1.12+5*e,9*e+z*(1-e)); wobble(dessert,t,.09);
  });
  piece.visible=false; snd.munch(true); X.collect();
  await V.tween(.42,e=>{spoon.position.x=11*e; spoon.position.y=6.12+e*2; if(j===2)h.pitch=.38+e*.67;});
  spoon.visible=false; if(j===2) snd.ahh();
}
const cabinet={
  paint:BROWN,trim:IVORY,scale:1.79,word:'プリン',signY:174.5,cols:2,rows:3,
  back(c,w,h){
    c.fillStyle='#612518';c.fillRect(0,0,w,h);
    for(let j=0;j<3;j++)for(let i=0;i<2;i++){
      const x=i*w/2, y=j*h/3;
      const light=c.createLinearGradient(0,y,0,y+h/3);
      light.addColorStop(0,'#b36731');light.addColorStop(.6,'#fff2bc');light.addColorStop(1,'#ad5f28');
      c.fillStyle=light;c.fillRect(x+5,y+6,w/2-10,h/3-12);
      c.fillStyle='#a3331f';
      for(let a=0;a<11;a++){
        c.fillStyle=a%2?'#fff4d4':'#b53121';
        const dx=w/22;c.beginPath();c.roundRect(x+dx*a,y,dx+1,h*.035,[0,0,dx/2,dx/2]);c.fill();
      }
    }
  },
  sign(c,w,h){
    c.fillStyle=RED; c.fillRect(0,0,w,h);
    for(const y of [6,h-10]) { c.fillStyle='#ffcc6a'; c.fillRect(0,y,w,4); }
    letter(c,'純喫茶　月とプリン',w/2,71,97,IVORY,1040);
    for(const x of [145,w-145]) letter(c,'◆ ◆ ◆',x,71,44,'#ffe490',225);
  },
  ad(c,w,h){
    c.fillStyle=IVORY; c.fillRect(0,0,w,h);
    for(let n=0;n<4;n++) { c.fillStyle=[RED,'#e7732f','#fbb633',BROWN][n]; c.fillRect(0,h-100+n*25,w,25); }
    letter(c,'昔ながらの',350,125,90,BROWN,560); letter(c,'プリン',350,298,194,RED,596);
    letter(c,'K I S S A T E N',350,471,48,BROWN,600,'kaku');
    c.fillStyle=BROWN; c.beginPath(); c.ellipse(941,413,266,71,0,0,TAU); c.fill();
    c.fillStyle='#ffb82f'; c.beginPath(); c.moveTo(819,181); c.lineTo(1063,181); c.lineTo(1135,395); c.quadraticCurveTo(946,481,747,395); c.fill();
    c.fillStyle='#913513'; c.beginPath(); c.ellipse(941,181,128,38,0,0,TAU); c.fill();
    c.fillStyle=RED; c.beginPath(); c.arc(948,115,56,0,TAU); c.fill();
    c.strokeStyle=BROWN; c.lineWidth=10; c.beginPath(); c.moveTo(950,80); c.lineTo(983,23); c.stroke();
  },
  extra(M,k,g,{paint,ivory}){
    const brass=std('#e2a049',.3,.64), red=std(RED,.34);
    for (const x of [-52,52]) {
      k.cyl(brass,1,1,102,x,123,.32); k.ball(brass,1.8,x,73,.5);
      for (let i=0;i<5;i++) k.box(red,3,2,.6,x,79+i*21,1.2);
    }
    k.box(brass,114,4,70,0,182,-34,0,0,0,1.8); k.box(paint,116,5,72,0,185,-34,0,0,0,1.9);
    lights(k,185,109,19); lights(k,73,93,16);
    for(let i=-4;i<=4;i++) k.box(i%2?red:ivory,12.35,2,35,i*12.4,189,-20,.13,0,0,.85);
    const giant=M.giant=make(ITEMS[0],{glow:.56}); giant.scale.setScalar(4.35); giant.position.set(0,190,-25); g.add(giant);
  },
  tick(M,dt,t){ const a=.019*Math.sin(4*t); M.giant.userData.parts.dessert.scale.set(1+a,1-1.35*a,1+a); },
};
export default shop({
  id:'pudding',items:ITEMS,dim,make,cabinet,glyphs:'純喫茶月とプリン昔ながらのまたね◆出発富士山みかん★♡ひんやりKISATEN',
  words:{
    pick:['挑一盤布丁','プリンを選ぶ','Pick a pudding'], cPick:['點一盤想吃的','プリンをタップ','Pick a pudding'], cFree:['選一盤免費布丁','無料のひと皿を選ぶ','Pick a free pudding'],
    album:['吃過的布丁','食べたプリン','My puddings'],albumLead:['吃過 {a} 款，還有 {b} 款。','{a}種類食べました。あと{b}種類。','{a} tried, {b} to go.'],albumAll:['六個盤底都看過了。','お皿の底を全部見ました。','You’ve seen the bottom of every plate.'],
    catalogue:['喫茶店的布丁','喫茶店のプリン','Café puddings'],drunk:['吃過 {n} 次','{n}回食べました','Eaten ×{n}'],notyet:['還沒吃過','まだ食べていない','Not tried yet'],fresh:['第一次吃','初めての味','First taste'],
    hop:['摸摸兔耳朵','耳をなでる','Pat the bunny'],
    sunrise:['看富士山日出','日の出を見る','Watch the sunrise'],
    whistle:['拉一下汽笛','汽笛を鳴らす','Blow the whistle'],
    peel:['拉開糖漬橘皮','皮をほどく','Unwind the peel'],
    orbit:['轉動行星環','土星の輪を回す','Spin the rings'],
    jiggle:['戳一下','つついてみる','Give it a poke'],spoon:['挖一口','ひとさじ','Take a spoonful'],lastSpoon:['吃完看盤底','最後のひとさじ','Finish and check the plate'],again:['收盤子','お皿を返す','Return the plate'],
    gift:['請朋友吃','友だちにおごる','Treat a friend'],gTitle:['送一盤布丁','プリンをおごる','Send a pudding'],gMsgPh:['留了一口給你。','ひとくち残しておいたよ。','Saved you a bite.'],
    got:['{f} 請你吃布丁','{f}さんからプリン','A pudding from {f}'],gotAnon:['有人請你吃布丁','プリンが届きました','A pudding for you'],
    giftText:['請你吃一盤「{d}」，記得戳一下。','「{d}」をどうぞ。つついてみてね。','I saved you a pudding. Try poking the {d}!'],pText:['我在喫茶店點了「{d}」。','喫茶店で「{d}」を注文しました。','I ordered the {d} pudding.'],
    tAd:['仔細看，屋頂那盤也會晃。','屋根のプリンもゆれています。','Even the pudding on the roof wobbles.'],
  },
  idle:[['おやつの 時間です','點心時間到了','Time for dessert']], thanks:['ゆっくり どうぞ','慢慢吃','Take your time'],
  async land({V,M,snd},t){
    const p=M.at.tray; t.g.scale.setScalar(1.32); t.k.position.y=0; t.g.visible=true; M.trayLamp.intensity=840; snd.motor(.5);
    await V.tween(.65,e=>t.g.position.set(p.x,p.y,p.z-13*(1-e)),ease.out); snd.chin(); await V.tween(.46,(e,t0)=>wobble(t.k.userData.parts.dessert,t0,.13),ease.lin);
  },
  steps:d=>[{k:'p-poke',t:tricks[d.id]||'jiggle',run:jiggle}, ...[0,1,2].map(i=>({k:'p-eat',t:i===2?'lastSpoon':'spoon',run:scoop,bite:1}))],
  grip:h=>h.k.localToWorld(v3(0,5,2)),
  live(h,dt,t){if(!h.busy) {const a=clamp(h.vy*.012,-.12,.12)+.007*Math.sin(t*4);const d=h.k.userData.parts.dessert;d.rotation.z=a;d.scale.set(1-a,1+a,1-a);}},
  band:()=>({ja:'純喫茶',tr:s('catalogue'),tone:'hot'}),
});
