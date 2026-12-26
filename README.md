# 販賣機模擬器

[![雪夜裡的日本飲料販賣機](./og.jpg)](https://vending-machine.sectools.tw/)

[中文版](https://vending-machine.sectools.tw/) · [日本語](https://vending-machine.sectools.tw/ja/) · [English](https://vending-machine.sectools.tw/en/)

巷口有五台日本販賣機，後來又搬來一台台灣的手搖飲販賣機，零錢通用。用瀏覽器就能玩，手機和電腦都可以，不用註冊。

| 機器 | 玩法 |
| --- | --- |
| [飲料](https://vending-machine.sectools.tw/) | 聽它喀咚一聲掉下來，拉開拉環喝三口，空罐丟進回收桶 |
| [冰淇淋](https://vending-machine.sectools.tw/ice/) | 撕開包裝咬三口，棒子寫「あたり」就再來一支 |
| [烏龍麵](https://vending-machine.sectools.tw/udon/) | 看燈管從 25 數到 0，撒七味粉，喝完湯看碗底 |
| [扭蛋](https://vending-machine.sectools.tw/gacha/) | 用手指把把手轉一圈，30 款小模型擺進玻璃櫃 |
| [御神籤](https://vending-machine.sectools.tw/omikuji/) | 拍兩下手，舞獅去小神社叼一張籤回來 |
| [手搖飲](https://vending-machine.sectools.tw/tea/) | 甜度冰塊自己選，搖一搖再戳吸管，喝完對發票 |

## 可以做的事

- **販賣機博物館**：[十台從古到今的販賣機](https://vending-machine.sectools.tw/museum/)，從兩千年前的聖水機到 1984 年台北街頭被拖吊的汽水機，每一台都能投幣，說明附來源。
- **五個地方**：小樽的雪夜、大阪的雨巷、阿蘇的盛夏、瀨戶內的黃昏、台南的廟口。機器會講當地的話，有幾款飲料只在特定地方出現。
- **54 款飲料**：定番 23 款、[SecTools.tw](https://sectools.tw/) 各個小網站的「產地直送」24 款，其餘是隱藏款。標籤都是為這台機器畫的，沒有真實品牌。
- **中獎**：四個數字都一樣，就能再選一罐免費的。
- **做一罐有名字的**：點機器上的黃色廣告，把名字和口味印到罐子上。
- **送給朋友**：產生一條連結，對方打開就能從取出口拿到那罐飲料、那顆扭蛋或那張籤，還有你寫的話。
- **拍照**：和販賣機合照，存成 1080×1350 的圖片。

左右快速拖曳汽水再打開會噴出來。扭蛋打開之後可以戳它。沒零錢的時候，看看機器底下，或按托盤上的「賺零錢」去逛 SecTools.tw 的其他小網站。

## 資料放在哪裡

沒有後端，也沒有資料庫。零錢、喝過的和去過的網站紀錄存在瀏覽器的 localStorage。送禮連結的名字和訊息寫在網址 `#` 後面，打開時會先從網址列移除，不讓流量統計讀到。拿到連結的人都讀得到。

## 本機執行

網站是純靜態檔案，用了 ES 模組，要透過本機伺服器開啟：

```sh
python3 -m http.server 8123
```

再打開 <http://localhost:8123/>。網址加上 `?place=snow`、`rain`、`rice`、`sea` 或 `temple` 可以直接指定地點，加 `?q=0` 到 `?q=2` 可以指定畫質。

三種語言的網頁由 `tools/build.py` 產生。改過文字、樣式或程式之後要重跑一次，它會讀出商品資料、更新頁面並換掉快取版本號。這支工具需要 Python 3.12 以上，也會用到 macOS 內建的 `jsc`。

```sh
python3 tools/build.py
```

| 檔案 | 內容 |
| --- | --- |
| `js/main.js` | 遊戲流程 |
| `js/kinds.js`、`js/m-*.js` | 六台機器各自的造型和玩法 |
| `js/machine.js`、`js/can.js`、`js/toys.js`、`js/label.js` | 共用機身、罐子與瓶子、扭蛋模型、標籤繪製 |
| `js/drinks.js`、`js/sites.js`、`js/d-*.js` | 商品資料 |
| `js/museum.js`、`tools/text_museum.py` | 博物館的展廳和展品說明 |
| `js/places.js` | 五個場景 |
| `js/errands.js` | 賺零錢的網站清單和金額 |
| `js/post.js`、`js/gfx.js` | 後製與材質 |
| `js/audio.js` | 音效，全部即時合成 |
| `tools/text.py`、`tools/text_*.py` | 網頁文字，中日英 |

3D 使用 [Three.js](https://threejs.org/)（MIT，授權文字在 `vendor/`）。

## 支持

喜歡的話可以[請做它的人喝一罐](https://vending-machine.sectools.tw/#thanks)。
