// A mitten-warm can and the little white bird from the park bench.
export function sapporoAd(c,W,H) {
  const ellipse=(x,y,w,h,colour,r=0)=>{
    c.fillStyle=colour;c.beginPath();c.ellipse(x,y,w,h,r,0,Math.PI*2);c.fill();
  };
  const bar=(x,y,w,h,r,colour)=>{
    c.fillStyle=colour;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();
  };
  const ink='#0d284c',ivory='#fffbed',red='#e5462d',gold='#ffd457';
  c.fillStyle='#154f82';c.fillRect(0,0,W,H);
  for(const [x,y,r] of [[56,59,13],[320,66,14],[554,93,18],[716,36,9],[1188,85,22],[575,533,16],[784,200,13],[120,579,17],[1167,296,10],[644,338,10],[481,421,11]])
    ellipse(x,y,r,r,ivory);
  ellipse(970,594,560,92,'#85c6ee',-.12);
  ellipse(890,745,860,174,ivory,-.06);
  c.textAlign='center';c.textBaseline='middle';c.fillStyle=ivory;
  c.font='900 111px "Hiragino Sans",sans-serif';c.fillText('雪の日の',298,174,510);
  c.font='900 147px "Hiragino Sans",sans-serif';c.fillStyle=gold;c.fillText('お名前缶',326,324,555);
  bar(93,428,382,98,49,ivory);c.fillStyle=ink;c.font='900 68px "Hiragino Sans",sans-serif';c.fillText('つくる →',284,478);
  ellipse(1150,464,200,42,ink,-.5);
  ellipse(938,327,233,246,ivory);
  ellipse(1060,438,132,57,ink,-.7);
  for(const x of [802,979]) {
    ellipse(x,211,21,24,ink);ellipse(x-6,201,6,6,'#fff');
    ellipse(x+(x>900?36:-36),261,28,15,'#ffad8a');
    ellipse(x+39,557,33,15,ink);
  }
  c.fillStyle=ink;c.beginPath();c.moveTo(856,231);c.lineTo(890,257);c.lineTo(922,231);c.fill();
  c.strokeStyle=red;c.lineWidth=61;c.lineCap='round';
  c.beginPath();c.moveTo(740,315);c.quadraticCurveTo(900,389,1134,298);c.lineTo(1228,421);c.stroke();
  c.save();c.translate(737,443);c.rotate(-.21);
  bar(-83,-120,166,244,23,red);bar(-77,-128,154,21,9,'#d6edfa');bar(-77,111,154,21,9,'#d6edfa');
  bar(-83,-49,166,108,0,ivory);c.fillStyle=red;c.font='900 83px "Hiragino Sans",sans-serif';c.fillText('?',0,8);
  c.restore();
}
