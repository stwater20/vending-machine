"""The capsule rack's page. Order in each list: Chinese (Taiwan), Japanese, English."""
SHORT = ['扭蛋', 'ガチャ', 'Gacha']
NAME = ['扭蛋機模擬器', 'ガチャシミュレーター', 'Gachapon Simulator']
BLURB = ['轉開把手，收集 30 款小模型。', 'つまみを回して、30種類をコンプリート。', 'Turn the knob, crack the capsule, fill the glass case.']
H1 = ['扭蛋機<br>模擬器', 'ガチャ<br>シミュレーター', 'Gachapon Simulator']
TITLE = ['扭蛋機模擬器｜線上轉扭蛋，收集 30 款立體小模型', 'ガチャシミュレーター｜つまみを回して、30種類のフィギュアを集める', 'Gachapon Simulator | Turn the knob and collect 30 little 3D toys online']
DESC = ['用手指轉動把手，喀啦喀啦，扣隆一聲掉出來。6 台日本扭蛋機、30 款原創立體小模型，有街角郵筒、機器底下的貓、迷你販賣機，轉到的會擺進玻璃櫃。免費，不用下載，也不用課金。', '指でつまみを回すと、ガチャガチャ、コロン。日本のガチャ6台に、オリジナルのミニチュアが30種類。丸いポスト、自販機の下のねこ、ちいさい自販機。出たものはガラスの棚に並びます。無料、課金なし。', 'Trace the knob with your finger, hear it ratchet, and a capsule rolls out. Six Japanese capsule machines and 30 original 3D miniatures: a round postbox, cats from under the machine, tiny vending machines. Everything you get goes in a glass case. Free, and nothing to buy.']
KICK = ['全 24 款，加上 6 款隱藏', '全24種＋シークレット6種', '24 toys, plus 6 secrets']
LEAD = ['投幣，把手轉一圈，扣隆一聲。打開之前不知道是什麼，轉到的會擺進旁邊的玻璃櫃。', 'お金を入れて、ぐるっと一回転。開けるまで中身はわかりません。出たものは、横の棚に並びます。', 'Pay, turn the knob all the way round, clunk. You won’t know what it is until you open it. Then it goes in the case.']
CANVAS = ['立體的日本扭蛋機，六台排成兩層，旁邊有展示櫃', '6台ならんだ3Dのガチャと、横の展示棚', 'A 3D rack of six Japanese capsule toy machines with a glass display case']
HOW_H = ['怎麼轉', '回しかた', 'How to turn it']
HOW = [
    ('お金', ['投幣', 'お金を入れる', 'Pay'], ['300 圓或 400 圓。點托盤上的零錢，或拖進投幣口。', '300円か400円。トレーの小銭を押すか、投入口までドラッグします。', '¥300 or ¥400. Tap your coins, or drag them to the slot.']),
    ('えらぶ', ['挑一台', '1台選ぶ', 'Pick'], ['每一台裝的系列不一樣，看板上有畫。點一下就選好了。', '台ごとにシリーズがちがいます。絵を見て、気になる台をタップ。', 'Each machine holds a different series. The card shows what’s inside.']),
    ('まわす', ['把手轉一圈', '一回転させる', 'Turn'], ['用手指順時針繞，手感一格一格的。懶得繞的話，按兩下也可以。', '指で時計回りに。カチカチと進みます。めんどうなら、2回押しても回ります。', 'Trace it clockwise and feel it click. Too lazy? Two taps will do.']),
    ('あける', ['打開來看', '開けてみる', 'Open'], ['捏一捏，啵一聲打開。是什麼，打開才知道。', 'ぎゅっと押して、ポンと開く。何が出るかは、開けてから。', 'Squeeze, pop. Now you know what it is.']),
]
TIPS = [
    ['<b>打開之後可以戳它。</b>貓會叫，電車會鳴笛，公共電話會響。', '<b>出てきたら、つついてみてください。</b>ねこは鳴き、電車は警笛、公衆電話は鳴ります。', '<b>Poke whatever comes out.</b> Cats meow, trains sound the horn, the payphone rings.'],
    ['<b>隱藏款哪一台都可能轉到。</b>有四款要到特定的地方才有。', '<b>シークレットは、どの台からも出ます。</b>4種類は、その土地だけ。', '<b>Secrets can come from any machine.</b> Four of them only turn up in one town.'],
    ['<b>重複了可以送人。</b>把那顆扭蛋連同一句話，用連結寄給朋友。', '<b>ダブったら、友だちへ。</b>ひとこと添えて、リンクで送れます。', '<b>Got a double? Give it away.</b> Send the capsule to a friend as a link, with a note.'],
]
MENU_H = ['裡面有什麼', 'ラインナップ', 'What’s inside']
MENU_P = ['六個系列，每個系列四款。全部是為這幾台機器做的立體模型，外面沒有。', '6シリーズ、各4種類。すべてこの台のためにつくった立体です。', 'Six series of four. Every one was modelled for these machines.']
def SHELVES(D):
    import json, os
    S = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'goods.json'), encoding='utf8'))['gacha_sets']
    return [([s[k][0] for k in ('zh', 'ja', 'en')], [f'¥{s["price"]}。{s["zh"][2]}', f'{s["price"]}円。{s["ja"][2]}', f'¥{s["price"]}. {s["en"][2]}'], [d for d in D if d.get('set') == s['id']]) for s in S]
TOWN_H = ['日本四個地方，四款限定', '日本の4つの町、4つの限定', 'Four towns in Japan, four exclusives']
TOWN_P = ['小樽有煤氣燈，大阪有章魚，阿蘇有稻草人，瀨戶內有船。人在那裡才轉得到。', '小樽はガス灯、大阪はタコ、阿蘇はかかし、瀬戸内は船。その町で回すと、出るかもしれません。', 'A gas lamp in Otaru, an octopus in Osaka, a scarecrow in Aso, a boat in Setouchi. You have to be there to get one.']
FACT_H = ['真的那些扭蛋機', '本物のガチャのこと', 'About the real ones']
FACTS = [
    (['1965', '1965', '1965'], ['從美國來的', 'アメリカからやってきた', 'It came from America'], ['日本第一批扭蛋機是 1965 年從美國進口的，放在柑仔店門口。', '日本で最初のカプセルトイ自販機は1965年、アメリカから輸入され、駄菓子屋の店先に置かれました。', 'Japan’s first capsule machines were imported from the US in 1965 and stood outside neighbourhood sweet shops.'], 'nippon.com', 'https://www.nippon.com/ja/japan-topics/g01212/'),
    (['2.2 億顆', '2億2000万個', '220 million'], ['一家公司一年出的量', '1年間の出荷数', 'Shipped by one company in one year'], ['光是萬代的「ガシャポン」，一年就出了大約 2 億 2000 萬顆，拿到金氏世界紀錄。', 'バンダイの「ガシャポン」だけで、1年に約2億2000万個。ギネス世界記録に認定されました。', 'Bandai’s Gashapon alone shipped about 220 million in a year, a Guinness World Record.'], '東洋経済オンライン', 'https://toyokeizai.net/articles/-/900521'),
    (['1410 億圓', '1,410億円', '¥141 bn'], ['大人也在轉', '大人も回している', 'Grown-ups turn them too'], ['日本 2024 年度的市場規模，這是業界協會的數字。', '2024年度の市場規模。業界団体の発表です。', 'The size of Japan’s market in fiscal 2024, according to the industry association.'], '日本カプセルトイ協会／クロス・マーケティング', 'https://www.cross-m.co.jp/report/trend-eye/20250806capsuletoy'),
]
FAQ = [
    (['要花真的錢嗎？', '課金はありますか？', 'Do I have to pay?'], ['不用，也沒有任何可以課金的地方。投的是遊戲裡的零錢，花完了去機器底下找，或逛逛 SecTools.tw 的其他小網站，回來就有。', 'ありません。課金できる場所がそもそもありません。使うのはゲームの中の小銭で、なくなったら自販機の下をのぞくか、SecTools.tw のほかのサイトを見て戻ると増えています。', 'No, and there is nowhere to pay even if you wanted to. The coins only exist in the game, there are always more under the machine, and visiting another SecTools.tw site earns you some.']),
    (['隱藏款的機率是多少？', 'シークレットの確率は？', 'What are the odds of a secret?'], ['當地限定大約四分之一，拿到之後會降低。招財貓大約二十分之一。還有一款什麼都沒有，也算一款。', 'ご当地限定は約4分の1で、一度出ると下がります。招き猫は約20分の1。からっぽも、1種類に数えます。', 'The local exclusive is about one in four until you have it. The lucky cat is about one in twenty. One of them is nothing at all, and that counts too.']),
    (['會一直轉到重複的嗎？', 'ダブりばかりになりませんか？', 'Will I just keep getting doubles?'], ['還沒拿到的會比較容易出現，所以轉得完。', 'まだ持っていないものが出やすくなっています。ちゃんと集まります。', 'Toys you don’t have yet are more likely to come out, so you can finish the set.']),
    (['收集的東西會不見嗎？', '集めたものは消えますか？', 'Will I lose my collection?'], ['紀錄存在你的瀏覽器裡。換一支手機，或清除瀏覽資料，櫃子就會變回空的。', '記録はお使いのブラウザの中にあります。機種を変えたり、閲覧データを消したりすると、棚は空に戻ります。', 'It’s kept in your browser. A new phone or clearing your browsing data empties the case.']),
    (['手機可以玩嗎？', 'スマートフォンで遊べますか？', 'Does it work on a phone?'], ['可以，而且用手指轉把手比滑鼠順。不用下載，也不用註冊。', '遊べます。つまみは、マウスより指のほうが回しやすいです。ダウンロードも登録もいりません。', 'Yes, and turning the knob feels better with a finger than a mouse. Nothing to install, nothing to sign up for.']),
]
