# 動態網站拆解與實戰知識庫索引（Motion Index）

本檔案記錄所有已拆解歸檔的網站案例與可復用技術模式。進行開發實作（Mode B）時，先查閱下表定位對應案例，再按需讀取該案例的 `CASE.md` 與 `source/`。

---

## 案例總覽（Case Studies）

| 案例代號 | 網站 | 核心技術棧 | 核心轉場與動態亮點 | 指南與原始碼 |
| :--- | :--- | :--- | :--- | :--- |
| `varsity-vc` | [varsity.vc](https://www.varsity.vc) | Lenis + GSAP (`ScrollTrigger`, `SplitText`, `DrawSVG`, `MotionPath`) + Three.js r160 + Native Sticky | 1. Lenis × `gsap.ticker` 同頻同步<br>2. Hero 縮放淡出 ＋ `-100svh` 負邊距蓋板接軌<br>3. `-120svh` 負邊距 ＋ `.backers` 背景先溶解再 Unstick<br>4. Three.js `IntersectionObserver` 延遲載入與 `rAF` 阻尼物理更新<br>5. 原生 `position: sticky` 卡片堆疊 ＋ 佔位 Hold | [CASE.md](./cases/varsity-vc/CASE.md) / [source](./cases/varsity-vc/source/) |
| `puritana-co` | [puritana.co](https://www.puritana.co/) | React + React Router + Framer Motion (`motion/react`) + 自研 Virtual Infinite Scroll (`rAF`) | 1. 無捲動條虛擬無限循環畫廊（Wrap-around + Lerp）<br>2. 邊界等比例擠壓（Row `scaleY` ＋ Media `scaleX` 隨機角落縮放）<br>3. Intro P-Mark `getBoundingClientRect()` 精準飛入對位<br>4. Header 跨路由置中 ↔ 左上角 Spring Morph<br>5. 導覽列文字雙軌滑動 Hover | [CASE.md](./cases/puritana-co/CASE.md) / [source](./cases/puritana-co/source/) |
| `wrdlss-club` | [wrdlss.club](https://wrdlss.club/) | Modulato SPA + Mulberry32 PRNG 網格 + Canvas 2D (極小 Echo 採樣) + `ImageBitmap` Ref-Count 快取 + Web Audio | 1. Fibonacci 權重程式化動態網格生成<br>2. `10×41` / `23×57` px 極小離屏 Canvas 像素化與模糊呼應<br>3. `createImageBitmap` 縮圖與引用計數 GPU 記憶體回收<br>4. `requestIdleCallback` 背景預載紋理與 Chunks | [CASE.md](./cases/wrdlss-club/CASE.md) / [source](./cases/wrdlss-club/source/) |
| `superlocaldesign-com` | [superlocaldesign.com/en](https://www.superlocaldesign.com/en) | Next.js + Lenis (`autoRaf: false`) + Tempus 統一排程 + Three.js + Native Sticky | 1. Tempus × Lenis 統一 `rAF` 排程（`scroll → simulate → layout`）<br>2. Hero 83 點陣字標 `InstancedMesh` 變形 3D 雲層並跨區匯聚至硬幣座標<br>3. `requestIdleCallback` 延遲掛載 3D 硬幣 ＋ 雙欄名單圓弧避讓（`--x`）<br>4. Sticky 卡片堆疊（`--y` / `--cut`）＋ 邊緣頂起硬幣接軌<br>5. 離屏 WebGL 烘焙 24 幀 Sprite Sheet 驅動 2D 硬幣雨 | [CASE.md](./cases/superlocaldesign-com/CASE.md) / [source](./cases/superlocaldesign-com/source/) |

---

## 技術維度快速檢索（Pattern Lookup）

當需要實作特定動態需求時，可快速對應到已驗證的案例原始碼：

- **平滑捲動與 ScrollTrigger 同步（不抖動）** → `varsity-vc`（`public/js/vendor/smooth-1.0.2.js`）
- **跨 Section 無縫重疊轉場（Negative Margin + 背景溶解）** → `varsity-vc`（`public/js/sections/principles-transition.js`、`public/assets/css/main.css`）
- **捲動進度餵給 Three.js 並做 Lerp 阻尼平滑** → `varsity-vc`（`public/js/sections/manifesto.js` + `scenes-manifesto.js`）
- **Sticky 卡片堆疊 ＋ 視差文字進出** → `varsity-vc`（`public/js/sections/pillars-sticky.js`）
- **無 ScrollTrigger 干擾的獨立視差（不受前方 Pin 影響）** → `varsity-vc`（`public/js/sections/talent-parallax.js`）
- **Clip-path 彈簧追蹤與捲動揭露** → `varsity-vc`（`public/js/sections/portfolio.js`、`footer-reveal.js`）
- **無捲動條虛擬無限循環列表（Infinite Scroll + Edge Squash）** → `puritana-co`（`motion-core-readable.js` `Mh` & `Ih`）
- **Intro Loader 飛入對位 ＋ 跨路由 Header Spring Morph** → `puritana-co`（`motion-core-readable.js` `ih` & `Hm`）
- **導覽列文字雙軌滑動 Hover（Anti-race 計數器）** → `puritana-co`（`motion-core-readable.js` `Im`）
- **雙欄文字沿 3D 圓形物件輪廓自動避讓** → `superlocaldesign-com`（`source/js/sections/lineup-coin.js`）
- **離屏 WebGL 烘焙 Sprite Sheet 降載 2D 物理粒子** → `superlocaldesign-com`（`source/js/sections/footer-rain.js`）
- **跨 Section 座標橋接（粒子飛入下一區 3D 物件 / 卡片頂起接軌）** → `superlocaldesign-com`（`source/js/core/bridge.js`、`source/js/sections/schedule-stack.js`）
