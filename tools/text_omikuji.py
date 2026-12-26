"""The fortune machine's page. Order in each list: Chinese (Taiwan), Japanese, English."""
SHORT = ['御神籤', 'おみくじ', 'Fortunes']
NAME = ['御神籤販賣機模擬器', 'おみくじ自販機シミュレーター', 'Omikuji Vending Machine Simulator']
BLURB = ['拍兩下手，舞獅會去幫你叼一張籤。', '二回手をたたくと、獅子舞が取ってきます。', 'Clap twice and a lion fetches your fortune.']
H1 = ['御神籤<br>販賣機', 'おみくじの<br>自販機', 'Omikuji Vending Machine']
TITLE = ['線上抽籤｜日本御神籤販賣機，拍兩下手，舞獅幫你叼一張', '無料おみくじ｜二回手をたたくと、獅子舞が取ってくる自販機', 'Omikuji Online | Draw a Japanese fortune slip from a shrine vending machine, free']
DESC = ['投 100 圓，拍兩下手，機器裡的舞獅就會跑去小神社，叼一張御神籤回來。可以問新年、戀愛、工作，也可以問貓。抽到凶就綁在架子上，抽到大吉可以寄給朋友。免費，不用下載。', '100円を入れて、二回手をたたくと、獅子舞が小さなお社までおみくじを取りに行きます。今年の運、恋、仕事、それにねこ。凶は結んで帰り、大吉は友だちに送れます。無料、ダウンロード不要。', 'Put in ¥100, clap twice, and the lion inside trots off to a tiny shrine and brings back your fortune in its mouth. Ask about the year, love, work, or let a cat decide. Tie bad luck to the rack, or send a good one to a friend. Free, nothing to install.']
KICK = ['初詣不用排隊', '初詣、並ばずに', 'No queue at this shrine']
LEAD = ['投 100 圓，拍兩下手，舞獅會去小神社幫你叼一張籤回來。不好的就綁在旁邊，別帶回家。', '100円を入れて、二回手をたたく。獅子舞がお社まで取りに行きます。凶が出たら、横の棚に結んで帰りましょう。', 'Pay ¥100 and clap twice. The lion runs to the shrine and carries your fortune back. If it’s a bad one, tie it to the rack and leave it here.']
CANVAS = ['立體的日本御神籤販賣機，做成小神社的樣子，玻璃裡面有一隻舞獅', '神社の形をした3Dのおみくじ自動販売機。ガラスの中に獅子舞がいる', 'A 3D omikuji vending machine shaped like a small Japanese shrine, with a lion dancer behind the glass']
HOW_H = ['怎麼抽', '引きかた', 'How to draw one']
HOW = [
    ('お賽銭', ['投 100 圓', '100円を入れる', 'Pay ¥100'], ['點托盤上的零錢，或拖進寫著「奉納」的箱子。', 'トレーの小銭を押すか、「奉納」の箱までドラッグします。', 'Tap a coin, or drag it to the wooden box marked 奉納.']),
    ('えらぶ', ['選一塊繪馬', '絵馬を選ぶ', 'Choose a plaque'], ['新年、戀愛、工作、貓。一次問一件事。', '今年、恋、仕事、ねこ。聞くのは、一度にひとつ。', 'The year, love, work, or cat. One question at a time.']),
    ('二拍手', ['拍兩下手', '二回、手をたたく', 'Clap twice'], ['點畫面就是拍手。舞獅聽到了，就會跑去神社。急的話再點一下。', '画面をタップすると拍手になります。獅子舞が走り出します。急ぐときは、もう一度。', 'Tap the screen to clap. The lion hears you and sets off. Tap again to hurry it up.']),
    ('ひらく', ['打開，然後綁起來', 'ひらいて、結ぶ', 'Open it, then tie it'], ['慢慢展開，看看是吉還是凶。看完綁在架子上，或寄給朋友。', 'ゆっくりひらいて、吉か凶か。読んだら棚に結ぶか、友だちへ。', 'Unroll it slowly. Then tie it to the rack, or send it to a friend.']),
]
TIPS = [
    ['<b>可以幫朋友抽。</b>抽到之後按「送給朋友」，對方打開連結才會看到是什麼籤。', '<b>友だちのかわりに引けます。</b>「友だちに送る」で、相手がひらくまで中身はひみつです。', '<b>Draw one for a friend.</b> Send the link, and they won’t see what it is until they unroll it.'],
    ['<b>籤上會寫幸運物。</b>大部分在旁邊那幾台機器裡買得到。', '<b>くじには、ラッキーアイテムも。</b>だいたい、となりの自販機で買えます。', '<b>Every slip has a lucky item.</b> You can buy most of them from the machines next door.'],
    ['<b>還有兩張很少出現。</b>一張好到連機器都嚇到，一張什麼都沒印。', '<b>めったに出ないくじが2枚。</b>機械も驚く1枚と、何も書かれていない1枚です。', '<b>Two slips almost never come out.</b> One surprises even the machine. The other is blank.'],
]
MENU_H = ['可以問什麼', '聞けること', 'What you can ask']
MENU_P = ['四種問題，每種六張籤，從大吉到凶。籤文都是自己寫的，看看就好，重要的事還是自己決定。', '4つの問いに、それぞれ6種類。大吉から凶まであります。文章はすべてオリジナル。大事なことは、ご自分で決めてください。', 'Four questions with six slips each, from great luck to bad. Every one was written for this machine. Enjoy them, and make the big decisions yourself.']
def SHELVES(D):
    import json, os
    S = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'goods.json'), encoding='utf8'))['omikuji_sets']
    return [(['四塊繪馬', '4枚の絵馬', 'Four plaques'], ['都是 100 圓。', 'どれも100円。', '¥100 each.'], [{**s, 'hot': True, 'special': False} for s in S])]
TOWN_H = ['在哪裡抽', 'どこで引くか', 'Where to draw it']
TOWN_P = ['抽到的籤跟地方沒有關係，心情有。', '運は場所では変わりません。気分は変わります。', 'The place won’t change your luck. It might change your mood.']
FACT_H = ['真的御神籤', '本物のおみくじのこと', 'About real omikuji']
FACTS = [
    (['30%', '30%', '30%'], ['淺草寺的凶，真的比較多', '浅草寺の凶は、本当に多い', 'Senso-ji really does have more bad luck'], ['照江戶時代傳下來的比例，一百張裡有三十張凶，大吉十七張。這台機器客氣多了。', '江戸時代から伝わる割合のまま、100本のうち凶が30本、大吉が17本。この自販機は、だいぶ控えめです。', 'It keeps the Edo-period ratio: 30 bad slips in every hundred, and 17 of the best. This machine goes easier on you.'], 'Oggi.jp', 'https://oggi.jp/6152576'),
    (['山口縣', '山口県', 'Yamaguchi'], ['御神籤販賣機的老家', 'おみくじ自販機のふるさと', 'Where the machines come from'], ['御神籤的自動販賣機，是周南市的二所山田神社和它設立的「女子道社」想出來的。', 'おみくじの自動頒布機は、周南市の二所山田神社と、そこから生まれた「女子道社」が考え出したものです。', 'The automatic omikuji dispenser came out of Nisho Yamada Shrine in Shunan and Joshidosha, the publisher it founded.'], '山口県観光サイト', 'https://yamaguchi-tourism.jp/spot/detail_13125.html'),
    (['比叡山', '比叡山', 'Mt. Hiei'], ['一千年前的和尚', '千年前のお坊さん', 'A monk, a thousand years ago'], ['相傳御神籤是延曆寺的良源想出來的，也就是大家說的元三大師。', 'おみくじを考え出したのは、延暦寺の「元三大師」こと良源と伝えられています。', 'Tradition says omikuji were devised by Ryogen, a monk at Enryaku-ji temple.'], '現代ビジネス', 'https://gendai.media/articles/-/47193'),
]
FAQ = [
    (['準嗎？', '当たりますか？', 'Is it accurate?'], ['籤文是人寫的，結果是隨機的，所以準的話是巧合。覺得有道理的那句可以留著。', '文章は人が書き、結果は乱数です。当たったら、それは偶然。気に入ったひとことだけ、持ち帰ってください。', 'A person wrote the words and chance picks the slip, so if it’s right, that’s a coincidence. Keep any line you like.']),
    (['抽到大吉的機率是多少？', '大吉の確率は？', 'What are the odds of great luck?'], ['大吉大約六分之一，凶大約九分之一。還沒抽過的那張會稍微容易出現。', '大吉は約6分の1、凶は約9分の1です。まだ引いていないくじが、少しだけ出やすくなっています。', 'About one in six for the best and one in nine for the worst. Slips you haven’t seen yet come up a little more often.']),
    (['抽到凶怎麼辦？', '凶が出たら？', 'What if I get bad luck?'], ['綁在旁邊的架子上就好。很多日本神社也有這樣的架子。', '横の棚に結んで帰りましょう。神社やお寺でも、結び所をよく見かけます。', 'Tie it to the rack and walk away. Many shrines and temples in Japan have a rack like this one.']),
    (['可以一直抽嗎？', '何回でも引けますか？', 'Can I draw again?'], ['可以，不用真的錢。不過抽到喜歡的那張就停下來，感覺比較好。', '引けます。本当のお金はかかりません。気に入ったところでやめておくのが、おすすめです。', 'As often as you like, and it never costs real money. Stopping at one you like feels better, though.']),
    (['這是哪一間神社？', 'どこの神社ですか？', 'Which shrine is this?'], ['不是任何一間，是販賣機。名字和圖案都是虛構的。', 'どこの神社でもありません。自販機です。名前も絵柄も架空のものです。', 'None. It’s a vending machine. The name and the pictures are made up.']),
]
THANKS_P = ['這台機器免費，也不用註冊。如果它說中了什麼，可以請做它的人喝一罐，或到 GitHub 按一顆星星。', 'この自販機は無料で、会員登録もいりません。もし何か当たっていたら、つくった人に1本おごってください。GitHubのスターも、うれしいです。', 'It’s free, with nothing to sign up for. If it got something right, you can buy the person who made it a drink, or leave a star on GitHub.']
