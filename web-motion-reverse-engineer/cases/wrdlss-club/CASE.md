# WRDLSS.club — 程式化網格矩陣、低解析 Echo Canvas 與紋理引用快取案例指南

- **來源網址**：[https://wrdlss.club/](https://wrdlss.club/)
- **核心技術棧**：Modulato SPA + 確定性 PRNG 網格生成器（Mulberry32）+ Canvas 2D（低解析度 Echo 採樣 ＋ 全螢幕 Blend 畫布）+ `createImageBitmap` 引用計數快取 + Web Audio API 合成器
- **實測基準**：`1680 × 805` 視窗，單頁全螢幕無捲動高度（`docH: 805px`），共 `6` 個 `<canvas>`（含 `10×41` 與 `23×57` px 的極小化離屏採樣畫布）

---

## 一、 全站系統架構與轉場狀態機

```mermaid
flowchart TB
    Init["進站選擇器 (opening)<br/>Sound On / Sound Off 觸發 AudioContext 解鎖"] --> Matrix["程式化網格矩陣 (.mx)<br/>xe() 使用 Mulberry32 PRNG + Fibonacci 權重 [1,1,2,2,3,5]<br/>動態切出 C×L 不規則格子"]

    Matrix -->|"kind: frame"| FrameCell["作品主圖／影片格<br/>依長寬比誤差最小原則自動配對格子"]
    Matrix -->|"kind: echo"| EchoCell["低解析即時呼應畫布<br/>.mx-echo--pixel (10×41px) / .mx-echo--blur (23×57px)"]
    Matrix -->|"全螢幕合成層"| Blend["GalleryBlend Canvas (2x Retina)<br/>ye = strobe / wipe / flash / sweep / cut 轉場"]

    FrameCell -->|"點擊 .mx-cell__open"| Overlay["作品／系統彈層 (Overlay)<br/>docH 維持 805px 視窗內切換"]
```

---

## 二、 核心資料流：紋理預載、引用計數與低解析採樣

```mermaid
flowchart LR
    Idle["requestIdleCallback<br/>背景預載下一組作品清單"] -->|"fetch + createImageBitmap(resizeWidth: 1024)"| Cache["Reference Counting 快取 (Map)<br/>references++ / 歸零時 bitmap.close()"]
    Cache -->|"繪製主圖 / 混合轉場"| Gallery["GalleryBlend (3360×1610px)"]
    Gallery -->|"縮樣取樣"| Echo["Echo Canvas (10×41px / 23×57px)<br/>CSS 放大 + pixelated / 雙線性模糊"]
```

---

## 三、 核心 Function 運作順序深度拆解（位於 `source/matrix-core-readable.js`）

### 1. `xe()` 程式化網格矩陣生成器（位於 `BackdropScope`）

```mermaid
flowchart TD
    P1["1. Mulberry32 PRNG be() - 依 Seed 產生確定性亂數"] --> P2["2. 決定網格 C×L - 至少容納圖片數與留白"]
    P2 --> P3["3. Fibonacci 權重 - 抽取欄寬 u 與列高 d 並計算 shape 與 area"]
    P3 --> P4["4. 指派標題格 - 選最大面積權重格設為 title"]
    P4 --> P5["5. 配對作品格 - 依長寬比誤差最小原則填入 frame"]
    P5 --> P6["6. 填滿 Echo 與轉場 - 半數空格設為 echo 且隨機選轉場樣式 ye"]
```

1. **確定性亂數初始化**：依據作品索引與參數組出 Seed，初始化 Mulberry32 PRNG `be()`，確保同一組輸入永遠生成一致的網格結構。
2. **網格維度與 Fibonacci 權重**：在最多 24 次嘗試內隨機決定欄數 `c` 與列數 `l`（必須滿足 `c * l >= 圖片數 + 1 + ceil(圖片數/2)`），並從 Fibonacci 數列 `[1, 1, 2, 2, 3, 5]` 抽取欄寬權重 `u` 與列高權重 `d`。
3. **長寬比與面積預計算**：雙層迴圈建立 `c * l` 個格子，計算每格的實際比例 `shape` 與面積 `area`。
4. **語意角色配對順序**：
   - 先排序選出 `shape * area^0.3` 最大的空格指派為 `kind: "title"`。
   - 再逐一為每張作品影像計算長寬比誤差 `|log(cell.shape / imgRatio)| - 0.15 * log(area * total)`，將最契合的格子設為 `kind: "frame"`。
   - 最後從剩餘空格中取半數設為 `kind: "echo"`（隨機分配 `plain` / `negative` / `mono` 模式），並從 `["strobe", "wipe", "flash", "sweep", "cut"]` 決定本次切換的轉場樣式。

### 2. `c()` / `l()` / `d()` `ImageBitmap` 引用計數紋理池（位於 `gallery-blend-frame`）

```mermaid
sequenceDiagram
    participant Idle as "閒置排程 d()"
    participant Pool as "快取 Map (c / l)"
    participant GPU as "createImageBitmap s()"

    Idle->>Pool: requestIdleCallback 逐張呼叫 c(url)
    alt 快取未命中
        Pool->>GPU: fetch ?w=1024 並建立 Bitmap
        GPU->>GPU: 縮圖至 <=1024px 並呼叫原圖 n.close()
        GPU-->>Pool: 存入 source 與 references = 1
    else 快取命中
        Pool->>Pool: references++ 直接復用紋理
    end
    Note over Pool,GPU: 元件卸載或取消預載時呼叫 l(url)
    Pool->>Pool: references-- 歸零時 delete 並呼叫 source.close() 釋放 GPU
```

1. **閒置排程 `d(urls)`**：將不重複的圖片 URL 清單交給 `u()`（`requestIdleCallback`，不支援時退回 `setTimeout 200ms`），先非同步預載 `gallery-blend` WebGL/Canvas 合成模組，再逐張觸發 `c(url)`。
2. **限制解析度解碼 `s(url)`**：透過 `o(url)` 為 Prismic/Mux URL 加上 `w=1024` 限制，以 `createImageBitmap(blob)` 解碼後，若最大邊超過 `1024px` 則再用 `createImageBitmap(n, { resizeWidth, resizeHeight, resizeQuality: "high" })` 生成縮圖，並立刻呼叫 **`n.close()`** 釋放原尺寸 Bitmap。
3. **引用計數與回收 `c(url)` / `l(url)`**：`c(url)` 在 `Map` 快取中建立或遞增 `references++`；當預載取消或元件卸載呼叫 `l(url)` 時遞減 `references--`，僅當歸零時才從 `Map` 刪除並呼叫 `source.close()` 釋放 GPU 紋理記憶體。

---

## 四、 效能診斷摘要（實測與原始碼審計）

* **載入與資源體積**：
  * 主入口 JS 僅 **232 KB**，其餘功能（`BackdropScope`、`SystemPage`、`VideoPlayer`、`IndexOverlay`）全部採用 Code-splitting 動態 `import()`（32 處）與 `requestIdleCallback` 背景預載，首屏載入負擔極輕。
  * 紋理一律在前端或 CDN 層限制最大邊長為 `1024px`（Prismic `w=1024` / Mux `width=1024`），避免無謂的高解析度解碼。
* **CPU 與 Main Thread**：
  * `BackdropScope` 內有完整的 `prefers-reduced-motion`（5 處）與 `cancelAnimationFrame`（4 處）管理，離屏或靜態狀態不會無限空轉。
* **GPU 與合成層（亮點）**：
  * Echo 畫布刻意將真實 `<canvas>` 解析度壓低到 **`10×41` px**（像素風）與 **`23×57` px**（模糊風），再由 CSS 放大至 `112×483`／`224×567` px；比起跑全螢幕 GLSL Blur Shader，這種硬體雙線性縮放幾乎不佔 GPU 運算量。
  * 同時掛載多張全螢幕 Canvas（`.gallery-blend` 2x Retina + `.backdrop-scope`），在低階行動裝置上仍需注意視窗合成層記憶體占用。
* **記憶體與資源清理**：
  * `gallery-blend-frame` 實作了極為嚴謹的 **`ImageBitmap` 引用計數器（`references++` / `references--`）**，並在切換縮放紋理時主動呼叫 `n.close()` 釋放 GPU 紋理記憶體，幾乎杜絕了 SPA 長時間切換作品的紋理洩漏。

---

## 四、 中立架構評估與替代實作途徑

* **整體評價**：這是一套非常典型的「系統化設計（Programmatic Design）」工程作品——不靠大量人工手調 CSS 動畫，而是透過 **PRNG 演算法排版 ＋ 極低解析度 Canvas ＋ 引用計數紋理池** 做出高度隨機且極度省電的動態介面。缺點是整套設計高度依賴客製化的網格演算法與專有引擎，一般團隊接手維護的門檻較高，且單頁無捲動高度對傳統 SEO／長文閱讀不友善。
* **替代途徑 1（用 CSS Grid + View Transitions 簡化）**：
  * 若不需要「每次都隨機生成不規則幾何網格」與「五種混合模式轉場」，其實可用 **CSS Grid（預定義 4～6 組模板）＋ 原生 `document.startViewTransition()`** 實現類似的版面切換與漸變，開發與維護成本可降低 70%。
* **替代途徑 2（用 CSS `filter: blur()` 取代 Echo Canvas）**：
  * 若只想要背景模糊呼應色塊，可直接對縮小的 `<img>` 加上 `filter: blur(24px); transform: scale(1.1)`，省去額外維護 3 個離屏 Canvas 2D Context 的程式碼；但若要做到精準的 `10×41` 像素馬賽克與負片色調混合，原站的極小 Canvas 作法依然更輕量可控。

---

## 五、 可移植開發公式（Mode B 實作參考）

1. **極低解析度 Canvas 偽裝高階模糊／像素特效**
   - 將離屏 `<canvas>` 的 `width`/`height` 設為目標尺寸的 1/10（如 `23×57` px），繪製縮圖後交給 CSS `width: 100%; height: 100%` 放大（搭配 `image-rendering: pixelated` 做像素風，或預設雙線性內插做免費模糊）。
2. **`createImageBitmap` 縮圖 ＋ 引用計數（Ref-Counting）快取**
   - 載入外部圖片後用 `createImageBitmap(blob, { resizeWidth: 1024 })` 壓低 GPU 紋理佔用並立刻 `close()` 原圖；用 `Map` 追蹤引用數，歸零時主動 `bitmap.close()` 釋放記憶體。
   - 參考實作：`source/matrix-core-readable.js`（`gallery-blend-frame` 區段）
3. **確定性 PRNG 程式化排版（Mulberry32 + Fibonacci 權重）**
   - 用 Seed PRNG 搭配 Fibonacci 權重陣列 `[1, 1, 2, 2, 3, 5]` 切出不規則網格，再依「長寬比誤差最小」將圖片自動填入最適合的格子，確保隨機排版下畫面依然協調。
   - 參考實作：`source/matrix-core-readable.js`（`xe` 函式）

---

## 六、 本地 Source 說明

* 完整本地靜態檔案與 Code-split chunks 位於 `source/public/assets/`。
* 格式化後的核心演算法（`BackdropScope` 網格排版 ＋ `gallery-blend-frame` 引用計數紋理池）已抽離於 `source/matrix-core-readable.js`。
