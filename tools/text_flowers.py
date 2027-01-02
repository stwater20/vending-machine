"""A florist on the night shift."""
SHORT = ['花束', '花束', 'Flowers']
NAME = ['花束販賣機模擬器', '花束自販機シミュレーター', 'Flower Vending Machine Simulator']
BLURB = ['拉開緞帶，看花開成一束，壓成書籤。','リボンをほどいて、花が咲いたら押し花に。','Untie a bouquet, watch it bloom and press a bookmark.']
H1 = ['花束<br>販賣機', '花束の<br>自販機', 'Flower Vending Machine']
TITLE = ['花束販賣機｜免費線上送花、製作押花書籤的 3D 小遊戲', '花束の自販機｜花を贈って遊べる無料3Dゲーム', 'Flower Vending Machine | Send a Free Virtual Bouquet']
DESC = ['深夜花店有六款 3D 花束。選玫瑰、向日葵或鬱金香，拉開緞帶看花盛開，壓成書籤，或附上留言用連結送給朋友。線上免費玩，不用註冊。','夜の花屋でバラやひまわりなど6種類の花束を選び、リボンをほどくと花が開きます。押し花のしおりを作ったり、ひとこと添えてリンクで贈ったり。登録不要で遊べます。','Choose one of six 3D bouquets, untie the ribbon and watch it bloom. Press a flower into a bookmark or send a friend a virtual bouquet with a note.']
KICK = ['月夜花店，深夜營業','月夜花店、夜も営業中','Midnight florist']
LEAD = ['拉開緞帶，等花開。可以留一朵做成書籤，也可以整束送給想念的人。','リボンをほどいて、花がひらくのを待つ。ひとつはしおりに、花束はあの人に。','Untie the ribbon and let the petals open. Keep a flower in your book or send the whole bunch to someone you miss.']
CANVAS = ['掛著一彎月亮與星星的深藍色花束販賣機','三日月と星が光る紺色の花束自販機','A midnight blue flower vending machine with a glowing moon and star']
HOW_H = ['怎麼線上送花', '花束の贈り方', 'How to send virtual flowers']
HOW = [
    ('えらぶ',['選花束','花を選ぶ','Choose flowers'],['從六束花中挑一束。想送陽光的話，試試向日葵。','6種類の中からひとつ。元気を贈るならひまわりを。','Choose a bouquet. For a little sunshine, try the sunflowers.']),
    ('お金',['投幣','小銭を入れる','Insert coins'],['用托盤上的遊戲零錢，按下亮起的按鈕。','トレーの小銭を入れ、光ったボタンを押します。','Use your game coins and press the glowing button.']),
    ('おくる',['送出連結','リンクで贈る','Share the link'],['拿起花束，按「送花」，寫下想說的話，把連結傳給朋友。','花束を取り出し「花を贈る」を押して、ひとこと書いてリンクを送ります。','Take the bouquet, choose Send flowers, add a note and share the link.']),
    ('ひらく',['等花開','花を咲かせる','Watch it bloom'],['收到花的人可以自己解開緞帶，再點一下讓花開。','届いた花束のリボンをほどき、もう一度タップすると花が咲きます。','Your friend gets to undo the bow. Another tap opens the petals.']),
]
TIPS = [
    ['<b>找月亮。</b>星星會在招牌上轉圈圈。','<b>三日月を探して。</b>看板の上で星が回っています。','<b>Look for the moon.</b> A star turns over the shop sign.'],
    ['<b>開花後左右拖曳，</b>可以從側面看花瓣。','<b>咲いたら左右にドラッグ。</b>花びらの重なりが見えます。','<b>Drag the bouquet sideways</b> to see the layers of petals.'],
    ['<b>壓一朵當書籤。</b>點「拍張照」就能存成圖片。','<b>一輪をしおりに。</b>写真に撮って保存できます。','<b>Press a flower.</b> Use the photo button to save a picture of the bookmark.'],
]
MENU_H = ['六束花，六句話','6つの花束とことば','Six bouquets at the night florist']
MENU_P = ['每一束花開的時候，都有一句話。','花が開くと、それぞれのひとことが読めます。','Each bouquet comes with a line to read when the flowers open.']
def SHELVES(D):
    return [(['今天的花','今日の花','Today’s flowers'],['末班車票包著玫瑰，小雛菊提著藤籃，波斯菊躲進航空信封。','終電の切符を添えたバラ、かごいっぱいのデイジー、航空便で届くコスモス。','A last-train ticket tucked into roses, a wicker basket of daisies and cosmos blooms by air mail.'],D)]
TOWN_H = ['在哪裡收到花','花束を受け取る場所','Where to receive the bouquet']
TOWN_P = ['送花的連結也記得你在哪條街，朋友打開就到了。','花束のリンクには町も入っています。友だちも同じ町に着きます。','Your link remembers the street. Your friend arrives in the same place.']
FACT_H = ['花店的包裝服務','花屋のサービス','At the flower counter']
FACTS = [
    (['1–5 朵','1〜5本','1–5'],['每款花材不同','花の数もいろいろ','Stems per arrangement'],['向日葵一朵就能撐起小水壺，雛菊卻要五朵才肯出門。','水差しにひまわりが1本。デイジーは5本そろってかごの中。','One sunflower fills a whole pitcher. The daisies insist on travelling in a group of five.'],None,None),
    (['80 字','80文字','80'],['留言上限','メッセージの長さ','Characters for a note'],['不寫也可以。花不會逼你說話。','書かなくても大丈夫。花は何も聞きません。','You can leave it blank. The flowers won’t ask.'],None,None),
    (['¥0','0円','Free'],['運費','送料','Delivery'],['連結會把花送到對方的瀏覽器。','リンクを開くと、ブラウザの中に届きます。','The link delivers the flowers straight to their browser.'],None,None),
]
FAQ = [
    (['線上送花需要付費嗎？','お花を贈るのは有料ですか？','Does it cost money to send flowers?'],['不用。這是免費的虛擬花束，沒有實體配送，不需要填地址。','無料です。ゲームの中の花束なので、住所もいりません。','No. This is a virtual bouquet. There is no physical delivery or address form.']),
    (['誰看得到我的留言？','メッセージを読めるのは誰ですか？','Who can see my note?'],['留言在連結裡，拿到連結的人都看得到。請別寫私密資料。','リンクを持っている人なら誰でも読めます。個人情報は書かないでください。','Anyone with the link can read the message. Keep private details out of it.']),
    (['書籤會自動存下來嗎？','しおりは自動保存されますか？','Does my bookmark save automatically?'],['花冊只會記得開過哪些花。想留住書籤，做完後點「拍張照」。','手帳に残るのは咲いた花の記録です。しおりは写真に撮って保存してください。','Your album remembers the flowers you opened. Use the photo button to save a picture of your bookmark.']),
]
