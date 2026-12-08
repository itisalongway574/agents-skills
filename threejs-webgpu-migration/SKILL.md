---
name: threejs-webgpu-migration
description: 評估或執行 three.js 從 WebGLRenderer 遷移到 WebGPURenderer 時的重點與陷阱（初始化、相容性、哪些場景才會變快、要改寫的 shader）。Use when deciding whether to adopt WebGPU in a three.js project, or when migrating WebGLRenderer code (onBeforeCompile, ShaderMaterial, shadows, environment maps, post-processing) to WebGPURenderer and TSL.
---

# three.js WebGPU 遷移筆記

整理自 Utsubo〈WebGPU + Three.js migration guide〉（2026-09-24 更新，以 r186 為準）：
https://www.utsubo.com/blog/webgpu-threejs-migration-guide
以下是重點摘要，細節與程式碼以原文為準。r186 之後的版本要再查 three.js 的 release notes。

## 先判斷值不值得遷移
- 會變快的情況：draw call 很多、CPU 端忙著送指令的場景；資料留在 GPU 上的 compute（大量粒子等）；多道後製可以合併成較少 pass 的情況。
- 不會變快、甚至可能變慢的情況：瓶頸在填滿像素（高解析度、MSAA、全螢幕畫布）、貼圖上傳、資源大小、shader 編譯時間。物件很少的小場景通常沒有收益。
- 結論：先用 `renderer.info` 與實際量測確認瓶頸在 CPU 送 draw call，才為了效能遷移。

## 初始化與相容
- 從 `three/webgpu` 匯入 `WebGPURenderer`，TSL 從 `three/tsl` 匯入。
- 初始化是非同步的：只在需要時才 `render()`（render on demand）的寫法，要先 `await renderer.init()`，否則第一次 render 會出錯。
- 不支援 WebGPU 時自動退回 WebGL 2 後端；初始化後用 `renderer.backend.isWebGPUBackend` 判斷實際用哪個。兩個後端都起不來時 `init()` 會 reject，要準備靜態替代畫面。
- 需要安全環境（HTTPS 或 localhost）。
- 支援度：桌機 Chrome、Edge 預設開啟；Safari 26 起在 macOS、iOS、iPadOS 開啟；更新不到 iOS 26 的裝置會走 WebGL 2 後端。測試時要兩個後端都測（可用 `forceWebGL: true` 強制走 WebGL 2）。

## 一定要改寫的部分
- `onBeforeCompile` 字串替換、GLSL 的 `ShaderMaterial`／`RawShaderMaterial` 在 WebGPURenderer 上都不支援（兩個後端皆然），沒有 GLSL 的退路；要改成 node material 加 TSL（`colorNode`、`positionNode` 等）。
- 內建的 `MeshStandardMaterial`、`MeshPhysicalMaterial` 仍可使用（會自動對應成 node material）。
- 改寫後顏色可能變亮：node material 把 `colorNode` 當成線性色，最後才轉成輸出色彩空間。
- `EffectComposer` 與 pmndrs/postprocessing 不能用，改用 `RenderPipeline` 與 TSL 節點；會修改 shader 的第三方套件（如 troika-three-text）也會壞。

## 其他差異
- 陰影：`PCFSoftShadowMap` 已移除，用 `PCFShadowMap`（本身就是柔和的）。
- 環境貼圖：`WebGLCubeRenderTarget` 改用 `CubeRenderTarget`。
- 疊在 HTML 上的透明畫布：預乘 alpha 的處理改過，混色不對時改用不透明背景或清除色。
- 反鋸齒照樣用 `antialias: true`；後製的反鋸齒改用 FXAA／SMAA／TRAA 節點。
- 退回 WebGL 2 後端時，可以考慮把解析度降到 1 換取效能。

## 打包與載入
- `three/webgpu` 本身就比 `three` 大；同時匯入 WebGL 專用的類別會讓打包再大一截，避免混用。
- 檢查 `npm ls three`，避免裝了兩份造成「Multiple instances」。
- 第一格要等裝置初始化，要有載入狀態；用 `await renderer.compileAsync(scene, camera)` 預先編譯，避免第一次出現新材質時卡頓。

## 遷移步驟
1. 先盤點：搜尋 `ShaderMaterial`、`onBeforeCompile`、`EffectComposer`、`WebGLRenderer`、`getContext()`。
2. 逐步升級 three.js 版本，處理沿途的棄用 API（例如 `renderAsync` 移除、`PostProcessing` 改名為 `RenderPipeline`、`Clock` 換成 `Timer`）。
3. 把 shader 修改改寫成 TSL，後製改成 `RenderPipeline`。
4. WebGPU 與 WebGL 2 兩個後端都測，macOS 與 iOS 的 Safari 分開測。
5. 確實 dispose 幾何、材質、貼圖與 render target。
