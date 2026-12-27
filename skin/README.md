# SKIN · No.01 — 裝進二十六歲的暑假
橫向滾動雜誌網頁。內容是 Figma 匯出的 5 張跨頁圖（`img/spread-1~5.jpg`），純 HTML/CSS/JS，無需打包。

## 預覽
開 `index.html`，或在資料夾執行 `python3 -m http.server` 後開 http://localhost:8000

## 部署到 GitHub Pages
放進 repo（例如 `portfolio/skin/`）→ Settings → Pages → Branch: main / root → `https://<帳號>.github.io/<repo>/skin/`

## 換圖／下一期
Figma 重新匯出整條（建議 2×）→ 依跨頁邊界切成圖檔 → 覆蓋 `img/spread-*.jpg`。
跨頁數量或寬度改變時，同步修改 `index.html` 內 `<img>` 的 width / height。

## 操作
| 動作 | 方式 |
|---|---|
| 橫向翻頁 | 滾輪／觸控板／拖曳／手機滑動；←→ 一次一個跨頁 |
| 放大縮小 | Ctrl（⌘）＋滾輪、觸控板捏合、左下角 ＋／－、鍵盤 + - 0、雙擊 |
| 放大時上下移動 | Shift＋滾輪、拖曳、↑↓ |
| 放大鏡 | 左下角 🔍 或按 M（滑鼠移到畫面上，圓形放大 2.2 倍） |
