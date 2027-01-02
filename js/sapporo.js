// The winter park is a composite. Only the travel pages use photographs.
import { T, Kit, std, glow, weather, canvasTex, rng, TAU, lerp } from './gfx.js';

function tower(X, k, lights) {
  // Four tapered trusses around the clock. Each level is narrower than the previous one.
  const x=246, z=-777, copper=glow('#ff632b',1.36), gold=glow('#ffb13c',3.1), dark=glow('#461831',.8), roof=glow('#b74224',1.35);
  const levels=[[0,103],[49,80],[93,62],[131,49],[170,40],[206,33],[243,28],[272,23],[302,19],[325,17],[355,13],[379,10],[398,8]];
  const corners=([y,w])=>[[-1,1],[1,1],[1,-1],[-1,-1]].map(([i,j])=>[x+i*w,y,z+j*w]);
  const beam=(m,a,b,r)=>k.tube(m,[a,b],r,1,5);
  for(let n=1;n<levels.length;n++){
    const a=corners(levels[n-1]),b=corners(levels[n]);
    for(let j=0;j<4;j++){
      const l=(j+1)%4;
      beam(j===0||j===1 ? gold:copper,a[j],b[j],n<7?2.4:1.55);
      beam(copper,b[j],b[l],1.9);
      beam(j===0?gold:roof,a[j],b[l],1.18);
      beam(copper,a[l],b[j],1.48);
      if(j<2)lights.push([...b[j],14,'#ff9430',2.1]);
    }
  }
  for(const [y,w,h,m] of [[35,167,33,dark],[53,176,4,gold],[222,96,52,dark],[195,102,4,copper],[249,102,4,gold],[309,80,9,roof],[324,87,24,dark],[337,91,4,gold],[341,74,5,copper],[397,34,8,copper]])
    k.box(m,w,h,w,x,y,z);
  for(let i=-5;i<=5;i++)k.box(i%3?gold:copper,5,15,2,x+i*7.5,324,z+44);
  k.cyl(copper,1.4,4,51,x,425,z);
  for(let i=0;i<4;i++)k.cyl(gold,3,3,5,x,408+i*11,z);
  lights.push([x,451,z,15,'#ff4150',3],[x,313,z+60,125,'#ff8028',.31],[x,177,z+50,136,'#ff5933',.25]);
  const dial=glow('#ffffff',2.7,{map:canvasTex(640,320,()=>{})});
  const draw=(time)=>{
    const c=dial.map.image.getContext('2d');
    c.fillStyle='#110e20';c.fillRect(0,0,640,320);
    c.textAlign='center';c.fillStyle='#ffce59';c.font='bold 207px monospace';c.fillText(time,320,205,604);
    c.fillStyle='#64caff';c.font='bold 84px sans-serif';c.fillText('S A P P O R O',320,296);
    dial.map.needsUpdate=true;
  };
  draw('20:12');
  k.plane(dial,94,48,x,222,z+48.3);
  let surprise=false;
  X.spot('clockTower',[x,222,z+49],68,a=>a.chin(),2.7,e=>{
    const on=e<.94;
    if(on!==surprise){surprise=on;draw(on?'25:61':'20:12');}
    gold.color.set('#ffb13c').multiplyScalar(3.1+3*Math.sin(Math.PI*e));
  });
}

function park(X) {
  const {group:G,q,snowcap,lamps,air}=X, k=new Kit(), back=new Kit(), rand=rng(324), points=[], strings=[];
  const snow=weather(std('#e5edff',.91),[.01,.04,.08,0],.36), iron=std('#2a3042',.43,.53), bark=std('#412938',.95), wood=weather(std('#ab5636',.77),[.01,.3,.15,.2]), light=glow('#ffd690',3.2);
  k.plane(snow,4600,3900,0,-.45,-500,-Math.PI/2);
  // The upper display glass stays clear while snow builds up on the flat machine roof.
  k.geo(snow,snowcap(113,72,16,76),0,180.7,-36);
  k.geo(snow,snowcap(50,42,10,80),91,88,-26,0,-.07);
  for(const [x,z,w,h] of [[-68,-40,26,9],[124,-44,38,14],[186,-30,57,22],[-221,-36,56,26],[-303,-90,96,24],[73,-68,56,15]])
    k.ball(snow,1,x,0,z,[w,h,w*.8]);
  for(let i=-10;i<=10;i++)k.ball(snow,1,i*65,-4,-184+rand()*41,[78,35+rand()*22,50],14);

  tower(X,back,points);
  const block=[glow('#111630'),glow('#212139'),glow('#0c142c')], windows=[glow('#ffa556',1.2),glow('#b3daff',.84),glow('#ffcf87',1.6),glow('#828ad2',.53)];
  for(let i=-12;i<13;i++){
    const x=i*138, h=rand()*212+116+(i===-5?204:0),z=-1240-rand()*390;
    back.box(block[Math.floor(rand()*3)],132,h,162,x,h/2,z);
    for(let j=12;j<h-4;j+=18)for(let m=-3;m<4;m++)if(rand()>.54)back.plane(windows[Math.floor(rand()*4)],12,7,x+m*17,j,z+82);
    if(i%2===1||i%2===-1)points.push([x,h+2,z,16,'#ff4150',1.85]);
  }
  back.build(G,{cast:false,receive:false});

  // Outline the bare branches with warm lights. The cool row recedes along the path.
  function tree(x,z,scale,c){
    const point=(a,b,d)=>[x+a*scale,b*scale,z+d*scale];
    const strand=(a,b,r)=>{
      k.tube(bark,[a,b],r*scale,1,6);
      const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/5);
      for(let j=0;j<n;j++){
        const p=a.map((v,i)=>lerp(v,b[i],j/n));p[0]+=Math.sin(j*2)*r*scale;p[2]+=r*scale+1;
        strings.push([...p,(2.6+rand()*5)*scale,c,1.4+rand()*1.8]);
      }
    };
    strand(point(0,0,0),point(-6,96,0),9);strand(point(-6,96,0),point(6,173,0),6);
    for(let side of [-1,1])for(let j=0;j<4;j++){
      const y=96+j*24,w=side*(33+rand()*34),d=rand()*34-16,elbow=point(w,y+38,d);
      strand(point(j*4-6,y,0),elbow,4.1-j*.6);
      for(let b=-1;b<2;b++){
        const fork=point(w*1.42+23*b,y+88+rand()*28,d+rand()*28-14);
        strand(elbow,fork,1.97);
        strand(fork,[fork[0]+side*scale*(12+rand()*18),fork[1]+(12+rand()*24)*scale,fork[2]],.94);
      }
    }
  }
  tree(-185,-135,1.11,'#ffc966');tree(333,-184,1.12,'#ffc060');
  for(let j=0;j<4;j++)tree(-25-169*j,-380-j*111,1.04,'#8dcfff');
  const illumination=lamps(strings);G.add(illumination);
  X.spot('fairyLights',[-193,163,-132],51,a=>a.bell(),2.2,e=>{
    illumination.material.uniforms.uIntensity.value=1+Math.sin(e*Math.PI)*(1.3+1.9*Math.sin(e*TAU*3));
  });
  // Snow-capped benches, street lamps and park wayfinding.
  for(const x of [-252,259,402,-430]){
    const z=Math.abs(x)>310?-360:-115;
    k.cyl(iron,2.3,3.9,183,x,91,z);k.cyl(iron,5,8,19,x,9,z);
    k.cyl(iron,12,4,9,x,184,z);k.cyl(light,13,10,28,x,202,z,0,0,0,8);
    k.cyl(iron,5,17,8,x,220,z);k.ball(snow,1,x,224,z,[14,5,14]);k.ball(iron,3,x,230,z);
    for(let d of [-1,1])k.box(iron,1.25,29,2,x+d*8,202,z+10,0,0,-d*.08);
    points.push([x,204,z+17,92,'#ffab43',.41]);
  }
  const parkSign=canvasTex(600,224,c=>{
    c.fillStyle='#11464b';c.fillRect(0,0,600,224);c.strokeStyle='#ffedc3';c.lineWidth=5;c.strokeRect(9,9,582,206);
    c.fillStyle='#fff8dc';c.textAlign='center';c.font='bold 113px "Hiragino Sans",sans-serif';c.fillText('大通公園',300,132);c.font='bold 48px sans-serif';c.fillText('O D O R I   P A R K',300,190);
  });
  k.cyl(iron,2.8,3.6,108,194,54,-83);
  k.box(iron,104,40,5,194,116,-80);k.plane(glow('#fff',1.32,{map:parkSign}),102,38,194,116,-77.3);k.geo(snow,snowcap(109,10,7),194,136,-80);
  for(let side of [-1,1]){
    const x=-135+side*50;
    k.box(iron,5,36,33,x,18,-43);k.box(iron,5,47,4,x,54,-60,-.15);
    k.tube(iron,[[x,36,-56],[x,53,-53],[x,53,-25],[x,32,-25]],2);
  }
  for(let i=0;i<4;i++)k.box(wood,129,5,9,-135,36,-28-i*10);
  for(let i=0;i<3;i++)k.box(wood,129,10,4,-135,51+i*11,-55-i*2,-.16);
  k.geo(snow,snowcap(132,36,8),-135,39,-41);
  k.geo(snow,snowcap(132,11,7,17),-135,78,-59);
  for(let j=0;j<9;j++){
    const x=138-j*13,z=147-j*12;
    for(const d of [-1,1]) k.ball(iron,1,x+d*3.8,.08,z-d*4,[1.5,.09,2.4],8);
  }
  k.build(G);G.add(air('snow',[550,1100,1780][q]),lamps(points));

  // A shima-enaga the size of a snowball, wearing a knitted red scarf.
  const b=new Kit(),bird=new T.Group(),down=std('#fffdfa',.95),wing=std('#3a303a'),scarf=std('#f22e38'),eye=glow('#120f1b');
  b.ball(down,12,0,10,0,[1.06,1,.95]);b.ball(down,10.8,0,19,1,[1,.94,.97]);
  b.tube(wing,[[-6,6,-5],[-18,7,-10],[-32,12,-17]],2.7);
  b.tube(scarf,[[-9,14,3],[-4,13,10],[5,13,10],[10,14,5]],2.05);
  b.tube(scarf,[[-7,14,9],[-10,10,8],[-11,5,7]],2.3);
  for(const d of [-1,1]){
    b.ball(wing,7,d*10.2,9,-1,[.45,1,.96]);
    b.ball(eye,1.46,d*5,20,10.2);b.ball(light,.39,d*5+.32,20.6,11.5);
    b.ball(wing,1.2,d*4,.9,4,[1,.63,1.6]);
  }
  b.cyl(eye,.1,1.5,3.8,0,18,12,Math.PI/2,0,0,5);b.build(bird);G.add(bird);
  bird.position.set(-108,83,-57);
  X.spot('enaga',[-108,98,-49],26,a=>{for(const when of [0,.17,.4])a.tone(2650,.1,.018,{to:3990,when,wet:.2});},1.55,e=>{
    bird.position.y=83+Math.abs(Math.sin(e*TAU))*23;bird.rotation.z=Math.sin(e*TAU*2)*.27;
  });
  return {update(dt,t){bird.rotation.y=.25+Math.sin(t*2.6)*.34;bird.scale.y=1+Math.sin(t*4)*.02;}};
}
export const SAPPORO={
  id:'sapporo',build:park,addr:['北海道札幌市','大通公園の冬'],
  walkStart:44,
  hero:p=>({c:[p?32:14,109,0],w:p?243:186,h:p?218:248,fov:p?48:32,az:p ? .012 : .054,y:106,fs:.008}),
  say:{hello:['しばれるねえ','冷得刺骨呀','Bitter cold tonight'],thanks:['手、あっためてね','記得暖暖手喔','Keep your hands warm'],
    need:['もう少しだよ','還差一點喔','Almost there'],win:['当たり！もう一本！','中獎了！再一罐！','Winner! One more!'],
    idle:[['雪だと思ったら鳥だ','原來那團雪是隻鳥','That snowball is a bird'],['時計、合ってるかな','那座鐘準嗎','Is that clock right?']]},
  snow:1,wet:0,fog:['#343965',610,3700],dof:.01,thr:.82,exp:1.07,bloom:.097,sat:1.08,
  shade:[.88,.96,1.16,.77],light:[1.06,1,.98,.8],hemi:['#91aeff','#876482',.94],sun:['#9db6ff',.87,[310,550,330]],
  lampA:['#ffac51',16200,[-162,163,1]],lampB:['#69cbff',9600,[128,147,23]],env:.45,
  m:{can:.37,back:.79,tube:1.6,sign:.72,ad:.48,rail:.55,spill:5800,glass:'#394f74'},
  sky:'vec3 sky(vec3 d){float n=nf(d.xz/max(.06,d.y+.25)*2.+uTime*.005);return mix(vec3(.16,.078,.156),vec3(.011,.022,.088),smoothstep(-.02,.36,d.y))*(.65+.7*n);}',
  panels:[['#c7dbff',1.8,0,2,6,5,6],['#ff7f31',4,-6,2,0,4,3],['#ffc726',2,6,1,-3,2,5]]
};
