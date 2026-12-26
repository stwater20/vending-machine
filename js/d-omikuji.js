// Fortunes. Four kinds, six ranks each, and two slips that hardly ever come out. [head, first advice, second advice]
export const RANK = {
  dai: { ja: '大吉', zh: '大吉', en: 'Great luck', col: '#c8321e' }, chu: { ja: '中吉', zh: '中吉', en: 'Good luck', col: '#c8321e' }, sho: { ja: '小吉', zh: '小吉', en: 'Small luck', col: '#c8321e' },
  kichi: { ja: '吉', zh: '吉', en: 'Luck', col: '#c8321e' }, sue: { ja: '末吉', zh: '末吉', en: 'Luck, later', col: '#2f5f8a' }, kyo: { ja: '凶', zh: '凶', en: 'Bad luck', col: '#23262b' },
  dd: { ja: '大大吉', zh: '大大吉', en: 'Absurd luck', col: '#b98412' }, nil: { ja: '白紙', zh: '白紙', en: 'Blank', col: '#8a8578' },
};
export const TOPICS = [
  { id: 't-toshi', key: 'toshi', price: 100, col: '#c8321e', mark: '年', zh: ['新年運勢', '今年會怎樣', '這一年大概是這樣。'], ja: ['今年の運', '新年みくじ', 'この一年、だいたいこんな感じ。'], en: ['The Year Ahead', 'New Year fortune', 'Roughly how this year is going to go.'], ask: [['出門', '遺失物'], ['旅行', '失せ物'], ['Travel', 'Lost things']] },
  { id: 't-koi', key: 'koi', price: 100, col: '#d8467a', mark: '恋', zh: ['戀愛運勢', '那個人怎麼想', '他也在看手機，只是沒說。'], ja: ['恋みくじ', '恋愛運', 'あの人も、スマホを見ています。'], en: ['Love', 'Love fortune', 'They’re looking at their phone too.'], ask: [['等的人', '訊息'], ['待ち人', '返信'], ['The one you wait for', 'Messages']] },
  { id: 't-shigoto', key: 'shigoto', price: 100, col: '#2f6f9f', mark: '仕', zh: ['工作運勢', '上班、上學、考試', '神明也在上班，而且全年無休。'], ja: ['仕事みくじ', '仕事・勉強運', '神さまも、年中無休です。'], en: ['Work', 'Work and study fortune', 'The gods work every day of the year too.'], ask: [['會議', '考試'], ['会議', '試験'], ['Meetings', 'Exams']] },
  { id: 't-neko', key: 'neko', price: 100, col: '#d98a1c', mark: '猫', zh: ['貓的運勢', '由貓決定', '貓說的不一定準，但一定有理由。'], ja: ['ねこみくじ', 'ねこが決めた運', '当たるとは言っていません。ねこなので。'], en: ['Cat Fortune', 'Decided by a cat', 'Not always right. Always sure of itself.'], ask: [['午睡', '飯'], ['昼寝', 'ごはん'], ['Naps', 'Meals']] },
];
// rank: zh, ja, en
const A = {
  toshi: {
    dai: [['想到什麼就去做，今年的紅燈都會等你。', '往沒去過的車站走。', '在去年的外套口袋裡。'], ['思い立ったら動くこと。今年の信号は、だいたい青です。', '知らない駅で降りるとよし。', '去年のコートのポケットにあり。'], ['Do it the day you think of it. The lights are mostly green this year.', 'Get off at a station you don’t know.', 'It’s in last winter’s coat pocket.']],
    chu: [['慢一點沒關係，好事都排在後面。', '跟朋友去比較好。', '找過三次的地方，再找一次。'], ['ゆっくりでよし。いいことは、列のうしろにいます。', '友と行くがよし。', '三度探した場所を、もう一度。'], ['Take your time. The good things are further back in the queue.', 'Better with a friend.', 'Look once more where you’ve looked three times.']],
    sho: [['每天有一件小事會很順利。', '近的地方就很好。', '小東西會自己出現。'], ['小さないいことが、毎日ひとつ。', '近場がよし。', '小物なら、そのうち出てくる。'], ['One small thing goes right every day.', 'Somewhere close is fine.', 'Small things turn up by themselves.']],
    kichi: [['跟去年差不多，仔細想想那也不錯。', '記得帶傘。', '其實沒有掉。'], ['去年とほぼ同じ。よく考えると、それは良いこと。', '傘を持つべし。', '実は、なくしていない。'], ['Much like last year. Think about it: that’s not bad at all.', 'Take an umbrella.', 'You never lost it.']],
    sue: [['好運已經出門了，還在塞車。', '等櫻花開再去。', '忘記它的時候會找到。'], ['運はもう出発しています。ただいま渋滞中。', '桜が咲いてからでよし。', '忘れたころに出る。'], ['Your luck has left the house. It’s stuck in traffic.', 'Wait for the cherry blossoms.', 'You’ll find it once you’ve forgotten it.']],
    kyo: [['壞的都在今天用完了，明天開始只會變好。', '今天先回家。', '在機器底下，跟一雙眼睛在一起。'], ['悪い運は今日で使いきり。明日からは上がるだけ。', '今日はまっすぐ帰るべし。', '自販機の下。ふたつの目のそばに。'], ['The bad luck runs out today. From tomorrow it only goes up.', 'Go straight home today.', 'Under the machine, next to a pair of eyes.']],
  },
  koi: {
    dai: [['你先說，對方也正好想說。', '已經到了，在找停車位。', '三分鐘內會回。'], ['先に言うべし。相手も同じことを考えています。', 'もう来ています。駐車場を探し中。', '三分以内に来る。'], ['Say it first. They were about to say the same thing.', 'Already here, looking for parking.', 'A reply within three minutes.']],
    chu: [['一起吃熱的東西，話會變多。', '會來，會遲到五分鐘。', '不要改太多次，直接送出。'], ['あたたかいものを一緒に。会話が増えます。', '来る。五分おくれる。', '書き直しすぎず、送るべし。'], ['Eat something hot together. You’ll talk more.', 'Coming, five minutes late.', 'Stop rewriting it. Send it.']],
    sho: [['對方記得你上次說過的話。', '在你旁邊站很久了。', '貼圖也算一種回答。'], ['このあいだの話を、ちゃんと覚えています。', 'ずっと隣にいる。', 'スタンプも、返事のうち。'], ['They remember what you said last time.', 'They’ve been standing next to you for ages.', 'A sticker counts as an answer.']],
    kichi: [['先喜歡自己選的飲料，其他的慢慢來。', '走慢一點就遇得到。', '晚一點再看手機。'], ['まずは自分の選んだ一本を好きになること。', '歩く速さを落とせば会える。', '少し置いてから見るべし。'], ['Start by liking the drink you picked. The rest will follow.', 'Walk slower and you’ll meet.', 'Leave the phone for a bit.']],
    sue: [['現在是溫的，再等一下會變熱。', '坐錯車，正在往回走。', '寫好了，還沒按送出。'], ['今はぬるめ。じきに、あったか〜い。', '乗りまちがえて、引き返し中。', '書いてある。送信していないだけ。'], ['Lukewarm for now. Warming up soon.', 'Took the wrong train, on the way back.', 'Written, just not sent.']],
    kyo: [['今天不要告白，先去吃碗烏龍麵。', '他在別台機器前面。', '已讀。今天就先這樣。'], ['今日は告白せず、うどんを食べるべし。', '別の自販機の前にいます。', '既読。今日はここまで。'], ['Don’t confess today. Go and eat a bowl of udon.', 'Standing at some other machine.', 'Read. That’s all for today.']],
  },
  shigoto: {
    dai: [['你今天說的話，明天會變成公司的決定。', '十五分鐘就結束。', '猜的那題也會對。'], ['今日の一言が、明日の会社の方針になります。', '十五分で終わる。', '勘で書いた一問も当たる。'], ['What you say today is company policy tomorrow.', 'Over in fifteen minutes.', 'Even the one you guess is right.']],
    chu: [['有人看到你的努力，只是他很忙。', '坐靠門的位子。', '昨天看的那頁會出。'], ['見ている人はいます。ただ、忙しいだけ。', '扉の近くに座るべし。', 'きのう開いたページが出る。'], ['Someone has noticed your work. They’re just busy.', 'Sit near the door.', 'The page you opened yesterday comes up.']],
    sho: [['準時下班一次，世界不會停。', '帶一罐咖啡進去。', '名字要記得寫。'], ['一度、定時で帰ってみること。世界は止まりません。', '缶コーヒーを持って入るべし。', '名前を書き忘れないこと。'], ['Leave on time, once. The world will keep going.', 'Bring a can of coffee.', 'Remember to write your name.']],
    kichi: [['先做最不想做的那件，剩下都是甜點。', '不說話也沒關係。', '睡飽比較有用。'], ['いちばん嫌な仕事を先に。あとはデザートです。', '黙っていてもよし。', '寝るのがいちばん効く。'], ['Do the worst job first. The rest is dessert.', 'It’s fine to say nothing.', 'Sleep helps the most.']],
    sue: [['成果會晚點到，已經在配送中了。', '其實一封信就能講完。', '下一次會考得更好。'], ['成果は配達中。もう少しお待ちください。', '実は、メールで済む話。', '次のほうが、よくできる。'], ['Your results are out for delivery.', 'It could have been an email.', 'The next one goes better.']],
    kyo: [['今天先存檔，再存一次。', '會延長，先去上廁所。', '看清楚背面還有題目。'], ['今日はまず保存。念のため、もう一度保存。', '延びます。先にトイレへ。', '裏面にも問題あり。'], ['Save your work today. Then save it again.', 'It will run over. Go to the toilet first.', 'There are questions on the back.']],
  },
  neko: {
    dai: [['紙箱很合身，陽光也剛好。', '到傍晚都不會被叫醒。', '第二碗是真的。'], ['箱はぴったり、日差しもちょうどよし。', '夕方まで起こされない。', '二杯目、あります。'], ['The box fits and the sun is just right.', 'Nobody wakes you until evening.', 'There really is a second bowl.']],
    chu: [['有人會幫你開門，可是你不一定要出去。', '在別人的衣服上最好睡。', '叫三聲就有。'], ['扉は開けてもらえます。出るとは、言っていませんが。', '人の服の上がよし。', '三回鳴けば出る。'], ['Someone will open the door for you. You don’t have to go through it.', 'Best on someone else’s clothes.', 'Meow three times.']],
    sho: [['今天推下去的杯子是空的。', '鍵盤上很溫暖。', '罐頭聲是別家的。'], ['きょう落としたコップは、からでした。', 'キーボードの上が、あたたかい。', '缶の音は、よその家。'], ['The cup you push off the table today is empty.', 'The keyboard is warm.', 'That was the neighbour’s tin.']],
    kichi: [['什麼都沒做，還是被說可愛。', '翻個身繼續睡。', '跟昨天一樣，抗議無效。'], ['何もしていないのに、かわいいと言われます。', '寝返りをうって、続きから。', 'きのうと同じ。抗議は無効。'], ['You did nothing and got called cute.', 'Roll over and carry on.', 'Same as yesterday. Complaint dismissed.']],
    sue: [['紅點會再出現，先保留體力。', '現在是人類的時間。', '時間還沒到，先坐在碗旁邊。'], ['赤い点は、また出ます。体力を残すこと。', '今は人間の時間です。', 'まだ早い。茶わんの横で待つべし。'], ['The red dot will come back. Save your energy.', 'It’s human time right now.', 'Too early. Sit by the bowl.']],
    kyo: [['今天要洗澡，快躲。', '吸塵器來了。', '換了新的飼料，沒有人問過你。'], ['きょうはお風呂の日。隠れるべし。', '掃除機が来ます。', 'ごはんの銘柄が変わりました。相談なしで。'], ['It’s bath day. Hide.', 'The vacuum cleaner is coming.', 'They changed your food. Nobody asked you.']],
  },
};
const ORDER = ['dai', 'chu', 'sho', 'kichi', 'sue', 'kyo'];
/** What to buy today. A nudge towards the other machines. */
const LUCKY = [['熱玉米湯', 'コーンスープ', 'Hot corn soup'], ['沒聽過的飲料', '知らない飲みもの', 'A drink you’ve never heard of'], ['冰淇淋的最後一口', 'アイスの最後のひと口', 'The last bite of an ice cream'], ['豆皮烏龍麵', 'きつねうどん', 'Kitsune udon'], ['抽到第二次的扭蛋', 'ダブったカプセル', 'A capsule you already have'], ['100 圓硬幣', '100円玉', 'A ¥100 coin'], ['溫的寶特瓶', 'あたたかいペットボトル', 'A warm PET bottle'], ['機器底下的 10 圓', '自販機の下の10円', '¥10 from under a machine'], ['折傘', '折りたたみ傘', 'A folding umbrella'], ['多的一雙筷子', 'あまった割りばし', 'A spare pair of chopsticks']];
const one = (id, t, rank, i, [z, j, e], extra = {}) => { const R = RANK[rank]; return { id, topic: t.key, rank, price: t.price, col: R.col, no: i + 1, zh: [t.key === 'any' ? R.zh : `${R.zh}（${t.zh[0].replace('運勢', '')}）`, t.zh[0], z[0]], ja: [t.key === 'any' ? R.ja : `${R.ja}（${t.mark === '年' ? '今年' : t.mark === '仕' ? '仕事' : t.mark === '猫' ? 'ねこ' : t.mark}）`, t.ja[0], j[0]], en: [t.key === 'any' ? R.en : `${R.en} (${{ toshi: 'the year', koi: 'love', shigoto: 'work', neko: 'cat' }[t.key]})`, t.en[0], e[0]], more: { zh: z.slice(1), ja: j.slice(1), en: e.slice(1) }, ask: t.ask, lucky: LUCKY[(i * 7 + 3) % LUCKY.length], ...extra }; };
const ANY = { key: 'any', price: 100, zh: ['隱藏籤'], ja: ['かくれみくじ'], en: ['Hidden slip'], ask: [['今天', '明天'], ['今日', '明日'], ['Today', 'Tomorrow']] };
export const ITEMS = [
  ...TOPICS.flatMap((t, k) => ORDER.map((r, i) => one(`o-${t.key}-${r}`, t, r, k * 6 + i, A[t.key][r]))),
  one('o-dd', ANY, 'dd', 24, [['機器自己也嚇了一跳。去買彩券之前，先請朋友喝一罐。', '全部都會順利。', '應該也是。'], ['自販機も驚いています。まずは友だちに、一本おごるべし。', 'ぜんぶうまくいく。', 'たぶん、明日も。'], ['The machine is as surprised as you are. Buy a friend a drink first.', 'Everything works out.', 'Probably that too.']], { secret: 1 }),
  one('o-nil', ANY, 'nil', 25, [['什麼都沒印。還沒決定，所以你可以自己寫。', '', ''], ['何も書かれていません。まだ決まっていないので、ご自分でどうぞ。', '', ''], ['Nothing was printed. It hasn’t been decided, so write your own.', '', '']], { secret: 1 }),
];
export const byId = Object.fromEntries(ITEMS.map((d) => [d.id, d]));
