"""A coffee shop that never closes."""
SHORT = ['布丁', 'プリン', 'Pudding']
NAME = ['布丁販賣機模擬器', 'プリン自販機シミュレーター', 'Pudding Vending Machine Simulator']
BLURB = ['戳一戳昭和布丁，挖到底找一隻貓。', 'ぷるぷるのプリン。食べ終わると、お皿にねこ。', 'Wobble a custard and find a cat on the saucer.']
H1 = ['布丁<br>販賣機', 'プリンの<br>自販機', 'Pudding Vending Machine']
TITLE = ['布丁販賣機模擬器｜線上玩昭和喫茶店的 3D 布丁遊戲', 'プリン自販機シミュレーター｜純喫茶の無料ブラウザゲーム', 'Pudding Vending Machine Simulator | Free 3D Dessert Game']
DESC = ['想吃昭和喫茶店的焦糖布丁嗎？投進遊戲零錢，挑一盤布丁，戳一下看它晃。拿起湯匙吃三口，盤底有隻貓在等你。六種口味，手機免下載就能玩。', '喫茶店の固めプリンを自販機で。カラメルや抹茶など6種類から選び、つついて揺らして、スプーンで三口。お皿の底にはねこが待っています。スマホでも無料で遊べます。', 'Order one of six Japanese café puddings, give it a wobble and finish it in three spoonfuls. A cat is hiding on the saucer. Play free in your browser.']
KICK = ['純喫茶，布丁還有', '純喫茶、プリンあります', 'The café is still open']
LEAD = ['櫻桃先吃還是最後吃？戳一下，看它晃。吃完再看看盤底。', 'さくらんぼは最初？ それとも最後？ つついて、ゆらして、お皿の底までどうぞ。', 'Cherry first or cherry last? Give the pudding a poke. Someone’s waiting at the bottom of the plate.']
CANVAS = ['屋頂有巨型櫻桃布丁的喫茶店販賣機', '屋根に大きなさくらんぼプリンがのった純喫茶の自販機', 'A Japanese café vending machine topped with a giant cherry custard']
HOW_H = ['布丁販賣機怎麼玩', 'プリン自販機の遊び方', 'How to play the pudding game']
HOW = [
    ('えらぶ', ['挑口味', '味を選ぶ', 'Choose a dessert'], ['想吃苦甜的焦糖，還是插著星星的蘇打土星？點一盤看價錢。', 'ほろ苦いカラメルか、星ののったソーダの土星か。タップすると値段が出ます。', 'Caramel or cream soda with a star on top? Tap a plate to see its price.']),
    ('お金', ['付零錢', 'お金を入れる', 'Pay in coins'], ['零錢放進去，按下亮起來的按鈕。', '小銭を入れたら、光ったボタンを押します。', 'Feed in your game coins and press the glowing button.']),
    ('ぷるぷる', ['先跟甜點打招呼', 'おやつにご挨拶', 'Say hello to dessert'], ['戳一戳昭和布丁、摸摸兔耳朵，或拉響可可火車的汽笛。每盤反應都不同。', '昭和プリンはつついて、うさぎは耳をなでて。チョコ機関車なら汽笛を鳴らそう。', 'Poke the classic, pat the bunny or blow the chocolate train’s whistle. Each plate has its own trick.']),
    ('いただきます', ['挖三口', '三口でどうぞ', 'Three spoonfuls'], ['每次點一下，湯匙就來挖一口。最後一口才知道盤底畫了什麼。', 'タップするたびにひとさじ。最後のひと口で、お皿の絵が見えます。', 'Each tap scoops out a piece. The last one reveals the drawing on the plate.']),
]
TIPS = [
    ['<b>抬頭看。</b>屋頂上那盤也會晃。', '<b>上を見て。</b>屋根の上のプリンも揺れています。', '<b>Look up.</b> Even the pudding on the roof wobbles.'],
    ['<b>吃一口再轉過來。</b>剛剛挖走的那塊留下了切面。', '<b>ひと口食べたら回してみて。</b>切り口まで見えます。', '<b>Turn the plate after a bite.</b> You can see the cut through the caramel.'],
    ['<b>別急著收盤子。</b>盤底的小貓也能一起拍照。', '<b>お皿を返す前に。</b>ねこと一緒に写真が撮れます。', '<b>Before you return the plate,</b> take a picture of the cat.'],
]
MENU_H = ['喫茶店的六款布丁', '純喫茶のプリン全6種', 'Six Japanese café puddings']
MENU_P = ['這間店不賣咖啡，隔壁飲料機有。', 'コーヒーは、おとなりの飲みものの自販機で。', 'For coffee, try the drinks machine next door.']
def SHELVES(D):
    return [(['今日甜點', '本日の甘味', 'Today’s desserts'], ['每一盤都有奶油。', 'どれにもクリームがのります。', 'All served with cream.'], D)]
TOWN_H = ['今天在哪裡吃布丁', '今日のおやつはどこで？', 'Where to have dessert']
TOWN_P = ['小樽的雪還在下。盤子裡那一小座山，倒是快吃完了。', '小樽ではまだ雪。お皿の小さな山は、もうすぐなくなります。', 'Still snowing in Otaru. The little mountain on your plate is nearly gone.']
FACT_H = ['喫茶店的小規矩', '喫茶店のおやくそく', 'House rules']
FACTS = [
    (['¥240', '240円', '¥240'], ['最便宜的那一盤', '一番お手ごろ', 'The house classic'], ['焦糖、奶油，加上一顆櫻桃。用的都是遊戲零錢。', 'カラメルとクリームにさくらんぼ。お会計はゲームの小銭で。', 'Caramel, cream and a cherry. Pay with the coins in your game.'], None, None),
    (['3 口', '3口', '3 bites'], ['給湯匙的任務', 'スプーンの仕事', 'One spoon, three trips'], ['盤子可以轉，吃到一半也能拍照。', 'お皿を回して、食べかけの写真もどうぞ。', 'Spin the plate or take a picture halfway through.'], None, None),
    (['1 隻', '1匹', '1 cat'], ['負責洗盤子嗎？', 'お皿洗いの係？', 'Who does the dishes?'], ['牠只負責笑，洗盤子還是得靠機器。', '笑うのが仕事です。お皿は機械が洗います。', 'The cat just smiles. The machine does the washing up.'], None, None),
]
FAQ = [
    (['布丁遊戲免費嗎？','無料で遊べますか？','Is the pudding game free?'],['免費。打開手機或電腦瀏覽器就能玩。','無料です。スマホやパソコンのブラウザで遊べます。','Yes. Play in a phone or desktop browser without installing anything.']),
    (['可以請朋友吃布丁嗎？','友だちにプリンを送れますか？','Can I send a pudding to a friend?'],['可以。拿起盤子後按「請朋友吃」，寫一句話，複製連結給朋友。對方拿到的是完整的一盤。','はい。取り出したら「友だちにおごる」でメッセージを添え、リンクを送ります。相手にはまるごと届きます。','Yes. Choose Treat a friend and share the link. Even if you took a bite, they get a whole pudding.']),
]
