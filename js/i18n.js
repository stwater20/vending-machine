// Words the game says. Page copy lives in tools/text.py.
const lang = document.documentElement.lang;
export const L = lang.startsWith('ja') ? 'ja' : lang.startsWith('en') ? 'en' : 'zh';
const K = { zh: 0, ja: 1, en: 2 }[L];
export const LOCALE = ['zh-TW', 'ja-JP', 'en-US'][K];
export const HOME = ['/', '/ja/', '/en/'][K];

const S = {
  realTown: ['實拍與故事', '街の写真と物語', 'Street photos'],
  localReward: ['回飲料機按「？？？」就有{d}！', '自販機の「？？？」で{d}が出るよ！', 'Choose “???” for {d}!'],
  stamps: ['散步集章冊', 'おさんぽスタンプ帳', 'Stamp book'],
  kick: ['踹一腳', '蹴る', 'Kick'],
  swallowed: ['咕嚕！它吃了 ¥{n}', 'ごくん！ ¥{n} が飲み込まれた', 'Gulp! It ate ¥{n}'],
  burp: ['機器打了個嗝。要按退幣，還是……', '自販機がげっぷした。返却レバーを引く？ それとも……', 'The machine just burped. Try the return lever, or…'],
  refund: ['退回 ¥{n}', '¥{n} を返してもらう', 'Get ¥{n} back'],
  spit: ['噗！¥{n} 吐回來了。', 'ぺっ！ ¥{n} が戻ってきた。', 'Ptooey! ¥{n} back in your pocket.'],
  thump: ['碰！', 'ドン！', 'THUNK!'],
  witness: ['糟糕，巷口那隻貓在打電話。', 'まずい。角のねこが電話をかけてる。', 'Uh-oh. That cat on the corner is making a call.'],
  caught: ['喵警察！當場逮捕！', 'ねこ警察だ！ 現行犯逮捕！', 'Cat patrol! You’re under arrest!'],
  charge0: ['罪名是踹醒值勤中打瞌睡的警員。保釋金 ¥0，請向販賣機道歉。', '勤務中にうたた寝していた警官を起こした罪。保釈金は0円。自販機に謝ること。', 'You woke an officer sleeping on duty. Bail is ¥0 and an apology to the machine.'],
  charge1: ['販賣機報案說你踹了它的小腿。雖然找不到小腿，還是得道歉。', '自販機のすねを蹴った疑い。すねは見当たりませんが、謝ってください。', 'The machine says you kicked it in the shin. We can’t find the shin. Please apologize anyway.'],
  charge2: ['目擊證貓有兩隻。牠們的口供完全一致：「喵。」', '目撃したねこは2匹。証言はどちらも「にゃあ」で一致しました。', 'Both eyewitnesses gave the same statement. “Meow.”'],
  sorry: ['對不起，我只投幣', 'ごめんなさい。次は小銭で', 'Sorry! Coins only from now on'],
  name: ['販賣機模擬器', '自販機シミュレーター', 'Vending Machine Simulator'],
  cold: ['冰的', 'つめた〜い', 'Cold'], hot: ['熱的', 'あったか〜い', 'Hot'],
  kinds: [['飲料', '冰淇淋', '烏龍麵', '扭蛋', '御神籤', '手搖飲', '布丁', '花束'], ['飲みもの', 'アイス', 'うどん', 'ガチャ', 'おみくじ', '台湾茶', 'プリン', '花束'], ['Drinks', 'Ice cream', 'Noodles', 'Gacha', 'Fortunes', 'Bubble tea', 'Pudding', 'Flowers']], kind: ['換一台機器', '自販機をかえる', 'Try another machine'], dropped: ['掉出來了', '出てきました', 'Something dropped'], unopened: ['打開才知道是什麼', '開けてからのお楽しみ', 'Open it to find out'],
  walk: ['看看四周', 'まわりを見る', 'Look around'], walkSub: ['左右滑動，發亮的地方都可以點。', '左右に動かして、光っているところをタップ。', 'Slide left or right and tap whatever glows.'], walkSubM: ['左右拖曳，發亮的地方都可以點。', '左右にドラッグして、光っているところをクリック。', 'Drag left or right and click whatever glows.'], walkCue: ['左右滑', '左右にスワイプ', 'Slide'], walkPay: ['撿到 ¥{n}', '¥{n}を見つけた', 'Found ¥{n}'], walkAll: ['蓋上紀念章！再拿 ¥{n}', 'スタンプ獲得！ さらに ¥{n}', 'Street stamped! A bonus ¥{n}'], walkNew: ['還沒發現', 'まだ見つけていない', 'Not found yet'],
  place: ['換個地方', '場所をかえる', 'Go somewhere else'],
  places: [['小樽', '大阪', '阿蘇', '瀨戶內', '台南', '東京', '札幌', '京都', '沖繩', '富士山', '奈良'], ['小樽', '大阪', '阿蘇', '瀬戸内', '台南', '東京', '札幌', '京都', '沖縄', '富士山', '奈良'], ['Otaru', 'Osaka', 'Aso', 'Setouchi', 'Tainan', 'Tokyo', 'Sapporo', 'Kyoto', 'Okinawa', 'Mt. Fuji', 'Nara']],
  scenes: [['雪夜', '雨巷', '盛夏', '黃昏', '廟口', '停車場', '大通公園', '東山', '紅瓦海岸', '河口湖', '櫻花季'], ['雪の夜', '雨の横丁', '夏', '夕暮れ', '廟の前', '駐車場', '大通公園', '東山', '赤瓦の海辺', '河口湖', '桜の季節'], ['Snowy night', 'Rainy alley', 'High summer', 'Dusk', 'Temple night', 'Coin parking', 'Odori Park', 'Higashiyama', 'Red tile coast', 'Kawaguchiko', 'Cherry blossom']],
  shelfA: ['定番', '定番', 'Regulars'], shelfB: ['產地直送', '産地直送', 'Site specials'], shelf: ['換一櫃飲料', '商品を入れかえる', 'Swap the shelves'],
  soundOn: ['開聲音', '音を出す', 'Sound on'], soundOff: ['關聲音', '音を消す', 'Sound off'],
  album: ['喝過的', '飲んだもの', 'My drinks'], albumLead: ['喝過 {a} 款，還有 {b} 款沒喝到。', '{a}種類飲みました。あと{b}種類。', '{a} tasted, {b} to go.'], albumAll: ['全部喝過了。你比補貨的人還熟這台機器。', '全種類制覇。補充の人より詳しいです。', 'You’ve had every single one. The restocking guy knows less than you.'],
  albumSecret: ['藏起來的 {n} 款', 'かくれ商品 {n}種類', '{n} hidden ones'], albumHint: ['「なぞ」那一格會掉出來。有幾款只在特定地方才有，有一款要中獎。', '「なぞ」の枠から出ます。その土地限定もあり、当たった人だけの1本もあります。', 'They come out of the mystery slot. Some only show up in one town, and one is for winners.'], times: ['{n} 次', '{n}本', '×{n}'], recycled: ['回收了 {n} 個空罐', '空き容器 {n}個をリサイクル', '{n} empties recycled'],
  pick: ['點一罐想喝的', '飲みたいものを選ぶ', 'Pick a drink'], pickSub: ['點飲料看看是什麼，再按下面發亮的按鈕。', '商品を選んで、光ったボタンを押してください。', 'Tap one to see what it is, then press the lit button under it.'],
  cPick: ['點一罐想喝的', '飲みたいものをタップ', 'Tap a drink you like'], cSlide: ['左右滑也能挑', 'なぞっても選べます', 'or slide along the shelf'], cFree: ['點一罐，這罐免費', '無料の1本を選ぶ', 'Pick one, it’s free'], cTurn: ['左右滑，轉一轉', '左右に回せます', 'Swipe to turn it'], cPress: ['按亮著的按鈕', '光ったボタンを押す', 'Press the lit button'], cTake: ['推開蓋子拿出來', 'フタを押して取り出す', 'Push the flap'],
  adTag: ['做一罐有名字的', '名前入りをつくる', 'Put a name on one'], tSlot: ['投幣口', '投入口', 'Coin slot'], tLever: ['退幣', '返却レバー', 'Get your coins back'], tPort: ['取出口', '取出口', 'Pick-up hatch'], tCup: ['退幣口', '返却口', 'Returned coins'], tUnder: ['看看底下', '下をのぞく', 'Look underneath'], tBill: ['投千圓鈔', '千円札を入れる', 'Insert a ¥1000 note'], tIc: ['感應付款', 'ICカード', 'Tap to pay'], toM: ['回機器前', '自販機へ', 'Back'], binA: ['罐子', 'あき缶', 'Cans'], binB: ['寶特瓶', 'ペット', 'PET'], left: ['剩 {n} 口', 'あと{n}口', '{n} left'],
  short: ['還差 ¥{n}', 'あと¥{n}', '¥{n} short'], pay: ['投幣', 'お金を入れる', 'Insert coins'], push: ['按下去', 'ボタンを押す', 'Press the button'], free: ['免費，按下去', '無料で押す', 'It’s free. Press it'],
  drunk: ['喝過 {n} 次', '{n}回飲みました', 'Had it ×{n}'], notyet: ['還沒喝過', 'まだ飲んでいない', 'Never tried it'], from: ['產地', '産地', 'Grown at'],
  tray: ['零錢', '小銭', 'Your coins'], change: ['退幣', 'おつり', 'Change'], broke: ['沒零錢了。', '小銭がありません。', 'Out of coins.'], look: ['看看機器底下', '自販機の下をのぞく', 'Look under the machine'], put: ['投入 ¥{n}', '¥{n}を入れる', 'Insert ¥{n}'],
  earn: ['賺零錢', '小銭をかせぐ', 'Earn coins'], earnTitle: ['出去走走，賺點零錢', 'ちょっと出かけて、小銭をかせぐ', 'Take a walk, earn some coins'], earnLead: ['每個小網站第一次去給 ¥{a}，之後每天去再給 ¥{b}。回到這裡，錢就會掉進托盤。', 'はじめてのサイトは ¥{a}、次の日からは1日1回 ¥{b}。ここに戻ると、小銭が入っています。', 'A site you’ve never opened pays ¥{a}. After that it’s ¥{b}, once a day. The coins are waiting when you come back.'], earnOr: ['或者出去走走，', 'それとも、', 'Or take a walk'], earnGo: ['賺點零錢', '小銭をかせぐ', 'Earn some coins'], earnAny: ['隨便帶我去一個', 'おまかせで出かける', 'Take me somewhere'], earnGone: ['去過 {n} 個，一共 {m} 個', '{m}か所のうち {n}か所', '{n} of {m} visited'], earnDone: ['今天去過了', '本日ずみ', 'Done today'], earned: ['歡迎回來，賺到 ¥{n}', 'おかえりなさい。¥{n} かせぎました', 'Welcome back. You earned ¥{n}'],
  full: ['已經投夠多了，先買一罐吧', 'もう入りません。先に1本どうぞ', 'That’s plenty. Buy something first'], ic: ['感應付款調整中，已經調整很久了', 'ICは調整中。ずっと調整中', 'Tap to pay is being fixed. It has been for years'], bill: ['千圓鈔剛好用完了', '千円札はもうありません', 'No notes left'],
  take: ['從取出口拿出來', '取出口から取り出す', 'Take it from the hatch'], dropping: ['掉下來了', '落ちてきました', 'Here it comes'], roll: ['對獎中', '抽選中', 'Lucky draw'], win: ['中了，再選一罐免費的', '当たり！もう1本無料', 'You won. Pick another one, free'], winBtn: ['選免費的那罐', '無料の1本を選ぶ', 'Pick your free one'], lose: ['沒中', 'はずれ', 'No luck'],
  open: ['拉開拉環', 'プルタブを開ける', 'Crack it open'], twist: ['轉開瓶蓋', 'キャップを開ける', 'Twist it open'], sip: ['喝一口', 'ひと口飲む', 'Take a sip'], sip2: ['再一口', 'もうひと口', 'Another sip'], last: ['喝光', '飲み干す', 'Finish it'], toss: ['拿去回收', 'ごみ箱へ', 'Recycle it'], again: ['回到機器前', '自販機に戻る', 'Back to the machine'],
  gift: ['請朋友喝', '友だちにおごる', 'Treat a friend'], photo: ['拍張照', '写真を撮る', 'Take a photo'], turn: ['拖曳可以轉動', 'ドラッグで回せます', 'Drag to turn it'], shaken: ['搖過頭，噴出來了', 'ふりすぎて、ふきこぼれた', 'You shook it. It went everywhere'],
  fresh: ['第一次喝', '初めての味', 'First time'], visit: ['去產地看看', '産地へ行く', 'Visit where it’s from'],
  which: ['這個要丟哪一邊？', 'どっちに入れる？', 'Which hole?'], binCan: ['左邊，罐子', '左、あき缶', 'Left, cans'], binPet: ['右邊，寶特瓶', '右、ペット', 'Right, PET bottles'], right: ['分對了', '正解です', 'Correct'], wrong: ['吐回來了。再看一下標籤', '戻ってきた。ラベルを見て', 'It spat it back. Check the label'],
  found: ['撿到 ¥{n}', '¥{n}を見つけた', 'Found ¥{n}'], none: ['只有灰塵，還有一雙眼睛', 'ほこりと、ふたつの目だけ', 'Just dust, and a pair of eyes'], cat: ['牠先來的', '先客でした', 'It was here first'], reach: ['伸手進去摸', '手をのばす', 'Reach in'], back: ['站起來', '立ちあがる', 'Stand up'],
  make: ['做一罐有名字的', '名前入りの缶をつくる', 'Put a name on a can'], mkName: ['罐子上的名字', '缶に入れる名前', 'Name on the can'], mkNamePh: ['小明', 'たろう', 'Sam'], mkFlavor: ['口味', '味', 'Flavour'], mkFlavorPh: ['週五下班味', '金曜の帰り道味', 'Friday, 6pm'], mkStyle: ['款式', 'デザイン', 'Style'], mkTemp: ['溫度', '温度', 'Temperature'], mkDone: ['做這一罐', 'この缶をつくる', 'Make this can'], mkDesign: [['昭和', '汽水', '咖啡', '茶', '提神', '牛奶'], ['昭和', 'ソーダ', 'コーヒー', 'お茶', 'エナジー', 'ミルク'], ['Retro', 'Soda', 'Coffee', 'Tea', 'Energy', 'Milk']], custom: ['特別訂做', '特注', 'Made to order'], mkNote: ['世界上只有這一罐。', '世界に1本だけ。', 'The only one there is.'],
  gTitle: ['請朋友喝這罐', 'この1本をおごる', 'Send this one to a friend'], gTo: ['給誰', 'あて名', 'To'], gFrom: ['你是誰', 'あなたの名前', 'From'], gMsg: ['寫句話', 'ひとこと', 'A few words'], gMsgPh: ['最近還好嗎？這罐我請。', 'おつかれさま。これ、おごり。', 'Long day? This one’s on me.'], gCopy: ['複製連結', 'リンクをコピー', 'Copy link'], gShare: ['分享', '共有する', 'Share'], gPriv: ['名字和訊息都寫在連結裡，這個網站不會存下來。拿到連結的人都看得到。', '名前とメッセージはリンクの中に書き込まれ、このサイトには保存されません。リンクを知っている人は読めます。', 'Names and message live in the link itself. This site keeps no copy, but anyone with the link can read it.'], copied: ['連結複製好了', 'リンクをコピーしました', 'Link copied'], copyFail: ['沒辦法自動複製，請手動選取', 'コピーできませんでした。選んでコピーしてください', 'Couldn’t copy. Select it by hand'],
  got: ['{f} 請你喝一罐', '{f}さんのおごりです', '{f} bought you a drink'], gotAnon: ['有人請你喝一罐', 'だれかのおごりです', 'Someone bought you a drink'], gotGo: ['去取出口拿', '取出口へ', 'Get it from the hatch'], dear: ['給 {t}', '{t}さんへ', 'To {t}'], sign: ['{f}', '{f}より', '{f}'], giftText: ['我在販賣機模擬器請你喝一罐「{d}」，去取出口拿：', '自販機シミュレーターで「{d}」をおごりました。取出口からどうぞ：', 'I bought you a “{d}” from the Vending Machine Simulator. Grab it from the hatch:'],
  pTitle: ['拍好了', '撮れました', 'Got it'], pSave: ['存成圖片', '画像を保存', 'Save image'], pText: ['我在販賣機模擬器買到「{d}」。', '自販機シミュレーターで「{d}」を買いました。', 'Got a “{d}” from the Vending Machine Simulator.'], close: ['關閉', '閉じる', 'Close'], error: ['這個瀏覽器開不了 3D 畫面，下面還是可以看飲料圖鑑。', 'このブラウザでは3Dを表示できません。下の商品一覧はご覧いただけます。', 'This browser can’t show the 3D machine. You can still browse the drinks below.'], daily: ['今天的推薦', '本日のおすすめ', 'Today’s pick'], secretGot: ['隱藏款', 'かくれ商品', 'Hidden item'], bonus: ['新的一天，多了 ¥{n}', '新しい一日。¥{n}もらった', 'New day, ¥{n} more in your pocket'],
};
let over = {};
/** Each machine has its own words for some things: a bowl is not a can. */
export const words = (o = {}) => { over = o; };
export const s = (k, o) => { let v = (over[k] || S[k])[K]; if (o) for (const [a, b] of Object.entries(o)) v = v.replaceAll(`{${a}}`, b); return v; };
/** LED lines are always in the local dialect; the caption explains them. */
export const cap = (line) => L === 'ja' ? line[3] || '' : line[L === 'zh' ? 1 : 2];
