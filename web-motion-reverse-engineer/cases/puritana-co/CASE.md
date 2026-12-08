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

## 三、 核心 Function 運作順序深度拆解（位於 `source/motion-core-readable.js`）

### 1. `ih()` Intro Loader 飛入對位（進站動畫）

```mermaid
sequenceDiagram
    participant UI as "Intro 遮罩 (ih)"
    participant Loop as "等待迴圈 h()"
    participant Logo as "Header Logo (logoImgRef)"

    UI->>UI: 計算螢幕正中央 P-Mark 初始框並 scale 0.5 -> 1 進場
    loop 直到 f >= 1 且 imagesLoaded === true
        UI->>Loop: 向下滑出 (y: t) 再從上方重置滑入 (y: -t -> 0)
    end
    Loop->>UI: 觸發飛躍函式 m() - P-Mark 先放大至 1.1
    UI->>Logo: 呼叫 getBoundingClientRect() 量測目標真實座標
    UI->>UI: 將遮罩飛向 Logo 座標與比例 (18.84 / 152)
    UI->>Logo: onPMarkLanded() 顯示 Header 並淡出遮罩
```

1. **初始化座標**：在 `useState` 依據 `window.innerWidth`（限制 `200~343px`）算出螢幕正中央的 P-Mark 容器 `left, top, width, height`。
2. **進場與等待循環 `h()`**：先用 `Z(s, { scale: [0.5, 1], opacity: [0, 1] })` 進場；接著進入 `while(!d)` 迴圈，只要 `f < 1` 或 `!c.current`（圖片尚未載入完成），就持續執行「向下滑出 `y: t, opacity: 0` → 從上方重置 `y: -t -> 0`」。
3. **飛向目標 `m()`**：一旦 `f >= 1 && imagesLoaded` 成立，先將 `overflow` 設為 `visible` 並把 P-Mark 放大到 `1.1`，接著即時呼叫 `logoImgRef.current.getBoundingClientRect()` 取得 Header Logo 實際位置，同時動畫縮放容器至 `left: t.left, top: t.top, width: t.width * (18.84 / 152)`。
4. **交棒與清理**：抵達後呼叫 `onPMarkLanded()` 解除 Header 隱藏，最後把遮罩 `opacity` 淡出為 `0` 並呼叫 `onExitComplete()` 卸載元件；`useEffect` cleanup 設 `d = true` 並 `clearTimeout`、`g.cancel()`。

### 2. `Mh()` 虛擬無限循環引擎 與 `Ih()` 邊界等比例擠壓

```mermaid
flowchart TD
    Init["1. S() 量測每列 offsetTop/height 與總高 p + 綁定 ResizeObserver"] --> Input["2. wheel / touchmove 攔截原生捲動並累加目標值 _"]
    Input --> Frame["3. rAF 幀迴圈 ee()"]
    Frame --> Auto{"是否有 Auto-Intro 驅動?"}
    Auto -->|"是 (前 3800ms)"| Bez["Ih() 依貝茲 Fh(s) 推進 5×vh"]
    Auto -->|"否"| Lerp["4. 阻尼追趕: v += (_ - v) * Dh"]
    Bez --> Lerp
    Lerp --> Wrap["5. 取模與邊界瞬移: 超出上下緣加減總高 p 回收列"]
    Wrap --> Move["6. 寫入列位移: translateY(ee px)"]
    Move --> Edge{"7. Ih() 偵測是否壓到視窗上下邊緣?"}
    Edge -->|"壓邊列 (a / o)"| Squash["算出露出比例 n - Row scaleY(n) 且內部媒體同步 scaleX(n)"]
    Edge -->|"完整在視窗內"| Reset["清除 transformOrigin 與 scaleX"]
```

1. **幾何量測 `S()`**：等待所有 `<img>`/`<video>` 載入後（並掛載 `ResizeObserver(S)`），以第一列為基準快取每列相對位移 `d[t] = offsetTop - m`、列高 `f[t] = offsetHeight` 及總高 `p`。
2. **事件攔截**：掛載 `{ passive: false }` 的 `wheel` 與 `touchmove` 監聽，呼叫 `e.preventDefault()` 阻斷原生捲動，只將 `deltaY` 累加到目標值 `_`。
3. **逐幀更新 `ee()`（`rAF`）**：
   - 若有 `scrollDriverRef`（例如 Intro 自動導覽 `Ih`）先執行並更新 `_`。
   - 執行指數阻尼追趕：`v += (_ - v) * Dh`。
   - 計算循環位移 `h = (v % p + p) % p` 與每列位置 `c = ((d[t] - h) % p + p) % p`；若 `c` 超出視窗上下邊界，則加減 `p` 將該列「瞬移回收」到另一端。
   - 計算視差修正 `ee = C + r * (y / 2 - w)`，寫入 `e.style.transform = translateY(ee px)`，最後呼叫 `onAfterTickRef.current(s.current, y)`。
4. **雙軸等比例擠壓（`Ih`）**：在 `onAfterTickRef` 找出頂部跨出螢幕上緣的列 `a` 與底部跨出螢幕下緣的列 `o`，計算露出比例 `n = clamp(1 + visualTop / itemHeight, 0, 1)`，將 `Row` 設為 `transformOrigin: 'top'`、`translateY(-offsetTop) scaleY(n)`，同時把內部媒體設為 `transformOrigin: 'top ' + side`、`scaleX(n)`（`o` 列則對稱錨定 `'bottom'`），確保卡片縮進螢幕邊角時完全不拉扁變形。
5. **清理階段**：`useEffect` cleanup 移除 `wheel` / `touch` 監聽、`cancelAnimationFrame(y)` 與 `w.disconnect()`。

---

## 四、 可移植開發公式（Mode B 實作參考）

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
