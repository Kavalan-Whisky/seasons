# 曆 · Lì — 二十四節氣編年

一份關於時令、土地與生活的靜態網站,以二十四節氣為主軸。

## 內容

- `index.html` — 首頁:主視覺、編者誌、二十四節氣總覽、特寫、摘抄、札記
- `seasons.html` — 四季專輯:詳述春、夏、秋、冬共 24 個節氣
- `article.html` — 長篇散文:〈清明:在最亮的雨裡想起最遠的人〉
- `about.html` — 關於本刊
- `styles.css` — 全站共用樣式
- `main.js` — 滾動動畫與互動

## 部署至 GitHub Pages

1. **建立 repo**:在 GitHub 建立新 repo(public)。
2. **上傳檔案**:把這個資料夾裡的所有檔案放到 repo 根目錄。
3. **啟用 Pages**:
   - 進入 repo 的 **Settings → Pages**
   - **Source** 選 `Deploy from a branch`
   - **Branch** 選 `main`(或 `master`),資料夾選 `/ (root)`
   - 按 **Save**
4. **等待部署**:約 1–2 分鐘後,網址 `https://<你的帳號>.github.io/<repo 名>/` 就會上線。

### 用自訂網域(選用)

在 repo 根目錄新增一個 `CNAME` 檔案,內容寫你的網域(例:`almanac.example.com`),
然後到 DNS 服務商設定 `CNAME` 記錄指向 `<你的帳號>.github.io`。

## 設計理念

- **紙質感**:奶油色背景搭配深墨色文字,加上 SVG 噪點疊加模擬宣紙紋理。
- **字體配對**:中文用 Noto Serif TC,英文用 Cormorant Garamond(襯線斜體裝飾)+ EB Garamond(內文)。
- **季節色彩**:每個節氣依季節對應不同的單色強調 ── 春綠、夏赤、秋赭、冬藍。
- **直書應用**:首頁的二十四節氣口訣以直書呈現,並蓋上一個朱紅印章。
- **互動細節**:節氣方格滑入時會浮起、出現季節色;主視覺的太陽會隨滑鼠輕微飄移。

## 為什麼適合 GitHub Pages

- **純靜態**:只有 HTML、CSS、JS,沒有後端、沒有資料庫、沒有建置流程。
- **零依賴**:字體用 Google Fonts CDN,其他全部內嵌(連 favicon 都是 SVG data URI)。
- **檔案輕量**:整站含全部內文約 80KB,遠低於 GitHub Pages 1GB 上限。
- **可隨意擴充**:想加新節氣文章?複製 `article.html` 改內容、在 `index.html` 的札記列表加一行連結就好。

## 授權

本範例內文採 CC BY-NC-SA 4.0,程式碼採 MIT。隨意改、隨意用。
