// Cut stems and six different containers. Each petal bends from a cupped bud into its own open shape.
import { T, TAU, v3, lin, lerp, ease, clamp, Kit, std, glow, rng, merge } from './gfx.js';
import { lathe } from './can.js';
import { art, goods, once } from './stuff.js';
import { ITEMS } from './d-flowers.js';
import { shop, letter, lights } from './shop.js';
import { s } from './i18n.js';

const NAVY='#21264e', PAPER='#fff4db', GOLD='#e6b251';
const dim={h:19,r:5.8,size:19,tilt:.08,view:[16.4,23]};
const petals = {
  // Number of petals, rows, width and bend
  'f-rose':[7,4,1.22,1], 'f-sun':[22,2,.32,.09], 'f-daisy':[19,2,.28,.14],
  'f-anemone':[7,2,1.04,.34], 'f-tulip':[3,2,1.34,1.28], 'f-cosmos':[8,1,.95,.16],
};
function head(d,fine,open){
  const [n,rows,width,bend]=petals[d.id], R=rng(88), list=[], closed=1-open;
  for(let j=0;j<rows;j++) for(let i=0;i<n;i++) {
    const a=(i+j*.5)*TAU/n+.09*R(), fold=j/rows, long=(2.82-.92*fold)*(.96+.09*R());
    const g=new T.PlaneGeometry(1,1,fine?10:5,fine?14:6), {uv,position:p}=g.attributes, colors=[];
    for(let k=0;k<p.count;k++){
      const t=uv.getY(k), u=uv.getX(k)*2-1, round=Math.sin(Math.PI*t);
      const w=width*(1-.55*fold)*(.09+Math.pow(Math.max(0,round),.55)*(.65+t*.54));
      const tilt=bend*.6 + closed*.88 + fold*.8;
      const r=.12 + t*long*Math.cos(tilt) + Math.sin(t*Math.PI)*(.16+.32*bend);
      const z=long*t*Math.sin(tilt) + (u*u*.34-t*t*.38)*width + .09*Math.sin(t*TAU+j)+fold*.48;
      p.setXYZ(k,u*w,r,z);
      const color=lin(d.throat).lerp(lin(d.petal),Math.pow(t,.64)).multiplyScalar(.85+.14*Math.cos(u*2)+.032*Math.cos(22*u));
      colors.push(color.r,color.g,color.b);
    }
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3)); g.computeVertexNormals(); g.rotateZ(a); list.push(g);
  }
  return merge(list);
}
function bloom(d,fine){
  return once('petals-'+d.id+fine,()=>{
    const geo=head(d,fine,1);
    if(fine) {
      const bud=head(d,fine,0);
      geo.morphAttributes.position=[bud.attributes.position]; geo.morphAttributes.normal=[bud.attributes.normal];
    }
    return geo;
  });
}
function blossom(d,fine,skin,paint){
  const g=new T.Group(), petals=new T.Mesh(bloom(d,fine),paint({side:T.DoubleSide,roughness:.72})); g.add(petals);
  const disk=new Kit(), scale=d.id==='f-sun'?1:d.id==='f-daisy'?.62:.46;
  if(!['f-rose','f-tulip'].includes(d.id)) {
    const yellow=d.id==='f-daisy'||d.id==='f-cosmos', ink=skin({color:yellow?'#f3a016':d.id==='f-sun'?'#542510':'#201739'});
    const pollen=skin({color:yellow?'#ffe441':d.id==='f-sun'?'#bc7223':'#9681d8'});
    disk.ball(ink,scale,0,0,.34,[1,1,.5]);
    for(let i=0;i<(fine?85:30);i++){
      const a=i*2.4, r=Math.sqrt((i+1)/(fine?85:30));
      disk.ball(i%3?pollen:ink,.086,Math.sin(a)*r*scale,Math.cos(a)*r*scale,.38+scale*.5*Math.sqrt(1-r*r),1,6);
    }
    disk.build(g);
  }
  return g;
}
function bow(color,g,skin){
  const knot=new T.Group(),k=new Kit(),satin=skin({color,roughness:.3,metalness:.18}); g.add(knot); knot.position.set(0,5,2);
  k.ball(satin,.56,0,0,0,[1.12,1,1]);
  for(const a of [-1,1]){
    k.tube(satin,[[0,0,0],[2*a,.94,.1],[2.6*a,.51,.25],[2.26*a,-.18,.33],[.46*a,-.07,.02]],.27);
    k.tube(satin,[[0,0,0],[.84*a,-1,.28],[1.19*a,-2.12,.1],[1.86*a,-2.78,.26]],.22);
  }
  k.build(knot); return knot;
}
// Position, pitch, yaw and size of each bloom. The stem bends towards the calyx.
const arrangements = {
  'f-rose':[[-2.68,12.6,1.36,.44,-.4,1],[2.7,12.43,1.33,.39,.38,.92],[.14,15.92,-.14,.22,.1,1.19]],
  'f-sun':[[-.34,13.82,.57,.17,-.15,1.77]],
  'f-anemone':[[-2.59,12.68,.9,.28,-.24,1.08],[1.26,15.53,.18,.25,.25,1.23]],
  'f-tulip':[[-3.13,12.01,.66,1.03,-.69,.99],[.22,15.11,-.36,1.1,.13,1.21],[3,13.1,1.43,.8,.79,1.04]],
  'f-daisy':[[-3.56,10.25,1.72,.27,-.39,.8],[.16,9.46,1.97,.13,.1,.83],[3.53,10.91,1.62,.41,.43,.82],[-1.84,13.9,.22,.55,-.15,.95],[2.14,14.94,-.44,.23,.27,1.03]],
  'f-cosmos':[[-3.93,11.02,1.36,.5,-.26,.78],[-1.95,14.28,.1,.24,-.05,.98],[2.16,16.05,-.58,.49,.32,.86],[3.8,11.83,1.86,.12,.44,.84],[.62,10.97,2.22,.2,0,.72]],
};

function vessel(d,bunch,skin) {
  const k=new Kit(), cloth=skin({color:d.paper}), dark=skin({color:d.ribbon,roughness:.35}), chalk=skin({color:PAPER});
  const brass=skin({color:'#fbc05a',metalness:.42,roughness:.27});
  const band=(y,r,mat,thickness=.13)=>k.geo(mat,new T.TorusGeometry(r,thickness,9,48),0,y,0,Math.PI/2);
  const pot=(profile,mat)=>k.geo(mat,lathe(profile,{seg:56}));
  const label=(w,h,y,z,draw,a=0)=>{
    const map=art('wrap-'+d.id,512,360,draw);
    k.plane(skin({map}),w,h,0,y,z,0,0,a);
  };
  let bowAt=[0,5,2];
  if(d.id==='f-sun'){
    // Butter yellow enamel pitcher, navy rim, curved handle and a little pouring lip.
    const yellow=skin({color:'#ffb429',roughness:.23});
    pot([[.01,.14],[2.51,.14],[2.73,.36],[2.96,4.67],[2.87,5.33],[2.13,6.24],[2.23,7.4],[2.1,7.42],[2,6.5]],yellow);
    band(.47,2.75,dark);band(7.39,2.2,dark,.18);band(5.83,2.53,chalk);
    k.tube(yellow,[[2.24,6.17,0],[4.65,6.51,0],[5.08,4.25,0],[3.46,2.59,0],[2.69,2.4,0]],.4);
    k.cyl(yellow,.76,1.29,2.84,-2.66,6.54,0,0,0,.96);
    k.ball(chalk,1.74,0,3.23,2.76,[1,1,.19]);k.ball(dark,.57,0,3.23,3.11,[1,1,.22]);
    for(let i=0;i<10;i++){const a=i*TAU/10;k.box(dark,.13,.44,.11,1.03*Math.sin(a),3.23+1.03*Math.cos(a),3.09,0,0,-a,.05);}
    bowAt=[0,6.8,2.37];
  }else if(d.id==='f-daisy'){
    // Plaited willow basket. Alternate the depth of the stakes and the weft.
    const reed=skin({color:'#bf6932'}), willow=skin({color:'#f3bc66'}), straw=skin({color:'#d59040'});
    pot([[.01,.2],[3.4,.2],[4.78,6.68],[.01,6.68]],reed);
    for(let i=0;i<13;i++)band(.38+i*.51,3.55+i*.109,i%2?willow:straw,.29);
    for(let j=0;j<24;j++){
      const a=j*TAU/24,pts=[];
      for(let i=0;i<13;i++){const r=3.75+i*.11+(j%2===i%2?.17:-.23);pts.push([Math.sin(a)*r,.4+i*.51,Math.cos(a)*r]);}
      k.tube(j%2?straw:willow,pts,.17,32,6);
    }
    k.tube(straw,[[-4.49,6,-1],[-5.63,11.3,-1.6],[-4.21,16.75,-2],[0,18.5,-2],[4.21,16.75,-2],[5.63,11.3,-1.6],[4.49,6,-1]],.38,44);
    band(6.65,4.9,chalk,.32);band(6.2,4.99,dark,.22);bowAt=[0,6.12,5.13];
  }else if(d.id==='f-anemone'){
    const cobalt=skin({color:'#213266',roughness:.16});
    pot([[.001,.17],[2.3,.17],[2.42,.38],[2.2,.6],[3.28,1.38],[3.91,3.16],[3.82,4.25],[3.34,5.26],[1.39,6.67],[1.42,8.78],[1.72,9.12],[1.38,9.13],[1.23,8.6]],cobalt);
    for(const [y,r] of [[.45,2.43],[6.66,1.49],[8.97,1.61]])band(y,r,brass);
    const crescent=new T.Shape();crescent.absarc(0,0,1.39,.48,5.29,false);crescent.bezierCurveTo(-1.2,-.46,-.15,1.07,1.29,.64);
    k.geo(brass,new T.ExtrudeGeometry(crescent,{depth:.13,bevelSize:.03,bevelThickness:.04}),0,3.38,3.81,0,0,-.36);
    for(let i=0;i<22;i++){
      const a=i*2.4,y=2.7+1.56*Math.cos(3.4*i);
      if(Math.cos(a)>.87)continue;
      const r=3.96-.18*(y-3.6)**2;k.ball(brass,.14,r*Math.sin(a),y,r*Math.cos(a),[.76,1.4,1],8);
    }
    bowAt=[0,7.5,1.64];
  }else if(d.id==='f-cosmos'){
    k.box(cloth,10.31,6.93,4.15,0,4.58,0,0,0,0,.23);
    label(10.12,6.66,4.54,2.11,(c,w,h)=>{
      c.fillStyle='#ffedd4';c.fillRect(0,0,w,h);
      for(let i=0;i<16;i++)for(const y of [0,h-17]){
        c.fillStyle=i%2?'#335d8e':'#ce485e';c.beginPath();c.moveTo(i*33,y);c.lineTo(i*33+22,y);c.lineTo(i*33+36,y+17);c.lineTo(i*33+14,y+17);c.fill();
      }
      c.fillStyle='#d0454b';c.fillRect(387,36,92,92);letter(c,'✦',433,81,58,PAPER,80);
      c.strokeStyle='#453356';c.lineWidth=4;c.beginPath();c.arc(386,99,37,0,TAU);c.stroke();
      for(const y of [157,185,213])c.fillRect(145,y,190,3);
      letter(c,'AIR MAIL',91,69,32,'#24538a',151,'kaku');
    });
    k.box(dark,10.42,.33,4.25,0,2.75,0);bowAt=[0,2.83,2.31];
  }else if(d.id==='f-tulip'){
    // Loose stems tied with a broad, checked scarf.
    const scarf=art('gingham',512,256,(c,w,h)=>{
      c.fillStyle='#fff7e1';c.fillRect(0,0,w,h);c.fillStyle='#ee484075';
      for(let i=0;i<16;i++){c.fillRect(i*32,0,16,h);c.fillRect(0,i*32,w,16);}
    });
    pot([[2.79,2.97],[1.36,5.33],[3.09,9.2],[3.01,9.2],[1.29,5.33]],skin({map:scarf,side:T.DoubleSide}));
    band(5.2,1.57,dark,.41);bowAt=[0,5.4,1.91];
  }else{
    const wrap=lathe([[1.82,.44],[1.29,4.6],[1.62,6],[5.15,12.6]],{seg:96}), v=wrap.attributes.position;
    for(let i=0;i<v.count;i++){
      const a=Math.atan2(v.getX(i),v.getZ(i)),t=clamp((v.getY(i)-6)/6.6);
      v.setY(i,v.getY(i)+t*(.92*Math.cos(a*4+.5)-2.08*Math.cos(a)));
      v.setZ(i,v.getZ(i)*(.78+.05*Math.sin(a*5)));
    }
    wrap.computeVertexNormals();
    const news=art('rose-station',768,512,(c,w,h)=>{
      c.fillStyle='#fff1d5';c.fillRect(0,0,w,h);c.fillStyle='#72583f77';
      for(let i=0;i<9;i++)for(let j=0;j<37;j++)c.fillRect(9+i*86,18+j*13,j%7?74:48,4);
      c.fillStyle='#f3d09c';c.fillRect(295,145,178,92);c.strokeStyle='#743826';c.lineWidth=4;c.strokeRect(300,150,168,82);
      letter(c,'23:59',384,190,54,'#512823',142,'kaku');
    });
    k.geo(skin({map:news,side:T.DoubleSide}),wrap);band(5,1.52,dark,.31);
  }
  k.build(bunch);const knot=bow(d.ribbon,bunch,skin);knot.position.set(...bowAt);return knot;
}
function make(d,{fine=false,glow=0,shelf=false}={}){
  const {g,u,skin,paint}=goods(d,{...dim,fine},glow), {parts:p}=u;
  const bunch=p.bunch=new T.Group(),k=new Kit(); g.add(bunch);
  const green=skin({color:'#346344'}), pale=skin({color:'#83a979'}), white=skin({color:'#fff7da'});
  const flower=blossom(d,fine,skin,paint);
  p.heads=arrangements[d.id].map(([x,y,z,b,a,size],i)=>{
    const h=i?flower.clone():flower; h.position.set(x,y,z); h.scale.setScalar(size); h.rotation.set(-b,a,i*1.5);
    k.tube(green,[[x*-.24,d.id==='f-cosmos'?1.3:d.id==='f-tulip'?0:.36,0],[0,5,.06],[x*.86,y-1,z-.58],[x,y,z]],.16); bunch.add(h);
    if(fine) h.children[0].morphTargetInfluences[0]=.86; return h;
  });
  const R=rng(48);
  const tu=d.id==='f-tulip',sun=d.id==='f-sun';
  for(let i=0;i<(tu||sun?9:16);i++){
    const a=i*2.4, x=Math.sin(a)*(3.5+R()*2.3), z=Math.cos(a)*1.94-2.18, y=(tu?8:sun?7:10)+R()*5;
    const leaf=new T.PlaneGeometry(1,1,4,10), {uv,position:q}=leaf.attributes;
    for(let j=0;j<q.count;j++){
      const t=uv.getY(j), w=uv.getX(j)*2-1;
      q.setXYZ(j,w*Math.sin(t*Math.PI)*(tu?1.18:sun?1.39:.78),(tu?7.5:4.6)*t,1.1*t*t+.45*Math.abs(w)*Math.sin(t*Math.PI));
    }
    leaf.computeVertexNormals(); k.geo(i%3?green:pale,leaf,x*.58,y-3,z,-.55,a,-x*.14);
    k.tube(pale,[[0,5,0],[x*.59,y-3,z],[x,y,z+.4]],.064,8,5);
    if(!tu&&!sun&&d.id!=='f-daisy')for(let j=0;j<4;j++) k.ball(white,.1+R()*.115,x+R()-.5,y+R()-.6,z+R()-.1,1,7);
  }
  green.side=pale.side=T.DoubleSide; k.build(bunch,{cast:false});
  p.bow=vessel(d,bunch,skin);
  if(fine){
    const card=p.card=new T.Group(); g.add(card); card.position.set(0,9,-3); card.visible=false;
    const label=art('press'+d.id,480,828,(c,w,h)=>{
      const night=d.id==='f-anemone';
      c.fillStyle=night?NAVY:d.id==='f-sun'?'#fff0b2':PAPER;c.fillRect(0,0,w,h);
      c.lineWidth=5;c.strokeStyle=d.id==='f-rose'?'#8b2525':GOLD;c.strokeRect(18,18,w-36,h-36);
      c.lineWidth=2;c.strokeRect(28,28,w-56,h-56);
      if(d.id==='f-rose'){
        c.setLineDash([11,8]);c.beginPath();c.moveTo(24,135);c.lineTo(456,135);c.stroke();
        letter(c,'23:59',240,83,64,d.ribbon,270,'kaku');
      }else{
        letter(c,'月 夜 花 店',240,87,38,night?GOLD:NAVY,368);
      }
      if(d.id==='f-daisy')for(let i=0;i<28;i++){
        for(const x of [18,462]){c.fillStyle='#b77428';c.beginPath();c.arc(x,i*28+34,7,0,TAU);c.fill();}
      }
      if(d.id==='f-tulip'||d.id==='f-cosmos'){
        for(let i=0;i<24;i++)for(const y of [18,h-34]){
          c.fillStyle=i%2?'#e5575b':d.id==='f-tulip'?'#ffaf8b':'#35579d';c.fillRect(24+i*18,y,14,16);
        }
      }
      if(night)for(let i=0;i<62;i++){
        c.fillStyle=GOLD;c.beginPath();c.arc(42+R()*394,149+R()*526,1+3*R(),0,TAU);c.fill();
      }
      letter(c,d.ja[0],240,719,48,night?PAPER:d.ribbon,380);
      letter(c,d.id==='f-cosmos'?'A I R   M A I L':'P R E S S E D   F L O W E R',240,773,19,night?GOLD:NAVY,380,'kaku');
    });
    card.add(new T.Mesh(new T.BoxGeometry(10.2,17.6,.17),skin({map:label})));
    const pressed=flower.clone(); pressed.children[0].morphTargetInfluences[0]=0; pressed.position.set(0,2.72,.34); pressed.scale.set(1.24,1.24,.1); card.add(pressed);
    const stem=new Kit(); stem.tube(green,[[.43,-5.18,.19],[-.35,-1,.19],[0,2.7,.19]],.09);
    for(const side of [-1,1]) stem.geo(pale,new T.SphereGeometry(1,16,9),side*1.04,-2.1+side,.18,0,0,-side*.76,[.59,1.68,.09]);
    stem.box(skin({color:d.paper}),2.25,.74,.05,0,-3.99,.32,0,0,-.16); stem.build(card);
  }
  if(shelf) bunch.scale.z=.74;
  return g;
}
async function untie(h,{V,snd}){
  const {bow}=h.k.userData.parts; snd.paper(.64); h.ty=0; h.vy=0;
  await V.tween(.78,e=>{bow.scale.set(1+1.7*e,1-.96*e,1-e);bow.position.x=e**3*15;bow.rotation.z=e*.18;});
  bow.visible=false;
}
async function open(h,X){
  const {heads}=h.k.userData.parts; X.snd.chime();
  await X.V.tween(1.5,(e,t)=>heads.forEach((f,i)=>{
    const u=ease.out(clamp((t-i*.062)/.74));
    f.children[0].morphTargetInfluences[0]=.86*(1-u); f.rotation.z=i*1.5+.33*u;
  })); X.collect();
}
async function press(h,{V,snd}){
  const {card,bunch}=h.k.userData.parts; snd.paper(.9); card.visible=true;
  await V.tween(.96,e=>{
    bunch.position.set(-18*e,-2*e,0);bunch.rotation.z=e*.44;card.position.set(17*(1-e),9.5,-3+e*3);card.rotation.y=(1-e)*-1.4;
    h.pitch=lerp(dim.tilt,0,e);
  });
  bunch.visible=false; snd.shutter();
}
const cabinet={
  paint:NAVY,trim:PAPER,scale:1.69,word:'月夜花店',
  sign(c,w,h){
    c.fillStyle=NAVY;c.fillRect(0,0,w,h);letter(c,'月 夜 花 店',w/2,72,107,PAPER,680);
    for(const x of [193,w-193]) letter(c,'✦  ✧  ✦',x,73,62,GOLD,318);
  },
  ad(c,w,h){
    c.fillStyle=NAVY; c.fillRect(0,0,w,h); c.strokeStyle=GOLD;c.lineWidth=7;c.strokeRect(20,20,w-40,h-40);
    const R=rng(31);
    for(let i=0;i<72;i++){c.fillStyle=GOLD;c.beginPath();c.arc(46+R()*(w-92),46+R()*(h-92),1+R()*5,0,TAU);c.fill();}
    for(const [x,y,r,col] of [[988,298,198,GOLD],[1054,236,176,NAVY]]){ c.fillStyle=col;c.beginPath(); c.arc(x,y,r,0,TAU); c.fill(); }
    letter(c,'眠れない夜に',398,174,86,PAPER,650);
    letter(c,'花束を。',398,325,149,'#ffc0cd',640);letter(c,'M O O N L I T   F L O W E R S',398,505,35,PAPER,640,'kaku');
  },
  extra(M,k,g,{paint}){
    const brass=std(GOLD,.31,.54), lamp=glow('#ffe090',1.87), mint=std('#7aa889'), velvet=std('#633955');
    // Brass ribs and smoked glass over the florist's lanterns.
    const glass=std('#4f817d',.22,.36,{transparent:true,opacity:.48,side:T.DoubleSide});
    for(const a of [-1,1]){
      k.box(glass,62,1,59,a*28,200,-38,0,0,-a*.43);
      for(const z of [-67,-38,-9])k.box(brass,63,1.5,1.65,a*28,200,z,0,0,-a*.43,.45);
      for(const x of [10,28,45])k.box(brass,1.25,1.45,59,x*a,212.8-x*.46,-38);
    }
    for(const x of [-53,53]){k.cyl(brass,1.1,1.1,16,x,193,-6);k.ball(lamp,3.12,x,201,-6,[1,1.55,1]);}
    k.box(paint,115,6,74,0,183,-35,0,0,0,2.1); k.box(brass,116,1.3,76,0,186,-35,0,0,0,.6); lights(k,183,106,17);
    const moon=new T.Shape();moon.absarc(0,0,18,.34,5.04,false);moon.bezierCurveTo(-13,-7,-5,18,17,6);
    k.geo(lamp,new T.ExtrudeGeometry(moon,{depth:2,bevelSize:.24,bevelThickness:.5,bevelSegments:3}),0,204,-3);
    for(const a of [-1,1]){
      k.cyl(brass,.65,.65,101,52*a,123,.4);
      k.wire(brass,[a*51,192,-6],[0,207,-7],12,.31);
      for(let i=0;i<4;i++){
        const x=a*(15+10*i), y=207-15*Math.abs(x)/51-10*Math.sin(i*.62+.58);
        k.tube(brass,[[x,y,-6],[x,y+6+3*i,-6]],.21);
        k.ball(lamp,1.5,x,y,-6,[.91,1.35,.91]);
      }
      for(let j=0;j<11;j++){
        const y=164-j*5,x=a*(53.65+2*Math.sin(j*.98));
        k.geo(mint,new T.SphereGeometry(1,10,6),x,y,1.8,0,0,(j%2?1:-1)*.79,[1.77,3.24,.71]);
        if(j%3===0) { for(let i=0;i<5;i++) k.ball(velvet,1.22,x+1.57*Math.cos(i*TAU/5),y+1.57*Math.sin(i*TAU/5),2.7); k.ball(brass,1.02,x,y,3.4); }
      }
    }
    const star=M.star=new T.Group(), q=new Kit();
    for (let i=0;i<4;i++) q.geo(lamp,new T.ConeGeometry(2.35,6,6),3*Math.sin(i*TAU/4),3*Math.cos(i*TAU/4),0,0,0,-i*TAU/4);
    q.build(star);star.position.set(7,205,1);g.add(star);
  },
  tick(M,dt,t){M.star.rotation.y=t*1.2;M.star.position.y=205+Math.sin(t*1.3);},
};
export default shop({
  id:'flowers',items:ITEMS,dim,make,cabinet,glyphs:'月夜花店屋眠れないに束を。押し✦✧PRESDFLOWMNIHTA',
  words:{
    pick:['挑一束花','花束を選ぶ','Pick a bouquet'], cPick:['點一束喜歡的花','好きな花束をタップ','Pick a bouquet'], cFree:['選一束免費的花','無料の花束を選ぶ','Pick a free bouquet'],
    album:['我的花冊','花の手帳','My flowers'],albumLead:['開過 {a} 款花，還差 {b} 款。','{a}種類咲きました。あと{b}種類。','{a} in bloom, {b} to go.'],albumAll:['整間花店都開花了。','お店いっぱいに咲きました。','The whole shop is in bloom.'],
    catalogue:['深夜花店','月夜花店','Midnight florist'],drunk:['開過 {n} 次','{n}回咲きました','Bloomed ×{n}'],notyet:['還沒開過','まだつぼみ','Still in bud'],fresh:['第一束','初めての花','First bloom'],
    untie:['拉開緞帶','リボンをほどく','Untie the ribbon'],bloom:['讓花開','花を咲かせる','Let it bloom'],pressFlower:['做成押花書籤','押し花のしおりにする','Press a flower bookmark'],again:['收起書籤','しおりをしまう','Put the bookmark away'],
    gift:['送花','花を贈る','Send flowers'],gTitle:['送一束花','花束を贈る','Send a bouquet'],gMsgPh:['剛好路過，想送你花。','帰り道、ふと顔が浮かんだよ。','Saw these and thought of you.'],
    got:['{f} 送你一束花','{f}さんから花束','Flowers from {f}'],gotAnon:['有人送你一束花','花束が届きました','Flowers for you'],
    giftText:['送你一束「{d}」，緞帶留給你拆。','「{d}」をどうぞ。リボンをほどいてね。','I picked {d} for you. Pull the ribbon!'],pText:['我在深夜花店挑了「{d}」。','月夜花店で「{d}」を選びました。','I picked {d} from the midnight florist.'],
    tAd:['把花壓成書籤，再拍一張照。','しおりにしたら、写真をどうぞ。','Press a flower, then take a photo.'],
  },
  idle:[['今夜も 営業中','今夜也營業','Open tonight']], thanks:['お花を どうぞ','花給你','Here are your flowers'],
  async land({V,M,snd},t){
    const p=M.at.tray; t.g.scale.setScalar(1.15); t.g.visible=true; M.trayLamp.intensity=730; snd.paper(.72);
    t.lie.rotation.z=Math.PI/2;
    await V.tween(.76,e=>{t.g.position.set(p.x,p.y+6.7,p.z-14*(1-e));t.lie.rotation.x=-.45*e;},ease.out);
  },
  steps:()=>[{k:'f-untie',t:'untie',run:untie},{k:'f-bloom',t:'bloom',run:open},{k:'f-press',t:'pressFlower',run:press}],
  grip:h=>h.k.localToWorld(v3(0,h.step?13:5,2)),
  live(h,dt,t){if(!h.busy&&h.step<3)h.k.userData.parts.bunch.rotation.z=.018*Math.sin(1.9*t);},
  band:()=>({ja:'月夜花店',tr:s('catalogue'),tone:'odd'}),
});
