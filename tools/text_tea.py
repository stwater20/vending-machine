"""The hand-shaken tea machine's page. Order in each list: Chinese (Taiwan), Japanese, English."""
SHORT = ['手搖飲', '台湾茶', 'Bubble tea']
NAME = ['手搖飲販賣機模擬器', '台湾ドリンク自販機シミュレーター', 'Bubble Tea Vending Machine Simulator']
BLURB = ['半糖少冰，先搖再戳，喝完記得對發票。', '甘さ半分、氷少なめ。ふって、さして、最後はレシートで運だめし。', 'Half sugar, less ice. Shake, stab, sip, then check the receipt.']
H1 = ['手搖飲<br>販賣機', '台湾茶の<br>自販機', 'Bubble Tea Vending Machine']
TITLE = ['手搖飲販賣機模擬器｜半糖少冰，搖一搖再戳吸管', '台湾ドリンク自販機シミュレーター｜甘さと氷を選んで、ふって飲む', 'Bubble Tea Vending Machine Simulator | Pick your sugar and ice, shake it, stab it']
DESC = ['台灣味的販賣機，在瀏覽器裡就能買。22 款原創手搖飲，甜度冰塊自己選，搖一搖、戳吸管、把珍珠吸上來，喝完還能對發票，末三碼一樣就再送一杯。免費，不用下載。', '台湾の味の自販機をブラウザで。オリジナル22種類のドリンクから選び、甘さと氷を決めて、ふって、ストローをさして、タピオカを吸い上げる。レシートの下3けたが当たれば、もう1杯。無料、ダウンロード不要。', 'A vending machine with a Taiwanese accent, in your browser. 22 original teas. Choose your sugar and ice, shake the cup, stab the straw through the lid and chase the pearls. If your receipt matches the last three digits, the next one is free. Nothing to install.']
KICK = ['現點現搖，24 小時', 'その場でふります、24時間', 'Shaken to order, 24 hours']
LEAD = ['甜度冰塊先選好。搖一搖，戳下去，第一口看能吸到幾顆珍珠。', '甘さと氷を決めて、ふって、ひと突き。最初のひとくちで、何粒来るか。', 'Choose your sugar and ice. Shake it, stab it, and see how many pearls come up in the first sip.']
CANVAS = ['立體的手搖飲販賣機，上面有紅白遮雨棚和一杯很大的珍珠奶茶', '赤白のひさしと大きなタピオカミルクティーがのった、3Dの台湾ドリンクの自動販売機', 'A 3D bubble tea vending machine with a striped awning and a giant cup of bubble tea on top']
HOW_H = ['怎麼買', '買いかた', 'How to buy one']
HOW = [
    ('甜度冰塊', ['選甜度冰塊', '甘さと氷を選ぶ', 'Set sugar and ice'], ['點左下角的看板。半糖少冰、微糖去冰，要熱的也可以。', '左下の看板を押します。甘さ半分でも、氷なしでも、ホットでも。', 'Tap the board on the lower left. Half sugar, no ice, or hot if you like.']),
    ('選飲料', ['投幣，點一杯', 'お金を入れて選ぶ', 'Pay and pick'], ['投幣口在右邊。按下發亮的按鈕，裡面會有人開始搖。', '投入口は右側。光ったボタンを押すと、中でだれかがふりはじめます。', 'The slot is on the right. Press the button that lights up and somebody inside starts shaking.']),
    ('搖一搖', ['搖一搖，戳下去', 'ふって、さす', 'Shake and stab'], ['搖到顏色混在一起。戳吸管要一次到底，不要猶豫。', '色が混ざるまでふります。ストローは、ためらわずに一気に。', 'Shake until the colours give in. Then one clean stab. Don’t hesitate.']),
    ('對發票', ['喝完，對發票', '飲んだらレシートを', 'Finish, then check'], ['珍珠會一顆一顆上來。喝完看發票的末三碼，一樣就再送一杯。', 'タピオカが一粒ずつ上がってきます。飲み終えたらレシート。下3けたが同じなら、もう1杯。', 'The pearls come up one by one. When it’s gone, look at the last three digits on your receipt.']),
]
TIPS = [
    ['<b>發票末三碼一樣就中獎。</b>可以再選一杯免費的，偶爾會出來一杯金色的。', '<b>レシートの下3けたが同じなら、もう1杯無料。</b>金色の1杯が出ることもあります。', '<b>Match the last three digits and the next one is free.</b> Once in a while it comes out gold.'],
    ['<b>點「隨便」</b>會拿到隱藏的飲料，有五款只在特定的地方才有。', '<b>「なんでもいい」を選ぶと、</b>かくれた1杯が出ます。5種類は、その土地だけ。', '<b>Order “Whatever”</b> and you get something hidden. Five of them only exist in one place.'],
    ['<b>杯子上有貼紙。</b>轉過去看，上面是你點的甜度和冰塊。', '<b>カップにはシールがついています。</b>回すと、えらんだ甘さと氷が書いてあります。', '<b>There’s a sticker on the cup.</b> Turn it round to read your sugar and ice.'],
]
MENU_H = ['今天喝什麼', 'きょうは何を飲む', 'What are we having']
MENU_P = ['每一杯的顏色和配料都是為這台機器畫的。', '色も具も、この自販機のために描いたものです。', 'Every cup was made up for this machine.']
def SHELVES(D):
    plain = [d for d in D if not d['secret']]
    return [(['加奶的、不加奶的、加料的', 'ミルク、お茶、具だくさん', 'Milky, fruity, chewy'], ['平常看得到的都在這裡。另外還有 8 款藏起來了。', 'ふだん並んでいるのはこちら。ほかに8種類、かくれています。', 'Everything you can see from the front. Eight more are hiding.'], plain)]
TOWN_H = ['在哪裡喝', 'どこで飲むか', 'Where to drink it']
TOWN_P = ['它當然最適合站在台南的廟口。不過放到小樽的雪地裡，也有人來買。', 'いちばん似合うのは、もちろん台南の廟の前。でも小樽の雪の中でも、ちゃんと売れています。', 'It belongs in front of a temple in Tainan, of course. It does fine in the snow in Otaru too.']
FACT_H = ['真的那些事', '本当にあった話', 'The true parts']
FACTS = [
    (['1984', '1984', '1984'], ['警察來把販賣機搬走', '警察が自販機を運んでいった年', 'The year the police took the machines away'], ['那年台灣大約有五千台販賣機，光台北就有一千台，很多擺在騎樓下。後來台北市警察局開始拖吊，一台四百公斤，一台一台抬上貨車。', '当時の台湾には約5千台の自販機があり、台北だけで千台。多くが歩道のアーケードに置かれていました。そこへ警察の取り締まり。1台400キロを、次々とトラックに積んだそうです。', 'Taiwan had about five thousand vending machines then, a thousand of them in Taipei, many standing in the covered walkways. Then the police began towing them away, 400 kilos at a time.'], '聯合報「報時光」', 'https://time.udn.com/udntime/story/122833/7195672'),
    (['2022', '2022', '2022'], ['販賣機也要開發票', '自販機もレシートを出すことに', 'Vending machines have to give receipts'], ['台灣的發票可以對獎。從 2022 年起，販賣機賣一瓶就要開一張，舊機器可以慢慢改，最晚到 2027 年底。', '台湾のレシートは、宝くじを兼ねています。2022年からは自販機も1本ごとに発行する決まりに。古い機械は2027年末まで猶予があります。', 'In Taiwan every receipt is also a lottery ticket. Since 2022 vending machines must issue one per sale, though older machines have until the end of 2027.'], 'INSIDE', 'https://www.inside.com.tw/article/25317-receipt-vending-machine'),
    (['16,113 家', '16,113店', '16,113'], ['全台灣的手搖飲店', '台湾のドリンクスタンド', 'Hand-shaken tea shops in Taiwan'], ['2025 年 9 月底的數字。飲料店裡面超過一半都是手搖飲。', '2025年9月末の数字です。飲料店の半分以上が、このタイプ。', 'As of September 2025. More than half of all the drink shops in the country.'], '工商時報', 'https://www.ctee.com.tw/news/20251208700090-439901'),
]
FAQ = [
    (['要花真的錢嗎？', '本当のお金はかかりますか？', 'Does it cost real money?'], ['不用。投的是遊戲裡的零錢，每天會多給你一些，花完了去機器底下找，或逛逛 SecTools.tw 的其他小網站，回來就有。', 'かかりません。使うのはゲームの中の小銭です。毎日少しもらえて、なくなったら自販機の下をのぞくか、SecTools.tw のほかのサイトを見て戻ると増えています。', 'No. The coins only exist in the game. You get a few more each day, there are always some under the machine, and visiting another SecTools.tw site earns you more.']),
    (['台灣的機器為什麼收日圓？', '台湾の自販機なのに、なぜ円？', 'Why does a Taiwanese machine take yen?'], ['因為它跟旁邊幾台共用零錢。這個轉角本來就是日本的，它是後來搬進來的鄰居。', 'となりの自販機と小銭が共通だからです。ここはもともと日本の街角で、この子はあとから来たご近所さんです。', 'It shares its coins with the machines next to it. The corner was Japanese first. This one moved in later.']),
    (['遊戲裡的發票可以真的對獎嗎？', 'レシートは本当のくじですか？', 'Is the receipt a real lottery ticket?'], ['不行，號碼是遊戲自己編的，只能換遊戲裡的飲料。真的發票請到財政部的網站對。', 'いいえ。番号はゲームが作ったもので、当たるのはゲームの中の1杯だけです。', 'No. The numbers are made up, and all you can win is another drink in the game.']),
    (['中獎的機率是多少？', '当たりの確率は？', 'What are the odds of winning?'], ['大約七張裡面有一張，比真的發票大方很多。連續十次沒中的話，第十一次一定會中。', 'だいたい7枚に1枚。10回続けてはずれたら、11回目は必ず当たります。', 'About one in seven, far kinder than the real thing. If you miss ten times in a row, the eleventh always wins.']),
    (['這些飲料真的有在賣嗎？', '実際に売っている飲み物ですか？', 'Are these real drinks?'], ['珍珠奶茶、冬瓜檸檬這些當然有，但「轉角茶飲」是編的，跟任何一家飲料店都沒有關係。', 'タピオカミルクティーなどは実在しますが、「轉角茶飲」という店は架空です。実在のお店とは関係ありません。', 'Bubble tea is real, obviously. The brand on the cup, 轉角茶飲 (“corner tea”), is made up and has nothing to do with any real shop.']),
    (['手機可以玩嗎？', 'スマートフォンで遊べますか？', 'Does it work on a phone?'], ['可以，用手機瀏覽器打開就能玩，不用下載，也不用註冊。', '遊べます。ブラウザで開くだけで、ダウンロードも登録もいりません。', 'Yes. Open it in your phone’s browser. Nothing to install, nothing to sign up for.']),
]
