# fins-profolio

Vite + React + React Router 的個人作品集，介面建立在 [Arc](https://uiarc.dev) 上。
部署在 Cloudflare Pages 的 Direct Upload 專案 `finrod-portfolio`。這個專案沒有接 Git，
所以是 `.github/workflows/deploy.yml` 在 push 到 main 時 build 並用 wrangler 上傳 `dist/`；
本機後路是 `npm run deploy`。

## 專案慣例

- `src/components/arc/` 是 shadcn CLI 裝進來的外來程式碼：**不要直接編輯**，
  CLI 重裝會覆寫。要客製就在外面包一層（例如 `SiteNav.tsx` 包 `site-header`）。
  這個資料夾已排除在 eslint 之外。
- 新增 Arc 元件：`npx shadcn@latest add @uiarc/<id>`（`components.json` 已註冊 registry）。
- 版面用 CSS Modules，顏色與尺寸用 token（`src/styles/global.css` 覆寫 Arc 的值）。專案沒有 Tailwind。
- CSS Modules 的 class 名稱固定為 `<檔名>__<class>`（`vite.config.ts`），不帶雜湊。
  `src/styles/theme.css` 靠這個在不改 Arc 原始碼的前提下重新上色 Arc 元件，選擇器以 `:root` 開頭。
  所以 `*.module.css` 的檔名在 `src` 裡必須唯一。
- Arc 的 block 是為 Next.js 寫的，`next/image` 由 `src/shims/next-image.tsx` 接手
  （在 `vite.config.ts` 與 `tsconfig.app.json` 設 alias）。
- 文章來源是 `src/content/**/*.md`，由 `src/data/blog.ts` 在 build 時讀進來。
- 正式網址是 `https://finrod.xyz`（`src/lib/site.ts`）。每個頁面用 `<Seo>`（`src/components/Seo.tsx`）
  給 title、description、canonical 與 og 標籤，不要寫回 `index.html`。
- Logo 的唯一來源是 `finrod-logo-pack/`（原始 PNG 和描好的 SVG，填色用 `currentColor`）。
  `BrandMark.tsx` 以 `?raw` 讀 SVG；`scripts/generate-og.mjs` 也讀它們產生 `public/og-image.png`
  （換 logo 後要重跑）；`public/logos/favicon.svg` 要手動更新。
- 字型（2026-12 改版後）：大標英文用 Barlow Condensed、中文用 Noto Serif TC（明朝體），標籤與數字用
  Share Tech Mono，內文 Geist ＋ Noto Sans TC，程式碼 Geist Mono，全部由 `index.html` 的 Google Fonts
  連結載入（Noto Serif TC 由 Google 依 unicode-range 切片，頁面只下載用到的字）。
- 舊的像素字（Geist Pixel、Fusion Pixel）網站已不再使用，但 `@font-face` 還留著給
  `scripts/generate-og.mjs` 畫 OG 圖；`scripts/prerender.mjs` 仍會裁出 `dist/fonts/pixel-tc.woff2`。
  之後換掉 OG 圖時可以一起移除這條像素字流程與 `@fontsource/fusion-pixel-12px-proportional-tc` 套件。
- `npm run build` 會預先渲染：`src/entry-server.tsx` 列出所有路由，`scripts/prerender.mjs`
  在 Node 裡渲染成 `dist/<path>.html`，並產生 `sitemap.xml`、`robots.txt`。新增路由要記得加進
  `routes`。元件的第一次 render 必須能在 Node 跑（不碰 `window`），否則 build 會失敗。

---

# Design rules (2026-12 改版：警示面板風)

這份取代 2026-11 的 giga.ai 風格規則。Arc 仍是元件庫，但外觀由本專案決定。
視覺參考是控制室、警示儀表板的氛圍（原創），不放任何動畫作品的商標、角色、標誌或劇中用語。

## 風格

1. 只有深色。底色近黑 `--background`（#060405），`index.html` 固定 `data-theme="dark"`，沒有主題切換。
2. 色彩分工：橘色 `--accent` 是主色（框線、標題列、主要按鈕、編號）；紅色 `--alert` 只給警示面板與
   一個畫面最多一個紅色按鈕（填色用 `--alert-fill`，米白字才夠對比）；綠色 `--ok` 表示上線、正常、終端機；
   藍色 `--info` 只當中性數值；`--hazard` 是黃黑警示斜紋（`.hazard`）。
3. 字型分工：英文大標用窄體大寫 `--font-condensed`，中文大標用明朝體 `--font-serif-tc`
   （`--font-display` 是兩者疊在一起的字型堆疊，中英混排會各自落到對的字）；
   標籤、數字、狀態用等寬 `--font-mono`；內文用 `--font-body`。
4. 面板語彙：方角（`--radius-*` 幾乎為 0）、1px 橘色框線、標題列寫成「ENGLISH // 中文」（`.panel-title`），
   數值卡用大號窄體數字配小字說明。區塊標題上方可放 `.label`（等寬大寫，前面是紅色小方塊）。
5. 主要按鈕橘色實心帶光暈（`CtaLink kind="primary"`），次要按鈕是橘框橘字。一個畫面一個實心橘色按鈕。
   頁首左上角的橘色 logo（`BrandMark`）照舊。
6. 全頁掃描線 `.scanlines`（`App.tsx`）：靜態、不擋點擊；頁尾的 `FxSwitch` 可關，選擇存在 localStorage，
   `index.html` 在第一次繪製前套用；減少動態時不顯示。
7. 編號用兩位數（01、02、F-01），步驟類內容像檢核表一樣隨捲動亮起（參考 `ProcessSteps`）。
8. 動畫可以多，但都是一次性或由使用者觸發：
   - `ScrambleText`：標題從亂碼定格（開頁或 `onView` 捲到時跑一次）。亂碼只取自同一段文字的字。
   - `Reveal`：區塊捲進畫面時浮入一次（`index.html` 加的 `js` class 決定要不要先藏起來）。
   - `WorksIndex`：首頁作品表格，分類按鈕篩選；第一次 render 顯示全部，所有作品連結都在 HTML 裡。
   - `StackTicker`：循環動畫，滑鼠移上去會暫停；首頁管制盤的「■」閃爍是另一個小循環（減少動態時停）。
   - 文章頁另有一套「終端機、打字機」語彙，不用首頁的亂碼：`TypeText`（標題逐字打出，方塊游標閃幾下後消失；
     未打出的字只是透明，版面不跳）、`ReadingProgress`（頂端橘色閱讀進度線）、內文的 h2／h3、圖片、
     程式碼區塊捲到時以 `steps()` 一格一格刷出（`Markdown.tsx` 加 `data-inview`，樣式在 `global.css`）、
     列表依序滑入（切換篩選、搜尋、換頁時重播）。
   - 關於頁是「翻牌看板、時間軸」語彙：`FlapText`（標題逐字翻牌落下）、基本資料逐列翻牌、
     社群 logo 依序彈出（hover 換品牌色）、工作經歷時間軸（橘線往下畫、圓點彈出、內容從右滑入）。
     捲到才觸發的區塊用 `src/lib/use-in-view.ts`。
   - 好物頁是「收銀機、條碼」語彙：`ScanText`（標題被橘色掃描線由上往下刷出）、價格用 `AnimatedCounter`
     捲到時跳到正確數字、「我用過」大卡蓋印進場、hover 時掃描線掃過商品圖。平台推薦是橫向滑軌。
- 好物資料由 n8n 工作流程「酷澎好物清單 → fins-profolio」每天 8:00（台北）寫回 `src/data/recommends.json`，
  所以 main 每天會有一個 `chore(recommends)` commit。頁面上的價格時間戳用手動組字串，
  不要改回 `Intl.DateTimeFormat`（Node 與瀏覽器的 ICU 在日期和時間之間放的空白不同，會造成 hydration 錯誤）。
- 作品「駭了沒」的筆數與公司數不寫死：`npm run build` 第一步 `scripts/fetch-it-threats.mjs` 讀
  `https://it-threats.sryze.cc/data.json`，寫到 `.cache/it-threats-stats.json`（不進版控），
  `vite.config.ts` 再以 `__IT_THREATS_STATS__` 帶進 `src/data/projects.ts`。抓不到時 build 照樣成功，
  說明改用不帶數字的「持續收錄中」。數字跟著每天 8:00 的部署更新。首頁的主打作品面板也讀同一份
  `__IT_THREATS_STATS__` 顯示筆數與公司數，抓不到時顯示「持續收錄中」。
- 社群連結（關於頁的 logo）資料在 `src/data/socials.ts`，路徑取自 Simple Icons（CC0）。

## 一定要做

1. 首次 render 要能在 Node 跑（不碰 `window`、`localStorage`、`Date.now()`、`Math.random()`），
   而且和預渲染的 HTML 一致；只跟使用者偏好有關的差異（例如減少動態）用 CSS media query 處理。
2. 每個動畫都有 `prefers-reduced-motion` 的版本；動畫只動 transform 與 opacity。
3. 觸控目標至少 44px；檢查 390、768、1024、1440px，不能有橫向捲動。
4. 鍵盤焦點用 `foundation.css` 的 `:focus-visible`，不要自己做 focus ring。
   文字對比至少 4.5:1：紅色只拿來做大字或填色（填色用 `--alert-fill`），小字不要用 `--alert`。
5. 文案不用破折號（em dash），改用句號、逗號、冒號或括號。
