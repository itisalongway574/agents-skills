# Varsity.vc — 動態轉場與 Three.js 捲動編排案例指南

- **來源網址**：[https://www.varsity.vc](https://www.varsity.vc)
- **核心技術棧**：Lenis + GSAP (`ScrollTrigger`, `SplitText`, `DrawSVG`, `MotionPath`) + Three.js r160 + 原生 CSS `position: sticky`
- **實測基準**：`1680 × 805` 視窗，總捲動高度 `18542px`，共 `13` 個 `ScrollTrigger`

---

## 一、 全域捲動時間軸與空間疊層圖

```mermaid
flowchart TB
    subgraph L1["1. Hero 舞台 (0 ~ 6310px)"]
        H1["0 ~ 4700px<br/>pin: .stage (Ot = 3300 + 1400 + 100svh)<br/>九宮格揭露 → 詞彙飛入 → Headline 進場"]
        H2["4700 ~ 5505px (最後 100svh)<br/>.zoom scale → 0.58<br/>.headline scale → 0.6, blur(8px), opacity → 0"]
    end

    subgraph L2["2. Manifesto & 3D 繩索舞台 (.hero-overlap: margin-top: -100svh, z-index: 2)"]
        M1["4700 ~ 5505px (重疊入場區)<br/>.backers (#F6F6F6) 從底部滑入覆蓋 Hero<br/>t.enterTarget: 0 → 1"]
        M2["5505 ~ 7705px (pin: #manifesto, +2200px)<br/>0 ~ 40.9% (900px): .co 項目垂直輪播<br/>40.9% ~ 100% (1300px): [data-manifesto-row] 上移 -60vh 淡出"]
        C1["cords-stage (position: sticky; top: 0; z-index: 3)<br/>Three.js 3D 繩索隨 t.exit 最後階段淡出"]
    end

    subgraph L3["3. Principles 宣言區 (margin-top: -120svh, 透明背景)"]
        P1["6739 ~ 7544px (提前重疊進場)<br/>.backers (#F6F6F6) 從 opacity: 1 → 0 溶解<br/>露出底層白色 body，避免 unstick 露出邊界"]
        P2["7544 ~ 8027px (.principles-hold: 60svh)<br/>.principles-stage (sticky) 鎖住視窗<br/>.principles 從 scale(0.94), opacity:0 → scale(1), opacity:1"]
        P3["8745 ~ 9549px<br/>DrawSVGPlugin 繪製 .sig 手寫簽名"]
    end

    subgraph L4["4. Pillars 卡片堆疊 (9549 ~ 11960px)"]
        PL["原生 CSS position: sticky 依序疊加<br/>GSAP scrub 控制 .pillars_word 進場放大與退場上移<br/>退場時保留 (n-1-i)*2rem 間距一起滑出"]
    end

    H1 --> H2
    H2 -. "同時發生 (overlap -100svh)" .-> M1
    M1 --> M2
    M2 -. "提前 20svh 切入 (overlap -120svh)" .-> P1
    M2 --- C1
    P1 --> P2 --> P3 --> PL
```

---

## 二、 核心資料流與阻尼迴圈（Manifesto + Three.js）

```mermaid
flowchart LR
    ST1["ScrollTrigger (pin: true, +2200px)<br/>onUpdate(e)"] -->|progress <= 900/2200| S1["t.slide / t.sliderPos<br/>切換 .co 項目"]
    ST1 -->|progress > 900/2200| S2["t.exitTarget (0 → 1)"]
    ST1 -->|getVelocity| S3["t.energy (繩索擺動能量)"]
    ST2["ScrollTrigger (top bottom → top top)<br/>onUpdate(o)"] --> S4["t.enterTarget (0 → 1)"]

    S1 & S2 & S3 & S4 --> RAF["rAF 阻尼迴圈 F()"]
    RAF -->|"t.exit += (t.exitTarget - t.exit) * 0.07"| DOM1["[data-manifesto-row]<br/>translateY(-60vh) & opacity → 0"]
    RAF -->|"I = (t.exit - 0.7)/0.3"| DOM2["3D Canvas 淡出<br/>opacity → 0, visibility: hidden"]
    RAF -->|"d.frame(t)"| Three["Three.js 繩索物理更新"]
```

---

## 三、 核心 Function 運作順序深度拆解

### 1. `se()` 與時間軸 `b`（位於 `source/public/js/sections/hero.js`）

```mermaid
flowchart TD
    S1["1. 初始化與清理 - kill 舊 Trigger 與 SplitText revert"] --> S2["2. 動態建置 DOM - 6格 .item + 飛入詞彙 + 格線 + SplitText"]
    S2 --> S3["3. 播進場動畫 U - 底圖縮回 scale 1 且文字滑入後移除遮罩"]
    S3 --> S4["4. 綁定主捲動軸 b - pin .stage, 總長 3300 + 1400 + 100svh"]
    S4 --> S5{"5. onUpdate 即時判斷進度"}
    S5 -->|"progress <= 0.0001"| L1["ai true - 啟用導覽列點擊"]
    S5 -->|"progress >= 0.75"| L2["xi - 啟動標籤 MotionPath 漂浮"]
    S4 --> S6["6. 最後 100svh 退場 - .zoom 縮至 0.58 且 .headline 模糊淡出"]
```

1. **初始化與清理**：先呼叫 `b.scrollTrigger.kill()`、`D.revert()`、`q.revert()` 清除舊的 ScrollTrigger 與 SplitText 包裝，量測 `.stage` 寬高與 `be/Se`（底圖自然尺寸）算出 `cover` 比例與置中偏移 `Le, De`。
2. **動態建置 DOM**：建立 6 格 `.item`（內含 `.media` 與 `.dim`）、飛入詞彙 `.item--fly`（`p` 與 `d` 陣列）、格線 `.gridlines` 與導覽 `.navrow`，並對 `.hero-title` 與 `.headline` 執行 `SplitText`。
3. **進場動畫 `U`**：先建立並執行 `U` Timeline（`.intro-img__photo` 從 `scale: 1.28` 縮回 `1`，格線 `scaleX/scaleY` 展開，文字 `yPercent: 110 -> 0`），完成後移除 `.intro-img`。
4. **捲動時間軸 `b`（`pin: m, scrub: .3`）**：總捲動距離 `Ot = 3300 + 1400 + ke`（`ke` 為視窗高度）：
   - 前段將標題、格線、Topbar 移出，`.final-bg` 淡入，指定格子展開 `.fill` 並飛往指定座標形成標籤。
   - 後段 `.headline` 逐行進場後，於最後 `ke` 距離內同步執行 `.zoom` `scale -> 0.58`、`.headline` `scale -> 0.6`＋`filter: blur(8px)`＋`opacity -> 0`，為下方 `.hero-overlap`（`-100svh`）讓出畫面。
5. **事件與鎖定**：`onUpdate` 根據 `u.progress <= 1e-4` 切換 `ai()`（控制導覽連結 `tabindex` 與點擊有效），並於 `u.progress * Ot / 3300 >= 0.75` 啟動標籤漂浮 `Mt()`（GSAP `MotionPathPlugin`）。

### 2. `F()` 與 `take()`（位於 `source/public/js/sections/manifesto.js` 與 `principles-transition.js`）

```mermaid
sequenceDiagram
    participant ST as ScrollTrigger
    participant RAF as "manifesto.js F()"
    participant DOM as "DOM & Three.js Canvas"
    participant PT as "principles-transition.js take()"

    ST->>RAF: onUpdate 寫入 t.enterTarget, t.slide, t.exitTarget, t.energy
    loop 每一幀 requestAnimationFrame
        RAF->>RAF: Lerp 阻尼平滑 (exit * 0.07, enter * 0.12, energy * 0.94)
        RAF->>DOM: 更新 .co 位置/縮放與 [data-manifesto-row] 上移 -60vh
        RAF->>DOM: t.exit > 0.7 時淡出 Three.js Canvas 並呼叫 d.frame(t)
    end
    PT->>ST: 輪詢取得舊 sig Trigger 並 kill 舊原則區觸發器
    PT->>ST: 重建 .backers 溶解 (top bottom -> top top) 與 .principles 放大進場
```

1. **輸入寫入目標（`manifesto.js`）**：第一個 `ScrollTrigger`（`pin: true, +2200px`）在 `onUpdate` 將 `progress` 拆成 `t.slide`（前 `900/2200`）與 `t.exitTarget`（後 `1300/2200`），並由 `getVelocity()` 累加 `t.energy`；第二個 `ScrollTrigger`（`top bottom -> top top`）寫入 `t.enterTarget`。
2. **逐幀阻尼迴圈 `F()`**：每幀執行 `t.energy *= 0.94`、`t.exit += (t.exitTarget - t.exit) * 0.07`、`t.enter += (t.enterTarget - t.enter) * 0.12`；依序更新每個 `.co` 的 `translateY/scale/opacity`，再將 `[data-manifesto-row]` 上推 `-60vh` 並淡出，最後在 `t.exit > 0.7` 時把 Three.js `<canvas>` 淡出並呼叫 `d.frame(t)`。
3. **跨區接管 `take()`（`principles-transition.js`）**：輪詢取得 `principles.js` 建立的 `sig` ScrollTrigger，將其與舊 Section Trigger 一併 `kill()`，改建三個新觸發器：`.backers` 在 `top bottom -> top top` 溶解為 `opacity: 0`；`.principles` 在 `top top -> +=60svh` 放大淡入；`sigStart()` 抵達時播放 `DrawSVG` 簽名。

---

## 四、 可移植開發公式（Mode B 實作參考）

1. **Lenis × GSAP 同頻驅動（消滅果凍抖動）**
   - 關閉 Lenis `autoRaf`，改由 `gsap.ticker.add(t => lenis.raf(t * 1000))` 與 `gsap.ticker.lagSmoothing(0)` 驅動，並在 `lenis.on("scroll", ScrollTrigger.update)` 同步。
   - 參考實作：`source/public/js/vendor/smooth-1.0.2.js`
2. **負邊距重疊（Negative Margin Overlap）**
   - 下一個 Section 設 `margin-top: -100svh`（或 `-120svh`），讓它在上一個 Section 還在 `pin` 的最後階段就從底部無縫滑入。
   - 參考實作：`source/public/assets/css/main.css`（`.hero-overlap`、`.principles-section`）
3. **先溶解再 Unstick（無接縫背景切換）**
   - 前一層的有色背景（`.backers`）不在結束時直接捲走，而是在下一個透明 Section 的 `start: "top bottom", end: "top top"` 區間內用 `scrub: true` 把 `opacity` 降至 `0` 並設 `visibility: hidden`。
   - 參考實作：`source/public/js/sections/principles-transition.js`
4. **Sticky 舞台 ＋ 佔位 Hold 取代多餘 Pin**
   - 用 CSS `position: sticky; top: 0` 搭配一個設定高度的佔位元素（`.principles-hold: 60svh`），再用 `ScrollTrigger scrub` 驅動進退場，比大量使用 GSAP `pin: true` 更穩定且易於做 RWD。
   - 參考實作：`source/public/js/sections/pillars-sticky.js`、`source/public/js/sections/principles-transition.js`
5. **Three.js 延遲載入與獨立視差**
   - 使用 `IntersectionObserver({ rootMargin: "400px" })` 才動態 `import()` Three.js 場景模組，避免首屏卡頓。
   - 若頁面後方有不受前方 `pin` 干擾的視差需求（如 `talent-parallax.js`），改用 `IntersectionObserver` + `rAF` 讀取 `getBoundingClientRect()` 計算進度。

---

## 四、 效能診斷摘要（實測與原始碼審計）

* **載入與資源體積**：
  * 圖片資產（`2.1 MB`，多為 `.webp`/`.svg`）與字型（`120 KB`，3 支 `.woff2`）控制得相當精簡。
  * **缺點**：JS 總量達 **1.8 MB**（含 jQuery、Webflow runtime、GSAP 全家桶），且 `scenes-manifesto.js` 與 `scenes.js` **各自獨立打包了一整份 Three.js r160**，造成重複下載與解析開銷。
* **CPU 與 Main Thread**：
  * `scenes-manifesto.js`、`scenes.js` 與 `talent-parallax.js` 皆正確使用 `IntersectionObserver` 延遲載入或在離屏時暫停 `rAF`。
  * **缺點**：`manifesto.js` 的 `requestAnimationFrame(F)` 迴圈未依 `t.visible` 暫停，捲離後仍持續空轉計算 Lerp；此外 `principles-transition.js` 透過輪詢等待 `principles.js` 建立 `ScrollTrigger` 後再 `kill()` 重建，增加初始化計算成本。
* **GPU 與合成層**：
  * 絕大多數位移與縮放皆使用 `transform` 與 `opacity`（GPU 合成）。
  * **注意點**：`hero.js` 退場階段對 `.headline` 執行動畫 `filter: blur(8px)`，以及 `portfolio.js` / `footer-reveal.js` 使用 `clip-path: inset(...)` 動畫，在低階裝置或大面積區域上會增加 GPU Raster/Paint 負擔。
* **記憶體與無障礙**：
  * `hero.js` 在 `resize` 重建時有完整呼叫 `ScrollTrigger.kill()` 與 `SplitText.revert()`；`portfolio.js` 與 `events.js` 亦有回傳清理函式呼叫 `dispose()`。
  * **無障礙表現良好**：9 個核心互動／轉場腳本皆有實作 `prefers-reduced-motion: reduce` 降級保護。

---

## 五、 中立架構評估與替代實作途徑

* **整體評價**：這套架構是為了在 **Webflow 限制下** 強行拼裝出「電影級跨區轉場」的結果（利用負邊距 `-100svh/-120svh` 與內嵌腳本接管既有腳本）。視覺接軌極為細膩，但代價是**狀態高度耦合**——只要某個 Section 高度調整，就必須同步校對負邊距與覆寫腳本。
* **替代途徑 1（自建工程化專案時）**：
  * 將各 Section 拆成獨立模組並**共用單一 `three` 套件實例**，避免雙份 Three.js Bundle。
  * 用統一的 Timeline Controller 管理 Hero → Manifesto → Principles，取代「先建立再 `kill()` 覆寫」的 Patch 寫法。
* **替代途徑 2（追求極致輕量、不要 WebGL 時）**：
  * Hero 退場與 Principles 進場的視覺層疊，可用原生 **CSS `position: sticky` ＋ CSS Scroll-Driven Animations（`animation-timeline: view()`）** 實作，能把 JS 體積砍掉 80% 以上，且完全不依賴 GSAP `pin`。

---

## 六、 本地 Source 啟動方式

```bash
cd source
npm install
npm run dev
```
