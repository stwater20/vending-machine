// Original picture labels and cabinet advertisements for Kawaguchiko and Nara.
import { t, fill, circ, elli, rect, poly, back, rnd, TAU } from './label.js';

function reflection(c) {
  circ(c,90,-71,48,'#fa573f');
  poly(c,[[-246,0],[-114,-45],[-27,-123],[24,-122],[107,-48],[236,0]],'#254891');
  poly(c,[[14,-122],[24,-122],[107,-48],[236,0],[86,0]],'#417bc9');
  poly(c,[[-84,-71],[-27,-123],[24,-122],[83,-69],[43,-88],[55,-64],[7,-100],[13,-67],[-12,-93],[-43,-60],[-37,-85]],'#fffcef');
  poly(c,[[-114,-45],[-18,-104],[-66,-62]],'#9fdcf4');
  rect(c,-290,0,580,136,'#2aa1bb');
  poly(c,[[-216,0],[214,0],[95,29],[22,90],[-24,90],[-102,38]],'#23538e');
  poly(c,[[-48,70],[-4,78],[7,66],[28,74],[51,62],[22,90],[-24,90]],'#bbf3ec');
  for (let i=0;i<15;i++) rect(c,Math.sin(i*2)*99-32,5+i*6.6,66+20*Math.cos(i*4),3,'#ddfff2',2);
  rect(c,-280,-4,560,6,'#fffcef');
}

function fawn(c) {
  const brown='#a24d29', cream='#fff4d9', ink='#432016';
  for(const s of [-1,1]) {
    elli(c,95*s,-55,26,60,.9*s,brown);
    elli(c,100*s,-60,15,40,.9*s,'#ffae97');
  }
  elli(c,0,0,100,97,0,brown);
  for(const s of [-1,1]){
    elli(c,s*49,24,43,51,0,cream);
    circ(c,s*47,5,13,ink);circ(c,s*44,1,4,'#fff');
    elli(c,s*65,32,14,7,0,'#fc987f');
    for(const [x,y] of [[18,-69],[48,-52],[24,-36]])elli(c,s*x,y,7,5,.42*s,cream);
  }
  elli(c,0,51,65,43,0,cream);
  elli(c,0,33,19,14,0,ink);
  c.strokeStyle=ink;c.lineWidth=5;c.beginPath();c.arc(0,44,17,.36,Math.PI-.36);c.stroke();
}

function blossom(c,x,y,r){
  c.save();c.translate(x,y);
  for(let i=0;i<5;i++){ c.rotate(TAU/5);elli(c,0,-r*.57,r*.39,r*.61,0,'#f6a3ac'); }
  circ(c,0,0,r*.25,'#ffdc75');c.restore();
}

export const SPECIALS=[
  {id:'fuji-soda',kind:'peakpet',price:100,vol:'300ml',fizz:1,secret:1,place:'fuji',liquid:'#73d9fb',cap:'#fffdf0',raw:'水、炭酸、湖に映った青空',
   zh:['逆富士汽水','河口湖限定','一座富士山在瓶肩，另一座倒映在湖裡。別搖，會下雪。'],
   ja:['さかさ富士サイダー','河口湖限定','ボトルの肩に富士山、湖には逆さ富士。振ると雪が降ります。'],
   en:['Fuji Reflection Soda','Kawaguchiko only','One peak on the bottle, one in the lake. Shake for a snowstorm.'],
   draw(c,H){
     fill(c,'#bcecee',H);rect(c,-512,H*.54,1024,H*.46,'#199bb2');
     c.save();c.translate(0,H*.54);reflection(c);c.restore();
     for(const s of [-1,1])for(let j=0;j<10;j++)circ(c,s*(224+Math.sin(j*3)*52),32*j,9,null,'#fffbef',3);
     rect(c,-205,H-74,410,63,'#fff9df',5);t(c,'さかさ富士',0,H-40,60,'shippo','#143672',{mw:325});
     t(c,'K A W A G U C H I K O',0,24,21,'kaku','#17386d');
     back(c,H,this,'#0b436a','#f7fffb');
   }},
  {id:'fawn-tea',kind:'fawnpet',price:100,vol:'230ml',secret:1,place:'nara',liquid:'#e9b97c',cap:'#be673a',raw:'紅茶、牛乳、砂糖、ちいさなおじぎ',
   zh:['小鹿鞠躬奶茶','奈良限定','轉開瓶蓋前，小鹿先跟你鞠個躬。'],
   ja:['おじぎミルクティー','奈良限定','ふたをひねる前に、子鹿がぺこり。'],
   en:['Bowing Fawn Milk Tea','Nara only','The fawn on the cap bows before you twist it off.'],
   draw(c,H){
     const r=rnd(112);fill(c,'#305c45',H);
     for(let i=0;i<54;i++)elli(c,(r()-.5)*1024,r()*H,12,18,r()*TAU,'#458360');
     rect(c,-178,14,356,H-28,'#fff5d7',65);
     rect(c,-153,30,306,52,'#98482a',27);
     t(c,'奈　良　限　定',0,57,30,'maru','#fff5d7');
     t(c,'おじぎ',0,136,90,'moch','#5d2e1b',{mw:293});
     t(c,'ミルクティー',0,213,48,'maru','#315d43',{mw:279});
     t(c,'NARA  •  MILK TEA',0,273,24,'kaku','#9c4926');
     for(const s of [-1,1]){blossom(c,176*s,94+s*44,36);blossom(c,200*s,208+s*35,20);}
     back(c,H,this,'#532b20','#fff4d8');
   }},
];

export function fujiAd(c,w,h) {
  fillCard(c,w,h,'#bcecee');
  c.save();c.translate(844,325);c.scale(2.25,2.5);reflection(c);c.restore();
  rect(c,0,0,399,h,'#c73725');
  t(c,'富士',197,147,175,'shippo','#fffbde');
  t(c,'名入れ缶',197,340,81,'kaku','#fffbde');
  t(c,'つくる →',197,510,67,'kaku','#fffbde');
}
function fillCard(c,w,h,color){c.fillStyle=color;c.fillRect(0,0,w,h);}
export function naraAd(c,w,h) {
  fillCard(c,w,h,'#1c573f');circ(c,331,321,282,'#fff5dc');
  c.save();c.translate(332,335);c.scale(2,2);fawn(c);c.restore();
  blossom(c,100,105,83);blossom(c,546,516,67);blossom(c,1190,71,48);
  t(c,'鹿のまち',904,131,88,'maru','#ffd493');
  t(c,'お名前缶',915,304,145,'moch','#fff4db',{mw:568});
  rect(c,694,451,457,116,'#ffc392',56);
  t(c,'つくる →',924,511,80,'kaku','#422217');
}
