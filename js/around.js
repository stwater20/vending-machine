// Things on the street that answer when you touch them. The scenery puts them in place (places.js); here is what they are called.
import { L } from './i18n.js';
const N = {
  snowman: { zh: ['站夜班的雪人', '水桶戴得很正，態度很好，時薪是一條圍巾。'], ja: ['夜勤の雪だるま', 'バケツはまっすぐ、勤務態度は良好。時給はマフラー1本。'], en: ['Snowman, night shift', 'Bucket on straight, good attitude. Paid one scarf.'] },
  floats: { zh: ['玻璃浮球', '以前拿來撐漁網，現在負責叮叮噹噹。'], ja: ['ガラスの浮き玉', '昔は漁の網を浮かせていました。いまは鳴る係です。'], en: ['Glass floats', 'They used to hold up fishing nets. Now they just ring.'] },
  glass: { zh: ['還亮著的玻璃店', '老闆說再吹一個就關門，這句話他八點就說過了。'], ja: ['まだ明るい硝子店', 'あと1個吹いたら閉める、と8時から言っています。'], en: ['Glass shop, still lit', 'One more piece and he’s closing. He said that at eight.'] },
  cat: { zh: ['躲雨的貓', '看了你一眼，決定不搬家。'], ja: ['雨やどりの猫', 'ちらっと見て、動かないことに決めたようです。'], en: ['Cat out of the rain', 'It looked at you and decided to stay put.'] },
  lantern: { zh: ['串炸店的燈籠', '推一下會晃，醬汁還是只能沾一次。'], ja: ['串かつ屋の提灯', '押すとゆれます。ソースの二度づけは禁止のまま。'], en: ['Skewer shop lantern', 'It swings if you push it. Still no double-dipping.'] },
  poster: { zh: ['尋貓啟事', '小黑，三歲，給魚就會來。牠好像就在旁邊。'], ja: ['迷い猫のはり紙', 'クロ、3才、お魚で来ます。すぐそこにいる気がします。'], en: ['Missing cat poster', 'Kuro, aged 3, comes for fish. Wait, isn’t that him?'] },
  hat: { zh: ['有人忘了的草帽', '風想把它帶走，它自己又回來了。'], ja: ['だれかの麦わら帽子', '風にさそわれて、すぐ戻ってきました。'], en: ['Somebody’s straw hat', 'The wind made an offer. It came back anyway.'] },
  flowers: { zh: ['向日葵', '本來該看太陽，結果全都在看販賣機。'], ja: ['ひまわり', '太陽を見るはずが、みんな自販機を見ています。'], en: ['Sunflowers', 'Supposed to follow the sun. They picked the vending machine.'] },
  scarecrow: { zh: ['認真的稻草人', '轉了一圈，確認後面也沒有烏鴉。'], ja: ['まじめなかかし', 'ひと回りして、うしろのカラスも確認しました。'], en: ['A serious scarecrow', 'One full turn, to check there are no crows behind him.'] },
  suitcase: { zh: ['沒人領的行李箱', '搖起來有聲音，聽起來像是空罐。'], ja: ['だれかの旅行かばん', 'ゆらすと音がします。空き缶みたいな音です。'], en: ['Unclaimed suitcase', 'It rattles. Sounds like empty cans.'] },
  station: { zh: ['汐待站的站牌', '抖了一下。電車在很遠的地方，還不急。'], ja: ['しおまち駅の駅名標', 'ぶるっとしました。電車はまだずっと向こうです。'], en: ['Shiomachi station sign', 'It trembled. The train is still a long way off.'] },
  gulls: { zh: ['回家路上的海鷗', '叫了一聲，算是打過招呼了。'], ja: ['帰り道のカモメ', 'ひと声鳴いて、あいさつはおしまい。'], en: ['Gulls going home', 'One squawk. That counts as hello.'] },
  scooter: { zh: ['停在轉角的機車', '叭了兩聲，隔壁阿伯探頭出來看。'], ja: ['角に停めたスクーター', '2回鳴らしたら、となりのおじさんが顔を出しました。'], en: ['Scooter on the corner', 'Two honks. The man next door leaned out to look.'] },
  stools: { zh: ['疊起來的紅椅子', '晃得很厲害，但從來沒倒過。'], ja: ['重ねた赤い椅子', 'かなりゆれますが、倒れたことはありません。'], en: ['Stack of red stools', 'Very wobbly. Has never once fallen over.'] },
  lamps: { zh: ['平安燈籠', '一整排一起晃，廟那邊跟著熱鬧起來。'], ja: ['平安の提灯', '1列そろってゆれると、廟のほうもにぎやかに。'], en: ['Lanterns for peace', 'The whole row swings, and the temple joins in.'] },
};
export const nameAt = (id) => N[id][L][0], lineAt = (id) => N[id][L][1];
/** Pocket money for noticing: each thing once, and more for the whole street. */
export const FOUND = 100, ALL = 500;
