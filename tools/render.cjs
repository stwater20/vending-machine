// Run with Node, Playwright and Chrome. Writes only local WebP and JPEG assets.
const fs = require('node:fs'), path = require('node:path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname,'..');
const shops = ['pudding','flowers'];
const origin='http://localhost:8123';
async function render(page,kind) {
  const files = await page.evaluate(async kind => {
    const T = window.THREE, K = G.K, pudding = kind === 'pudding', files = {};
    const canvas = (w,h) => Object.assign(document.createElement('canvas'), { width:w, height:h });
    const save = (name,cv) => files[name] = cv.toDataURL(name.endsWith('.jpg')?'image/jpeg':'image/webp',.92).split(',')[1];
    const scene=new T.Scene(), camera=new T.OrthographicCamera(-1,1,1,-1,.1,700);
    const r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
    r.setClearColor(0,0); scene.environment=V.scene.environment;
    scene.add(new T.HemisphereLight(0xfff7ee,0xc7cbde,1.45));
    for (const [x,y,z,pow] of [[-50,90,68,2.15],[46,24,12,.75],[24,45,-58,2]]) {
      const l=new T.DirectionalLight(0xfff6e9,pow); l.position.set(x,y,z); scene.add(l);
    }
    function icon(o,w,h,span,y,rx,ry){
      const parent=o.parent; scene.add(o); const high=span*h/w;
      Object.assign(camera,{left:-span/2,right:span/2,top:high/2,bottom:-high/2});camera.updateProjectionMatrix();
      camera.position.set(300*Math.sin(ry),y+300*Math.tan(rx),300*Math.cos(ry)); camera.lookAt(0,y,0);
      r.setSize(w*2,h*2); r.render(scene,camera);
      const cv=canvas(w,h),ctx=cv.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(r.domElement,0,0,w,h);
      o.removeFromParent(); if(parent)parent.add(o);return cv;
    }
    if(kind==='drink'){
      for (const d of K.all.filter(d=>['fuji','nara'].includes(d.place))) {
        const g=K.make(d,{fine:true,glow:.055});
        save('img/d/'+d.id+'.webp',icon(g,448,640,11.2,7.1,.115,-.1));
        K.scrap(g);
      }
      r.dispose();return files;
    }
    const icons=K.all.map(d=>{
      const g=K.make(d,{fine:true,glow:.04});
      if (!pudding) for(const head of g.userData.parts.heads)head.children[0].morphTargetInfluences[0]=0;
      const pic=pudding?icon(g,320,320,15.1,4.3,.4,-.12):icon(g,264,480,13.1,9.7,.09,-.06);
      save('img/d/'+d.id+'.webp',pic);K.scrap(g);return pic;
    });
    save('img/m-'+kind+'.webp',icon(M.group,300,500,148,116,.074,.125));r.dispose();
    function shot(x,y,z,w,h,angle=.035,eye=y) {return {c:[x,y,z],w,h,fov:31,az:angle,y:eye,fr:26,fs:.15};}
    function frame(info,w=640,h=800){return V.capture(w,h,info,{l:0,r:0,t:0,b:0});}
    function how(n,info,square=false){save('img/how/'+kind+'-'+n+'.webp',frame(info,square?480:640,square?480:800));}
    M.credit=500; M.buttons(); M.drawLcd(); M.group.visible=true;
    how(1,shot(0,125,0,111,122,.05,126));
    how(2,shot(28,56,0,60,64,.16,63));
    how('t1',pudding?shot(0,202,-14,90,87,.08,210):shot(0,189,-8,111,88,.08,188),true);
    M.credit=0;M.buttons();M.drawLcd();
    const bg=frame(shot(-94,111,0,485,255,.05,113),1200,630);
    const titles=pudding?[['布丁販賣機','戳一下，慢慢吃。'],['プリンの自販機','つついて、ひとさじ。'],['Pudding Vending|Machine','Give it a wobble.']]:[['花束販賣機','解開緞帶，讓花開。'],['花束の自販機','リボンをほどくと、花ひらく。'],['Flower Vending|Machine','Untie the ribbon.']];
    titles.forEach(([title,tag],i)=>{
      const cv=canvas(1200,630),c=cv.getContext('2d');c.drawImage(bg,0,0);
      const a=c.createLinearGradient(0,0,840,0);a.addColorStop(0,'rgba(6,8,22,.86)');a.addColorStop(.64,'rgba(6,8,22,.6)');a.addColorStop(1,'rgba(6,8,22,0)');c.fillStyle=a;c.fillRect(0,0,1200,630);
      c.fillStyle='#fff';const lines=title.split('|'),zh=i===0;
      c.font='900 '+(i===2?75:102)+'px '+(zh?'"Noto Sans TC","PingFang TC"':i===2?'"Helvetica Neue",Arial':'"Hiragino Sans","Noto Sans TC"')+',sans-serif';
      lines.forEach((t,j)=>c.fillText(t,58,lines.length===1?187:128+j*88,595));
      c.font='bold 34px "Helvetica Neue","PingFang TC",sans-serif';c.fillText(tag,59,lines.length===1?260:286,596);
      c.shadowColor='#070513aa'; c.shadowBlur=14;c.shadowOffsetY=7;
      const order=pudding?[2,0,1]:[1,0,3];
      for(let j=0;j<3;j++){const pic=icons[order[j]],w=pudding?216:157, h=w*pic.height/pic.width;c.drawImage(pic,42+j*(pudding?202:184),603-h+(j===1?-12:0),w,h);}
      save('og/'+kind+'-'+['zh','ja','en'][i]+'.jpg',cv);
    });
    const holder=G.X.grab(K.all[0]); G.go('hold',0); G.X.refresh();
    const aim=()=>shot(0,126,120,pudding?17:15,pudding?18:23,0,126);
    const wait=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    await wait(); how(3,aim()); await G.act(); await G.act(); await wait(); how(4,aim());
    how('t2',shot(0,pudding?126:130,120,pudding?16.8:14,14,0,127),true);
    await G.act(); if (pudding) await G.act(); await wait();
    how('t3',shot(0,pudding?124:126,120,pudding?17:20,17,0,126),true);
    return files;
  },kind);
  for(const [name,data] of Object.entries(files))fs.writeFileSync(path.join(root,name),Buffer.from(data,'base64'));
  console.log(kind,Object.keys(files).length,'assets');
}
async function load(page, route, fonts = true){
  await page.route('**/*',r=>{
    const url = new URL(r.request().url());
    if (url.origin!==origin) return fonts && ['fonts.googleapis.com','fonts.gstatic.com'].includes(url.hostname)?r.continue():r.abort();
    let file=path.join(root,url.pathname); if(file.endsWith('/'))file+='index.html';
    if(!file.startsWith(root+'/') || !fs.existsSync(file))return r.fulfill({status:404,body:'missing'});
    return r.fulfill({path:file});
  });
  page.on('pageerror',e=>console.error('script error',e));
  page.on('console',m=>{ if(m.type()==='error'&&!m.text().includes('Failed to load resource'))console.error(m.text().slice(0,500)) });
  await page.goto(origin+route,{waitUntil:'domcontentloaded',timeout:50000});
  await page.waitForSelector('#stage.ready, #stage.dead',{timeout:50000});
  if(await page.locator('#stage.dead').count()) throw Error('3D scene failed');
}
// A 4:5 share card in each language, using the same catalogue names as the shelves.
async function posters(browser) {
  const p = await browser.newPage();
  const goods=JSON.parse(fs.readFileSync(path.join(root,'tools/goods.json'),'utf8'));
  const items=[...goods.pudding,...goods.flowers].map(d=>({
    names:[d.zh[0],d.ja[0],d.en[0]],
    url:'data:image/webp;base64,'+fs.readFileSync(path.join(root,'img/d/'+d.id+'.webp')).toString('base64')
  }));
  const images=await p.evaluate(async products=>{
    const pics=await Promise.all(products.map(async d=>{const img=new Image();img.src=d.url;await img.decode();return img;}));
    const cv=document.createElement('canvas');cv.width=1440;cv.height=1800;
    const c=cv.getContext('2d'), results=[], ink='#512414',red='#a72d23',cream='#fff2d5',navy='#152345',gold='#f8c568';
    const ellipse=(x,y,rx,ry,color)=>{
      c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,2*Math.PI);c.fill();
    };
    const rectangle=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
    for(let i=0;i<3;i++){
      const family=['"PingFang TC"','"Hiragino Sans"','"Helvetica Neue"'][i];
      const type=(str,x,y,size,color,max,weight=900,align='center')=>{
        c.font=weight+' '+size+'px '+family+',sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.fillText(str,x,y,max);
      };
      const star=(x,y,r)=>{
        c.fillStyle=gold;c.beginPath();
        for(let j=0;j<8;j++){const a=j*Math.PI/4,R=j%2?r*.29:r;c.lineTo(x+Math.sin(a)*R,y+Math.cos(a)*R*1.35);}
        c.closePath();c.fill();
      };
      rectangle(0,0,1440,1800,cream);
      const shade=c.createLinearGradient(0,0,0,886);shade.addColorStop(0,'#fff9e3');shade.addColorStop(1,'#ffdeaa');
      rectangle(0,0,1440,880,shade);
      for(let j=0;j<24;j++){
        const color=j%2?'#f6c870':red;
        rectangle(j*60,0,60,24,color);ellipse(j*60+30,24,30,19,color);
      }
      type(['昭和喫茶店的布丁','純喫茶のプリン','Kissaten Puddings'][i],68,117,74,red,855,900,'left');
      type('P U D D I N G     /     0 1 – 0 6',1370,122,28,ink,399,700,'right');
      rectangle(65,175,1310,3,red);
      rectangle(0,880,1440,920,navy);rectangle(0,878,1440,6,gold);
      ellipse(100,958,41,41,gold);ellipse(118,940,39,39,navy);star(129,963,10);
      type(['深夜花店','月夜花店','Midnight Florist'][i],170,961,72,cream,760,900,'left');
      type('F L O W E R S     /     0 1 – 0 6',1370,962,28,gold,422,700,'right');
      rectangle(65,1016,1310,2,gold);
      for(let j=0;j<12;j++){
        const flower=j>=6,x=260+(j%3)*460,y=flower?1191+339*Math.floor((j-6)/3):314+346*Math.floor(j/3);
        if(flower){
          ellipse(x,y,137,137,'#20325a');star(x-136,y-69,11);star(x+159,y-36,6);star(x+129,y+67,9);
        }else{
          ellipse(x,y+86,155,22,'#773b271f');
        }
        const image=pics[j],h=flower?326:302,w=h*image.width/image.height;
        c.save();c.shadowOffsetY=11;c.shadowBlur=17;c.shadowColor=flower?'#0608209c':'#74311844';
        c.drawImage(image,x-w/2,y-h/2,w,h);c.restore();
        type(products[j].names[i],x,y+(flower?160:145),40,flower?cream:ink,410,800);
      }
      rectangle(0,1719,1440,81,'#f7c763');
      type(['販賣機模擬器  ·  免費線上玩','自販機シミュレーター  ·  無料で遊べます','Vending Machine Simulator  ·  Play free'][i],60,1760,31,navy,700,900,'left');
      type('vending-machine.sectools.tw'+['/','/ja/','/en/'][i],1375,1760,32,navy,600,800,'right');
      results.push(cv.toDataURL('image/jpeg',.94).split(',')[1]);
    }
    return results;
  },items);
  images.forEach((file,i)=>fs.writeFileSync(path.join(root,'og','poster-'+['zh','ja','en'][i]+'.jpg'),Buffer.from(file,'base64')));
  console.log('Three 1440 × 1800 share cards');await p.close();
}
async function parking(browser) {
  const p=await browser.newPage({viewport:{width:1280,height:800}});
  await load(p,'/?dev&place=parking&q=2');
  const shots=await p.evaluate(()=>{
    if(G.X.town.id!=='parking') throw new Error('Tokyo scene missing');
    const shot=(w,h,x,y,span,high,az=.1)=>V.capture(w,h,{c:[x,y,0],w:span,h:high,fov:33,az,y:98}).toDataURL('image/webp',.91).split(',')[1];
    const files={'parking':shot(720,960,23,112,236,281),'s-parking':shot(240,180,16,114,310,228),'parking-wide':shot(1440,810,28,110,449,246,.09)};
    const bg=V.capture(1200,630,{c:[-91,112,0],w:575,h:300,fov:32,az:.06,y:104});
    const titles=[['散步集章冊','十一條街，三十三個小發現。'],['おさんぽ|スタンプ帳','11の町、33のしかけ。'],['Street stamp|book','11 streets • 33 hidden surprises']];
    for (const [i,[name,sub]] of titles.entries()){
      const cv=document.createElement('canvas');cv.width=1200;cv.height=630;
      const c=cv.getContext('2d');c.drawImage(bg,0,0);
      const shade=c.createLinearGradient(0,0,670,0);shade.addColorStop(0,'#0c1828fa');shade.addColorStop(.69,'#0c1828ee');shade.addColorStop(1,'#0c182800');c.fillStyle=shade;c.fillRect(0,0,670,630);
      c.fillStyle='#fbd332';c.font='900 27px Arial';c.fillText('VENDING MACHINE  /  01 – 11',49,125,451);
      c.fillStyle='#fff9e8';c.font='900 88px "Helvetica Neue","PingFang TC","Hiragino Sans",sans-serif';
      const lines=name.split('|');
      lines.forEach((line,index)=>c.fillText(line,46,(lines.length===1?329:273)+index*94,458));
      c.font='bold 29px "Helvetica Neue","PingFang TC",sans-serif';c.fillText(sub,50,465,465);
      files['guide-'+['zh','ja','en'][i]]=cv.toDataURL('image/jpeg',.93).split(',')[1];
    }
    return files;
  });
  for(const [k,data] of Object.entries(shots))fs.writeFileSync(path.join(root,k.startsWith('guide-')?'og/'+k+'.jpg':'img/'+k+'.webp'),Buffer.from(data,'base64'));
  console.log('Tokyo, three views and three guide covers');await p.close();
}
async function places(browser) {
  const titles={
    sapporo:['札幌的販賣機','札幌の自動販売機','Vending Machines|in Sapporo','ODORI PARK','#ffbd56'],
    kyoto:['京都的販賣機','京都の自動販売機','Vending Machines|in Kyoto','HIGASHIYAMA','#ff9471'],
    okinawa:['沖繩的販賣機','沖縄の自動販売機','Vending Machines|in Okinawa','OKINAWA','#7ee4dc'],
    fuji:['富士山的販賣機','富士山の自動販売機','Vending Machines|near Mt. Fuji','KAWAGUCHIKO','#ffc653'],
    nara:['奈良的販賣機','奈良の自動販売機','Vending Machines|in Nara','NARA PARK','#f7bbba']
  };
  for(const [id,labels] of Object.entries(titles)){
    if(process.argv.includes('--new')&&!['fuji','nara'].includes(id))continue;
    const p=await browser.newPage({viewport:{width:1280,height:800}});
    await load(p,'/?dev&place='+id+'&q=2');
    const shots=await p.evaluate(({id,labels})=>{
      if(G.X.town.id!==id) throw Error('Scene missing: '+id);
      const h=G.shots.hero(),files={};
      const capture=(w,hp,x,span,high,pose={})=>V.capture(w,hp,{...h,c:[x,110,0],w:span,h:high,fs:.006,...pose},{l:0,r:0,t:0,b:0});
      const save=(name,cv)=>files[name]=cv.toDataURL(name.endsWith('.jpg')?'image/jpeg':'image/webp',.92).split(',')[1];
      save('img/'+id+'.webp',capture(720,960,id==='sapporo'?7:h.c[0],240,265,{fov:44,az:.023}));
      save('img/s-'+id+'.webp',capture(240,180,h.c[0],330,240));
      save('img/places/'+id+'-wide.webp',capture(1440,810,0,450,250));
      const bg=capture(1200,630,-96,555,283,{az:id==='sapporo' ? .17:id==='kyoto' ? .11:h.az});
      for(const [i,lang] of ['zh','ja','en'].entries()){
        const cv=document.createElement('canvas');cv.width=1200;cv.height=630;
        const c=cv.getContext('2d');c.drawImage(bg,0,0);
        const shade=c.createLinearGradient(0,0,700,0);
        shade.addColorStop(0,'#0c1828fc');shade.addColorStop(.66,'#0c1828ee');shade.addColorStop(1,'#0c182800');
        c.fillStyle=shade;c.fillRect(0,0,700,630);
        c.fillStyle=labels[4];c.font='bold 32px Arial';c.fillText('JAPAN  /  '+labels[3],50,143);
        c.fillRect(50,174,64,6);
        c.fillStyle='#fffbec';c.font='900 83px "Helvetica Neue","PingFang TC","Hiragino Sans",sans-serif';
        labels[i].split('|').forEach((t,j)=>c.fillText(t,46,(i===2?292:338)+j*87,520));
        c.font='bold 32px "PingFang TC","Hiragino Sans",sans-serif';
        c.fillText(['街角實拍與 3D 散步','街角の写真と 3D 散歩','Street photos & a 3D walk'][i],50,495,529);
        save('og/'+id+'-'+lang+'.jpg',cv);
      }
      return files;
    },{id,labels});
    for(const [name,data] of Object.entries(shots))fs.writeFileSync(path.join(root,name),Buffer.from(data,'base64'));
    console.log(id,'three views and three covers');await p.close();
  }
}
async function launch(){ return chromium.launch({channel:'chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']}); }
module.exports={launch,load,origin};
if(require.main===module)(async()=>{
  const browser=await launch();
  try {
    if(process.argv.includes('--drinks')) {
      const page=await browser.newPage();
      await load(page,'/?dev&q=1&place=rice');
      return await render(page,'drink');
    }
    if(process.argv.includes('--posters')) return await posters(browser);
    if(process.argv.includes('--places')) return await places(browser);
    if(process.argv.includes('--parking')) return await parking(browser);
    for(const id of shops) {
      const page=await browser.newPage({viewport:{width:1140,height:760}});
      await load(page,'/'+id+'/?dev&q=1&place='+(id==='pudding'?'rain':'snow'));
      await render(page,id);await page.close();
    }
    await posters(browser);
  } finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
