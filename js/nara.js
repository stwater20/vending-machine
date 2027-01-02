// A spring clearing inspired by Oren Rozen, Japan 070416 Nara 01.jpg (CC BY-SA 4.0).
// The park, animal and cherry blossoms are drawn here. The photo is in the guide.
import { T, Kit, std, glow, weather, canvasTex, rng, TAU, smooth, v3 } from './gfx.js';

function nara(X) {
  const G = X.group, r = rng(40716), {sin,cos,PI} = Math;
  const ground = new Kit(), back = new Kit();
  function group(parent,x,y,z) {
    const g = new T.Group(); g.position.set(x,y,z); parent.add(g); return g;
  }
  const fur = std('#ffffff',.86,0,{vertexColors:true});
  const cream = std('#fff1cd'), velvet = std('#673223'), black = std('#24161c',.23);
  const pinkTip = std('#ffdee5'), pollen = std('#ffc356');
  // Short, soft occlusion under the hooves and stonework, including on low quality.
  const shade=glow('#381f28',1,{transparent:true,depthWrite:false,map:canvasTex(128,128,c=>{
    const grad=c.createRadialGradient(64,64,0,64,64,64);
    grad.addColorStop(0,'rgba(255,255,255,.58)');
    grad.addColorStop(.54,'rgba(255,255,255,.29)');
    grad.addColorStop(1,'rgba(255,255,255,0)');
    c.fillStyle=grad;c.fillRect(0,0,128,128);
  })});

  // Loft rings along the spine of each limb. Varying the centre and radii gives
  // the hind legs their hocks and the neck a smooth taper from chest to cheek.
  function loft(k,rings,x=0,z=0,n=16) {
    const vertices=[], colors=[], faces=[];
    rings.forEach(([y,w,d,offset,color],j)=>{
      const rgb=new T.Color(color);
      for(let i=0;i<n;i++){
        const a=i*TAU/n;
        vertices.push(w*sin(a),y,offset+d*cos(a)); colors.push(rgb.r,rgb.g,rgb.b);
        if(j){
          const b=j*n+i, c=j*n+(i+1)%n;
          faces.push(b-n,c-n,b,b,c-n,c);
        }
      }
    });
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    geo.setIndex(faces); k.geo(fur,geo,x,0,z);
  }
  const deer=group(G,-132,0,-16), body=new Kit();
  deer.rotation.y=1.03;
  const chestnut='#a3592e', honey='#cf8040', pale='#ffedc5', cocoa='#6f3b29';
  const torso=new T.SphereGeometry(1,36,22), position=torso.attributes.position, coat=[];
  for(let i=0;i<position.count;i++){
    const y=position.getY(i), a=new T.Color(chestnut).lerp(new T.Color(honey),smooth(.82,-.45,y));
    a.lerp(new T.Color(pale),smooth(-.45,-.88,y));
    coat.push(a.r,a.g,a.b);
  }
  torso.setAttribute('color',new T.Float32BufferAttribute(coat,3));
  body.geo(fur,torso,0,62,0,0,0,0,[17,20,38]);
  for(const side of [-1,1]){
    // Small ivory spots follow the local tangent plane of the coat.
    for(let j=0;j<4;j++) for(let i=0;i<9;i++){
      const u=(i-4)*.191+.084*(j%2)+r()*.066-.064;
      if(Math.abs(u)>.86 || (r()<.16 && j===3)) continue;
      const a=.12+j*.29+r()*.12, s=Math.sqrt(1-u*u);
      const x=side*17*s*cos(a), y=20*s*sin(a), z=u*38;
      const normal=v3(x/289,y/400,z/1444).normalize();
      const spot=new T.SphereGeometry(1.41+.5*r(),8,5).scale(.95,.8,.18);
      spot.applyQuaternion(new T.Quaternion().setFromUnitVectors(v3(0,0,1),normal));
      body.geo(cream,spot,x,62+y,z);
    }
    for(const rear of [true,false]){
      const x=side*8.7, z=(rear?-22:21)+side*(rear?3.8:-2.3);
      const heel=rear?-7:0, foot=heel+side*1.8;
      loft(body,[
        [3,2.1,2.2,foot,cocoa],[8,2.65,2.9,foot,chestnut],
        [12,2,2.4,foot+.3,honey],[25,2.3,2.7,heel,honey],[29,3.3,3.6,heel,chestnut],
        [34,3,3.7,heel+2,honey],[42,4.4,rear?6.8:4.5,1,honey],
        [52,6.9,rear?11:7.5,1,honey],[62,6.3,8,0,chestnut],[71,.4,1,0,chestnut]
      ],x,z,12);
      for(const split of [-1,1]) body.ball(black,2.4,x+split*1.13,2.36,z+foot+1.1,[.68,1,1.42],10);
      body.plane(shade,13,18,x,.08,z+foot+1,-PI/2);
      body.plane(shade,8,10,x,.09,z+foot+1,-PI/2);
    }
  }
  body.plane(shade,63,112,0,.02,1,-PI/2);
  body.ball(cream,8.4,0,62,-32,[1.16,1.59,.83]);
  body.build(deer);
  const tail=group(deer,0,71,-33), tuft=new Kit();
  loft(tuft,[[0,2,2,0,cocoa],[4,5,4,-1,chestnut],[9,4,3,-2,pale],[15,.1,.1,0,pale]]);
  tuft.build(tail); tail.rotation.x=-1.94;

  const neck=group(deer,0,64,22), bib=new Kit();
  loft(bib,[[-10,9,9,0,honey],[0,14,14,0,chestnut],[12,12,12,0,honey],
    [23,9,10,0,honey],[33,8,9,0,honey],[39,6,6,0,honey]]);
  loft(bib,[[-5,.2,1,13,pale],[4,7,3.8,10.7,pale],[13,7,3.5,9,pale],[24,5,3,7.9,pale],[34,5,3,7,pale]]);
  bib.build(neck);
  const swivel=group(neck,0,32,0), head=group(swivel,0,0,0), face=new Kit();
  loft(face,[[-14,.1,.1,3,pale],[-12,8,10,2,pale],[-8,13,13,1,pale],
    [-3,16,15,0,honey],[3,16.2,15.1,0,honey],[9,14.4,13,-1,chestnut],
    [14,9,8,-1,chestnut],[16,.1,.1,-1,chestnut]],0,0,28);
  face.ball(cream,7.2,0,-6,13,[1.15,.86,1.07]);
  face.ball(black,4,0,-3.9,19,[1.07,.75,.69]);
  face.ball(glow('#fff6ef',.83),.86,-.92,-3,21.48,[1.42,.55,.44],9);
  face.tube(velvet,[[0,-6,20.3],[0,-7.4,20.3],[0,-8,20]],.36,5);
  const ears=[], eyes=[];
  const gloss=glow('#fff9ec',1.5);
  for(const side of [-1,1]){
    face.tube(velvet,[[0,-7.8,20],[side*1.9,-8.5,19.95],[side*3.1,-7.8,19.74]],.37,7);
    face.tube(cream,[[side*6,6,13],[side*8.4,7.2,11.85],[side*11.3,6.7,9.4]],.91,9);
    const eye=group(head,side*9.26,.58,12.55), iris=new Kit(); eyes.push(eye);
    eye.rotation.y=side*.55;
    iris.ball(velvet,4.3,0,0,0,[.97,1.15,.44],16);
    iris.ball(black,3.87,0,.2,.8,[1,1.12,.44],16);
    iris.ball(gloss,1.03,-.96,1.8,2.25,1,10);
    iris.ball(gloss,.43,1.36,-1.2,2.5,1,8);
    iris.tube(black,[[0,4,.68],[side*2.5,3.5,.91],[side*4.66,3.95,.56]],.53,7);
    iris.build(eye);
    for(let i=0;i<3;i++) face.ball(cream,.75,side*(11.6-i*1.64),-3.26-i*.82,10.45+i*1.56,1,8);
    const ear=group(head,side*10,10,-1), pinna=new Kit(); ears.push(ear);
    loft(pinna,[[0,2,2,0,chestnut],[7,5.1,3.2,0,honey],[12,5.6,3.5,0,chestnut],
      [18,3.9,2.6,0,cocoa],[23,.1,.1,.3,cocoa]]);
    loft(pinna,[[2,1,1,2,pale],[8,3.85,1.72,2,pale],[13,3.9,1.9,2,'#f7ac91'],
      [18,2.3,1.36,1.54,'#ee9079'],[21,.1,.1,.8,pale]]);
    pinna.build(ear);
  }
  // A blossom has caught behind one ear.
  for(let i=0;i<5;i++){
    const a=TAU*i/5;
    face.geo(pinkTip,new T.SphereGeometry(1,10,6),-10-2.62*sin(a),11+2.62*cos(a),7.45,0,.12,a,[1.99,2.64,1]);
  }
  face.ball(pollen,1.55,-10,11,8.5,1,9); face.build(head);
  let bow=0;
  X.spot('bowDeer',[-125,70,8],55,s=>{
    s.burst(720,.7,.32,.068,'bandpass',.03,1.3,.21);
    s.burst(1160,.8,.24,.069,'bandpass',1.12,.6,.13);
  },2.25,t=>{bow=smooth(.02,.32,t)*(1-smooth(.47,.84,t));});
  function animateDeer(t){
    neck.rotation.x=.31+1.12*bow+.023*sin(t*1.85);
    swivel.rotation.y=-.87+.53*bow+.062*sin(.84*t);
    head.rotation.x=-.23+.54*bow+.028*cos(1.9*t);
    head.rotation.z=.092*sin(t*.92)*(1-bow);
    const blink=1-smooth(.965,1,cos(1.82*t+2.57));
    eyes.forEach(eye=>{eye.scale.y=.06+.94*blink*(1-bow**4);});
    ears.forEach((ear,i)=>{
      const pulse=sin(26*t+i)*Math.max(0,sin(1.36*t+i*3.1))**19;
      ear.rotation.z=(1-2*i)*(.94+.17*bow+.15*pulse);
      ear.rotation.x=-.29+.23*pulse;
    });
    tail.rotation.z=(.2+.58*bow)*sin(10*t);
  }
  animateDeer(0);

  const granite = weather(std('#9e998a',.92),[.049,.55,.3,.28],.35);
  const moss = weather(std('#788345'),[.038,.39,.31,.16],.26);
  const cap = weather(std('#68655a'),[.041,.49,.26,.19],.29);
  const fence = weather(std('#efe0cc'),[.034,.16,.2,.3],.15);
  const tiles = std('#3b4652',.44);
  const bark = weather(std('#4e3028',.94),[.028,.45,.34,.38],.44);
  const pole = weather(std('#a26b42'),[.04,.21,.22,.21]);
  const foliage = ['#879735','#c4c858','#b7b34b','#517331'].map(c=>std(c,.83,0,{side:T.DoubleSide}));
  const meadow = weather(std('#adbe59'),[.004,.47,.3,.2],.096,
    'diffuseColor.rgb *= mix(vec3(.56,.62,.77),vec3(1.1,1.04,.83),smoothstep(.24,.74,n1.r));');
  ground.plane(meadow,3900,3200,0,-.1,-1050,-PI/2);
  const path=weather(std('#d9c5aa'),[.016,.32,.16,.06],.08);
  for(let j=0;j<15;j++){
    for(let i=0;i<3;i++) ground.box(path,64,3.3,65.5,3+64.4*i+j*8,-1.34,-63-66*j);
  }
  for(let i=0;i<7;i++) ground.box(path,65.5,3.7,79.6,-39+66*i,-1.38,10);
  ground.plane(shade,163,98,0,.54,-27,-PI/2);
  ground.plane(shade,79,77,92,.55,-27,-PI/2);
  ground.plane(shade,138,131,-279,.2,-142,-PI/2);
  const turf=glow('#ffe0dc',1.06);
  for(let j=0;j<760;j++){
    const x=680*r()-340, z=380*r()-310;
    if(x<-77 || x>151 || z<-133){
      for(let i=0;i<3;i++) {
        const g=new T.BufferGeometry(),h=3+7*r(),d=r()*7-3.5;
        g.setAttribute('position',new T.Float32BufferAttribute([0,0,0, 1.6,0,.4, d,h,2],3));
      ground.geo(foliage[j%4],g,x+i-1,-.3,z,.3,r()*2);
      }
    }
    if(j%2===0 || x<-140) ground.geo(turf,new T.SphereGeometry(1,5,3),x,.64,z,.04,TAU*r(),.06,[2.42,.29,1.47]);
  }
  // A tiled wall, running behind the petals and raised banks.
  back.box(granite,1800,58,44,658,27,-840);
  back.box(fence,1800,139,41,658,126,-840);
  back.box(cap,1860,11,73,658,200,-839);
  back.box(tiles,1864,10,84,658,213,-839,.28);
  for(let x=-267;x<1570;x+=18) back.cyl(tiles,6,6,84,x,221,-839,PI/2+.28,0,0,8);
  for(let i=0;i<17;i++){
    const x=261*i-2000,z=-2210-460*r();
    back.ball(foliage[3],380,x,-40,z,[1.7,1.22+r()*.81,1],11);
    back.ball(moss,195,x,-17,-1060,[1.1,.74+1.45*r(),.87],10);
  }
  for(let i=0;i<43;i++){
    const x=-780+r()*1670,z=-147-r()*582;
    if(x>-252 && x<209) continue;
    back.ball(foliage[i%4],48,x,5,z,[.83+r(),.44+.54*r(),1],11);
  }
  // Six-sided stone lanterns. The paper panes light one at a time down the path.
  const windows=[];
  function lantern(x,z,h) {
    const g=group(G,x,0,z), m=new Kit(), paper=glow('#ffd797',.67);
    windows.push(paper); g.scale.setScalar(h);
    const tier=(mat,a,b,y,u)=>m.cyl(mat,a,b,u,0,y,0,0,PI/6,0,6);
    tier(granite,39,41,5,10); tier(cap,32,37,14,7);
    tier(granite,18,29,23,12); tier(cap,17,18,30,6);
    m.cyl(granite,11,13,54,0,56,0,0,0,0,14);
    for(const y of [37,44,75,82]) m.cyl(cap,14.5,14.5,4,0,y,0);
    tier(granite,31,16,90,13); tier(cap,34,33,99,6);
    tier(granite,27,29,105,7); tier(paper,22,22,128,40);
    for(let j=0;j<6;j++){
      const a=TAU*j/6;
      m.cyl(granite,4,4,45,24*sin(a+PI/6),128,24*cos(a+PI/6),0,a,0,8);
      m.box(cap,1.8,40,2,20*sin(a),128,20*cos(a),0,a);
      m.box(cap,23,1.9,2,20*sin(a),131,20*cos(a),0,a);
    }
    tier(cap,38,31,150,7); tier(granite,42,42,155,5);
    tier(cap,29,42,161,7); tier(moss,19,31,168,7);
    tier(cap,10,20,175,10); tier(granite,12,12,181,5);
    m.ball(cap,9,0,191,0,[1,1.1,1],12);
    m.cyl(moss,.1,6.8,10,0,202,0);
    m.plane(shade,118,104,0,.84,0,-PI/2);
    m.build(g);
  }
  lantern(198,-71,.95); lantern(220,-264,.86); lantern(244,-463,.86); lantern(272,-670,.86);
  const flame=new T.PointLight('#ffae54',0,163,1.95);
  flame.position.set(197,119,-43); G.add(flame);
  X.spot('stoneLamp',[198,123,-50],38,s=>{
    for(let i=0;i<4;i++) s.metal(694,.83,.058/(1+i),i*.32);
  },4.6,t=>{
    windows.forEach((pane,i)=>{
      const u=t-i*.076, light=smooth(0,.06,u)*(1-smooth(.61,.77,u));
      pane.color.set('#ffd797').multiplyScalar(.67+light*3.78);
      if(!i) flame.intensity=light*9100;
    });
  });

  // Each spray is painted with individual notched petals, buds and yellow centres.
  function spray(tint) {
    const map=canvasTex(384,384,c=>{
      c.translate(192,192);
      for(let n=0;n<89;n++){
        const a=TAU*r(),d=163*Math.sqrt(r()),size=8+r()*16;
        c.save(); c.translate(d*cos(a),d*sin(a)); c.rotate(TAU*r()); c.scale(size,size);
        c.fillStyle=tint[Math.floor(r()*tint.length)];
        for(let j=0;j<5;j++){
          c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-.88,-.63,-.31,-1.34,0,-.91);
          c.bezierCurveTo(.38,-1.36,.86,-.61,0,0);c.fill();c.rotate(TAU/5);
        }
        c.fillStyle='#de6884';c.beginPath();c.arc(0,0,.24,0,TAU);c.fill();
        c.fillStyle='#ffdc98';c.beginPath();c.arc(0,0,.105,0,TAU);c.fill();c.restore();
      }
    });
    return std('#ffffff',.86,0,{map,alphaTest:.49,side:T.DoubleSide,emissive:'#571c2c',emissiveIntensity:.19});
  }
  const blossom=[
    spray(['#d77493','#f7b4c2','#ec9aae','#ffdade']),
    spray(['#fff8ed','#ffdae0','#fff8f9','#ffaabf'])
  ];
  function branch(points,radius) {
    const path=new T.CatmullRomCurve3(points.map(pos=>v3(...pos)));
    const tube=new T.TubeGeometry(path,18,radius,8), p=tube.attributes.position;
    for(let i=0;i<p.count;i++){
      const u=Math.floor(i/9)/18, mid=path.getPointAt(u);
      const v=v3().fromBufferAttribute(p,i).sub(mid).multiplyScalar(1-.81*u).add(mid);
      p.setXYZ(i,v.x,v.y,v.z);
    }
    tube.computeVertexNormals();ground.geo(bark,tube);
  }
  function bough(points,width,n,spread) {
    branch(points,width);
    const path=new T.CatmullRomCurve3(points.map(p=>v3(...p)));
    for(let j=0;j<n;j++){
      const u=(j+.2)/n, p=path.getPoint(u),s=sin(j*2.58);
      const x=p.x+spread*s, y=p.y+(j%2?1:-1)*(.15+r()*.92)*spread, z=p.z+(r()-.5)*spread;
      ground.tube(bark,[[p.x,p.y,p.z],[(x+p.x)/2,(y+p.y)/2+7,z],[x,y,z]],1.14,5,4);
      for(let k=0;k<3;k++){
        const d=(.75+r()*.65)*spread;
        back.plane(blossom[k?1:0],d,d,x+(r()-.5)*spread,y+(k*.26-.34)*spread,z+k*9,r()-.55,r()-.55,TAU*r());
      }
    }
  }
  branch([[-278,-22,-142],[-277,87,-149],[-237,159,-147],[-251,292,-165],[-187,387,-139]],36);
  branch([[-265,109,-148],[-226,174,-144],[-143,218,-145],[-41,233,-158],[60,298,-126]],21);
  branch([[480,-23,-423],[459,109,-411],[492,247,-420],[391,346,-397]],33);
  // A forked timber prop supports the low branch, as in the park photograph.
  for(const s of [-1,1]) ground.tube(pole,[[-196+32*s,0,-158],[-192,186,-142],[-190-8*s,206,-139]],4,6);
  for(let i=0;i<6;i++) ground.cyl(bark,6,6,1.7,-192,164+i*2,-144);
  bough([[-241,176,-140],[-212,208,-123],[-155,190,-104],[-82,204,-84]],7,14,24);
  bough([[-194,202,-156],[-100,274,-194],[4,268,-217],[85,316,-244]],11,22,43);
  bough([[-253,286,-162],[-328,238,-124],[-392,217,-82]],11,12,43);
  bough([[383,341,-399],[267,318,-433],[116,287,-501],[84,251,-548]],12,16,60);
  bough([[472,237,-412],[398,225,-429],[348,253,-474]],10,11,43);
  for(let i=0;i<120;i++){
    const x=r()*1600-800, z=-534-r()*560, y=240+r()*250;
    back.plane(blossom[i%2],165,154,x,y,z,.15,r()-.5,r()*TAU);
  }
  bough([[41,277,-134],[66,305,-118],[75,341,-104]],4,7,27);
  bough([[62,295,-126],[78,304,-100],[110,307,-95]],3,8,26);
  for(let j=0;j<103;j++) {
    const x=-310+210*r(),z=-100+140*r();
    ground.geo(turf,new T.SphereGeometry(1,5,3),x,.28,z,-.04,r()*TAU,.08,[2.13,.27,1.27]);
  }
  ground.build(G); back.build(G,{cast:false,receive:false});

  // A light, continuous drift. A tap releases a denser swirl from the low branch.
  const drift=new T.BufferGeometry(), seeds=[], indices=[], colors=[];
  const outline=[[0,-1],[-.56,-.1],[-.65,.61],[-.3,1],[0,.77],[.37,1],[.65,.6],[.57,-.12]];
  const count=X.q?203:130, verts=outline.length;
  const pos=new T.BufferAttribute(new Float32Array(count*verts*3),3).setUsage(T.DynamicDrawUsage);
  for(let i=0;i<count;i++){
    seeds.push([r(),r(),r(),r()]);
    const tint=new T.Color(i%3?'#ffcae1':'#fff7ee');
    for(let j=0;j<verts;j++){
      colors.push(tint.r,tint.g,tint.b);
      if(j>1) indices.push(i*verts,i*verts+j-1,i*verts+j);
    }
  }
  drift.setAttribute('position',pos); drift.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  drift.setIndex(indices);
  const shower=new T.Mesh(drift,glow('#ffffff',1.23,{vertexColors:true,side:T.DoubleSide}));
  shower.frustumCulled=false; G.add(shower);
  let gust=1;
  X.spot('sakura',[-141,188,-94],41,s=>{
    s.whoosh();s.burst(2860,.6,1.55,.048,'highpass',.2,.3,.34);
  },3.8,t=>{gust=t;});
  function petals(t){
    for(let i=0;i<count;i++){
      const [a,b,c,d]=seeds[i], swirl=i%3===0;
      const u=swirl?smooth(.13*b,.86+.14*c,gust):(d+t*(.076+.06*a))%1;
      const angle=TAU*(3*u+a);
      const x=swirl?-154+b*94-47+u*(65+150*d)+sin(angle)*24:-392+742*b+u*105+sin(angle)*13;
      const y=swirl?183+c*36-233*u+22*sin(PI*u):320-336*u;
      const z=swirl?-123+144*sin(PI*u)*a:-379+405*c;
      const w=(1.27+1.98*a)*(swirl?sin(PI*u):1),pitch=angle+c*13;
      const ca=cos(angle),sa=sin(angle),cp=cos(pitch),sp=sin(pitch);
      for(let j=0;j<verts;j++){
        const [dx,dy]=outline[j];
        pos.setXYZ(i*verts+j,x+w*(dx*ca*cp-dy*sa),y+w*(dx*sa*cp+dy*ca),z+w*dx*sp);
      }
    }
    pos.needsUpdate=true;
  }
  petals(0);
  return {update(dt,t){animateDeer(t); petals(t);}};
}

export const NARA={
  id:'nara',build:nara,addr:['奈良市','桜の木の下'],
  walkStart:-71,
  hero:p=>({c:[p?-29:-19,106,0],w:p?279:261,h:252,fov:p?42:32,az:.018,y:114,fs:.008}),
  say:{
    hello:['ようこそ、奈良へ','歡迎來奈良','Welcome to Nara'],
    thanks:['ありがとう！','謝謝惠顧！','Thank you!'],
    need:['小銭がもう少し','還差一點零錢','A little more change'],
    win:['当たり！もう一本','中獎！再一罐','Winner! One more!'],
    idle:[['耳に花びらが！','鹿耳朵上有朵花！','Look at the flower by its ear!'],
      ['鹿せんべいは売ってません','這裡沒賣鹿仙貝喔','No deer crackers in here!']]
  },
  snow:0,wet:0,fog:['#f6d8c8',357,2130],dof:.019,thr:1.17,exp:.94,bloom:.057,sat:1.07,
  shade:[.95,.94,1.09,.62],light:[1.08,1.01,.92,.74],
  hemi:['#f6edff','#c6ab84',1.63],sun:['#ffe2b4',2.73,[-381,642,460]],
  lampA:['#ffb875',0,[201,132,-64]],lampB:['#ffc89f',0,[-132,124,107]],env:.77,
  m:{can:.24,back:.85,tube:1.42,sign:.36,ad:.22,rail:.4,spill:1900,glass:'#a8b7db',glassK:.4,lcd:1.9},
  sky:'vec3 sky(vec3 d){return mix(vec3(1.45,1.02,.75),vec3(.34,.67,.95),smoothstep(.025,.42,d.y));}',
  panels:[['#fff9ea',2,0,4,6,5,6],['#ffacb3',1.1,-5,2,-1,3,3],['#a5c487',.8,6,1,1,2,4]]
};
