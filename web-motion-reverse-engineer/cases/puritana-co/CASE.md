# Puritana.co — 無限循環捲動、邊界擠壓與跨路由 Morph 案例指南

- **來源網址**：[https://www.puritana.co/](https://www.puritana.co/)
- **核心技術棧**：React 18 + React Router + Framer Motion (`motion/react`) + Lenis (已停用原生滾動，僅用於特定頁面) + 自研 Virtual Infinite Scroll (`rAF`)
- **實測基準**：`1680 × 805` 視窗，首頁 `window.scrollY` 全程為 `0`（改由 `wheel`/`touch` 驅動 `translateY` 循環與邊界 `scaleX/scaleY` 擠壓）

---

## 一、 全站轉場與路由狀態機架構

```mermaid
flowchart TB
    Start["進站 Intro Loader (ih)<br/>P-Mark SVG scale(0.5 → 1) 上下循環滑動"] -->|"imagesLoaded 完成"| Land["P-Mark 放大 1.1 → 飛向 Header Logo<br/>getBoundingClientRect() 精準對位"]
    Land -->|"onPMarkLanded"| HeaderCenter["Header (Hm) data-state='home'<br/>懸浮於視窗正中央 (top: 50%, left: 50%, x: -50%, y: -50%)"]

    HeaderCenter --> Feed["首頁無限循環畫廊 (Uh)<br/>Auto-Intro 滾動 5×vh (3800ms) + 邊界擠壓"]
    Feed -->|"點擊作品卡片"| RouteProject["路由切換至 /projetos/:slug"]
    HeaderCenter -->|"點擊導覽列 /projetos"| RouteIndex["路由切換至 /projetos (rg 無限文字列表)"]

    RouteProject -->|"Framer Motion Spring (bounce: 0.1)"| HeaderTop["Header data-state='project' / 'expanded'<br/>彈飛至左上角 (top: var(--body-padding), left: var(--body-padding))"]
    RouteIndex --> HeaderTop
    RouteProject --> Detail["作品彈層 (Jh)<br/>AnimatePresence opacity 淡入 + data-lenis-prevent 內部滾動"]
```

---

## 二、 核心資料流：虛擬無限捲動 ＋ 邊界等比例擠壓

```mermaid
flowchart LR
    Input["wheel / touchmove<br/>e.preventDefault()"] -->|"累加 target"| Lerp["rAF 阻尼迴圈 (Mh)<br/>v += (target - v) * Dh"]
    Lerp -->|"取模循環 h = (v % p + p) % p"| Wrap["邊界回收 (Wrap-around)<br/>超出視窗上下緣則 +- totalHeight (p)"]
    Wrap -->|"寫入列位移"| RowMove["Row transform: translateY(ee px)"]

    RowMove -->|"onAfterTickRef (Ih)"| EdgeCheck{"Row 是否壓在<br/>視窗上緣或下緣?"}
    EdgeCheck -->|"壓在上緣 (t === a)"| SquashTop["n = clamp(1 + visualTop / itemHeight, 0, 1)<br/>Row: origin top, translateY(-offsetTop) scaleY(n)<br/>Media: origin top + random(left|right), scaleX(n)"]
    EdgeCheck -->|"壓在下緣 (t === o)"| SquashBot["n = clamp((vh - visualTop) / itemHeight, 0, 1)<br/>Row: origin bottom, translateY(vh - h - offsetTop) scaleY(n)<br/>Media: origin bottom + random(left|right), scaleX(n)"]
    EdgeCheck -->|"完全在視窗內"| Normal["清除 transformOrigin 與 scaleX"]
```

---

## 三、 可移植開發公式（Mode B 實作參考）

1. **無捲動條的無限循環清單（Virtual Infinite Loop）**
   - 停用原生捲動（`lenis.stop()`），攔截 `wheel` 與 `touchmove`（`{ passive: false }`），將 `deltaY` 累加到 `target`，再用 `rAF` 做線性阻尼 `v += (target - v) * damping`。
   - 每個元素依 `((offsetTop - v) % totalHeight + totalHeight) % totalHeight` 計算位置，超出視窗上下邊界時加減 `totalHeight` 回收，永遠不改變 DOM 順序也不觸發重排（Reflow）。
   - 參考實作：`source/motion-core-readable.js`（`Mh` 函式）
2. **維持長寬比的邊界擠壓變形（Edge Squash）**
   - 當外層 Row 貼齊視窗邊緣並做 `scaleY(n)` 壓縮時，**同時對內部的圖片／影片做等比例 `scaleX(n)`**（搭配 `top left` / `top right` 等角落對齊），就能在畫面邊緣做出「縮小退場卻完全不拉扁變形」的膠囊縮放感。
   - 參考實作：`source/motion-core-readable.js`（`Ih` 函式）
3. **跨路由共用元素 Spring Morph（不靠 `layoutId`）**
   - Header 根據 `pathname` 切換 `data-state`（`home` 置中、`project`/`expanded` 靠左上），直接用 Framer Motion `animate={states[state]}` ＋ `transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}`，比 `layoutId` 更穩定可控。
   - 參考實作：`source/motion-core-readable.js`（`Hm` 元件）
4. **Intro Loader 精準接軌頁面 Logo**
   - 載入完成後，用 `logoImgRef.current.getBoundingClientRect()` 即時量測目標位置，將全螢幕置中的 P-Mark 動畫飛到目標座標與縮放比後，再切換 Header 顯示並淡出遮罩。
   - 參考實作：`source/motion-core-readable.js`（`ih` 元件）
5. **導覽列文字雙軌滑動 Hover**
   - 外層 `.clip` 設 `overflow: hidden`，Hover 時先將文字往下滑出 `y: "110%"`（`easeIn`），完成後瞬間移至 `y: "-110%"` 再滑回 `0%`（`easeOut`），並用遞增 `ref` 計數器防止滑鼠快速移入移出造成動畫打架。
   - 參考實作：`source/motion-core-readable.js`（`Im` 元件）

---

## 四、 效能診斷摘要（實測與原始碼審計）

* **載入與資源體積**：
  * JS Bundle 總計僅 **444 KB**（已包含 React 18、React Router、Framer Motion 與 Lenis），CSS 僅 **9.6 KB**，程式碼相當輕量。
  * **缺點**：一次載入 **16 支未壓縮的 `.otf` 字型檔**（合計約 `2.4 MB`），若轉為 `.woff2`（或改用 Variable Font）可大幅減少網路傳輸時間。此外首頁 `Uh` 需等待全部媒體載入完成才結束 Intro Loader，弱網環境下會延長首屏可用時間。
* **CPU 與 Main Thread**：
  * `Mh` 無限捲動迴圈在初始與 `ResizeObserver` 時預先快取 `offsetTop` 與 `offsetHeight`，捲動過程的每一幀只讀取純數值陣列並寫入 `transform`，**完全不觸發 Layout Reflow**。
* **GPU 與合成層**：
  * `Mh` 與 `Ih` 僅操作 `transform`（`translateY`、`scaleX`、`scaleY`）與 `opacity`，全部走 GPU 合成層，表現極佳。
* **記憶體與無障礙**：
  * `Mh` 在 React `useEffect` cleanup 中完整清理 `cancelAnimationFrame`、`ResizeObserver.disconnect()` 與 `wheel`/`touch` 事件監聽，無記憶體洩漏風險。
  * **顯著缺點（無障礙與原生體驗）**：程式碼中**完全沒有 `prefers-reduced-motion` 處理（0 處）**；且首頁停用原生捲動（`lenis.stop()` + `e.preventDefault()`），導致原生捲動條消失，鍵盤 `Space` / `PageDown` / `Home` / `End` 皆無法捲動畫廊。

---

## 五、 中立架構評估與替代實作途徑

* **整體評價**：以極精簡的程式碼實現了高度辨識度的「無限循環畫廊 ＋ 不變形邊界擠壓」，GPU 合成效率非常高；但這種「完全接管捲動」的設計犧牲了瀏覽器原生捲動條、鍵盤操作與動態減弱（Reduced Motion）無障礙支援，比較適合實驗性質的創意作品集，不建議直接套用在重閱讀或強調無障礙的商業網站。
* **替代途徑 1（保留原生捲動與無障礙）**：
  * 使用 **原生捲動 ＋ `IntersectionObserver` 哨兵節點**（或虛擬列表緩衝區）來達成無限循環，讓使用者仍可拖曳捲動條與使用鍵盤操作。
* **替代途徑 2（純 CSS 邊界縮放）**：
  * 若不需要「維持長寬比的雙軸 `scaleX + scaleY` 隨機角落縮放」，單純的邊緣進退場縮放與淡出可用 **CSS Scroll-Driven Animations（`animation-timeline: view()`, `animation-range: entry / exit`）** 完成，完全不需要自己寫 `rAF` 數學迴圈。

---

## 六、 本地 Source 說明

* 完整靜態執行檔位於 `source/public/`（含全部 16 支 `HelveticaNowText` `.otf` 字型與 Logo SVG，圖片／影片由原站 Sanity CDN 串流）。
* 格式化且可閱讀的核心動效原始碼已單獨抽離於 `source/motion-core-readable.js`。
* 啟動本地預覽（需注意此專案為編譯後靜態包，可於 `source/` 執行 `npx vite --port 5174` 瀏覽）。
