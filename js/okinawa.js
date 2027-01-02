// A fictional island lane. The photo guide credits the Okinawa and Taketomi references.
// The figures, tiles, flowers, palm, boat and island are original geometry.
import { T, Kit, std, glow, weather, rng, TAU, ENV } from './gfx.js';

function island(X) {
  const G = X.group, k = new Kit(), r = rng(731), { sin, cos, PI } = Math;
  function group(parent,x,y,z) {
    const g = new T.Group(); parent.add(g); g.position.set(x,y,z); return g;
  }
  const stone = color => weather(std(color,.92),[.038,.55,.3,.18],.6);
  const sand = stone('#ebdaba'), limestone = stone('#d1bca3'), lime = stone('#ffebd5');
  const timber = weather(std('#78452f'),[.015,.38,.24,.5],.24), beam = std('#44241d');
  const clay = ['#d46333','#b54b2c','#de7243'].map(stone), ink = std('#321917');
  k.box(sand,5400,65,720,0,-32.5,193);
  k.box(limestone,5400,28,35,0,10,-151);
  // A low, uneven wall of coral limestone and a high gatepost for the guardian.
  for(let i=0;i<3;i++) for(let j=0;j<22;j++){
    const x=(j-11)*42+19*(i%2),h=x<-80?25:10;
    k.geo(r()<.35?limestone:sand,new T.DodecahedronGeometry(1),x,i*h+6,-144+8*r(),.2,r(),r()*.24,[27,h*.79,21]);
  }
  for(let i=0;i<5;i++) k.box(limestone,44,25.4,47,-100,13+i*25,-39,0,.02*r(),0,1.7);
  k.box(lime,50,7,53,-100,128,-39,0,0,0,1.4);
  // Red cylindrical tiles bedded in bands of white plaster, with a diagonal hip ridge.
  k.box(beam,620,186,245,-350,87,-345);
  for(let x=-570;x<-43;x+=13) k.box(timber,11,180,9,x,86,-221);
  for(let x=-572;x<-37;x+=102) k.box(beam,11,180,44,x,88,-204);
  k.box(timber,650,15,70,-302,170,-186);
  const roof=group(G,21,181,-141), tiles=new Kit(); roof.rotation.x=.55;
  for(let i=0;i<42;i++){
    const x=-16*i,d=Math.min(275,16*i+11);
    tiles.box(clay[i%3],16,6,d,x,0,-d/2);
    tiles.cyl(lime,5.8,5.8,d,x,2,-d/2,PI/2,0,0,10);
    tiles.cyl(clay[1],4.4,4.4,2,x,2,.4,PI/2);
    tiles.cyl(beam,2.8,2.8,2,x,2,1,PI/2);
    for(let z=10;z<d;z+=21) tiles.cyl(clay[Math.floor(r()*3)],5.4,5.8,17,x,2.9,-z,PI/2,0,0,10);
  }
  tiles.tube(lime,[[9,11,10],[-94,6,-94],[-273,7,-273]],11,16);
  tiles.tube(clay[1],[[10,18,11],[-94,13,-94],[-273,14,-273]],6.5,16);
  tiles.cyl(lime,14,14,405,-464,8,-271,0,0,PI/2); tiles.build(roof);

  // The lower jaw pivots behind the cheek curls. The top fangs stay put when it yawns.
  const ochre = weather(std('#e87d24',.53),[.18,.26,.17,.08],.08);
  const rust = weather(std('#a23419'),[.18,.3,.18,.06],.06), ivory=std('#ffedca'), gold=std('#ffb843');
  const dog=group(G,-100,132,-35), chest=new Kit(); dog.rotation.y=.34;
  chest.ball(ochre,13,0,14,-4,[1,1.08,1.27]);
  chest.tube(rust,[[0,7,-13],[-13,12,-19],[-18,20,-20],[-23,14,-19],[-20,12,-17]],3.2,17);
  chest.tube(rust,[[-12,18,3],[-8,16,10],[0,14,13],[8,16,10],[12,18,3]],1.5,20);
  chest.ball(gold,3.15,0,12,14);
  chest.tube(ink,[[-2.3,12,16.1],[0,11.4,17.1],[2.3,12,16.1]],.29,10);
  chest.ball(ink,.7,0,10.9,16.9,1,8);
  const head=group(dog,0,29,3), face=new Kit(), jaw=group(head,0,-5,5), chin=new Kit();
  face.ball(ochre,14,0,0,0,[1.07,.98,1]);
  for(const s of [-1,1]){
    chest.cyl(ochre,4,3.3,16,8*s,10,7,.08,0,0,12);
    chest.ball(gold,4.5,8*s,3,10,[1,.72,1.25],12);
    for(let j=-1;j<2;j++) chest.ball(ivory,.78,8*s+2*j,2,15,1,8);
    face.cyl(ochre,.1,5,14,13*s,12,0,.08,0,-s*.53,9);
    face.cyl(rust,.1,3,8,13*s,12,2.9,.08,0,-s*.53,9);
    for(let j=0;j<4;j++){
      const x=s*(12+3*sin(j)),y=9-j*5.7;
      face.ball(rust,4,x,y,3,1,11);
      const curl=[];
      for(let n=0;n<=14;n++){
        const a=n*.56,d=3.1-n*.2;
        curl.push([x+s*cos(a)*d,y+sin(a)*d,6.4+n*.086]);
      }
      face.tube(gold,curl,.83,20,6);
    }
    face.ball(ink,4.4,6*s,3,11);
    face.ball(ivory,3.8,6*s,3,12);
    face.ball(ink,2.4,5.7*s,2.9,14.5);
    face.ball(ivory,.7,5.7*s+.7,3.6,16.7,1,8);
    face.tube(rust,[[s,6.3,13],[s*6,8,12],[s*10,10,8],[s*11,8,8]],1.65,10);
    face.tube(gold,[[s*2,8,13],[s*6,9.5,11],[s*9.5,11.5,8]],.65,8);
    face.ball(gold,4.5,s*4,-2,14,[1.3,.8,.9]);
    face.ball(ink,.9,s*1.7,-.2,18,1,9);
    face.cyl(ivory,1.4,0,4.2,s*6,-6.2,15,0,0,0,9);
    chin.cyl(ivory,0,1.15,3,s*8,-2.7,9,0,0,0,9);
  }
  face.ball(rust,3.6,0,.3,15.5,[1.28,.71,.75]);
  face.ball(ink,9.8,0,-6.6,10,[1,.53,.55]);
  chin.ball(rust,9,0,-5,5,[1.22,.48,.97]);
  chin.ball(std('#f67869'),5,0,-2.65,8,[1,.23,1]);
  chest.build(dog); face.build(head); chin.build(jaw);
  X.spot('shisa',[-100,162,-20],29,s=>s.ahh(),2.2,t=>{
    const yawn=sin(PI*t)**2; head.rotation.x=-.43*yawn; jaw.rotation.x=.17+.76*yawn;
    head.rotation.z=.16*yawn*sin(TAU*t);
  });
  jaw.rotation.x=.17;

  // Pierced palm fronds. Each leaflet is an individual folded blade.
  const greens=['#16482f','#387935','#67972b','#94b938'].map(c=>std(c,.71,0,{side:T.DoubleSide}));
  function blade(mat,a,b,c,d) {
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c,...d],3));
    geo.setIndex([0,1,2,0,2,3]); k.geo(mat,geo);
  }
  function palm(x,z,h,size) {
    const top=x-54;
    k.tube(timber,[[x,0,z],[x-13,.48*h,z],[top,h,z]],10,15,9);
    for(let j=0;j<12;j++){
      const a=j*2.4, len=(150+r()*70)*size, up=(j%3)*48-68;
      const at=(t,w=0,bend=0)=>[top+cos(a)*len*t-sin(a)*w,h+t*up+sin(PI*t)*len*.35-bend,z+sin(a)*len*t+cos(a)*w];
      k.tube(greens[1],[at(0),at(.32),at(.7),at(1)],1.4,9,5);
      for(let m=1;m<23;m++) for(const s of [-1,1]){
        const t=m/24,w=size*(13+sin(PI*t)*25),tip=t+.15;
        blade(greens[(j+m%2)%3],at(t),at(t+.046),at(tip,w*s*.76,w*.64),at(t+.1,w*s*.59,w*.34));
      }
    }
    for(let i=0;i<7;i++) k.ball(greens[2],8,top+sin(i)*11,h-10-r()*13,z+cos(i)*10,[1,1.3,1],9);
  }
  palm(329,-117,285,1.13); palm(-336,-146,315,1.2);

  // Hedge and five-petalled scarlet hibiscus with a long pollen-tipped column.
  const flowers=group(G,-119,32,-1), bush=new Kit(), red=std('#fa1832'), wine=std('#950d2a');
  for(let i=0;i<320;i++){
    const x=-71+r()*108,y=r()*(49-.24*x)-25,z=r()*36-33;
    bush.geo(greens[i%4],new T.OctahedronGeometry(1,0),x,y,z,r(),r(),r()*3,[5,10,2.7]);
  }
  const bloom=new Kit();
  for(let j=0;j<5;j++){
    const a=j*TAU/5;
    bloom.geo(red,new T.SphereGeometry(1,9,6),-4.9*sin(a),4.9*cos(a),1,-.12,.18,a,[4.5,5.8,1.5]);
    bloom.ball(gold,.68,1+1.14*cos(a),2+1.14*sin(a),9,1,7);
  }
  bloom.ball(wine,2.5,0,0,2,[1,1,.46],8);
  bloom.tube(gold,[[0,0,2],[0,0,6],[1,2,9]],.45,5,5);
  const petals=bloom.build(new T.Group());
  for(let i=0;i<16;i++){
    const x=-64+i%5*21+r()*9,y=-10+Math.floor(i/5)*16+r()*12,z=2+r()*5;
    const rx=-r()*.8,ry=r()-.5,rz=r()*3,scale=.72+r()*.38;
    for(const part of petals) bush.geo(part.material,part.geometry.clone(),x,y,z,rx,ry,rz,scale);
  }
  bush.build(flowers);
  X.spot('hibiscus',[-121,53,6],36,s=>s.shake(),1.6,t=>{
    flowers.rotation.z=sin(TAU*4*t)*sin(PI*t)*.12;
    flowers.position.y=32+5*sin(PI*t)*sin(TAU*5*t);
  });

  // Light sand bars show through the shallow water. Ripples travel across them.
  const lagoon = new T.ShaderMaterial({
    uniforms:{uTime:ENV.uTime,uNz:ENV.uNz},
    vertexShader:'varying vec3 p; void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader:`varying vec3 p; uniform sampler2D uNz; uniform float uTime;
      void main(){
        vec2 uv=p.xz;
        float t=uTime*.025;
        float dist=length(p.xz-cameraPosition.xz);
        vec2 bed=texture2D(uNz,uv*.00083).rb;
        vec2 warp=texture2D(uNz,uv*.0021-vec2(.43*t,.28*t)).rb-.5;
        vec2 q=(uv+warp*14.)*vec2(.005,.008);
        float swell=texture2D(uNz,mat2(.92,.39,-.39,.92)*q+vec2(t,-t)).r;
        float ripple=texture2D(uNz,mat2(1.51,-.78,.78,1.51)*q-vec2(t,1.3*t)).r;
        float sparkle=texture2D(uNz,q*2.63+warp*.1+vec2(.4*t,-1.85*t)).r;
        float surface=swell*.45+ripple*.34+sparkle*.21;
        float depth=smoothstep(490.,3200.,dist+440.*(bed.x-.5)+270.*(bed.y-.5));
        vec3 col=mix(vec3(.014,.77,.68),vec3(.012,.19,.48),depth);
        col*=.54+.72*surface+.17*bed.x;
        float reef=1.-smoothstep(.04,.17,abs(bed.x-.6+.29*warp.x));
        float foam=smoothstep(.59,.81,surface+.085*reef);
        float sun=smoothstep(.66,.83,.66*surface+.34*sparkle);
        col+=vec3(.64,.72,.76)*(foam*.7+sun*1.8)*(1.-smoothstep(1400.,4200.,dist));
        gl_FragColor=vec4(mix(col,vec3(.47,.79,.96),smoothstep(3200.,17500.,dist)),1.);
      }`
  });
  const sea=new T.Mesh(new T.PlaneGeometry(60000,40000).rotateX(-PI/2),lagoon);
  sea.position.set(0,-22,-20160); G.add(sea);
  // Broken ridges. A thin pale strip marks the breakers at the foot of each island.
  function ridge(x,z,width,h,col) {
    const pts=[], idx=[], phase=r()*TAU;
    for(let j=0;j<=84;j++){
      const u=j/84,px=x+width*(u-.5);
      const crest=sin(PI*u)**.64*(.68+.2*sin(10*u+phase)+.094*cos(19*u)+.055*sin(39*u)+r()*.061);
      pts.push(px,-28,z,px,-23+h*crest,z);
      const i=j*2;
      if(j) idx.push(i-2,i,i+1,i-2,i+1,i-1);
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setIndex(idx);
    k.geo(glow(col),geo);
    k.ball(glow('#c1efdf'),1,x,-21,z+6,[width*.47,4,30],11);
  }
  ridge(465,-6520,1270,270,'#41758a');
  ridge(2810,-6250,2490,520,'#195e75');
  ridge(2380,-4930,1610,310,'#0e6567');
  ridge(1760,-3650,830,130,'#196355');
  k.build(G);
  // A striped pennant above two canvas sails and a lacquered hull.
  const boat=group(G,328,-22,-682), craft=new Kit(), sail=std('#fffef2',.7,0,{side:T.DoubleSide});
  boat.scale.setScalar(.69);
  const navy=std('#15557c'), coral=std('#f64b28',.7,0,{side:T.DoubleSide});
  function triangle(mat,a,b,c) {
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c],3));
    craft.geo(mat,g);
  }
  craft.ball(navy,1,0,4,0,[81,14,23],20);
  craft.ball(ivory,1,0,11,0,[81,11,23],20);
  craft.box(navy,39,12,19,-9,24,0);
  craft.box(ivory,45,4,21,-9,31,0);
  craft.cyl(timber,1.2,2,154,0,89,0);
  triangle(sail,[-67,40,0],[-4,40,0],[-4,156,0]);
  triangle(sail,[5,35,0],[74,26,0],[5,143,0]);
  triangle(coral,[5,125,1],[23,112,1],[5,143,1]);
  triangle(coral,[-4,101,1],[-34,101,1],[-4,156,1]);
  triangle(coral,[0,166,0],[-34,159,0],[0,153,0]);
  craft.build(boat,{cast:false});
  let breeze=0;
  X.spot('islandBoat',[328,27,-682],92,s=>s.horn(),3.6,t=>{ breeze=sin(PI*t)**2; });
  return {update(dt,t){
    boat.position.set(328-58*breeze,-22+sin(t*1.9)*2+3*breeze,-682);
    boat.rotation.z=.038*sin(1.7*t)-.14*breeze;
  }};
}

export const OKINAWA = {
  id:'okinawa', build:island, addr:['沖縄県','海辺の石垣'],
  walkStart:-44,
  hero:{c:[0,111,0],w:243,h:256,fov:32,az:.045,y:128},
  say:{hello:['めんそーれ！','歡迎光臨！','Welcome to the island!'],thanks:['にふぇーでーびる','多謝啦！','Thank you!'],
    need:['小銭が足りないよ','還差一點零錢','A little more change'],win:['当たり！もう一本','中獎！再一罐','Winner! One more!'],
    idle:[['シーサーは昼寝中','風獅爺在午睡','The shisa is napping'],['帆が見える？','看見白帆了嗎？','Can you spot the sail?']]},
  snow:0,wet:0,fog:['#ace9ed',1100,9400],dof:.012,thr:1.32,exp:.86,bloom:.048,sat:1.11,
  shade:[.88,1.01,1.11,.62],light:[1.04,1.02,.94,.62],hemi:['#c7efff','#e0b48c',1.84],sun:['#fff2d9',4.55,[370,655,420]],
  lampA:['#ffffff',0,[0,500,0]],lampB:['#ffffff',0,[0,500,0]],env:.81,
  m:{can:.22,back:.86,tube:1.4,sign:.32,ad:.14,rail:.35,spill:0,glass:'#85cee8',glassK:.44,lcd:1.9},
  sky:`vec3 sky(vec3 d){
    float y=max(0.,d.y);
    vec3 c=mix(vec3(.58,.93,1.18),vec3(.018,.28,.81),smoothstep(0.,.44,y));
    vec2 p=vec2(atan(d.x,-d.z)*5.8+uTime*.008,y*8.);
    float a=nf(p*1.5),b=nf(p*3.7+23.);
    float top=.11+.19*sin(2.2*p.x+.7)*sin(2.2*p.x+.7)+.26*(a-.5)+.085*(b-.5);
    float veil=smoothstep(-.012,.015,top-y)*smoothstep(.02,.08,y)*smoothstep(.35,.55,a);
    return mix(c,mix(vec3(.68,.89,1.),vec3(1.55,1.53,1.46),smoothstep(.04,.22,y)),veil);
  }`,
  panels:[['#fff9ea',2,0,4,6,5,6],['#ee743f',1,-6,2,0,3,3],['#6fe8fa',1,6,2,1,2,3]]
};
