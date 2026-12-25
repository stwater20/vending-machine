# 販賣機模擬器

[![雪夜裡的日本飲料販賣機](./og.jpg)](https://vending-machine.sectools.tw/)

[中文版](https://vending-machine.sectools.tw/) · [日本語](https://vending-machine.sectools.tw/ja/) · [English](https://vending-machine.sectools.tw/en/)

投一枚硬幣，挑一罐飲料，聽它喀咚一聲掉下來。拉開拉環喝三口，空罐丟進回收桶，或是附一句話把那罐寄給朋友。用瀏覽器就能玩，手機和電腦都可以，不用註冊。

## 可以做的事

- **四個地方**：小樽的雪夜、大阪的雨巷、阿蘇的盛夏、瀨戶內的黃昏。機器會講當地的話，有幾款飲料只在特定地方出現。
- **54 款飲料**：定番 23 款、[SecTools.tw](https://sectools.tw/) 各個小網站的「產地直送」24 款，其餘是隱藏款。標籤都是為這台機器畫的，沒有真實品牌。
- **中獎**：四個數字都一樣，就能再選一罐免費的。
- **做一罐有名字的**：點機器上的黃色廣告，把名字和口味印到罐子上。
- **請朋友喝**：產生一條連結，對方打開就能從取出口拿到那罐和你寫的話。
- **拍照**：和販賣機合照，存成 1080×1350 的圖片。

左右快速拖曳汽水再打開會噴出來。沒零錢的時候，看看機器底下。

## 資料放在哪裡

沒有後端，也沒有資料庫。零錢、喝過的紀錄存在瀏覽器的 localStorage。請客連結的名字和訊息寫在網址 `#` 後面，不會送到伺服器，拿到連結的人都讀得到。

## 本機執行

網站是純靜態檔案，用了 ES 模組，要透過本機伺服器開啟：

```sh
python3 -m http.server 8123
```

再打開 <http://localhost:8123/>。網址加上 `?place=snow`、`rain`、`rice` 或 `sea` 可以直接指定地點，加 `?q=0` 到 `?q=2` 可以指定畫質。

三種語言的網頁由 `tools/build.py` 產生。改過文字、樣式或程式之後要重跑一次，它會讀出飲料資料、更新頁面並換掉快取版本號。這支工具會用到 macOS 內建的 `jsc`。

```sh
python3 tools/build.py
```

| 檔案 | 內容 |
| --- | --- |
| `js/main.js` | 遊戲流程 |
| `js/machine.js`、`js/can.js`、`js/label.js` | 機器、罐子與瓶子、標籤繪製 |
| `js/drinks.js`、`js/sites.js` | 飲料資料 |
| `js/places.js` | 四個場景 |
| `js/post.js`、`js/gfx.js` | 後製與材質 |
| `js/audio.js` | 音效，全部即時合成 |
| `tools/text.py` | 網頁文字，中日英 |

3D 使用 [Three.js](https://threejs.org/)（MIT，授權文字在 `vendor/`）。

## 支持

喜歡的話可以[請做它的人喝一罐](https://vending-machine.sectools.tw/#thanks)。
