// Things on the street that answer when you touch them. The scenery puts them in place (places.js); here is what they are called.
import { L } from './i18n.js';
// Count finds without loading the 3D scenes.
const streets = {
  snow: {
    glass: { zh: ['還亮著的玻璃店', '老闆說再吹一個就關門，這句話他八點就說過了。'], ja: ['まだ明るい硝子店', 'あと1個吹いたら閉める、と8時から言っています。'], en: ['Glass shop, still lit', 'One more piece and he’s closing. He said that at eight.'] },
    floats: { zh: ['玻璃浮球', '以前拿來撐漁網，現在負責叮叮噹噹。'], ja: ['ガラスの浮き玉', '昔は漁の網を浮かせていました。いまは鳴る係です。'], en: ['Glass floats', 'They used to hold up fishing nets. Now they just ring.'] },
    snowman: { zh: ['站夜班的雪人', '水桶戴得很正，態度很好，時薪是一條圍巾。'], ja: ['夜勤の雪だるま', 'バケツはまっすぐ、勤務態度は良好。時給はマフラー1本。'], en: ['Snowman, night shift', 'Bucket on straight, good attitude. Paid one scarf.'] },
  },
  rain: {
    poster: { zh: ['尋貓啟事', '小黑，三歲，給魚就會來。牠好像就在旁邊。'], ja: ['迷い猫のはり紙', 'クロ、3才、お魚で来ます。すぐそこにいる気がします。'], en: ['Missing cat poster', 'Kuro, aged 3, comes for fish. Wait, isn’t that him?'] },
    lantern: { zh: ['串炸店的燈籠', '推一下會晃，醬汁還是只能沾一次。'], ja: ['串かつ屋の提灯', '押すとゆれます。ソースの二度づけは禁止のまま。'], en: ['Skewer shop lantern', 'It swings if you push it. Still no double-dipping.'] },
    cat: { zh: ['躲雨的貓', '看了你一眼，決定不搬家。'], ja: ['雨やどりの猫', 'ちらっと見て、動かないことに決めたようです。'], en: ['Cat out of the rain', 'It looked at you and decided to stay put.'] },
  },
  rice: {
    scarecrow: { zh: ['認真的稻草人', '轉了一圈，確認後面也沒有烏鴉。'], ja: ['まじめなかかし', 'ひと回りして、うしろのカラスも確認しました。'], en: ['A serious scarecrow', 'One full turn, to check there are no crows behind him.'] },
    flowers: { zh: ['向日葵', '本來該看太陽，結果全都在看販賣機。'], ja: ['ひまわり', '太陽を見るはずが、みんな自販機を見ています。'], en: ['Sunflowers', 'Supposed to follow the sun. They picked the vending machine.'] },
    hat: { zh: ['有人忘了的草帽', '風想把它帶走，它自己又回來了。'], ja: ['だれかの麦わら帽子', '風にさそわれて、すぐ戻ってきました。'], en: ['Somebody’s straw hat', 'The wind made an offer. It came back anyway.'] },
  },
  sea: {
    station: { zh: ['汐待站的站牌', '抖了一下。電車在很遠的地方，還不急。'], ja: ['しおまち駅の駅名標', 'ぶるっとしました。電車はまだずっと向こうです。'], en: ['Shiomachi station sign', 'It trembled. The train is still a long way off.'] },
    gulls: { zh: ['回家路上的海鷗', '叫了一聲，算是打過招呼了。'], ja: ['帰り道のカモメ', 'ひと声鳴いて、あいさつはおしまい。'], en: ['Gulls going home', 'One squawk. That counts as hello.'] },
    suitcase: { zh: ['沒人領的行李箱', '搖起來有聲音，聽起來像是空罐。'], ja: ['だれかの旅行かばん', 'ゆらすと音がします。空き缶みたいな音です。'], en: ['Unclaimed suitcase', 'It rattles. Sounds like empty cans.'] },
  },
  temple: {
    lamps: { zh: ['平安燈籠', '一整排一起晃，廟那邊跟著熱鬧起來。'], ja: ['平安の提灯', '1列そろってゆれると、廟のほうもにぎやかに。'], en: ['Lanterns for peace', 'The whole row swings, and the temple joins in.'] },
    scooter: { zh: ['停在轉角的機車', '叭了兩聲，隔壁阿伯探頭出來看。'], ja: ['角に停めたスクーター', '2回鳴らしたら、となりのおじさんが顔を出しました。'], en: ['Scooter on the corner', 'Two honks. The man next door leaned out to look.'] },
    stools: { zh: ['疊起來的紅椅子', '晃得很厲害，但從來沒倒過。'], ja: ['重ねた赤い椅子', 'かなりゆれますが、倒れたことはありません。'], en: ['Stack of red stools', 'Very wobbly. Has never once fallen over.'] },
  },
  parking: {
    hundred: { zh: ['百圓小販賣機', '罐子彈出來又跳回去了。它想再冰一下。'], ja: ['100円自販機', '缶が飛び出して、戻っていった。もう少し冷えたいらしい。'], en: ['The ¥100 machine', 'The can jumped out, then back in. It wanted a few more minutes in the fridge.'] },
    parking: { zh: ['停車場的空位燈', '你才站進來，停車場就滿了。'], ja: ['駐車場の空車表示', '足を踏み入れたとたん、満車になった。'], en: ['Vacancy sign', 'One step into the lot and it’s full. Apparently you count as a car.'] },
    meter: { zh: ['自動精算機', '收據上寫著「發呆 20 分鐘」。'], ja: ['精算機', '領収書のただし書きは「ぼんやり代 20分」。'], en: ['Parking meter', 'It printed you a receipt for twenty minutes of daydreaming.'] },
  },
  sapporo: {
    clockTower: { zh: ['電視塔的鐘', '凌晨二十五點六十一分，末班車應該還沒走吧。'], ja: ['テレビ塔の時計', '25時61分。まだ終電、間に合うかな。'], en: ['Tower clock', 'It’s 25:61. Think we can still catch the last train?'] },
    fairyLights: { zh: ['冬夜的燈樹', '亮一下，再亮一下。原來是樹在打嗝。'], ja: ['冬のイルミネーション', 'ぴかっ、ぴかっ。木のしゃっくりです。'], en: ['Winter lights', 'The lights keep flickering. The tree has hiccups.'] },
    enaga: { zh: ['長椅上的銀喉長尾山雀', '這團雪會跳，還自備圍巾。'], ja: ['ベンチのシマエナガ', '跳ねる雪玉。マフラーは自前です。'], en: ['Long-tailed tit', 'This snowball can jump. It even brought its own scarf.'] },
  },
  kyoto: {
    noren: { zh: ['茶屋的暖簾', '還沒掀起來就先聞到焙茶香。'], ja: ['茶屋ののれん', 'くぐる前から、ほうじ茶のいい香り。'], en: ['Tea house curtain', 'You catch the scent of roasted tea before you even lift the cloth.'] },
    furin: { zh: ['金魚風鈴', '金魚游了半天，還在同一片屋簷下。'], ja: ['金魚の風鈴', 'どれだけ泳いでも、同じ軒先。'], en: ['Goldfish wind chime', 'A whole day of swimming and still under the same eaves.'] },
    wagasa: { zh: ['朱紅和傘', '傘轉了一圈，把月光甩到隔壁去了。'], ja: ['朱色の和傘', 'くるりと回したら、月明かりがお隣へ飛んでいった。'], en: ['Vermilion parasol', 'One spin sent the moonlight flying next door.'] },
  },
  okinawa: {
    shisa: { zh: ['風獅爺的哈欠', '嘴張這麼大，以為要吼了。結果是午睡時間。'], ja: ['シーサーのあくび', 'ほえるかと思ったら、大あくび。お昼寝の時間です。'], en: ['Yawning shisa', 'You brace for a roar. All you get is a very wide yawn.'] },
    hibiscus: { zh: ['朱槿花叢', '沒有零錢掉出來，只有花粉。哈啾！'], ja: ['ハイビスカス', '落ちてきたのは小銭じゃなくて花粉。ハクション！'], en: ['Hibiscus', 'You shake out some pollen. Achoo! Still no loose change.'] },
    islandBoat: { zh: ['海上的白帆', '船長向你鳴笛，問你要不要幫忙送冰。'], ja: ['白い帆', '船長の汽笛だ。氷の配達、手伝ってくれる？'], en: ['A white sail', 'A toot from the skipper. Can you help with the ice delivery?'] },
  },
  fuji: {
    maple: { zh: ['紅葉雨', '伸手想接一片，結果口袋裡多了五片。'], ja: ['もみじの雨', '一枚つかむつもりが、ポケットに五枚入っていた。'], en: ['A shower of maple leaves', 'You reached for one leaf. Five more landed in your pocket.'] },
    lookout: { zh: ['湖畔望遠鏡', '望遠鏡自己轉向富士山，拍照比我還熟練。'], ja: ['湖畔の望遠鏡', '自分で富士山を見つけた。撮影は任せてよさそう。'], en: ['Lakeside telescope', 'It found Mount Fuji all by itself. Maybe it can take my photo too.'] },
    swan: { zh: ['天鵝腳踏船', '一聽到要踩踏板，船長就假裝自己是真天鵝。'], ja: ['スワンボート', 'ペダルをこぐ番になったら、船長は本物の白鳥のふり。'], en: ['Swan pedal boat', 'The skipper pretends to be a real swan when it’s time to pedal.'] },
  },
  nara: {
    bowDeer: { zh: ['很有禮貌的小鹿', '你也鞠了一躬。現在誰先抬頭？'], ja: ['おじぎする鹿', 'こちらもぺこり。さて、どっちが先に顔を上げる？'], en: ['A very polite deer', 'You bow back. Now who looks up first?'] },
    sakura: { zh: ['櫻吹雪', '花瓣落在小鹿耳邊。牠今天打扮過了。'], ja: ['桜吹雪', '耳もとに花びらをひとひら。今日の鹿はおしゃれさん。'], en: ['Cherry blossom shower', 'A petal by one ear. The deer is dressed up for the occasion.'] },
    stoneLamp: { zh: ['石燈籠', '才點一盞，後面整排都跟著醒了。'], ja: ['石灯籠', 'ひとつ灯すと、奥の灯籠まで順番に目を覚ました。'], en: ['Stone lanterns', 'Light one and the whole row wakes up, one by one.'] },
  },
};
const N = Object.assign({}, ...Object.values(streets));
export const TOWN = Object.keys(streets);
export function stampBook(spots) {
  const towns = TOWN.map((town) => {
    const ids = Object.keys(streets[town]), found = ids.filter((id) => spots[id]);
    return { town, found, total: ids.length, done: found.length === ids.length };
  });
  const count = towns.filter((t) => t.done).length;
  return { towns, count, full: count === towns.length };
}
export const nameAt = (id) => N[id][L][0], lineAt = (id) => N[id][L][1];
/** Pocket money for noticing: each thing once, and more for the whole street. */
export const FOUND = 100, ALL = 500;
