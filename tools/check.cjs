// Local regression test for money, the patrol, the new shops and navigations.
const { launch, load, origin } = require('./render.cjs');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const debug = process.argv.includes('--screens');
(async () => {
  const browser = await launch(), errors = [];
  try {
    if (debug) fs.mkdirSync('dev',{recursive:true});
    const p = await browser.newPage({viewport:{width:390,height:844}});
    p.on('pageerror',e=>errors.push(e.message)); p.setDefaultTimeout(25000);
    const snap = async name => {
      if (debug) {
        await p.waitForTimeout(550);
        await p.waitForFunction(()=>!window.V || V.k>=1);
        await p.screenshot({path:'dev/'+name+'.jpg',quality:88});
      }
    };
    const fast = async () => p.evaluate(()=>{
      const animate=V.tween.bind(V);
      V.tween=(s,...args)=>animate(s*.16,...args);
      window.random = Math.random; Math.random=()=>.55;
      window.total=()=>Object.entries(store.money).reduce((v,[key,n])=>+key*n+v,store.credit);
    });
    const wait = (mode) => p.waitForFunction(m=>G.mode===m&&!G.busy,mode);
    await load(p,'/en/pudding/?dev&q=1&place=rain',false);
    await fast();
    const balance = await p.evaluate(()=>total());
    await snap('mobile'); await p.locator('#start').click();
    await p.waitForFunction(()=>store.credit>0); await snap('wallet');
    await p.evaluate(async()=>{ Math.random=()=>.01; await G.coin(50); });
    await wait('jam'); await snap('jam');
    assert.equal(await p.evaluate(()=>total()),balance-50);
    await p.locator('.card .main').click(); await wait('buy');
    assert.equal(await p.evaluate(()=>total()),balance);
    await p.evaluate(()=>G.coin(10)); await wait('jam');
    await p.locator('.card .soft').click(); await wait('busted'); await snap('arrest');
    assert.equal(await p.evaluate(()=>total()),balance);
    await p.locator('.card .main').click(); await wait('buy');
    await p.evaluate(()=>G.coin(10)); await wait('jam');
    await p.reload({waitUntil:'domcontentloaded'}); await p.waitForSelector('#stage.ready'); await fast();
    assert.equal(await p.evaluate(()=>total()),balance);
    await p.locator('#start').click(); await wait('buy');
    await p.evaluate(()=>G.pay(180)); await wait('buy');
    assert.equal(await p.evaluate(()=>total()),balance);
    console.log('Refund, kick, reload and credit OK');
    await p.setViewportSize({width:1190,height:770});
    await p.locator('.boot').click(); await wait('busted'); await snap('arrest-wide');
    await p.keyboard.press('Escape'); await wait('buy');
    for(const id of ['pudding','flowers']) {
      if(id==='flowers') {
        await p.evaluate(()=>G.swap('flowers')); await wait('buy');
        assert.equal(await p.locator('head link[hreflang=ja]').getAttribute('href'),'https://vending-machine.sectools.tw/ja/flowers/');
        assert.match(await p.locator('head meta[name="twitter:title"]').getAttribute('content'),/Flower/);
        assert.match(await p.locator('head script[type="application/ld+json"]').first().textContent(),/Flower/);
        await p.setViewportSize({width:375,height:740});
      }
      const price = await p.evaluate(async()=>{
        G.select(0); const price=G.X.M.list[0].price;
        if(price>store.credit)await G.pay(price-store.credit);
        return price;
      });
      await snap(id+'-buy');
      const wallet=await p.evaluate(()=>total());
      await p.evaluate(()=>G.buy(0));
      await p.waitForFunction(()=>G.tray?.down && !G.busy);
      await snap(id+'-hatch');
      await p.evaluate(()=>G.take()); await wait('hold'); await snap(id+'-hold');
      assert.equal(await p.evaluate(()=>total()),wallet-price);
      await p.evaluate(async()=>{for(let i=0;i<G.hold.steps.length;i++)await G.act()});
      await snap(id+'-end');
      assert.ok(await p.evaluate(()=>store.got[G.hold.d.id]));
      await p.evaluate(()=>G.finish()); await wait('buy');
      const checked = await p.evaluate(async()=>{
        const items=[];
        for (let i=1;i<G.K.all.length;i++) {
          const d=G.K.all[i];
          if(store.credit<d.price)await G.pay(d.price-store.credit);
          const before=total();
          await G.buy(i);
          while(!G.tray?.down || G.busy)await V.wait(.1);
          await G.take();
          if(G.hold.d.id!==d.id || total()!==before-d.price)throw new Error('Wrong sale '+d.id);
          for(const _ of G.hold.steps)await G.act();
          if(!store.got[d.id]||G.hold.busy)throw new Error('Missing '+d.id);
          await G.finish();items.push(d.id);
        }
        return items;
      });
      assert.equal(checked.length,5);
      console.log(id,'six purchases, actions, collections and returns OK');
    }
    await p.goto(origin+'/ja/?place=parking&dev&q=1#walk',{waitUntil:'domcontentloaded'});
    await p.waitForSelector('#stage.ready');await wait('walk');await fast();
    const streetMoney=await p.evaluate(()=>total());
    assert.deepEqual(await p.evaluate(()=>W.spots.map(s=>s.id)),['hundred','parking','meter']);
    await p.evaluate(()=>{ G.poke(0);G.poke(1);G.poke(2);G.poke(2); });
    assert.equal(await p.evaluate(()=>total()),streetMoney+800);
    await snap('tokyo-walk');
    await p.locator('a.book').click();
    await p.waitForSelector('#parking.stamped');await snap('passport');
    assert.equal(await p.locator('#progress').innerText(),'1 / 11');
    assert.equal(await p.locator('.stop').count(),11);
    assert.equal(await p.locator('.stop li a').count(),23);
    await p.locator('#temple summary').click();
    assert.equal(await p.locator('#temple li a').getAttribute('href'),'/ja/tea/?place=temple');
    await p.goto(origin+'/guide/',{waitUntil:'domcontentloaded'});
    await p.waitForSelector('#parking.stamped');
    await p.setViewportSize({width:1210,height:900});await snap('guide');
    await p.locator('#parking .visit').click(); await p.waitForSelector('#stage[data-mode="walk"].ready');
    assert.equal(await p.locator('#stage').getAttribute('data-place'),'parking');
    await p.goto(origin+'/?dev&q=1&place=parking',{waitUntil:'domcontentloaded'});
    await p.waitForSelector('#stage.ready');await fast();await snap('tokyo');
    await p.evaluate(()=>{G.go('buy',0);G.walk();});
    await wait('walk');
    const totalFinds=await p.evaluate(async()=>{
      for(let j=0;j<5;j++) {
        await G.visit(j);
        for(let spot=0;spot<3;spot++) G.poke(spot);
      }
      return Object.keys(store.spots).length;
    });
    assert.equal(totalFinds,18);
    assert.equal(await p.evaluate(()=>total()),streetMoney+4800);
    // All article routes must work at phone width, including lazy-loaded photos.
    // For each city play through one locale with actual clicks and no dev hooks.
    const cities=[
      ['sapporo','',['clockTower','fairyLights','enaga']],
      ['kyoto','/ja',['noren','furin','wagasa']],
      ['okinawa','/en',['shisa','hibiscus','islandBoat']],
      ['fuji','',['maple','lookout','swan']],
      ['nara','/ja',['bowDeer','stoneLamp','sakura']]
    ];
    const saved=()=>p.evaluate(()=>{
      const {money,credit,spots}=JSON.parse(localStorage.getItem('corner-vending-1'));
      const wallet=Object.entries(money).reduce((v,[key,n])=>+key*n+v,credit);
      return {wallet,spots};
    });
    for (const [town,play,ids] of cities) {
      await p.setViewportSize({width:375,height:812});
      for(const prefix of [...['','/en','/ja'].filter(path=>path!==play),play]) {
        const path=prefix+'/'+town+'/';
        const response=await p.goto(origin+path,{waitUntil:'domcontentloaded'});
        assert.equal(response.status(),200,path);
        await p.locator('article').first().waitFor();
        for(const [scope,file] of [['','wide.webp'],['article figure','machine.jpg'],['article figure','street.jpg']]) {
          const img=p.locator(scope+' img[src="/img/places/'+town+'-'+file+'"]').first();
          await img.evaluate(async el=>{el.loading='eager';await el.decode()});
          assert.ok(await img.isVisible(),path+file);
        }
        if (town === 'fuji' || town === 'nara') {
          await p.locator('.local-bottle img').evaluate(async el=>{el.loading='eager';await el.decode()});
          assert.equal(await p.locator('.local-bottle').getAttribute('href'),prefix+'/?place='+town);
        }
        await p.evaluate(()=>document.fonts.ready.then(()=>true));
        assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),path+' overflows phone viewport');
        assert.ok(await p.locator('a[href="'+prefix+'/?place='+town+'#walk"]').count(),path);
        if (debug && prefix==='' && ['sapporo','fuji','nara'].includes(town)) {
          await p.screenshot({path:'dev/'+town+'-article.jpg',quality:88,fullPage:true});
        }
      }
      await p.setViewportSize({width:1470,height:760});
      await p.locator('a[href="'+play+'/?place='+town+'#walk"]').first().click();
      await p.waitForSelector('#stage.ready[data-mode="walk"][data-place="'+town+'"]');
      assert.equal(p.url(),origin+play+'/?place='+town+'#walk');
      const dots=p.locator('.p-dot.on .dot');
      await dots.nth(2).waitFor();
      const before=(await saved()).wallet;
      for(const i of [0,1,2,2]) {
        // Pins ignore pointer events. Send the pointer to the canvas beneath.
        const {x,y,width,height}=await dots.nth(i).boundingBox();
        await p.mouse.click(x+width/2,y+height/2);
        await p.waitForSelector('.finds[aria-label="'+(i+1)+'/3"]');
        const {wallet,spots}=await saved();
        assert.ok(spots[ids[i]],town+' '+ids[i]);
        assert.equal(wallet-before,[100,200,800][i],town+' award');
      }
    }
    const final=await saved();
    assert.equal(Object.keys(final.spots).length,33);
    assert.equal(final.wallet,streetMoney+8800);
    await p.goto(origin+'/en/guide/',{waitUntil:'domcontentloaded'});
    await p.waitForSelector('#parking.stamped');
    assert.equal(await p.locator('.stamped').count(),11);
    assert.ok(await p.locator('#progress').evaluate(el=>el.textContent===el.dataset.complete));
    await p.locator('#rain summary').click();await snap('guide-en');
    console.log('15 articles, 33 discoveries, coin rewards, stamp book, languages and game links OK');
    for (const [town,drink] of [['fuji','fuji-soda'],['nara','fawn-tea']]){
      await p.setViewportSize({width:375,height:812});
      await p.goto(origin+'/?place='+town+'&dev&q=1#walk',{waitUntil:'domcontentloaded'});
      await p.waitForSelector('#stage.ready[data-mode="walk"]'); await fast();
      assert.equal(await p.locator('.menu-towns button').count(),11);
      assert.equal(await p.locator('.stamp-link').getAttribute('href'),'/guide/');
      await p.waitForSelector('.card .reward');
      await snap(town+'-walk');
      await p.locator('.backchip').click(); await wait('buy');
      // A random value outside the regular drop chance should still pay out after the stamp.
      await p.evaluate(async()=>{Math.random=()=>.81;G.select(23);if(store.credit<100)await G.pay(100-store.credit);await G.buy(23)});
      await p.waitForFunction(()=>G.tray?.down&&!G.busy);
      await p.evaluate(()=>G.take());await wait('hold');
      assert.equal(await p.evaluate(()=>G.hold.d.id),drink);
      await snap(town+'-bottle');
      await p.evaluate(async()=>{for(let n=0;n<4;n++)await G.act()});
      assert.ok(await p.evaluate(id=>store.got[id],drink));
      await p.evaluate(()=>G.finish());await wait('bin');
      await p.evaluate(()=>G.toss(1));await wait('buy');
    }
    await p.reload({waitUntil:'domcontentloaded'});
    await p.waitForSelector('#stage.ready');
    assert.ok(await p.evaluate(()=>store.got['fuji-soda'] && store.got['fawn-tea']));
    console.log('Two stamped drinks, opening, drinking, collection, recycling and persistence OK');
    assert.deepEqual(errors,[]);
  } finally {await browser.close()}
})().catch(e=>{console.error(e); process.exitCode=1});
