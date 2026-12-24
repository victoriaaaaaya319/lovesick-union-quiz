# 心理測驗 DEMO

純靜態網頁（HTML + CSS + JS），不需要後端，可以直接放上 GitHub Pages。

## 檔案說明

| 檔案 | 用途 |
|---|---|
| `quiz-data.js` | **題目與結果都在這裡改**（標題、題目、選項、結果文字、對應的音檔／影片） |
| `media/` | 結果的錄音檔（mp3）或影片（mp4），目前是電腦語音產生的示範檔 |
| `index.html` / `style.css` / `app.js` | 頁面、樣式、流程邏輯，一般不用動 |

## 怎麼換成自己的內容

1. 把錄好的檔案放進 `media/`，直接用同檔名覆蓋最省事：`angel-yu.mp3`（余品潔）、`angel-gu.m4a`（顧軒）、`angel-ko.m4a`（柯念萱）、`angel-wu.m4a`（吳明倫）、`angel-chuang.m4a`（莊庭瑜）
2. 在 `quiz-data.js` 的 `results` 裡改 `media`：
   - 錄音：`{ type: "audio", src: "media/檔名.mp3" }`
   - 影片：`{ type: "video", src: "media/檔名.mp4" }`
3. 計分方式：每個選項的 `types` 列出要加分的行動員，選到就各加 1 分，最高分的就是結果。第 5 題是決勝題，只在前四題同分時才拿來比，還是同分就隨機挑一位。其他設定（複選、全選、彈跳視窗）說明寫在 `quiz-data.js` 最上面。

> 檔案大小提醒：GitHub 單檔上限 100 MB，建議每支影片壓在 20 MB 以內，手機開起來比較快。

## 發佈到 GitHub Pages

1. 在 GitHub 建一個新的 repository（設為 Public）
2. 把這個資料夾裡的所有檔案上傳到 repository 根目錄
3. 進入 repository 的 **Settings → Pages**
4. Source 選 **Deploy from a branch**，Branch 選 `main`、資料夾選 `/ (root)`，按 Save
5. 等 1～2 分鐘，網址會是 `https://你的帳號.github.io/repository名稱/`

## 作答統計（Google 試算表）

匿名記錄每次作答的時間、五題選了什麼、抽到誰、有沒有按下載和續約，不記個人資料。

1. 開一份新的 Google 試算表，選「擴充功能 → Apps Script」
2. 把 `tools/stats.gs` 的內容全部貼上並存檔，執行一次 `setup`（會要求授權）
3. 「部署 → 新增部署作業 → 網頁應用程式」：執行身分選「我」、存取權選「所有人」
4. 把得到的 `/exec` 網址貼到 `quiz-data.js` 的 `statsUrl`；清空就停止統計

之後改了 `tools/stats.gs`：整份重貼、存檔、再執行一次 `setup`，然後「部署 → 管理部署作業 → 編輯（鉛筆）→ 版本選「新版本」→ 部署」，網址不會變。

## 本機預覽

直接雙擊 `index.html` 某些瀏覽器會擋音檔，建議用：

```
python -m http.server 8765
```

然後開 http://localhost:8765
