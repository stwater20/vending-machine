// An imagined boat landing on the north shore of Lake Kawaguchi.
// Landscape reference: Alpsdake, Autumn leaf color and Mount Fuji from Lake Kawaguchi.jpg
// (Wikimedia Commons, CC BY-SA 4.0). All geometry and textures are generated here.
import { T, Kit, std, weather, glow, rng, TAU, ENV, canvasTex } from './gfx.js';
const {sin,cos,PI} = Math;
const lakeY=-24, peakX=1100, peakZ=-7000, peakH=1510;
function pivot(parent,x,y,z) {
  const g=new T.Group(); parent.add(g); g.position.set(x,y,z); return g;
}

// The volcano is built from nested, wind-eroded contour rings. Ridges run
// continuously down the slope. The snow lingers longest in their gullies.
function volcano(G) {
  const n=360, rows=52, p=[], shade=[], idx=[];
  for(let j=0;j<=rows;j++) for(let i=0;i<=n;i++){
    const a=TAU*i/n, u=j/rows, t=1-u;
    const w=a+.06*sin(a*7+t*6)+.019*sin(a*16-2*t)+.08*t;
    const ravine=.45*sin(w*18+sin(a*7))+.23*sin(w*41+3*t)+.21*sin(w*87+8*t)+.11*sin(w*150+9*t);
    const crest=(sin(a*5+.3)*.45+sin(13*a)*.28+sin(33*a)*.23+sin(68*a)*.17);
    const r=176+1750*t+1580*t*t+(56+104*t)*ravine*sin(PI*(.96*u+.02)) + t*86*sin(4*a);
    const height=peakH*u+34*crest*u**7+15*ravine*t;
    p.push(peakX+r*sin(a),height-18,peakZ+r*cos(a));
    shade.push(u,ravine,sin(w*47+.7*t)+.45*sin(w*83+6*t));
    if(i && j) {
      const q=j*(n+1)+i;
      idx.push(q-n-2,q-n-1,q,q-n-2,q,q-1);
    }
  }
  // Give the broken rim a continuous, snow-covered interior as well.
  const top=p.length/3;
  p.push(peakX,peakH-35,peakZ); shade.push(1,0,0);
  for(let i=top-n-1;i<top-1;i++) idx.push(i,i+1,top);
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
  geo.setAttribute('ridge',new T.Float32BufferAttribute(shade,3));
  geo.setIndex(idx); geo.computeVertexNormals();
  const rock=new T.ShaderMaterial({
    side:T.DoubleSide,uniforms:{uNz:ENV.uNz},
    vertexShader:`attribute vec3 ridge; varying vec3 v,n,p;
      void main(){p=position;v=ridge;n=normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
    fragmentShader:`varying vec3 v,n,p; uniform sampler2D uNz;
      void main(){
        vec2 uv=(p.xy+p.zy*.24)*vec2(.0037,.0018);
        float grit=texture2D(uNz,uv).r-.5;
        float rock=texture2D(uNz,uv*3.7).r-.5;
        float slope=dot(normalize(n),normalize(vec3(-1.,.68,.31)));
        float lit=smoothstep(-.29,.92,slope+.11*grit);
        float h=v.x+.054*v.z-.14*v.y+.083*grit+.047*rock;
        float snow=smoothstep(.613,.647,h);
        vec3 base=mix(vec3(.052,.104,.225),vec3(.295,.36,.47),lit);
        base+=vec3(.051,.037,.036)*(v.y+grit+rock*.65);
        vec3 ice=mix(vec3(.31,.49,.77),vec3(1.67,1.62,1.47),lit);
        ice+=.14*(grit+.27*rock);
        vec3 col=mix(base,ice,snow);
        col=mix(col,vec3(.46,.61,.83),.05+.67*pow(max(0.,1.-v.x),2.3));
        gl_FragColor=vec4(col,1.);
      }`
  });
  G.add(new T.Mesh(geo,rock));
}

// The mountain's reflection breaks into short ribbons in the shallows.
function lake(G) {
  const water=new T.ShaderMaterial({
    uniforms:{uNz:ENV.uNz,uTime:ENV.uTime,peak:{value:new T.Vector3(peakX,peakH,peakZ)}},
    vertexShader:`varying vec3 p;
      void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;
        gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader:`varying vec3 p; uniform sampler2D uNz; uniform float uTime; uniform vec3 peak;
      void main(){
        vec2 q=p.xz*vec2(.004,.023);
        float t=.045*uTime;
        vec2 a=texture2D(uNz,q+vec2(-t,1.3*t)).rb-.5;
        vec2 b=texture2D(uNz,q*1.97+a*.22+vec2(t,-t)).rb-.5;
        vec3 ray=p-cameraPosition;
        vec3 reflected=cameraPosition+ray*(peak.z-cameraPosition.z)/ray.z;
        float dx=abs((reflected.x-peak.x)/peak.y+a.x*.28+b.x*.18);
        float h=(2.*p.y-reflected.y)/peak.y+a.y*.165+b.y*.09;
        float skyline=1.-.88*max(0.,dx-.115)/(1.+.29*dx);
        float f=smoothstep(skyline-.047,skyline+.047,h);
        vec3 reflectedSky=mix(vec3(.71,.85,1.),vec3(.105,.423,.83),h);
        vec3 reflectedHill=mix(vec3(.079,.18,.33),vec3(.68,.82,.94),smoothstep(.56,.71,h+a.x*.18));
        vec3 color=mix(reflectedHill,reflectedSky,f);
        float d=smoothstep(450.,3100.,length(ray));
        color=mix(vec3(.018,.225,.28),color,.41+.47*d);
        color+=vec3(.095,.151,.18)*(a.x+b.y+a.y*.33);
        color+=vec3(1.5,1.55,1.57)*smoothstep(.34,.5,a.x+.72*b.x);
        gl_FragColor=vec4(color,1.);
      }`
  });
  const m=new T.Mesh(new T.PlaneGeometry(27000,7400).rotateX(-PI/2),water);
  m.position.set(0,lakeY,-3770); G.add(m);
}

function kawaguchi(X) {
  const G=X.group, k=new Kit(), village=new Kit(), r=rng(3776);
  volcano(G); lake(G);
  // Layered foothills, white inns and bands of ochre larches across the lake.
  const ridge=(z,height,phase,col)=>{
    const points=[],index=[];
    for(let i=0;i<=360;i++) {
      const x=(i-180)*36, a=x*.002+phase;
      const y=height*(.51+.24*cos(a)+.12*sin(a*2.7)+.08*sin(a*6)+.05*r());
      points.push(x,-40,z,x,y,z);
      if(i) index.push(i*2-2,i*2,i*2+1,i*2-2,i*2+1,i*2-1);
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(points,3)); geo.setIndex(index);
    village.geo(glow(col,1,{fog:false}),geo);
  };
  ridge(-3860,380,.26,'#647b9c'); ridge(-3420,205,2.1,'#456380');
  ridge(-3140,90,.43,'#2d4a55');
  const roof=glow('#435166'), walls=['#efa972','#fff3de','#c0d3df'].map(c=>glow(c));
  const woods=['#345452','#a24828','#2d4d4a','#d67f31','#526331'].map(c=>glow(c));
  for(let j=0;j<58;j++){
    const x=(j-28)*81+r()*47, y=14+r()**3*68, z=-3060+r()*46;
    village.box(walls[j%3],54,y+21,27,x,y*.5-9,z);
    village.box(roof,62,8,35,x,y,z,.1);
    for(let u=-2;u<=2;u++) village.box(roof,7,8,3,x+u*10,y-13,z+14);
  }
  for(let i=0;i<252;i++){
    const x=(i-126)*18,y=12+r()**2*41;
    village.ball(woods[r()*5|0],23,x,-12,-2930+r()*40,[1.5,y/18,1],6);
  }
  village.box(roof,5900,13,28,0,-21,-2845);
  village.build(G,{cast:false,receive:false});

  // The pier sits just above the water. Long sun-bleached boards, rope
  // splices and recessed iron pins line the edge of the landing.
  const timber=weather(std('#76513a'),[.019,.28,.11,.2],.09);
  const planks=['#ab7953','#a97146','#b9885f','#ad7552'].map(c=>weather(std(c),[.024,.26,.12,.14],.09));
  const ink=std('#12273a',.38,.38), rope=std('#d4ae6b'), cream=std('#fff3d5');
  const orange=std('#ea4c14',.38), chrome=std('#d2e5ea',.22,.73);
  k.box(timber,1340,9,783,0,-8,242);
  for(let j=0;j<37;j++){
    const z=j*21-134;
    k.box(planks[r()*4|0],1340,4,20.4,0,-2,z);
    for(let x=-320;x<=320;x+=80) {
      k.cyl(ink,.72,.72,.15,x,.025,z-6,0,0,0,7);
      k.cyl(ink,.72,.72,.15,x,.025,z+6,0,0,0,7);
    }
  }
  for(let j=-3;j<=3;j++){
    const x=235*j-21;
    k.cyl(timber,8,9,83,x,24,-128);
    k.cyl(planks[1],8,8,1,x,66,-128);
    for(let i=0;i<4;i++) k.cyl(rope,9.3,9.3,1.5,x,50+i*1.83,-128);
    if(j<3) k.wire(rope,[x,54,-128],[x+235,54,-128],29,1.42);
  }
  // Hand-painted lakeside route marker with a little enamel mountain.
  const board=glow('#fff',1.04,{map:canvasTex(900,348,c=>{
    c.fillStyle='#163650';c.fillRect(0,0,900,348);
    c.strokeStyle='#feecc3';c.lineWidth=9;c.strokeRect(17,17,866,314);
    c.fillStyle='#ff6e26';c.beginPath();c.arc(145,131,72,0,TAU);c.fill();
    c.fillStyle='#fff1cb';c.beginPath();
    for(const p of [[39,254],[145,124],[186,124],[286,254]]) c.lineTo(...p);
    c.fill(); c.fillStyle='#4476a1'; c.beginPath();
    for(const p of [[39,254],[111,164],[129,196],[150,170],[166,192],[192,157],[286,254]]) c.lineTo(...p);
    c.fill(); c.fillStyle='#fff3ce'; c.font='900 175px "Hiragino Sans",sans-serif'; c.fillText('河口湖',301,208);
    c.font='bold 53px sans-serif'; c.fillText('LAKE KAWAGUCHI',316,288,509);
  })});
  k.box(timber,136,57,6,-226,78,-110,0,0,0,2);
  k.plane(board,131,51,-226,78,-106.9);
  for(const x of [-276,-176]) k.box(timber,9,72,8,x,36,-117);

  // Several small lobes make each maple leaf. They catch the sun on the
  // tips of long, forked branches and leave patches of sky between them.
  const canopy=pivot(G,-270,128,-97), tree=new Kit(), bark=weather(std('#483331'),[.032,.56,.19,.29],.19);
  k.tube(bark,[[-281,-9,-108],[-280,52,-110],[-270,128,-97]],14,11,9);
  const twig=(pts,width)=>{
    const g=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),12,width,6);
    const a=g.attributes.position, n=g.attributes.normal;
    for(let j=0;j<a.count;j++){
      const d=width*.78*(Math.floor(j/7)/12);
      a.setXYZ(j,a.getX(j)-d*n.getX(j),a.getY(j)-d*n.getY(j),a.getZ(j)-d*n.getZ(j));
    }
    tree.geo(bark,g);
  };
  const shape=new T.Shape();
  shape.moveTo(-.024,-.63); shape.lineTo(-.05,-.1);
  for(let j=-3;j<=3;j++) {
    const angle=j*.64,h=1-.049*j*j;
    for(const [t,d] of [[-.32,.25],[-.14,.54],[-.135,.45],[0,1],[.135,.45],[.14,.54],[.32,.25]]) {
      shape.lineTo(h*d*sin(angle+t),h*d*cos(angle+t)-.09);
    }
  }
  shape.lineTo(.024,-.63); shape.closePath();
  const leaf=new T.ShapeGeometry(shape);
  const reds=['#cd2b0a','#ff6d07','#ff4006','#ae180c','#ffab0a'].map(c=>std(c,.73,0,{side:T.DoubleSide,emissive:c,emissiveIntensity:.18}));
  const clusters=[[155,133,21],[169,109,-3],[122,96,-27],[91,60,0],[96,136,61],
    [65,99,35],[54,54,12],[40,26,27],[-18,70,11],[-20,137,7],[-39,42,39],[31,143,7],
    [14,101,41],[-15,119,0],[144,137,58],[208,151,9]];
  twig([[0,-14,0],[14,47,2],[96,96,17],[182,142,23]],12);
  for(const [x,y,z] of clusters){
    const start=x>100?[63,78,11]:[0,3,0];
    twig([start,[x*.81,y*.84,z*.45],[x,y,z]],x>100?3:5);
    for(let j=0;j<5;j++){
      const a=x+r()*66-33, b=y+r()*39-18, d=z+r()*55-28;
      twig([[x,y,z],[a,b+3,d],[a+7,b,d+5]],1.1);
      for(let i=0;i<14;i++) {
        tree.geo(reds[r()*5|0],leaf.clone(),a+r()*34-15,b+r()*24-12,d+r()*35-16,
          r()*2.16-1.08,r()*1.7-.85,r()*TAU,4.6+r()*5.3);
      }
    }
  }
  tree.build(canopy);
  for(let i=0;i<46;i++) k.geo(reds[i%5],leaf.clone(),-289+r()*228,.39,-124+r()*193,-PI/2,0,r()*TAU,2+r()*5);
  const loose=[];
  for(let i=0;i<23;i++){
    const m=new T.Mesh(leaf,reds[i%5]); m.scale.setScalar(4+r()*4); m.visible=false;
    G.add(m);loose.push(m);
  }
  X.spot('maple',[-169,203,-74],53,s=>s.paper(1.13),3.56,t=>{
    canopy.rotation.z=.061*sin(26*t)*(1-t)**3;
    loose.forEach((m,i)=>{
      const a=i*61.9, f=(t-.014*i)/.67;
      m.visible=f>=0 && f<1;
      if(!m.visible) return;
      m.position.set(-190+59*sin(a)+22*sin(f*8+a)+48*f,(201+39*cos(a))*(1-f),-44+29*sin(a)+59*f);
      m.rotation.set(a+10*f,f*4+a,f*7);
      m.scale.setScalar((5+2.5*sin(a))*Math.min(1,(1-f)*13));
    });
  });

  // Enamelled observation binoculars. The coin return on the column is fixed
  // while the cradle swivels and the twin scopes tip up towards the summit.
  const teal=std('#108680',.29,.38), lens=std('#112843',.09,.52), mark=glow('#d1fbff');
  const cx=-109, cz=-34;
  k.cyl(ink,13,16,4,cx,2,cz);
  k.cyl(teal,7,11,12,cx,10,cz);
  k.cyl(teal,5.7,6,91,cx,59,cz);
  for(const y of [17,91,99]) k.cyl(chrome,6.4,6.4,2,cx,y,cz);
  k.box(teal,22,34,19,cx,75,cz,0,0,0,3);
  k.box(chrome,16,25,5,cx,75,cz+9,0,0,0,1);
  k.box(ink,10,1.8,.7,cx,74,cz+11.6);
  k.box(ink,9,4,.7,cx,67,cz+11.6);
  const fee=glow('#fff',1,{map:canvasTex(256,128,c=>{
    c.fillStyle='#10253f'; c.fillRect(0,0,256,128);
    c.fillStyle='#fff4ae'; c.font='900 93px sans-serif'; c.fillText('¥100',9,100,233);
  })});
  k.plane(fee,14,7,cx,82,cz+11.8);
  const turn=pivot(G,cx,102,cz), pair=pivot(turn,0,20,0), base=new Kit(), glass=new Kit();
  base.cyl(ink,9,8,8,0,2,0);
  base.box(teal,48,6,9,0,6,0,0,0,0,2);
  glass.box(teal,38,23,24,0,1,-2,0,0,0,6);
  for(const sign of [-1,1]){
    const x=sign*9;
    base.box(teal,5,21,8,sign*22,15,0,0,0,0,1.5);
    base.cyl(chrome,5,5,4,sign*24,20,0,0,0,PI/2);
    glass.cyl(teal,8,10,37,x,0,-1,PI/2);
    for(const [z,rad,mat] of [[-20,10,chrome],[-22,10,ink],[15,9,chrome],[19,8,ink],[22,7,ink],[24,5.7,lens]]) {
      glass.cyl(mat,rad,rad,3.2,x,0,z,PI/2);
    }
    glass.ball(mark,1.24,x-2,2,25.7);
    glass.tube(ink,[[x,-8,0],[x*1.65,-11,7],[x*1.65,-13,18]],2,6);
    glass.cyl(teal,2.7,2.7,13,x*1.65,-13,16,PI/2);
  }
  turn.rotation.y=-.37; pair.rotation.x=.17;
  base.build(turn); glass.build(pair);
  X.spot('lookout',[cx,122,cz],35,s=>{s.rattle();s.shutter();},2.65,t=>{
    const u=Math.min(1,Math.min(t,1-t)*3);
    turn.rotation.y=-.37+.22*sin(PI*u/2)**2+.42*sin(3*PI*t)*sin(PI*t);
    pair.rotation.x=.17+.19*sin(PI*u/2)+.09*sin(5*PI*t);
  });
  k.build(G);

  // A two-seat swan pedal boat. Scalloped wings, a striped sun shade,
  // an orange bill, a tiny crown and a second, slower roll after a tap.
  const mooring=349, swan=pivot(G,mooring,lakeY,-638), hull=new Kit();
  swan.scale.setScalar(.77);
  const white=std('#fff9e7',.37), feather=std('#dae5e0',.44), cherry=std('#da2024',.4);
  const bill=std('#ffa809',.39);
  hull.ball(teal,1,0,6,0,[119,22,50],30);
  hull.ball(white,1,0,21,0,[123,25,52],35);
  hull.ball(ink,1,0,40,0,[64,8,39],20);
  hull.box(teal,12,34,66,49,54,0,0,0,-.12,5);
  hull.box(teal,58,6,64,21,45,0,0,0,0,2.5);
  for(const s of [-1,1]) {
    for(let j=0;j<5;j++) {
      const wing=new T.SphereGeometry(1,18,10);
      hull.geo(j%2 ? white : feather,wing,64-j*23,39-j*2,s*(35+j*3),0,0,.37,[54,10,9]);
    }
    for (const x of [-50,60]) hull.cyl(chrome,2.65,2.65,58,x,66,s*34);
  }
  for(let i=0;i<7;i++){
    const x=i*20-55, color=i%2 ? white : cherry;
    hull.box(color,20,5,91,x,95,0,0,0,0,1.1);
    for(const s of [-1,1]) hull.ball(color,1,x,91,46*s,[10,8,2],10);
  }
  hull.tube(white,[[-78,26,0],[-100,63,0],[-96,100,0],[-115,118,0]],15.5,15,16);
  hull.ball(white,1,-119,116,0,[25,23,21]);
  hull.ball(orange,1,-146,110,0,[17,7,12]);
  hull.ball(ink,1,-148,106,0,[14,1.4,11]);
  hull.ball(bill,1,-147,104,0,[14,3,10]);
  for(const s of [-1,1]){
    hull.ball(ink,5.4,-127,119,19*s);
    hull.ball(mark,1.65,-129,120,24*s);
    hull.ball(orange,1,-117,110,20*s,[5,2,2]);
  }
  hull.cyl(bill,12,9,9,-116,140,0);
  for(let j=0;j<5;j++){
    const x=-116+9*sin(TAU*j/5),z=9*cos(TAU*j/5);
    hull.cyl(bill,1,5,9,x,148,z,0,0,0,6);
    hull.ball(cherry,2.55,x,153,z,1,8);
  }
  hull.build(swan,{cast:false});
  const wake=new Kit(), ring=glow('#acdfed',.78);
  for(let i=0;i<7;i++){
    const s=i%2 ? 1:-1, x=26+i*6;
    wake.tube(ring,[[x-112+i*8,0,s*(38+i*4)],[x,0,s*(51+i*5)],[x+79,0,s*(45+i*3)]],1.2,8,4);
  }
  const ripples=pivot(G,mooring,lakeY+1.2,-638);
  wake.build(ripples,{cast:false,receive:false});
  let bob=0;
  X.spot('swan',[mooring-65,49,-638],83,s=>s.horn(),3.3,t=>{bob=sin(PI*t)**2;});
  return {update(dt,t){
    swan.position.set(mooring-16*bob,lakeY+1.9*sin(1.7*t),-638);
    swan.rotation.set(.02*sin(t*1.7)+.097*bob*sin(10*t),.18+.26*bob,.032*sin(t*2.7)+.12*bob*sin(t*7));
    ripples.position.x=swan.position.x;
    ripples.scale.set(.77+.02*sin(2.4*t),1,.77+.08*sin(3*t)+.28*bob);
  }};
}

export const FUJI = {
  id:'fuji', build:kawaguchi, addr:['山梨県富士河口湖町','湖畔の船着場'],
  walkStart:96, walkLens:{w:254,fov:56},
  hero:p=>({c:[p?44:17,111,0],w:244,h:254,fov:p?56:32,az:p?-.032:.142,y:125}),
  say:{
    hello:['湖へようこそ','歡迎來到湖畔','Welcome to the lake'],
    thanks:['また来てね！','下次再來！','Come back soon!'],
    need:['あと少し！','還差一點喔','Just a little more'],
    win:['当たり！もう一本','中獎！再一罐','A winner! One more!'],
    idle:[['山頂まで見える？','看得見山頂嗎？','Can you see the summit?'],
      ['白鳥はペダル式です','天鵝要自己踩喔','This swan runs on pedal power']]
  },
  snow:0,wet:0,fog:['#bedaed',1140,9000],dof:.006,thr:1.24,exp:.92,bloom:.052,sat:1.12,
  shade:[.91,.98,1.1,.69],light:[1.04,1.02,.94,.72],hemi:['#c4dfff','#dfac85',1.61],
  sun:['#fff1cf',3.77,[-431,606,324]],
  lampA:['#ffffff',0,[0,500,0]],lampB:['#ffffff',0,[0,500,0]],env:.77,
  m:{can:.26,back:.86,tube:1.4,sign:.38,ad:.2,rail:.36,spill:0,glass:'#6382ab',glassK:.43,lcd:1.88},
  sky:`vec3 sky(vec3 d){
    float h=max(0.,d.y);
    vec3 col=mix(vec3(.79,.93,1.19),vec3(.045,.295,.81),smoothstep(.012,.29,h));
    vec2 p=vec2(atan(d.x,-d.z)*3.+uTime*.006,h*31.);
    float cloud=smoothstep(.52,.73,nf(p)+.09*nf(p*3.));
    return mix(col,vec3(1.4,1.35,1.23),cloud*.63*smoothstep(.04,.14,h));
  }`,
  panels:[['#fff8ed',2,0,3,6,5,6],['#ffd496',1,-6,2,0,3,3],['#83c1ff',1,6,1,1,2,3]]
};
