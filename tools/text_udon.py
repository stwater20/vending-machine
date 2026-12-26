"""The noodle machine's page. Order in each list: Chinese (Taiwan), Japanese, English."""
SHORT = ['烏龍麵', 'うどん', 'Noodles']
NAME = ['烏龍麵販賣機模擬器', 'うどん自販機シミュレーター', 'Udon Vending Machine Simulator']
BLURB = ['看燈管倒數 25 秒，熱湯麵自己端出來。', 'ニキシー管が25秒を数えたら、熱いうどんのできあがり。', 'Two glowing tubes count down from 25. Then lunch slides out.']
H1 = ['烏龍麵<br>販賣機', 'うどんの<br>自販機', 'Udon Vending Machine']
TITLE = ['烏龍麵販賣機模擬器｜昭和復古自動販賣機，倒數 25 秒出一碗熱麵', 'うどん自販機シミュレーター｜昭和レトロ自販機で、25秒の一杯', 'Udon Vending Machine Simulator | A retro Japanese noodle machine, hot in 25 seconds']
DESC = ['昭和年代路邊的烏龍麵販賣機，在瀏覽器裡重新通電。投幣、看燈管倒數，熱騰騰的天婦羅烏龍麵就從小門裡滑出來。撒七味粉，吃麵、喝湯，碗底還有字。免費，不用下載。', '昭和の国道沿いにあった、うどんの自動販売機をブラウザで。お金を入れて、ニキシー管のカウントダウンを待てば、天ぷらうどんがすべり出てきます。七味をふって、すすって、どんぶりの底まで。無料。', 'The roadside noodle machines of 1970s Japan, switched back on in your browser. Pay, watch the glowing tubes count down, and a bowl of hot tempura udon slides out. Add chilli, slurp, drink the broth, and read the bottom of the bowl. Free.']
KICK = ['25 秒，一碗熱的', '25秒で、あつあつ', 'Hot in 25 seconds']
LEAD = ['投幣之後看著燈管倒數，熱湯麵會從小門滑出來。把湯喝完，碗底寫了一句話。', 'お金を入れたら、数字が減るのを待つだけ。汁まで飲むと、どんぶりの底に何か書いてあります。', 'Pay, watch the numbers fall, and a hot bowl slides out. Finish the broth and there’s a message at the bottom.']
CANVAS = ['立體的昭和復古烏龍麵販賣機，掛著暖簾，屋頂上有一個大碗', 'のれんのかかった、3Dの昭和レトロなうどん自動販売機', 'A 3D retro Japanese noodle vending machine with a cloth curtain and a giant bowl on the roof']
HOW_H = ['怎麼吃', '食べかた', 'How to order']
HOW = [
    ('お金', ['投幣', 'お金を入れる', 'Pay'], ['一碗大約 350 圓。點托盤上的零錢，或拖進投幣口。', '1杯350円くらい。トレーの小銭を押すか、投入口までドラッグします。', 'About ¥350 a bowl. Tap your coins, or drag them to the slot.']),
    ('えらぶ', ['挑一碗', '1杯選ぶ', 'Pick'], ['天婦羅、豆皮、月見、牛肉，還有拉麵。選好按下去。', '天ぷら、きつね、月見、肉、それにラーメン。決めたらボタンを。', 'Tempura, fried tofu, egg, beef, or ramen. Choose and press.']),
    ('調理中', ['等 25 秒', '25秒待つ', 'Wait'], ['機器裡面真的在煮。燈管從 25 數到 0，急的話可以敲敲它。', '中で本当に作っています。25から0まで。急ぐ人は、たたいてもかまいません。', 'It really is cooking in there. The tubes count from 25 to 0. If you’re in a hurry, knock.']),
    ('めしあがれ', ['趁熱吃', '熱いうちに', 'Eat'], ['撒一點七味粉，吃麵，喝湯。看完碗底，把碗放回旁邊的箱子。', '七味をふって、すすって、飲みほす。底を見たら、どんぶりは横の箱へ。', 'Shake on some chilli, slurp, drink up. Read the bottom, then put the bowl in the crate.']),
]
TIPS = [
    ['<b>碗底出現「当」就中獎。</b>再吃一碗免費，有時候會端出一碗金色的。', '<b>どんぶりの底に「当」が出たら、もう1杯無料。</b>金色の1杯が出ることもあります。', '<b>If the bottom of the bowl says 当, you win.</b> The next one is free, and sometimes it’s gold.'],
    ['<b>寫著「？？？」的按鈕</b>會端出隱藏的麵，有四碗是當地限定。', '<b>「？？？」のボタン</b>からは、かくれた1杯が。4種類は、ご当地限定です。', '<b>The ？？？ button</b> serves hidden bowls. Four of them are local specials.'],
    ['<b>吃完的碗會疊在旁邊的箱子裡。</b>疊得很高也沒關係，沒有人會笑你。', '<b>食べ終わったどんぶりは、横の箱に重なっていきます。</b>何杯でも、だれも笑いません。', '<b>Empty bowls pile up in the crate.</b> However high it gets, nobody is counting.'],
]
MENU_H = ['菜單', 'お品書き', 'The menu']
MENU_P = ['麵、湯、碗，一碗一碗做的。照片跟端出來的一樣，這點跟真的機器不太像。', '麺も汁もどんぶりも、1杯ずつつくりました。写真どおりのものが出てくるところだけ、本物とちがいます。', 'Noodles, broth and bowls, each made by hand. What you get looks like the photo, which is the least realistic part.']
def SHELVES(D):
    plain = [d for d in D if not d['secret']]
    return [(['今天有的', '本日のお品', 'Today'], ['五種固定的，加上一個不說清楚的按鈕。另外還有 7 碗藏起來了。', '定番5種類と、説明のないボタンがひとつ。ほかに7種類、かくれています。', 'Five regulars and one button that won’t explain itself. Seven more are hiding.'], [{**d, 'hot': True} for d in plain])]
TOWN_H = ['在哪裡吃', 'どこで食べるか', 'Where to eat it']
TOWN_P = ['小樽有味噌奶油玉米，大阪有紅薑，阿蘇有紅牛，瀨戶內有檸檬。按「？？？」試試看。', '小樽はみそバターコーン、大阪は紅しょうが、阿蘇はあか牛、瀬戸内はレモン。「？？？」を押してみてください。', 'Miso butter corn in Otaru, red ginger in Osaka, local beef in Aso, lemon in Setouchi. Try the ？？？ button.']
FACT_H = ['真的那些麵機', '本物のめん類自販機のこと', 'About the real ones']
FACTS = [
    (['1975', '1975', '1975'], ['會煮麵的機器', 'うどんをつくる機械', 'A machine that cooks noodles'], ['富士電機從 1975 年開始做，前後大約二十年，一共三千台左右。', '富士電機が1975年に製造を始め、約20年で3,000台前後が置かれました。', 'Fuji Electric began making them in 1975 and built around 3,000 over the next twenty years.'], 'The News Lens 關鍵評論網', 'https://www.thenewslens.com/article/30747'),
    (['25 秒', '25秒', '25 sec'], ['從按下按鈕到端出來', 'ボタンを押してから', 'From button to bowl'], ['這台的倒數也是從 25 開始。只是我們數得比較快，怕你等。', 'この自販機のカウントダウンも25からです。お待たせしないよう、少し早く数えています。', 'Ours counts down from 25 as well. We just count a little faster so you don’t have to wait.'], 'The News Lens 關鍵評論網', 'https://www.thenewslens.com/article/30747'),
    (['50～60 處', '50〜60か所', '50 to 60'], ['還找得到的地方', '今も残っている場所', 'Places you can still find one'], ['1970 年代開在國道旁的自動販賣機餐廳，後來被便利商店取代。還有食品販賣機的地方，全日本剩下五、六十處。', '1970年代に国道沿いで広がったオートレストラン。コンビニが増えて減り、食品自販機が残るのは全国で50〜60か所ほどです。', 'Self-service diners spread along the highways in the 1970s, then convenience stores arrived. Food machines survive in roughly 50 to 60 places.'], 'JAF Mate', 'https://jafmate.jp/drive/sp_20240818.html'),
]
FAQ = [
    (['真的要等 25 秒嗎？', '本当に25秒待つのですか？', 'Do I really have to wait 25 seconds?'], ['大約 7 秒就好。數字從 25 開始跳，但我們動了一點手腳。', '7秒ほどです。数字は25から減りますが、少しだけ早回しにしてあります。', 'About seven. The numbers start at 25, but we’ve sped the clock up a little.']),
    (['碗底的中獎機率是多少？', '「当」が出る確率は？', 'What are the odds of winning?'], ['大約七碗裡面有一碗。連續十次沒中的話，第十一次一定會中。', 'だいたい7杯に1杯です。10回続けてはずれたら、11回目は必ず当たります。', 'About one bowl in seven. If you miss ten times in a row, the eleventh always wins.']),
    (['要花真的錢嗎？', '本当のお金はかかりますか？', 'Does it cost real money?'], ['不用。投的是遊戲裡的零錢，跟飲料機、扭蛋機共用，花完了去機器底下找，或逛逛 SecTools.tw 的其他小網站，回來就有。', 'かかりません。使うのはゲームの中の小銭で、飲みものやガチャの自販機と共通です。なくなったら自販機の下をのぞくか、SecTools.tw のほかのサイトを見て戻ると増えています。', 'No. The coins only exist in the game and work in all the machines. When you run out, look underneath, or visit another SecTools.tw site and come back.']),
    (['這是哪一台真的機器嗎？', '実在する自販機ですか？', 'Is this a real machine?'], ['不是。外觀參考了昭和年代的復古自動販賣機，但名字、菜單和招牌都是自己畫的。', 'いいえ。昭和のレトロ自販機を参考にしていますが、名前もお品書きも看板も、すべてオリジナルです。', 'No. It borrows the feel of the old roadside machines, but the name, menu and sign are all original.']),
    (['手機可以玩嗎？', 'スマートフォンで遊べますか？', 'Does it work on a phone?'], ['可以，用手機瀏覽器打開就能玩，不用下載，也不用註冊。', '遊べます。ブラウザで開くだけで、ダウンロードも登録もいりません。', 'Yes. Open it in your phone’s browser. Nothing to install, nothing to sign up for.']),
]
