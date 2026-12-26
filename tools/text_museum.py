"""The vending machine museum. Order in each list: Chinese (Taiwan), Japanese, English."""
CP = 'https://www.countrylife.co.uk/comment-opinion/curious-questions-who-invented-the-vending-machine-clue-theyve-been-around-for-2000-years-258406'
SHORT = ['博物館', '博物館', 'Museum']
NAME = ['販賣機博物館', '自販機博物館', 'Vending Machine Museum']
BLURB = ['兩千年來的十台販賣機，每一台都可以投幣。', '2000年分、10台の自販機。どれも動かせます。', 'Ten machines from two thousand years, and all of them work.']
H1 = ['販賣機<br>博物館', '自販機<br>博物館', 'Vending Machine Museum']
TITLE = ['販賣機博物館｜從兩千年前的聖水機到巷口那台，十台都能動手玩', '自販機博物館｜2000年前の聖水の機械から、街角の1台まで', 'Vending Machine Museum | Ten working machines, from holy water to the one on your corner']
DESC = ['線上的 3D 販賣機博物館。古希臘的聖水機、英國酒館的菸草盒、1904 年的郵票販賣機、噴水果汁機、台灣 1984 年被拖吊的汽水機，十台都能投幣試試看。免費，打開瀏覽器就能逛。', 'ブラウザで歩ける3Dの自販機博物館。古代の聖水の機械、イギリスの酒場のたばこ箱、日本に残るいちばん古い切手の自販機、噴水ジュース、1984年に台湾で撤去されたソーダの機械。10台すべてにコインを入れられます。無料。', 'A 3D museum of vending machines in your browser. An ancient holy water dispenser, an English tavern tobacco box, Japan’s oldest surviving vending machine, a fountain of orange juice and the soda machines Taiwan towed away in 1984. Put a coin in all ten. Free.']
KICK = ['免費入場', '入場無料', 'Free admission']
LEAD = ['第一台賣的是聖水，那是兩千年前的事。十件展品都能動手，慢慢逛。', '最初の1台が売っていたのは、聖水でした。10台すべて、さわって動かせます。', 'The first one sold holy water, two thousand years ago. Everything here is meant to be touched.']
START = ['進去看看', '中に入る', 'Come in']
MORE = ['先看目錄', '展示の一覧', 'See the list']
WAIT = ['開燈中', '照明をつけています', 'Turning on the lights']
CANVAS = ['立體的博物館展廳，一排古今的販賣機站在展台上', '古今の自動販売機が台座に並ぶ、3Dの展示室', 'A 3D gallery with vending machines from different eras on plinths']
NOJS = ['展廳需要開啟 JavaScript。下面的展品介紹不用。', '展示室はJavaScriptで動いています。下の解説はそのまま読めます。', 'The gallery needs JavaScript. The notes below don’t.']
LIST_H = ['展品', '展示品', 'The exhibits']
LIST_P = ['照年代排。造型是依照資料做的示意模型，不是照著實物複製。', '年代順です。形は資料をもとにした想像で、実物の複製ではありません。', 'In order of age. The models are our interpretation of the sources, not replicas.']
SEE = ['到展廳看這台', '展示室で見る', 'See it in the gallery']
PREV = ['上一件', '前の展示', 'Previous']
NEXT = ['下一件', '次の展示', 'Next']
SOUND = ['聲音', '音', 'Sound']
DONE = ['十件都看完了。送你 ¥1000，拿去巷口買飲料。', '10台すべて見ました。1000円をどうぞ。街角の自販機で使えます。', 'You’ve seen all ten. Here’s ¥1,000 to spend on the corner.']
HINT = ['左右拖曳可以轉動展品', '左右にドラッグすると回せます', 'Drag to turn the exhibit']
HOME_H = ['回到巷口買一罐', '街角にもどって、1本買う', 'Back to the corner for a drink']
HOME_P = ['看完歷史，換你投幣。這幾台現在都有電，零錢通用。', '歴史のあとは、自分の番。どれも電気が入っていて、小銭は共通です。', 'That was the history. These are all switched on, and your coins work in every one.']
# id, big label on the wall, year, place, name, text, buttons (in turn), what happens (in turn), source name, source address
EX = [
 ('urn', '1ST C.', ['西元 1 世紀', '1世紀', '1st century AD'], ['埃及，亞歷山卓', 'エジプト、アレクサンドリア', 'Alexandria, Egypt'], ['聖水機', '聖水の自販機', 'The holy water machine'],
  ['發明家希羅寫下來的裝置。硬幣掉在一根橫桿上，桿子傾斜，塞子被拉起來，水就流出來。硬幣一滑下去，水也停了。據說是因為有人在神殿裡拿太多聖水。', '発明家ヘロンが書き残した装置です。コインの重みで棒がかたむき、栓が上がって水が出る。コインが落ちると、水も止まる。神殿で聖水を取りすぎる人がいたからだそうです。', 'Written down by the inventor Heron. The coin lands on a beam, the beam tips, the plug lifts and water runs until the coin slides off. The story goes that people were helping themselves to too much holy water.'],
  ['投一枚硬幣', 'コインを入れる', 'Drop a coin'], ['硬幣滑下去，水就停了。一枚就是一份，誰都一樣。', 'コインが落ちて、水が止まりました。1枚で1回分。だれでも同じ。', 'The coin slid off and the water stopped. One coin, one share, same for everybody.'], 'Country Life', CP),
 ('box', '17TH C.', ['17 世紀', '17世紀', '17th century'], ['英國的酒館', 'イギリスの酒場', 'A tavern in England'], ['誠實菸草盒', '正直者のたばこ箱', 'The honour box'],
  ['在酒桌上傳來傳去的黃銅盒子。投一枚硬幣，蓋子會彈開，裡面的菸草全都露出來。它不管你拿多少，也不會自己關上，全靠客人的良心。', '酒場のテーブルを回っていた真ちゅうの箱です。コインを入れるとふたが開き、中のたばこがまるごと見える。どれだけ取るかも、ふたを閉めるかも、お客の良心しだい。', 'A brass box passed around the table. Put in a coin and the lid springs open on all of the tobacco. It didn’t measure, and it didn’t close itself. That part was up to you.'],
  ['投一枚硬幣｜把蓋子關上', 'コインを入れる｜ふたを閉める', 'Drop a coin｜Shut the lid'], ['開了。拿一撮就好，拿完要自己關。｜謝謝。下一位客人會記得你的。', '開きました。ひとつまみだけ。閉めるのは自分で。｜ありがとう。次のお客も助かります。', 'It’s open. One pipeful, and you close it yourself.｜Thank you. So does the next smoker.'], 'Country Life', CP),
 ('post', '1883', ['1883 年', '1883年', '1883'], ['英國', 'イギリス', 'England'], ['明信片機', 'はがきの自販機', 'The postcard machine'],
  ['埃弗里特申請專利的明信片機，是第一種真的賺到錢的販賣機。後來車站和郵局都看得到，信封和信紙也買得到。四年後，英國就有了專門經營販賣機的公司。', 'エヴェリットが特許を取ったはがきの自販機。商売として成り立った最初の自販機といわれます。駅や郵便局に広まり、4年後には自販機専門の会社までできました。', 'Percival Everitt patented this kind of postcard dispenser, the first to succeed as a business. Railway stations and post offices filled up with them, and four years later England had a company that did nothing else.'],
  ['投一便士', '1ペニーを入れる', 'Insert a penny'], ['抽屜彈出來了。背面還空著，看你要寫給誰。', '引き出しが開きました。裏は白いまま。だれに書きますか。', 'The drawer slid out. The back is blank, so think of someone.'], 'Country Life', CP),
 ('stamp', '1904', ['1904 年', '1904年', '1904'], ['日本，山口縣', '日本、山口県', 'Yamaguchi, Japan'], ['自働郵便切手葉書売下機', '自働郵便切手葉書売下機', 'The stamp and postcard machine'],
  ['據說是日本現存最古老的販賣機，賣郵票和明信片。做它的人叫俵谷高七，日本的紅色郵筒也有他的一份。可惜它不太準，最後從來沒有真的上過街。', '日本に残る、いちばん古い自販機といわれています。つくったのは俵谷高七。赤いポストを考えた人でもあります。ただ、動きの正確さにやや難があり、実際に使われることはありませんでした。', 'Said to be the oldest surviving vending machine in Japan, made by Tawaraya Takashichi, who also designed one of the first red postboxes. It wasn’t quite reliable enough, so it never went into service.'],
  ['投一錢五厘', '一銭五厘を入れる', 'Pay 1 sen 5 rin'], ['卡住了，錢退給你。所以它才沒有上街。｜這次成功了！俵谷先生應該會很高興。', 'つまりました。お金は返します。街に出なかったわけです。｜今度は出ました。俵谷さんも喜んでいるはず。', 'Jammed. Here’s your money back. Now you see why it never left the workshop.｜It worked this time! He would have been so pleased.'], ['郵政博物館', '郵政博物館', 'Postal Museum Japan'], 'https://www.postalmuseum.jp/publication/description/docs/groupstudy.pdf'),
 ('juice', '1962', ['1962 年', '1962年', '1962'], ['日本，百貨公司屋頂', '日本、デパートの屋上', 'A department store roof, Japan'], ['噴水果汁機', '噴水ジュース', 'The juice fountain'],
  ['玻璃罩裡，柳橙汁一直往上噴。名字叫「街のオアシス」，街上的綠洲。百貨公司屋頂和街角都有，小孩看得走不動，還上過電影。', 'ガラスの中で、オレンジジュースが噴水のように上がりつづける。名前は「街のオアシス」。デパートの屋上や街角に置かれ、子どもも大人も足を止めました。映画にも出ています。', 'Orange juice shot up inside a glass dome all day long. It was called the Oasis in Town. They stood on department store roofs and street corners, and even turned up in films.'],
  ['投 10 圓', '10円を入れる', 'Insert ¥10'], ['先掉紙杯，再倒果汁。順序很重要。', '先に紙コップ、それからジュース。順番が大事です。', 'Cup first, then juice. The order matters.'], ['星崎 Hoshizaki', 'ホシザキ', 'Hoshizaki'], 'https://www.hoshizaki.co.jp/penguin_island/history/'),
 ('bottle', '1962', ['1962 年', '1962年', '1962'], ['日本各地', '日本各地', 'All over Japan'], ['瓶裝汽水機', '瓶の炭酸飲料の自販機', 'The bottle machine'],
  ['投幣，打開細長的門，把瓶子拉出來，用機器上的開瓶器撬開。1962 年，可口可樂在日本裝了 880 台瓶裝販賣機，滿街都有販賣機的日子從這裡開始。這台是我們自己編的牌子。', 'コインを入れて、細長い扉を開け、瓶を引き抜いて、本体の栓抜きで開ける。1962年、コカ・コーラは日本に880台の瓶の自販機を置きました。街角に自販機がある暮らしは、このころから。この1台は架空の銘柄です。', 'Pay, open the narrow door, pull out a bottle and pop it on the opener. In 1962 Coca-Cola put 880 bottle machines around Japan, and the street corner was never the same. The brand on ours is made up.'],
  ['拉一瓶出來', '1本引き抜く', 'Pull out a bottle'], ['啵。瓶子記得還給店家。', 'ポン。瓶はお店に返してください。', 'Pop. Take the bottle back to the shop when you’re done.'], ['日本可口可樂', '日本コカ・コーラ', 'Coca-Cola Japan'], 'https://www.coca-cola.com/jp/ja/media-center/vending-machine-history'),
 ('gacha', '1965', ['1965 年', '1965年', '1965'], ['日本，柑仔店門口', '日本、駄菓子屋の店先', 'Outside a sweet shop, Japan'], ['第一代扭蛋機', '最初のガチャ', 'The first capsule toys'],
  ['機器從美國來，放在柑仔店門口。當時多半是 10 圓轉一次，小孩圍在前面，賭的是零用錢。一年後，雜誌就做了專題。', '機械はアメリカ生まれ。駄菓子屋の店先に置かれ、当時は1回10円が主流でした。おこづかいをかけた真剣勝負。翌年には雑誌が特集を組んでいます。', 'The machines came from America and stood outside sweet shops, mostly at ¥10 a turn. For the children crowding round, it was a serious way to lose pocket money. A magazine ran a feature within a year.'],
  ['投 10 圓，轉一圈', '10円を入れて回す', 'Pay ¥10 and turn'], ['喀啦喀啦，叩。不是你要的那顆也不能換。', 'ガチャガチャ、ポン。ほしかったのと違っても、交換はなし。', 'Clunk, clunk, plop. If it’s not the one you wanted, no exchanges.'], 'nippon.com', 'https://www.nippon.com/ja/japan-topics/g01212/'),
 ('udon', '1975', ['1975 年', '1975年', '1975'], ['日本，國道旁', '日本、国道沿い', 'By a highway in Japan'], ['烏龍麵販賣機', 'うどんの自販機', 'The noodle machine'],
  ['半夜開車的人，投幣就有一碗熱的。燈管從 25 開始倒數，燙麵、甩乾、加湯，全在裡面完成。現在還在賣的已經不多了，有人會專程開車去吃。', '夜の道を走る人に、あたたかい一杯を。数字が25から減っていくあいだに、湯がいて、湯を切って、つゆをかける。いまも動いている台は少なく、わざわざ食べに行く人もいます。', 'A hot bowl for people driving through the night. While the number counts down from 25, it boils the noodles, spins them dry and pours the broth. Few are still running, and some people drive a long way for one.'],
  ['點一碗', '1杯たのむ', 'Order a bowl'], ['25 秒，好了。小心燙。', '25秒で、できあがり。熱いので気をつけて。', 'Twenty-five seconds. Careful, it’s hot.'], ['關鍵評論網', 'The News Lens', 'The News Lens'], 'https://www.thenewslens.com/article/30747'),
 ('soda', '1984', ['1984 年', '1984年', '1984'], ['台灣，台北騎樓', '台湾、台北の歩道', 'A walkway in Taipei, Taiwan'], ['騎樓下的汽水機', '街角のソーダの機械', 'The soda machine they towed'],
  ['投十元，杯子掉下來，碎冰和汽水一起倒進去。1980 年代初從日本傳來，沒幾年全台灣就有大約五千台。因為占用騎樓、不開發票，又擔心衛生，台北的警察開始拖吊，它就慢慢從街上消失了。', '10元を入れると、カップが落ち、砕いた氷とソーダが注がれる。1980年代のはじめに日本から来て、数年で約5千台に。歩道をふさぐ、領収書を出さない、衛生も心配。台北の警察が撤去を始め、街から消えていきました。', 'Ten dollars got you a paper cup, crushed ice and soda. They arrived from Japan in the early 1980s, and within a few years Taiwan had about five thousand. They blocked the walkways, gave no receipts and worried the health inspectors, so the Taipei police began towing them away.'],
  ['投十元｜警察來了', '10元を入れる｜警察が来た', 'Insert NT$10｜Here come the police'], ['碎冰先下，汽水再來。喝快一點，外面好像有車。｜一台大約四百公斤。看在博物館的份上，放回來了。', '先に氷、それからソーダ。早めに飲んで。外に車が来たようです。｜1台およそ400キロ。博物館なので、もどしてくれました。', 'Ice first, then soda. Drink up, there’s a truck outside.｜About 400 kilos each. Since this is a museum, they put it back.'], ['聯合報「報時光」', '聯合報「報時光」', 'United Daily News archive'], 'https://time.udn.com/udntime/story/122833/7195672'),
 ('now', 'NOW', ['現在', 'いま', 'Today'], ['你家巷口', 'どこかの街角', 'A corner near you'], ['巷口那台', '街角の1台', 'The one on the corner'],
  ['日本的飲料販賣機在 2014 年最多，後來慢慢變少，2025 年底剩 195 萬台。趁還看得到的時候，多買幾罐。', '日本の飲料自販機がいちばん多かったのは2014年。それから減って、2025年末は195万台になりました。見かけたら、1本どうぞ。', 'Japan had the most drink machines in 2014, and the number has shrunk since, to 1.95 million at the end of 2025. Buy one while you can.'],
  ['去買一罐', '1本買いに行く', 'Go and buy one'], ['', '', ''], ['秋田魁新報', '秋田魁新報', 'Akita Sakigake Shimpo'], 'https://www.sakigake.jp/news/article/20260406CO0082/'),
]
