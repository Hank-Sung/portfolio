# SKIN · No.01 — 裝進二十六歲的暑假
橫向滾動雜誌網頁。內容是 Figma 匯出的整條長卷圖（`img/strip.jpg`，單張、無接縫），純 HTML/CSS/JS，無需打包。

## 預覽
開 `index.html`，或在資料夾執行 `python3 -m http.server` 後開 http://localhost:8000

## 部署到 GitHub Pages
放進 repo（例如 `portfolio/skin/`）→ Settings → Pages → Branch: main / root → `https://<帳號>.github.io/<repo>/skin/`

## 換圖／下一期
Figma 重新匯出整條（建議 2×）→ 覆蓋 `img/strip.jpg`。
圖片尺寸改變時，同步修改 `index.html` 的 width/height、`style.css` 的 `aspect-ratio`，以及 `.pg` 跨頁起點的百分比（起點 px ÷ 總寬）。
跨頁數量或寬度改變時，同步修改 `index.html` 內 `<img>` 的 width / height。

## 操作
| 動作 | 方式 |
|---|---|
| 橫向翻頁 | 滾輪／觸控板／拖曳／手機滑動；←→ 一次一個跨頁（空白鍵已改為抓手） |
| 放大縮小 | Ctrl（⌘）＋滾輪、觸控板捏合、鍵盤 + - 0 |
| 放大時上下移動 | Shift＋滾輪、拖曳、↑↓ |
| 放大鏡 | 滑鼠左鍵點一下開／關（或按 M），圓形放大 2.2 倍 |
| 抓手平移 | 按住空白鍵再拖曳（放大鏡開啟時也可用） |
