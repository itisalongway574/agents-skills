# Superlocal 2026 (`superlocaldesign.com/en`) 動態架構逆向拆解

- **目標網站**：[https://www.superlocaldesign.com/en](https://www.superlocaldesign.com/en)
- **框架與引擎**：Next.js (App Router + Turbopack) + Lenis (`autoRaf: false`) + Tempus 統一排程器 + Three.js (`@react-three/fiber`) + GSAP (輔助 `SplitText` / `ScrollTrigger`) + Tailwind CSS v4
- **實測視窗基準**：`1680 × 805`（總捲動高度 `15282px`，亦於 `1680 × 940` 進行交界點採樣）
- **本地可維護重構包**：[`source/`](./source/)

---

## 1. 全域捲動時間軸與空間疊層圖

本網站不依賴傳統的全頁 JS `pin` 佔位，而是採用 **「長軌道外層 Section ＋ 內層 `position: sticky` 舞台」** 搭配 **跨區座標橋接器（`coinTarget` / `coinAnchor` / `coinBounce`）**，讓上一個區域的 WebGL 粒子在退場時精準匯入下一個區域的 3D 硬幣座標。

```mermaid
flowchart TD
    subgraph S1["1. #sprlcl (Hero 雲層與字標)\nscrollY: 0 ~ 5468px | height: 679.2svh"]
        direction TB
        H1["hero-sky (sticky, top: 0, h: 100dvh)"] --> H2["Intro 變形:\n83 點陣字標 SPRLCL -> 3D 雲層球體"]
        H2 --> H3["pLeave 退場:\n圓盤依 stagger 收斂飛入 coinTarget"]
    end

    subgraph S2["2. #lineup (講者名單與 3D 硬幣)\nscrollY: 5468 ~ 7126px | height: 1658px"]
        direction TB
        L1["coin-pin (sticky, top: 50dvh, z-index: 1)"] --> L2["3D Coin\n(requestIdleCallback 延遲掛載)"]
        L2 --> L3["雙欄名單 .lineup-name:\n圓弧輪廓避讓 --x"]
    end

    subgraph S3["3. #cronograma (日程卡片堆疊)\nscrollY: 7126 ~ 12627px | z-index: 10"]
        direction TB
        C1["schedule-stage\n(sticky, top: 0, h: 100dvh, overflow: clip)"] --> C2["5 日卡片 [data-day]:\n--y 推進 + --cut 裁切 + 游標光影"]
        C2 --> C3["退場:\n負 margin-bottom + stage clip-path inset"]
    end

    subgraph S4["4. #sponsors & #experiencias\nscrollY: 12627 ~ 14474px"]
        direction TB
        P1["Partners 跑馬燈與體驗資訊靜態流"]
    end

    subgraph S5["5. Footer (2D 硬幣雨)\nscrollY: 14474 ~ 15282px | height: 805px"]
        direction TB
        F1["離屏 Three.js 烘焙 24 幀 Sprite Sheet\n完成後立即 loseContext"] --> F2["2D Canvas 物理模擬\n+ drawImage 繪製硬幣雨"]
    end

    H3 -- "publishCoinTarget(cx, cy, d)" --> L2
    C1 -- "publishCoinAnchor & publishCoinBounce" --> L2
    C3 -- "負 margin-bottom 無縫銜接" --> P1
    P1 --> F1
```

---

## 2. 核心資料流與統一幀排程（Tempus × Lenis）

原站將 Lenis 的 `autoRaf` 關閉，統一交由 `Tempus` 在單一 `requestAnimationFrame` 迴圈內依序執行：`scroll (0)` → `simulate (1)` → `layout (2)`，徹底消除平滑捲動與 WebGL / DOM 幾何計算不同步造成的畫面抖動。

```mermaid
flowchart TD
    W["使用者滾輪 / 觸控"] --> L["Lenis (autoRaf: false)"]
    T["Tempus 主迴圈 (rAF)"] --> O0["Order 0: scroll\nlenis.raf(time) -> ScrollTrigger.update()"]
    L -. "提供捲動位置" .-> O0
    O0 --> O1["Order 1: simulate\nHero Cloud / 3D Coin / Footer Rain 物理更新"]
    O1 --> O2["Order 2: layout\nLineup 圓弧避讓 --x / Schedule --y & --cut"]
    O2 --> DOM["寫入 CSS Custom Properties\n與執行 WebGL Render"]
```

---

## 3. 核心 Function 運作順序深度拆解

### 核心模組 A：Hero 區「SPRLCL」字標變形與跨區匯聚（`mod_6491` + `hero_cloud`）

```mermaid
flowchart TD
    A["1. 初始化階段\n建立 83 個 INTRO_DOTS InstancedMesh 與雲層圓盤\nIntroLock 暫停 Lenis (e.stop)"] --> B["2. 觸發與輸入階段\n計時器推進 Intro 進度\nscroll 事件正規化 a = -top / (h - vh)"]
    B --> C["3. 逐幀計算順序\nwordPose/discPose 插值飛入 3D 球體\n解鎖 Lenis -> 捲動推進相機 Z 軸\npLeave 階段 lerping 至 coinTarget"]
    C --> D["4. 狀態切換與清理\n離開視窗暫停模擬 (d.current = false)\n卸載時 dispose geometry/material/texture"]
```

1. **初始化階段**：
   - `IntroLock`（`mod_42863`）在掛載時呼叫 `lenis.stop()`，並以 `MutationObserver` 監聽 `#sprlcl[data-intro]`，另設 `introCeilingMs` 超時保險防止鎖死。
   - `planIntro` 依隨機種子分配字標圓點（`INTRO_DOTS`）與雲層圓盤的對應表（`discOfDot` / `dotOfDisc`）。
2. **觸發與輸入階段**：
   - 捲動監聽器計算正規化進度 `a = clamp(-rect.top / (rect.height - innerHeight), 0, 1)`，寫入 `--read`、`--leave`、`--fly` 等 CSS 變數控制文字標語顯隱。
   - 透過 `subscribeCoinTarget` 即時接收下方 `#lineup` 硬幣的螢幕座標 `(cx, cy)`。
3. **逐幀計算順序**：
   - 進場時（`onFloorMs` + `holdMs` + `morphMs`），`discPose` 將選中的圓盤從字標 2D 座標以三次緩動飛入 3D 雲層球體 `discHome`，同時將著色器 `uInk` 從 `1` 降為 `0`。
   - 當捲動進入 `pLeave`（`a > U.close`）時，將 `coinTarget` 轉為相機空間投影點 `sinkPos`，各圓盤依 `lag` 錯峰（stagger）收斂飛入下一區的硬幣中心。
4. **狀態切換與清理**：
   - 當 `#sprlcl` 離開視窗範圍（`rect.bottom <= 0 || rect.top >= innerHeight`）時停用渲染更新；卸載時依序 `.dispose()` 幾何體、材質、貼圖並移除事件監聽。

---

### 核心模組 B：Lineup 3D 硬幣延遲掛載與名單圓弧避讓（`mod_61883`）

```mermaid
sequenceDiagram
    participant Idle as requestIdleCallback
    participant Coin as 3D Coin (Three.js)
    participant Bridge as 跨區橋接器
    participant List as 雙欄名單 (.lineup-name)

    Idle->>Coin: 閒置時才建立 WebGLRenderer 與載入 coin-wear.jpg
    loop Tempus tickOrder.layout (僅 scroll/resize 觸發 dirty)
        List->>List: 依垂直距離 normY 與圓弧公式算出水平推開量 --x
        Bridge->>Coin: 讀取 Cronograma coinAnchor 與 coinBounce 計算 --coin-lift
        Coin->>Bridge: publishCoinTarget(cx, cy, width) 回傳給 Hero 區
    end
```

1. **初始化階段**：
   - `CoinCanvas` 使用 `requestIdleCallback(..., { timeout: 2000 })` 延遲建立 3D 硬幣，避免首屏同時啟動兩個 WebGL Context 造成卡頓。
   - 預先快取所有 `.lineup-name` 的 `offsetWidth` 與中心垂直偏移 `oy`，避免每幀重複讀取造成 Layout Thrashing。
2. **觸發與輸入階段**：
   - 僅在 `scroll` 或 `resize` 事件將 `dirty` 設為 `true` 時才於 `Tempus` layout 階段重算幾何，靜止時零 DOM 寫入。
   - 桌面版透過 `pointerenter` / `focus` 顯示講者膠囊標籤並切換硬幣背面；行動版則依捲動位置自動鎖定 `.is-near` 項目。
3. **逐幀計算順序**：
   - **圓弧避讓公式**：計算名單項目中心與硬幣中心 `K` 的垂直距離比 `n = Math.min(1, Math.abs(listTop + oy - K) / Y)`，再透過圓弧方程式 `r = Z + (X - Z) * Math.sqrt(1 - n * n)` 算出水平偏移量 `--x`，並夾限不超出螢幕邊緣。
   - **跨區頂起接軌**：當下方 `#cronograma` 進入其 `coinAnchor.from` 閾值時，計算 `--coin-lift` 將硬幣向上頂起，並在卡片邊緣接觸硬幣時觸發 `setSpillRise` 與光暈變色。
4. **狀態切換與清理**：
   - 監聽 `webglcontextlost` 防止瀏覽器回收 Context 報錯；卸載時停止 `Tempus`、`disconnect()` Observer 並呼叫 `u.renderer.dispose()`。

---

### 核心模組 C：Cronograma Sticky 卡片堆疊與離屏硬幣烘焙（`mod_22088` + `mod_95019`）

```mermaid
flowchart TD
    subgraph SG_C["ScheduleStack (mod_22088)"]
        direction TB
        M["1. measure()\n量測各日 band/body 高度\n設定 --schedule-h 與負 margin-bottom\npublishCoinAnchor()"] --> U["2. update() 逐幀計算\n計算每張卡片 enterY、open、gone、roll\n寫入 --y 與 --cut (clip-path)"]
        U --> E["3. 無縫退場\nstage 設定 clip-path: inset(0 0 tail 0)\n平順露出下方 #sponsors"]
    end

    subgraph SG_F["Footer CoinRain (mod_95019 + mod_84121)"]
        direction TB
        F1["Footer 離屏烘焙 (mod_95019)\n暫存 WebGL 畫 24 幀 -> 2D Sprite Sheet\n立即 loseContext() 釋放 GPU"] --> F2["CoinRain (mod_84121)\n僅在 Footer 進視窗時執行 2D 物理與 drawImage"]
    end

    SG_C --> SG_F
```

1. **初始化階段**：
   - `ScheduleStack` 量測每張日程卡片的標題帶（`.schedule-band`）與內容（`.schedule-body`）高度，動態計算總捲動高度 `--schedule-h` 與尾端退場緩衝 `margin-bottom: -tail`。
2. **觸發與輸入階段**：
   - `IntersectionObserver`（`rootMargin: "120px"`）監控滑鼠微互動（游標光影 `--luz-largo`/`--luz-ang` 與可變字體 `--w` 膨脹），離開視窗即停止計算。
3. **逐幀計算順序**：
   - 單一迴圈依序計算每張卡片的入場位移（`enterY`）、展開比例（`open`）、退場比例（`gone`）與超長內容的內部滾動量（`roll`），最後以整數化去抖後寫入 `--y` 與 `--cut`。
   - Footer 的 `bakeFooterSheet` 只在第一次觸發互動或進入視窗時執行一次，烘焙完 `24` 幀 Sprite Sheet 後隨即呼叫 `WEBGL_lose_context` 歸還 GPU 資源。
4. **狀態切換與清理**：
   - `prefers-reduced-motion: reduce` 時直接停用卡片堆疊 JS 計算，CSS 退回純靜態垂直排列。

---

## 4. 四維效能審計（基於實測與原始碼）

| 審計維度 | 實測數據與現況 | 風險與優化評估 |
| :--- | :--- | :--- |
| **載入速度與資源體積** | JS 總計 `2,025.5 KB`（含 Three.js `~789KB`、R3F、GSAP、Lenis、OGL 等）、CSS `60.4 KB`；預載 3 個 `.woff2` 字型；影片 `2.41 MB`、貼圖 `139.1 KB`。 | **主要瓶頸**：同時打包 Three.js + OGL + GSAP + Motion，JS 解析與編譯成本偏高；優點是 3D 硬幣有用 `requestIdleCallback` 延遲掛載。 |
| **CPU 與 Main Thread** | 使用 `Tempus` 統一 `rAF`，且多數幾何計算採 `dirty` 旗標（僅 `scroll` / `resize` 觸發）與 `IntersectionObserver` 門檻。 | **表現良好**：靜止時無多餘 DOM 寫入；`lineup` 與 `schedule` 皆預先快取 `offsetWidth` / `offsetHeight`，避免 Layout Thrashing。 |
| **GPU 與合成層** | 動畫屬性集中在 `transform` (`translateX`, `translate`)、`opacity` 與 `clip-path`；`schedule-day` 設有 `will-change: translate`。 | **中度風險**：Hero 與 Lineup 同時存在兩個即時 Three.js WebGL Canvas（高 DPR 下片段著色器負載較高）；Footer 改用離屏烘焙 2D Sprite Sheet 是極佳的降載設計。 |
| **記憶體與資源清理** | 所有元件在 `useEffect` return 皆成對呼叫 `Tempus` 取消訂閱、`Observer.disconnect()`、`renderer.dispose()`，Footer 更主動呼叫 `WEBGL_lose_context`。 | **無明顯洩漏風險**：SPA 路由切換與 `prefers-reduced-motion` 切換時皆會移除暫態 CSS 變數與監聽器。 |

---

## 5. 中立評估與替代實作途徑

原站選擇「CSS Sticky 軌道 + 自研 Tempus 幾何計算 + Three.js」的架構，換取了**極高自由度的跨區座標接軌**（Hero 粒子飛入 Lineup 硬幣、Cronograma 頂起硬幣），但工程代價是引入了約 `2MB` JS 與較複雜的數值狀態機。

若專案需要降低複雜度或減少 JS 體積，可評估以下替代途徑：
1. **CSS Scroll-Driven Animations（`animation-timeline: view()` / `scroll()`）取代 `ScheduleStack` JS 計算**：
   - **優點**：零 Main Thread 負擔、原生支援合成器執行緒、無需手動維護 `ResizeObserver` 與 `--y` 快取。
   - **權衡**：Safari 舊版相容性較差，且無法像 JS 狀態機那樣精準根據每張卡片不固定的內文高度動態計算 `extraRoll` 與跨區 `coinAnchor`。
2. **原生 CSS `position: sticky` ＋ 輕量 CSS 漸層 / SVG 取代 Hero 3D WebGL 雲層**：
   - **優點**：可省去超過 `800KB` 的 Three.js + R3F 依賴，首屏 LCP 與 TTI 大幅提前。
   - **權衡**：無法呈現拖曳旋轉 3D 空間感與 83 點陣圓盤飛入下一區硬幣的連續體感轉場。

---

## 6. 可復用的實作公式

1. **統一幀排程器（Tempus × Lenis `autoRaf: false`）**：
   將 Lenis 設為 `autoRaf: false`，並在統一 `rAF` 中依 `scroll → simulate → layout` 順序執行，徹底避免平滑捲動與滾動計算撕裂。
2. **Sticky 舞台 ＋ 負邊距收尾（`--schedule-h` + `-tail`）**：
   外層容器撐開捲動距離、內層 `position: sticky; top: 0; height: 100svh; overflow: clip` 作為固定視口，並在退場階段同步加上負 `margin-bottom` 與 `clip-path: inset()` 露出下一區。
3. **圓形物件文字避讓公式**：
   `offset = baseGap + (radiusX - baseGap) * Math.sqrt(1 - Math.min(1, |itemY - centerY| / radiusY)^2)`，只需少量幾何計算即可讓雙欄排版沿著圓形視覺主體自然凹陷。
4. **離屏 WebGL 烘焙 2D Sprite Sheet**：
   針對重複出現的 3D 物件（如硬幣雨），先在隱藏 `<canvas>` 渲染多角度幀並繪製到單張 2D Canvas Sprite Sheet，隨即 `dispose()` 並 `loseContext()` 釋放 WebGL Context，後續以 2D `drawImage` 驅動高幀率物理粒子。
