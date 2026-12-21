# 心理測驗 DEMO

純靜態網頁（HTML + CSS + JS），不需要後端，可以直接放上 GitHub Pages。

## 檔案說明

| 檔案 | 用途 |
|---|---|
| `quiz-data.js` | **題目與結果都在這裡改**（標題、題目、選項、結果文字、對應的音檔／影片） |
| `media/` | 結果的錄音檔（mp3）或影片（mp4），目前是電腦語音產生的示範檔 |
| `index.html` / `style.css` / `app.js` | 頁面、樣式、流程邏輯，一般不用動 |

## 怎麼換成自己的內容

1. 把錄好的檔案放進 `media/`，直接用同檔名覆蓋最省事：`angel-yu.mp3`（余品潔）、`angel-gu.mp3`（顧軒）、`angel-ko.mp3`（柯念萱）、`angel-wu.mp3`（吳明倫）、`angel-chuang.mp3`（莊庭瑜）
2. 在 `quiz-data.js` 的 `results` 裡改 `media`：
   - 錄音：`{ type: "audio", src: "media/檔名.mp3" }`
   - 影片：`{ type: "video", src: "media/檔名.mp4" }`
3. 計分方式：每個選項的 `types` 列出要加分的行動員，選到就各加 1 分，最高分的就是結果（同分隨機挑一位）。其他設定（複選、全選、彈跳視窗）說明寫在 `quiz-data.js` 最上面。
4. 選項文字前面有「（待填）」的，是還沒拿到內容的地方，直接換掉文字即可。

> 檔案大小提醒：GitHub 單檔上限 100 MB，建議每支影片壓在 20 MB 以內，手機開起來比較快。

## 發佈到 GitHub Pages

1. 在 GitHub 建一個新的 repository（設為 Public）
2. 把這個資料夾裡的所有檔案上傳到 repository 根目錄
3. 進入 repository 的 **Settings → Pages**
4. Source 選 **Deploy from a branch**，Branch 選 `main`、資料夾選 `/ (root)`，按 Save
5. 等 1～2 分鐘，網址會是 `https://你的帳號.github.io/repository名稱/`

## 本機預覽

直接雙擊 `index.html` 某些瀏覽器會擋音檔，建議用：

```
python -m http.server 8765
```

然後開 http://localhost:8765
