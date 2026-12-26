// What is in the capsules. Six series of four, a few that only turn up in one town, and two nobody admits to.
export const SERIES = [
  { id: 's-machi', price: 300, col: '#d8392b', bg: '#ffe1d6', zh: ['街角碎片', '街角小物', '每天經過，從來沒有好好看過。'], ja: ['まちのかけら', '街角ミニチュア', '毎日通るのに、ちゃんと見たことがない。'], en: ['Bits of Town', 'Street miniatures', 'You pass them every day and never really look.'] },
  { id: 's-jihan', price: 400, col: '#1f78c8', bg: '#d6ebff', zh: ['迷你販賣機', '機器模型', '這個街角的機器，縮小給你。'], ja: ['ちいさい自販機', '自販機ミニチュア', 'このかどの自販機を、てのひらに。'], en: ['Tiny Vending Machines', 'Machine miniatures', 'The machines on this corner, pocket size.'] },
  { id: 's-yuki', price: 300, col: '#3f9fc4', bg: '#dff4fb', zh: ['雪人的一年', '四季雪人', '他一年只上班三個月。'], ja: ['雪だるまの一年', '四季フィギュア', '働くのは、一年のうち三か月。'], en: ['A Snowman’s Year', 'Four seasons', 'He only works three months a year.'] },
  { id: 's-neko', price: 300, col: '#e88a1c', bg: '#ffedc9', zh: ['機器底下的貓', '貓', '眼睛的主人，終於現身。'], ja: ['自販機の下のねこ', 'ねこ', 'あの目の持ち主、ついに登場。'], en: ['Cats from Under the Machine', 'Cats', 'The owners of those eyes, revealed at last.'] },
  { id: 's-eki', price: 400, col: '#2f8a55', bg: '#dcf2df', zh: ['月台上', '車站小物', '請站在黃線後面轉。'], ja: ['駅のホームで', '駅ミニチュア', '黄色い線の内側で、お回しください。'], en: ['On the Platform', 'Station miniatures', 'Please turn the knob from behind the yellow line.'] },
  { id: 's-gohan', price: 300, col: '#8a4fb0', bg: '#f0e0fa', zh: ['小小的飯', '食物模型', '看了會餓，不能吃。'], ja: ['ちいさいごはん', '食品サンプル', 'おなかはすくけど、食べられません。'], en: ['Tiny Meals', 'Fake food', 'Makes you hungry. Not edible.'] },
];
const T = [
  ['g-post', 0, ['圓筒郵筒', '信投進去會去哪裡，它從來沒說過。'], ['丸いポスト', '手紙の行き先は、教えてくれません。'], ['Round Postbox', 'It has never once said where the letters go.']],
  ['g-pole', 0, ['電線桿', '抬頭看，到處都是它。'], ['電柱', '見上げると、だいたいいる。'], ['Utility Pole', 'Look up. It’s always there.']],
  ['g-truck', 0, ['載高麗菜的小貨車', '沒有它，就沒有高麗菜絲。'], ['キャベツの軽トラ', 'とんかつ屋さんの命綱。'], ['Kei Truck with Cabbages', 'Every tonkatsu shop depends on it.']],
  ['g-phone', 0, ['綠色公共電話', '還打得通。問題是你記得誰的號碼。'], ['みどりの公衆電話', 'つながります。番号を覚えていれば。'], ['Green Payphone', 'It still works. Do you still know a number by heart?']],
  ['g-mdrink', 1, ['迷你飲料機', '裡面一共 24 罐，有數過。'], ['ちいさい飲みもの自販機', '缶は24本。数えました。'], ['Tiny Drink Machine', '24 cans inside. We counted.']],
  ['g-mice', 1, ['迷你冰淇淋機', '屋頂融化是設計，不是故障。'], ['ちいさいアイス自販機', '屋根はとけていますが、故障ではありません。'], ['Tiny Ice Cream Machine', 'The roof is melting on purpose.']],
  ['g-mudon', 1, ['迷你烏龍麵機', '碗很小，一根麵剛好。'], ['ちいさいうどん自販機', 'どんぶりには、うどんが1本入ります。'], ['Tiny Noodle Machine', 'Each bowl holds exactly one noodle.']],
  ['g-mgacha', 1, ['迷你扭蛋機', '從扭蛋機轉出扭蛋機。裡面說不定還有。'], ['ちいさいガチャ', 'ガチャからガチャ。中にも、まだあるかも。'], ['Tiny Gacha', 'A gacha from a gacha. There may be another one inside.']],
  ['g-haru', 2, ['春天的雪人', '瘦了一點，但是看到櫻花了。'], ['春の雪だるま', '少しやせたけど、桜は見た。'], ['Snowman in Spring', 'Lost some weight. Saw the blossoms.']],
  ['g-natsu', 2, ['夏天的雪人', '他在。你看那頂帽子。'], ['夏の雪だるま', 'います。帽子のところに。'], ['Snowman in Summer', 'He’s here. That’s his hat.']],
  ['g-aki', 2, ['秋天的雪人', '以為滿月是他的親戚。'], ['秋の雪だるま', '満月を、親戚だと思っている。'], ['Snowman in Autumn', 'Thinks the full moon is a relative.']],
  ['g-fuyu', 2, ['冬天的雪人', '本季主角，合照請排隊。'], ['冬の雪だるま', 'いよいよ本番。写真は順番に。'], ['Snowman in Winter', 'Peak season. Please queue for photos.']],
  ['g-loaf', 3, ['把手收好的貓', '今天沒有要去哪裡。'], ['香箱ねこ', 'どこにも行く予定はない。'], ['Loaf Cat', 'Has no plans to go anywhere.']],
  ['g-nobi', 3, ['伸懶腰的貓', '今天的工作結束了。'], ['のびねこ', '本日の業務は終了しました。'], ['Stretching Cat', 'That’s work done for today.']],
  ['g-coin', 3, ['撿到一百圓的貓', '原來零錢都是牠拿走的。'], ['100円ひろったねこ', '小銭がなくなる理由。'], ['Cat with ¥100', 'So that’s where your change goes.']],
  ['g-maru', 3, ['捲成一圈的貓', '頭在哪裡，請自己找。'], ['まるまりねこ', 'どこが頭かは、探してください。'], ['Rolled-Up Cat', 'The head is in there somewhere.']],
  ['g-densha', 4, ['一節車廂的電車', '一小時一班，錯過就散步。'], ['一両電車', '1時間に1本。逃したら、歩く。'], ['One-Car Train', 'One an hour. Miss it and you walk.']],
  ['g-bento', 4, ['鐵路便當', '車還沒開就先打開，是一種禮儀。'], ['駅弁', '発車前にあけるのが礼儀。'], ['Station Bento', 'It’s only polite to open it before the train leaves.']],
  ['g-ekimei', 4, ['站名牌', '下一站：回家。'], ['駅名標', 'つぎは、おうち。'], ['Station Sign', 'Next stop: home.']],
  ['g-kaisatsu', 4, ['驗票口', '關起來的那一下，全站都在看你。'], ['改札', 'とじた瞬間、みんなが見る。'], ['Ticket Gate', 'When it shuts, the whole station looks at you.']],
  ['g-medama', 5, ['荷包蛋', '醬油還是醬汁，要開家庭會議。'], ['目玉焼き', 'しょうゆかソースか。家族会議です。'], ['Fried Egg', 'Soy sauce or brown sauce? Families have split over less.']],
  ['g-onigiri', 5, ['飯糰', '包什麼料，咬了才知道。這個請不要咬。'], ['おにぎり', '具は食べてのお楽しみ。でも、これは食べないで。'], ['Rice Ball', 'You only learn the filling by biting it. Please don’t bite it.']],
  ['g-taiyaki', 5, ['鯛魚燒', '從頭吃還是從尾巴吃，先想清楚。'], ['たい焼き', '頭からか、しっぽからか。'], ['Taiyaki', 'Head first or tail first? Decide before you start.']],
  ['g-float', 5, ['哈密瓜冰淇淋蘇打', '那顆櫻桃，要留到什麼時候？'], ['クリームソーダ', 'さくらんぼ、いつ食べる派ですか。'], ['Melon Cream Soda', 'When do you eat the cherry?']],
];
const X = [
  ['g-gasto', 'snow', ['小樽煤氣燈', '運河邊有 63 盞，這是第 64 盞。'], ['小樽のガス灯', '運河に63基。これは64基め。'], ['Otaru Gas Lamp', 'There are 63 along the canal. This is the 64th.']],
  ['g-tako', 'rain', ['章魚老闆', '他賣章魚燒。不要想太多。'], ['たこの大将', 'たこ焼き屋です。深く考えないこと。'], ['Chef Octopus', 'He runs a takoyaki stand. Don’t think about it.']],
  ['g-kakashi', 'rice', ['稻田的稻草人', '上班風景很好，麻雀都是朋友。'], ['田んぼのかかし', '職場の景色は最高。すずめは友だち。'], ['Rice Field Scarecrow', 'Great view from work. The sparrows are his friends.']],
  ['g-fune', 'sea', ['運橘子的渡輪', '船上的橘子比乘客多。'], ['みかんの渡し船', 'お客さんより、みかんが多い。'], ['Mandarin Ferry', 'More mandarins than passengers.']],
  ['g-air', '', ['空氣', '真的什麼都沒有。恭喜，很難轉到。'], ['空気', 'ほんとうに、からっぽ。なかなか出ません。'], ['Air', 'Truly empty. Congratulations, that’s a rare one.']],
  ['g-kin', '', ['金色招財貓', '右手招財，左手招客人。'], ['金の招き猫', '右手はお金、左手はお客さん。'], ['Golden Lucky Cat', 'Right paw for money, left paw for customers.']],
];
const HID = [['隱藏款', 'シークレット', 'Secret'], ['地方限定', 'ご当地シークレット', 'Only in this town']];
export const ITEMS = [
  ...T.map(([id, n, zh, ja, en]) => { const q = SERIES[n]; return { id, set: q.id, price: q.price, col: q.col, bg: q.bg, zh: [zh[0], q.zh[0], zh[1]], ja: [ja[0], q.ja[0], ja[1]], en: [en[0], q.en[0], en[1]] }; }),
  ...X.map(([id, place, zh, ja, en]) => { const h = HID[place ? 1 : 0]; return { id, price: 400, secret: 1, place: place || undefined, col: '#a87400', bg: '#fbe9a8', zh: [zh[0], h[0], zh[1]], ja: [ja[0], h[1], ja[1]], en: [en[0], h[2], en[1]] }; }),
];
export const byId = Object.fromEntries(ITEMS.map((d) => [d.id, d]));
