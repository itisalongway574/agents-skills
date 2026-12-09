---
name: web-motion-reverse-engineer
description: >-
  動態網頁知識庫與實戰指南，涵蓋兩大場景：(1) 逆向拆解動態網站的轉場、捲動編排與視覺效果並歸檔為案例；
  (2) 實作 Three.js、GSAP、ScrollTrigger、Lenis、scroll-animation、跨 section 無縫轉場、
  sticky 疊層或 WebGL 互動網頁時，查閱已累積的案例指南與本地 source 範例進行架構設計與開發。
  Triggers on: Three.js, GSAP, ScrollTrigger, Lenis, scroll animation, 網頁動態, 捲動動畫,
  section 轉場, 視差滾動, 逆向拆解, 參考案例, motion-vault.
---

# Web Motion Reverse Engineer

透過「靜態原始碼掃描 ＋ 瀏覽器即時滾動採樣」雙軌驗證動態網站的實作原理，並將每個案例沉澱為可查詢、可移植的實戰知識庫。

## 模式分流（Mode Routing）

收到請求時，先判斷屬於哪一種任務：

- **Mode A：逆向拆解與歸檔**（使用者提供網址、HTML 或要求拆解網站）
  → 依序執行下方的 Step 1 ～ Step 6，並在完成後將案例寫入 `cases/<site-slug>/CASE.md`、可執行原始碼存入 `cases/<site-slug>/source/`，並更新 [INDEX.md](./INDEX.md)。
- **Mode B：實作 Three.js / GSAP / Scroll Animation 動態網頁**（使用者要開發新功能、轉場或互動頁面）
  1. **先查目錄再寫碼**：先讀取 [INDEX.md](./INDEX.md)，找出與當前需求相符的轉場模式、Three.js 整合方式或捲動編排案例。
  2. **按需載入**：讀取匹配案例的 `cases/<site-slug>/CASE.md`（掌握公式與地雷）與 `cases/<site-slug>/source/` 中的關鍵片段（例如 Lenis × `gsap.ticker` 同步、IntersectionObserver 延遲掛載 Three.js、負邊距溶解轉場）。
  3. **遷移實作**：不照抄原站的 Webflow/舊版 DOM 結構，而是將核心模式移植到使用者目前專案的技術棧（如 React、Astro、Svelte 或 Vanilla JS）。

---

## Mode A：逆向拆解標準流程

### Step 1：輸入來源分流（Input Triage）

- **僅提供線上 URL**
  1. 用 `curl` 抓取未經 JS 執行的原始 HTML（取得乾淨 DOM 結構）。
  2. 用 `ego-browser` 開啟頁面，等待載入完成後進行即時狀態採樣。
- **提供本機「另存網頁」HTML 與 `_files` 資料夾**
  1. 先掃描執行期 DOM 殘留（`.pin-spacer`、SplitText 產生的包裝 `div`、靜態 `<canvas>`、動態生成的列表節點）。
  2. **嚴格規則**：永遠不要直接把另存的 HTML 當作乾淨原始碼來重構或分析初始狀態，因為瀏覽器另存的是「JS 執行後的快照」，重複執行腳本會導致雙重包覆與座標錯亂。
  3. 若原站仍在線上，優先抓取原站未執行前的 HTML 作為結構基準。

### Step 2：技術棧與動態模組盤點

1. **辨識核心引擎**：檢查是否使用平滑捲動（Lenis / Locomotive）、時間軸（GSAP + ScrollTrigger / Flip / SplitText / DrawSVG）、WebGL（Three.js / R3F / OGL / Pixi）或原生計算（`IntersectionObserver` + `rAF` + `getBoundingClientRect`）。
2. **稽核延遲載入模組**：搜尋程式碼中的 `import(`、`new URL("./...", document.currentScript.src)`、`fetch(` 或 `.json`/`.lottie`/`.wasm`。
   - **原因**：瀏覽器「另存網頁」不會下載動態 `import()` 的檔案，必須在分析階段就先抓出缺漏清單。
3. **抽出內嵌邏輯**：除了外部 `.js` 檔，務必檢查 HTML 內的 `<script>`，許多關鍵的「跨 Section 接軌（overlap / override）」邏輯常直接寫在頁面內嵌腳本中。

### Step 3：交界點實測採樣（Live Checkpoint Sampling）

絕對不要只靠閱讀 minified JS 推算動畫座標，因為負邊距（Negative Margin）與前方區塊的 `pin` 會動態改變後方所有觸發點。

1. **列出全域捲動軸**：透過 `ego-browser` 在頁面執行 `ScrollTrigger.getAll()`（或對應引擎實例），取得每個觸發器的 `trigger`、`start`、`end`、`pin` 與 `scrub`。
2. **採樣交界狀態**：將頁面捲動到各 Section 交界前後（`top bottom`、`top top`、`unpin` 前 `100svh`），實際讀取目標元素的 `getComputedStyle`（`position`、`z-index`、`margin-top`、`opacity`、`transform`、`clip-path`、`filter`、`visibility`）。
3. **辨識跨區接軌手法**：重點檢查以下四種常見高級轉場模式：
   - **負邊距重疊**：下一個 Section 是否用 `margin-top: -100svh` / `-120svh` 提前切入上一個 `pin` 舞台。
   - **先溶解再 Unstick**：有色背景層是否在下一層進入頂部前先將 `opacity` 歸零，避免切出硬邊。
   - **Sticky 舞台 ＋ 佔位 Hold**：是否以 CSS `position: sticky` 搭配空佔位高度取代高耗能的 JS `pin`。
   - **統一 Ticker 驅動**：平滑捲動與動畫引擎是否共用同一個 `rAF` / `gsap.ticker`，避免畫面抖動。

### Step 4：效能審計與中立架構評估（Performance & Neutral Critique）

**立場原則**：嚴禁一味吹捧原站實作（如「極致流暢」、「神級架構」），也不要為反對而過度質疑。所有判斷必須以實測數據與原始碼事實為依據，客觀呈現「視覺效果背後的工程代價」與「其他可行途徑」。

1. **四維效能審計（僅報告實際觀測到的風險與優化點）**：
   - **載入速度與資源體積**：檢查首屏 JS/CSS 大小、字型數量與格式（例如 `.woff2` vs 未壓縮 `.otf`）、影片／WebGL／高解析圖片是否有 `IntersectionObserver` 延遲載入或直接阻塞首屏。
   - **CPU 與 Main Thread**：檢查 `rAF` 迴圈在元素離開視窗後是否有 `cancelAnimationFrame`（是否空轉）、捲動過程是否反覆讀取 `offsetTop`／`getBoundingClientRect()` 與寫入 `style` 造成 Layout Thrashing。
   - **GPU 與合成層（Compositing）**：區分純 GPU 合成屬性（`transform`、`opacity`）與可能觸發 Paint/Layout 的動畫屬性（`filter: blur()`、`clip-path`、`top/left/width/height`），並檢查 `will-change` 是否過度建立合成層。
   - **記憶體與資源清理**：檢查事件監聽器、`ResizeObserver` / `IntersectionObserver`、GSAP `ScrollTrigger.kill()`、Three.js `geometry / material / texture / renderer.dispose()` 是否成對釋放，避免 SPA 換頁或視窗縮放重建時發生記憶體洩漏。

2. **中立評估與替代途徑比較**：
   - 針對該網站的核心視覺效果，明確列出 **1～2 種可達成相同或近似效果的替代實作途徑**（例如：原生 CSS Scroll-Driven Animations `animation-timeline`、CSS `position: sticky` 取代 JS `pin`、GSAP `Flip` 取代手動計算 `getBoundingClientRect()`、或輕量 Canvas 2D／CSS 取代完整 Three.js）。
   - 客觀比較原站方案與替代途徑在**瀏覽器相容性、無障礙體驗（`prefers-reduced-motion`、鍵盤導覽、原生捲動列）、維護成本與效能**上的權衡。

### Step 5：輸出結構規範（圖解 ＋ 核心 Function 順序 ＋ 效能 ＋ 替代方案）

回覆使用者與撰寫 `CASE.md` 時，必須包含以下六個部分，禁止只用一句話帶過實現原理：

1. **全域捲動時間軸與空間疊層圖（Mermaid）**：標出實測視窗尺寸、各 Section 的 `scrollY` 區間、`z-index` 與重疊轉場區段。
2. **核心資料流／狀態機圖（Mermaid）**：呈現「捲動事件 → 進度／阻尼插值（Lerp）→ DOM / WebGL 更新」的計算迴圈（複雜互動可補充 `sequenceDiagram`）。
3. **核心 Function 運作順序深度拆解（文字 ＋ 好懂示意圖）**：
   - **禁止簡略帶過**：必須挑出該網站最關鍵的 **2～3 個核心 Function / 模組**，標註真實函式名稱與對應檔案路徑，**先畫出好懂的運作示意圖（Mermaid `flowchart TD` 或 `sequenceDiagram`）**，再依執行先後順序逐一拆解四個階段：
     1. **初始化階段**：量測並快取哪些幾何尺寸（如 `offsetTop`、`getBoundingClientRect`）、建立哪些狀態變數或 Observer。
     2. **觸發與輸入階段**：滾輪、觸控、路由切換或 `ScrollTrigger.onUpdate` 進來後，如何正規化數值並寫入目標狀態（`target`）。
     3. **逐幀計算順序（`rAF` / `ticker` / Timeline）**：每一幀依序執行哪些數學公式（取模循環、阻尼 Lerp、貝茲緩動、邊界判定、`scaleX/scaleY` 換算），以及最終寫入哪個 DOM 屬性或 Canvas API。
     4. **狀態切換與清理階段**：何時切換互動鎖定（如 `aria` / `pointer-events` / `visibility`），以及 `kill()` / `dispose()` / `close()` 如何釋放資源。
   - **圖解易讀與垂直排版原則**：
     - Mermaid 流程圖**一律優先使用垂直方向（`flowchart TD`）**，避免使用 `flowchart LR` 導致寬度過長、文字在螢幕上縮成一團。
     - 使用 `subgraph` 時，內部多個節點必須加上 `direction TB` 或用箭頭（`-->`）垂直串聯，避免 Mermaid 預設將無連線節點橫向並排而撐爆版面寬度。
     - 節點文字需用白話動詞搭配核心變數名稱（例如「截斷捲動並累加 deltaY 至 target」），並適當換行（`<br>` 或 `\n`），讓開發者不用先看壓縮碼就能秒懂運作順序。
4. **效能診斷摘要**：依實測與原始碼，條列載入、CPU、GPU 合成層與記憶體清理（`dispose` / `kill`）的實際表現與潛在風險。
5. **中立評估與替代實作途徑**：說明原站作法的工程取捨，並提出 1～2 個可替代的實現路徑與適用情境。
6. **可復用的實作公式**：將該網站的技術模式濃縮為 2～4 個通用前端公式，方便在 Mode B 移植使用。

### Step 6：本地可維護專案重構與歸檔

1. **保護原檔**：一律建立獨立資料夾，絕不覆蓋或刪除使用者原本下載的檔案。
2. **清理與補齊**：
   - 使用未執行前的乾淨 HTML，移除第三方追蹤（Plausible / GA）、機器人驗證（Turnstile / reCAPTCHA）與 SRI `integrity` 屬性。
   - 補齊 Step 2 發現的動態 `import()` 模組、CSS 內引用的外部 `.woff2` 字型與缺失圖片。
3. **媒體與字型瘦身（控制 Git 倉庫體積）**：
   - **影像壓縮**：本地 `source/` 內的點陣圖（`.png`/`.jpg`/`.webp`）若大於展示需求或超過 `150KB`，應以 `cwebp`、`sharp` 或 `sips` 轉為 `.webp` 並限制最大邊長（不超過 `1920px`），避免高解析原圖拖慢 Git 同步。
   - **字型精簡**：若網站原始載入大量未壓縮 `.otf`／`.ttf`，優先轉檔為 `.woff2`（可縮減約 60%～70% 體積）或僅保留頁面實際使用的字重，並同步更新 CSS `@font-face` 與路徑。
   - **原因**：本地靜態包的目的是學習動效與重現轉場，未壓縮的媒體與字型會讓跨電腦同步的 Git Repo 急速膨脹。
4. **模組化與格式化**：
   - 將內嵌 `<script>` 與外部 JS 依 Section 拆分為獨立檔案，CSS 統一本地化資源路徑。
   - 使用 Prettier 格式化 HTML / CSS / Section JS，並在關鍵轉場處加上繁體中文意圖註解（註解只說明角色與意圖，不寫死具體數值參數）。
5. **雙重驗證**：啟動本地開發伺服器（如 Vite，避免 `file://` CORS 阻擋 ES Module），再用 `ego-browser` 驗證 `scrollHeight`、`ScrollTrigger` 數量、動態 `<canvas>` 掛載與關鍵轉場數值皆與原站一致。
6. **歸檔登記**：將成品（不含 `node_modules` 與 `dist`）存入 `cases/<site-slug>/source/`，撰寫 `cases/<site-slug>/CASE.md`，並在 [INDEX.md](./INDEX.md) 新增一筆索引。
