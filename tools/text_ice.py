"""The ice cream machine's page. Order in each list: Chinese (Taiwan), Japanese, English."""
SHORT = ['冰淇淋', 'アイス', 'Ice cream']
NAME = ['冰淇淋販賣機模擬器', 'アイス自販機シミュレーター', 'Ice Cream Vending Machine Simulator']
BLURB = ['撕開、咬三口，棒子上寫「あたり」就再來一支。', '袋をあけて三口。棒に「あたり」が出たら、もう1本。', 'Three bites, then check the stick. あたり means you win another.']
H1 = ['冰淇淋<br>販賣機', 'アイスの<br>自販機', 'Ice Cream Vending Machine']
TITLE = ['冰淇淋販賣機模擬器｜撕開包裝咬三口，看看棒子有沒有中獎', 'アイス自販機シミュレーター｜袋をあけて、三口で当たりを確かめる', 'Ice Cream Vending Machine Simulator | Unwrap a Japanese ice cream and check the stick']
DESC = ['日本車站和泳池邊那種冰淇淋販賣機，在瀏覽器裡就能買。21 款原創冰棒、甜筒和最中，撕開包裝咬三口，棒子上出現「あたり」就再送一支。免費，不用下載。', '駅やプールの横にある、あのアイスの自販機をブラウザで。棒アイス、コーン、最中など、オリジナル21種類。袋をあけて三口、棒に「あたり」が出たらもう1本。無料、ダウンロード不要。', 'The ice cream machine from Japanese stations and swimming pools, in your browser. 21 original bars, cones and monaka. Tear the wrapper, take three bites, and if the stick says あたり you get another one. Free, nothing to install.']
KICK = ['零下 20 度，全年無休', '−20℃、年中無休', '−20°C, all year round']
LEAD = ['挑一支，撕開包裝，咬三口。吃完看一下棒子，也許可以再來一支。', '1本選んで、袋をあけて、三口。棒を見て「あたり」なら、もう1本。', 'Pick one, tear it open, take three bites. Then check the stick. You may have won another.']
CANVAS = ['立體的日本冰淇淋販賣機，招牌融化了，屋頂上有一支大甜筒', '屋根に大きなソフトクリームがのった、3Dのアイスの自動販売機', 'A 3D Japanese ice cream vending machine with a giant cone on its melting roof']
HOW_H = ['怎麼買', '買いかた', 'How to buy one']
HOW = [
    ('お金', ['投幣', 'お金を入れる', 'Pay'], ['點一下托盤上的零錢，或直接拖進投幣口。', 'トレーの小銭を押すか、投入口までドラッグします。', 'Tap a coin on the tray, or drag it to the slot.']),
    ('えらぶ', ['挑一支', '1本選ぶ', 'Pick'], ['冰棒、甜筒、最中都有。按下發亮的按鈕，冰就會掉下來。', '棒もコーンも最中もあります。光ったボタンを押すと、落ちてきます。', 'Bars, cones and monaka. Press the button that lights up and it drops.']),
    ('あける', ['撕開包裝', '袋をあける', 'Unwrap'], ['從取出口拿起來，沿著上面的鋸齒撕開。冷氣會先跑出來。', '取出口から取り出して、上のギザギザから。先に冷気が出てきます。', 'Take it from the hatch and tear along the top. The cold comes out first.']),
    ('たべる', ['咬三口', '三口で食べる', 'Eat'], ['真的會少一塊。棒子露出來之後，看看寫的是「あたり」還是「はずれ」。', '本当にへっていきます。棒が見えたら「あたり」か「はずれ」か。', 'The bites are real. When the stick shows, it says あたり (you win) or はずれ (you don’t).']),
]
TIPS = [
    ['<b>棒子寫「あたり」就中獎。</b>可以再選一支免費的，偶爾會掉出一支金色的。', '<b>棒に「あたり」と出たら、もう1本無料。</b>金色の1本が落ちてくることもあります。', '<b>あたり on the stick means another one free.</b> Once in a while it comes out gold.'],
    ['<b>寫著「？？？」的那一格</b>會掉出隱藏口味，有四款只在特定的地方才有。', '<b>「？？？」の枠</b>からは、かくれた味が出ます。4種類は、その土地だけ。', '<b>The slot marked ？？？</b> drops hidden flavours. Four of them only exist in one town.'],
    ['<b>零錢跟旁邊的機器共用。</b>吃完冰覺得冷，可以去吃碗烏龍麵。', '<b>小銭は、となりの自販機と共通です。</b>冷えたら、うどんへどうぞ。', '<b>Your coins work in the other machines too.</b> If you get cold, there’s udon.'],
]
MENU_H = ['架上有什麼', '商品のご案内', 'What’s in the machine']
MENU_P = ['每一支的包裝和口味都是為這台機器畫的，外面買不到。', '袋も味も、すべてこの自販機のために描いたものです。ほかでは売っていません。', 'Every wrapper and flavour was drawn for this machine. You won’t find them anywhere else.']
def SHELVES(D):
    plain = [d for d in D if not d['secret']]
    return [(['冰棒、甜筒、最中', '棒・コーン・最中', 'Bars, cones and monaka'], ['平常看得到的都在這裡。另外還有 7 款藏起來了。', 'ふだん並んでいるのはこちら。ほかに7種類、かくれています。', 'Everything you can see from the front. Seven more are hiding.'], plain)]
TOWN_H = ['在哪裡吃最好吃', 'どこで食べるか', 'Where to eat it']
TOWN_P = ['雪地裡吃冰有雪地的好，盛夏也有盛夏的好。日本那四個地方，各藏了一支只有當地才有的。', '雪の中のアイスも、真夏のアイスも。日本の4つの町には、そこだけの1本がかくれています。', 'Ice cream in the snow has its own charm, and so does ice cream in August. Each of the four towns in Japan hides one you can’t get anywhere else.']
FACT_H = ['真的那些冰淇淋機', '本物のアイス自販機のこと', 'About the real ones']
FACTS = [
    (['1985', '1985', '1985'], ['冰淇淋搬進販賣機', 'アイスが自販機に入った年', 'The year ice cream got its own machine'], ['日本最常見的那種冰淇淋販賣機，賣的是固力果的「セブンティーンアイス」。1983 年先在店裡的展示櫃賣，1985 年才搬進機器裡。', 'おなじみのアイス自販機といえば、グリコの「セブンティーンアイス」。1983年に店頭のショーケースで売り出し、1985年から自販機になりました。', 'The machines you see all over Japan sell Glico’s Seventeen Ice. It started in shop display cases in 1983 and moved into machines in 1985.'], 'ねとらぼ', 'https://nlab.itmedia.co.jp/cont/articles/4136796/'),
    (['約 2 萬台', '約2万台', '20,000'], ['全日本的冰淇淋機', '全国の設置台数', 'Machines across Japan'], ['泳池、車站、購物中心。游完泳出來剛好看到它，不是巧合。', 'プール、駅、ショッピングセンター。泳いだあとに会うのは、偶然ではありません。', 'Swimming pools, stations, shopping centres. It’s no accident that you meet one after a swim.'], 'ねとらぼ', 'https://nlab.itmedia.co.jp/cont/articles/4136796/'),
    (['第 1 台', '1号機', 'No. 1'], ['第一台放在保齡球館', '最初はボウリング場だった', 'The first one stood in a bowling alley'], ['1985 年，新宿的一間保齡球館。現在全日本 47 個都道府縣都找得到。', '1985年、新宿のボウリング場。いまは47都道府県すべてにあります。', 'It was a bowling alley in Shinjuku, in 1985. Now there are machines in all 47 prefectures.'], 'ウォーカープラス', 'https://www.walkerplus.com/article/1147639/'),
]
FAQ = [
    (['要花真的錢嗎？', '本当のお金はかかりますか？', 'Does it cost real money?'], ['不用。投的是遊戲裡的零錢，每天會多給你一些，花完了去機器底下找，或逛逛 SecTools.tw 的其他小網站，回來就有。', 'かかりません。使うのはゲームの中の小銭です。毎日少しもらえて、なくなったら自販機の下をのぞくか、SecTools.tw のほかのサイトを見て戻ると増えています。', 'No. The coins only exist in the game. You get a few more each day, there are always some under the machine, and visiting another SecTools.tw site earns you more.']),
    (['中獎的機率是多少？', '当たりの確率は？', 'What are the odds of winning?'], ['大約七支裡面有一支。連續十次沒中的話，第十一次一定會中。', 'だいたい7本に1本です。10回続けてはずれたら、11回目は必ず当たります。', 'About one in seven. If you miss ten times in a row, the eleventh always wins.']),
    (['冰會融化嗎？', 'アイスは溶けますか？', 'Will it melt?'], ['不會，慢慢吃。機器的屋頂倒是已經融化一半了。', '溶けません。ゆっくりどうぞ。自販機の屋根は、もう半分溶けていますが。', 'No, take your time. The roof of the machine is already half melted, though.']),
    (['這些冰真的有在賣嗎？', '実際に売っているアイスですか？', 'Are these real ice creams?'], ['沒有，名字、包裝和口味都是編的。這台機器跟任何一家冰淇淋公司都沒有關係。', 'いいえ。名前も袋も味も、すべて架空です。実在のメーカーとは関係ありません。', 'No. The names, wrappers and flavours are made up, and this machine has nothing to do with any real ice cream company.']),
    (['手機可以玩嗎？', 'スマートフォンで遊べますか？', 'Does it work on a phone?'], ['可以，用手機瀏覽器打開就能玩，不用下載，也不用註冊。', '遊べます。ブラウザで開くだけで、ダウンロードも登録もいりません。', 'Yes. Open it in your phone’s browser. Nothing to install, nothing to sign up for.']),
]
