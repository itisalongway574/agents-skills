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

## 三、 可移植開發公式（Mode B 實作參考）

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

## 四、 本地 Source 啟動方式

```bash
cd source
npm install
npm run dev
```
