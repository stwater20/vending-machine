// What the noodle machine cooks. Recipes only; the bowls are built in m-udon.js.
export const ITEMS = [
  { id: 'u-tempura', price: 350, vol: '320g', men: 'udon', soup: '#a8662a', bowl: 'wave', col: '#1f4f8f', bg: '#f6b53a', top: ['tempura', 'kamaboko', 'negi'],
    zh: ['泡軟才好吃', '炸蔬菜烏龍麵', '脆的那一半先吃，泡軟的那一半留到最後。'], ja: ['ひたひた天ぷら', '天ぷらうどん', 'サクサクは先に、ひたひたは最後に。'], en: ['Soggy on Purpose', 'Tempura udon', 'Eat the crisp half first. Save the soaked half for last.'] },
  { id: 'u-kitsune', price: 350, vol: '310g', men: 'udon', soup: '#c08a44', bowl: 'red', col: '#b8371f', bg: '#ef7d32', top: ['age', 'naruto', 'negi'],
    zh: ['狐狸的最愛', '豆皮烏龍麵', '豆皮一咬，甜的湯汁先跑出來。'], ja: ['きつねの好物', 'きつねうどん', 'おあげを噛むと、甘いつゆが先に来ます。'], en: ['The Fox’s Favourite', 'Fried tofu udon', 'Bite the tofu and the sweet broth gets there first.'] },
  { id: 'u-tsukimi', price: 320, vol: '300g', men: 'soba', soup: '#5e3216', bowl: 'night', col: '#2b3158', bg: '#f0c64a', top: ['egg', 'nori', 'negi'],
    zh: ['蛋黃月亮', '月見蕎麥麵', '什麼時候戳破月亮，看你。'], ja: ['黄身が満月', '月見そば', 'いつ月をくずすかは、おまかせ。'], en: ['Full Moon Yolk', 'Soba with raw egg', 'When to break the moon is your call.'] },
  { id: 'u-niku', price: 400, vol: '330g', men: 'udon', soup: '#8a4c1e', bowl: 'wave', col: '#6b2f1a', bg: '#e2542b', top: ['beef', 'onion', 'negi'],
    zh: ['凌晨兩點的牛肉', '牛肉烏龍麵', '國道旁邊，凌晨兩點，最好吃。'], ja: ['深夜二時の肉', '肉うどん', '国道沿い、午前二時がいちばんうまい。'], en: ['Two A.M. Beef', 'Beef udon', 'Best eaten beside a highway at two in the morning.'] },
  { id: 'u-ramen', price: 380, vol: '330g', men: 'ramen', soup: '#7a3f14', bowl: 'raimon', col: '#c5301c', bg: '#f3d9a4', top: ['pork', 'menma', 'naruto', 'nori', 'negi'],
    zh: ['昭和醬油拉麵', '醬油拉麵', '叉燒很薄，回憶很厚。'], ja: ['昭和のしょうゆ味', 'しょうゆラーメン', 'チャーシューは薄め、思い出は厚め。'], en: ['Like the Old Days', 'Soy sauce ramen', 'Thin pork, thick nostalgia.'] },
  { id: 'u-nazo', price: 300, vol: '？', special: 1, men: 'udon', soup: '#a8662a', bowl: 'yellow', col: '#a87400', bg: '#ffd22e', top: ['lid'],
    zh: ['謎之一碗', '內容不明', '蒸氣太大，看不清楚。'], ja: ['なぞの一杯', '中身は不明', '湯気で見えません。'], en: ['Mystery Bowl', 'Who knows', 'Can’t tell through all the steam.'] },
  // ── not on the panel
  { id: 'u-miso', price: 380, vol: '340g', secret: 1, place: 'snow', men: 'ramen', soup: '#c98a3c', bowl: 'raimon', col: '#c98a12', bg: '#dfe9f8', top: ['corn', 'butter', 'pork', 'negi'],
    zh: ['小樽味噌奶油玉米', '味噌拉麵', '奶油融化之前，先拍照。'], ja: ['小樽みそバターコーン', 'みそラーメン', 'バターがとけきる前に、写真を。'], en: ['Otaru Miso Butter Corn', 'Miso ramen', 'Take the photo before the butter goes.'] },
  { id: 'u-beni', price: 350, vol: '320g', secret: 1, place: 'rain', men: 'udon', soup: '#d68a62', bowl: 'red', col: '#d8304c', bg: '#ffd5da', top: ['beni', 'negi'],
    zh: ['大阪紅薑炸物', '紅薑天婦羅烏龍麵', '湯會變成粉紅色，那才是對的。'], ja: ['浪速の紅しょうが天', '紅しょうが天うどん', 'つゆがピンクになります。それで正解や。'], en: ['Osaka Red Ginger', 'Red ginger tempura udon', 'Yes, the broth turns pink. That means it’s working.'] },
  { id: 'u-akaushi', price: 400, vol: '330g', secret: 1, place: 'rice', men: 'udon', soup: '#9a5a26', bowl: 'wave', col: '#3f7a34', bg: '#e3f0c4', top: ['beef', 'takana', 'negi'],
    zh: ['阿蘇紅牛配高菜', '紅牛高菜烏龍麵', '高菜有點辣，慢慢來。'], ja: ['阿蘇のあか牛と高菜', 'あか牛高菜うどん', '高菜はちょっと辛い。あわてずに。'], en: ['Aso Red Beef', 'Beef and pickled greens udon', 'The greens have a kick. Take your time.'] },
  { id: 'u-lemon', price: 380, vol: '320g', secret: 1, place: 'sea', men: 'ramen', soup: '#e2c264', bowl: 'wave', col: '#c09a00', bg: '#fff6c4', top: ['lemon', 'nori', 'negi'],
    zh: ['瀨戶內檸檬拉麵', '檸檬鹽味拉麵', '檸檬泡太久會苦，別只顧著看。'], ja: ['瀬戸内レモンラーメン', '塩レモンラーメン', 'レモンは長く入れると苦くなる。見とれないこと。'], en: ['Setouchi Lemon Ramen', 'Salt and lemon ramen', 'Leave the lemon in too long and it turns bitter. Stop staring.'] },
  { id: 'u-nobi', price: 350, vol: '680g', secret: 1, men: 'fat', soup: '#a8662a', bowl: 'red', col: '#7d6a55', bg: '#efe6d8', top: ['naruto', 'negi'],
    zh: ['放太久的那碗', '泡爛的烏龍麵', '你剛剛去回訊息了，對吧？'], ja: ['のびたうどん', 'のびきったうどん', 'いま、返信してましたね？'], en: ['The Forgotten Bowl', 'Overcooked udon', 'You went to answer a message, didn’t you?'] },
  { id: 'u-hoshi', price: 380, vol: '300g', secret: 1, men: 'star', soup: '#17245c', bowl: 'night', col: '#3a4ab0', bg: '#cfd6ff', top: ['stars', 'moon'],
    zh: ['流星蕎麥麵', '夜空湯頭', '撈到星星，請小聲許願。'], ja: ['流れ星そば', '夜空のつゆ', '星をすくったら、小声で願いごとを。'], en: ['Shooting Star Soba', 'Night sky broth', 'If you scoop up a star, wish quietly.'] },
  { id: 'u-kin', price: 1000, vol: '320g', secret: 1, men: 'udon', soup: '#d99a2a', bowl: 'gold', col: '#a87400', bg: '#fbe9a8', top: ['goldten', 'negi'],
    zh: ['黃金天婦羅', '中獎限定', '碗也是金的。碗要還。'], ja: ['金の天ぷらうどん', '当たりのごほうび', 'どんぶりも金。どんぶりは返却です。'], en: ['Golden Tempura', 'Winners only', 'The bowl is gold too. We’d like the bowl back.'] },
];
export const SHELF = ITEMS.filter((d) => !d.secret);
export const byId = Object.fromEntries(ITEMS.map((d) => [d.id, d]));
