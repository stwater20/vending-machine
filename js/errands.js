// Pocket money for a walk around the other SecTools.tw sites. Opening one is enough: there is no server to ask how long you stayed.
import { store, save, today } from './store.js';

export const FIRST = 500, AGAIN = 100;
/** [group, [[subdomain, zh, ja, en], ...]] in the order of sectools.tw/tools. */
export const ERRANDS = [
  [['好玩的', 'あそぶ', 'Just for fun'], [
    ['gacha-sho', '資安航空扭蛋機', 'セキュリティ航空ガチャ', 'Security Airways gacha'], ['train', '火車駕駛模擬', '電車運転シミュレーター', 'Train driving simulator'], ['airplane', '資安航空', 'フライトゲーム', 'Fly to Okinawa'],
    ['car', '停好停滿', '駐車チャレンジ', 'Parking challenge'], ['fines', '罰單物語', '違反切符ものがたり', 'A tale of traffic tickets'], ['tesla-roadster', '極速電能狂飆', 'ネオン海岸ドライブ', 'Neon coast drive'], ['coffee', '咖啡沖煮模擬器', 'コーヒー抽出シミュレーター', 'Coffee brewing simulator'],
    ['hotpot', '甩鍋大會', 'みんなで闇鍋', 'Pass-the-hotpot party'], ['aquarium', '台灣水族箱', '台湾の水族館', 'Taiwan aquarium'], ['beef-noodle-4am', '半夜四點牛肉麵', '午前四時の牛肉麺', 'Beef noodles at 4am'], ['city-soundscape', '暮聲 DUSK FM', '暮声 DUSK FM', 'Dusk FM'],
    ['wows', 'WoWS 戰績查詢', 'WoWS 戦績検索', 'WoWS player stats'], ['stockcoaster', '股市雲霄飛車', '株価ジェットコースター', 'Stock coaster'], ['mouse', '萬物皆可移動', 'なんでもマウス', 'Anything is a mouse'], ['breakfast', '早餐店阿姨模擬器', '台湾の朝ごはん屋', 'Taiwanese breakfast shop'],
    ['attention', '注意力測試中心', '注意力テストセンター', 'Attention lab'], ['parallel', '平行人生博物館', 'もしもの人生博物館', 'Museum of parallel lives'], ['type', '字刃勇者', 'ワードブレード', 'Word Blade'], ['sign', '台灣招牌製造機', '台湾かんばんメーカー', 'Taiwanese sign maker'],
    ['evo', '進化狂奔', '進化ダッシュ', 'Evolution run'], ['button', '沒用按鈕', '役に立たないボタン', 'The useless button'], ['ship', '蒼海艦誌', '軍艦シミュレーター', 'Warship voyage'], ['marble-run', '木軌彈珠工坊', 'ビー玉コースター工房', 'Marble run workshop'],
    ['street', '台灣街景製造所', '台湾の街角メーカー', 'Taiwan street builder'], ['rhythm-line', 'ORBIT 音樂地球', 'ORBIT 音楽の地球', 'ORBIT music globe'], ['hamster', '倉鼠碳吉', 'ハムスターの炭吉', 'Tanji the hamster'],
  ]],
  [['生活', 'くらし', 'Everyday Taiwan'], [
    ['tpe-trash-countdown', '台北垃圾車倒數', '台北ごみ収集車カウントダウン', 'Taipei garbage truck countdown'], ['ntpc-trash-countdown', '新北垃圾車倒數', '新北ごみ収集車カウントダウン', 'New Taipei garbage truck countdown'], ['taxi', '計程車跳表估算', 'タクシー料金メーター', 'Taxi fare meter'], ['weather-stock', '台灣天氣股票', '台湾お天気株', 'Weather as a stock chart'],
    ['lucky-draw', '尾牙抽獎', '忘年会くじ引き', 'Year-end lucky draw'], ['mahjong', '台灣麻將算台', '台湾麻雀の点数計算', 'Taiwanese mahjong scorer'], ['relatives', '這個親戚怎麼叫', '親戚のよびかた', 'What do I call this relative?'], ['taiwan-view', '島嶼此刻', 'いまの台湾', 'Taiwan right now'],
    ['oil-price', '台灣油價預測', '台湾ガソリン価格予測', 'Taiwan fuel price forecast'], ['trend', '台灣即時熱搜', '台湾の急上昇ワード', 'Trending in Taiwan'], ['taiwan-holiday-countdown', '台灣連假倒數', '台湾の連休カウントダウン', 'Taiwan holiday countdown'], ['election', '2026 選舉結果', '2026年 台湾地方選挙', 'Taiwan 2026 election results'],
    ['central-mountain-range', '中央山脈擋颱風戰報', '中央山脈と台風', 'Mountains vs typhoons'], ['typhoon', '颱風假機率計算器', '台風休み確率計算機', 'Typhoon day odds'], ['discharge', '退伍倒數計時器', '除隊カウントダウン', 'Military discharge countdown'], ['subscription', '訂閱費黑洞', 'サブスク代ブラックホール', 'Subscription black hole'],
    ['life-paths', '人生分岔路', '人生の分かれ道', 'Life paths compared'], ['timezone', '全球共同空檔地圖', '世界の空き時間マップ', 'Meeting time map'], ['storage', '數位生活大掃除', 'データの大そうじ', 'Digital spring clean'], ['bookmark-atlas', '書籤星圖 Orbit', 'ブックマーク星図', 'Bookmark star atlas'],
    ['dualread', '雙讀 DualRead', '対訳リーダー DualRead', 'DualRead translator'], ['will-it-fit', '搬得進去嗎？', 'この家具、入る？', 'Will it fit?'], ['hair', '銀白髮染髮研究所', '銀髪カラー研究所', 'Silver hair lab'], ['sunlight', '日光室', '日当たりシミュレーター', 'Sunlight simulator'],
    ['rent-split', '合租分房', 'ルームシェア家賃分け', 'Fair rent split'], ['aircon', '冷氣電費試算', 'エアコン電気代計算', 'Air-con cost calculator'],
  ]],
  [['資安', 'セキュリティ', 'Security'], [
    ['tools', '資安工具箱', 'セキュリティ道具箱', 'Security toolbox'], ['bosucall', '無事Call 防詐查詢', '詐欺チェック', 'Scam check'], ['fact', '轉傳之前先查證', 'シェアする前に確認', 'Check before you share'], ['password', '密碼外洩查詢', 'パスワード漏えいチェック', 'Password leak check'],
    ['news', 'SecTools News', 'セキュリティニュース', 'Security news'], ['cve', 'CVE Radar', 'CVE Radar', 'CVE Radar'], ['intel', 'IOC 威脅指標比對', 'IOC 照合', 'IOC lookup'], ['logs', 'Log Lab 日誌分析室', 'Log Lab', 'Log Lab'], ['osint', 'OSINT Lab', 'OSINT Lab', 'OSINT Lab'],
    ['cyber-detective', '資安偵探社', 'サイバー探偵社', 'Cyber detective agency'], ['agent-lab', 'AI 行為觀察室', 'AIエージェント観察室', 'AI agent lab'], ['footprint', '我的數位足跡', 'わたしのデジタル足跡', 'My digital footprint'], ['outage', '網際網路停電了', 'インターネットが停電', 'The internet is out'],
    ['octi-zh', 'OpenCTI 實戰手冊', 'OpenCTI ハンドブック', 'OpenCTI handbook'], ['misp-zh', 'MISP 實戰手冊', 'MISP ハンドブック', 'MISP handbook'], ['taiwan-security-deadlines', '台灣資安活動倒數', '台湾セキュリティ行事', 'Taiwan security events'], ['infosec-quotes', '資安語錄產生器', 'セキュリティ名言', 'Infosec quotes'],
  ]],
  [['研究', '研究', 'Research'], [
    ['research', '研知 Research', '研知 Research', 'Research toolkit'], ['citation', '論文引用宇宙', '論文引用ユニバース', 'Citation universe'], ['paper-playground', '論文遊樂場', '論文あそび場', 'Paper playground'], ['still-under-review', '論文審查等待產生器', '査読待ちジェネレーター', 'Still under review'],
    ['cant-write-my-paper', '論文寫不出來產生器', '論文が書けない', 'Can’t write my paper'], ['we-are-pleased-to-inform-you', '論文被接受產生器', '論文採択ジェネレーター', 'We are pleased to inform you'], ['we-regret-to-inform-you', '論文被拒絕產生器', '論文不採択ジェネレーター', 'We regret to inform you'],
    ['thesis-defense-survival', '口試生存指南', '口頭試問サバイバル', 'Thesis defense survival'], ['five-hour-temple', '五小時宮', '五時間神社', 'Five-hour temple'], ['misleading', '研究結果可以多誤導？', 'グラフはどこまで誤解させる？', 'How misleading can a chart be?'],
  ]],
  [['上課', 'まなぶ', 'Learn'], [
    ['packet', '一封封包的旅行', 'パケットの旅', 'A packet’s journey'], ['ais3-2026', 'AI 資安實作課', 'AIセキュリティ実習', 'AI security labs'], ['gold-hand-training', '金手培訓', '競技プログラミング教材', 'Competitive programming course'], ['exam', '考試倒數計時器', '試験タイマー', 'Exam timer'], ['algorithm', '演算法，慢慢來', 'アルゴリズム、ゆっくり', 'Algorithms, slowly'],
  ]],
  [['婚禮', '結婚式', 'Weddings'], [
    ['seating-map', '婚禮座位地圖', '披露宴の席次表', 'Wedding seating map'], ['wedding-planner', '婚禮籌備指南', '結婚準備ガイド', 'Wedding planner'], ['wedding-venues', '婚宴飯店比較', '披露宴会場くらべ', 'Wedding venues'],
  ]],
];
const ALL = new Set(ERRANDS.flatMap(([, l]) => l.map(([h]) => h)));
export const TOTAL = ALL.size;
export const urlOf = (h) => `https://${h}.sectools.tw/`;
/** What the next visit pays: a lot the first time, a little once a day after that. */
export const worth = (h) => !store.went[h] ? FIRST : store.went[h] === today() ? 0 : AGAIN;
export const wentTo = () => Object.keys(store.went).filter((h) => ALL.has(h)).length;
/** Somewhere new, or failing that somewhere that still pays today. */
export function anywhere() { const l = [...ALL], pick = (f) => { const m = l.filter(f); return m[Math.random() * m.length | 0]; }; return pick((h) => !store.went[h]) || pick((h) => worth(h)) || null; }
/** The site a link leads to, if it is one that pays. */
export function siteOf(a) { const m = /^([a-z0-9-]+)\.sectools\.tw$/.exec(a?.hostname || ''); return m && ALL.has(m[1]) ? m[1] : null; }
/** Written down on the way out, paid on the way back, so it survives a closed tab. */
export function leave(h) { const n = worth(h); if (!n) return 0; store.went[h] = today(); store.owed += n; save(); return n; }
/** Puts what is owed into the purse. Spare ¥500 coins turn into notes, or the pile would outgrow the tray. */
export function collect() {
  const n = store.owed; if (!n) return 0; store.owed = 0; const m = store.money; m[500] += Math.floor(n / 500); m[100] += Math.floor(n % 500 / 100);
  while (m[100] > 30) { m[100] -= 5; m[500]++; } while (m[500] > 20 && m[1000] < 99) { m[500] -= 2; m[1000]++; } save(); return n;
}
