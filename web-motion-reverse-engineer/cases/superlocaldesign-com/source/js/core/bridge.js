/**
 * 跨 Section 空間接軌橋接器
 * 讓 Hero WebGL 雲層、Lineup 3D 硬幣與 Cronograma 卡片堆疊在不直接耦合 DOM 的情況下交換座標與邊界狀態。
 */
let coinTarget = null;
const targetSubscribers = new Set();

export function publishCoinTarget(cx, cy, d) {
  coinTarget = { cx, cy, d };
  targetSubscribers.forEach((cb) => cb(coinTarget));
}

export function subscribeCoinTarget(cb) {
  targetSubscribers.add(cb);
  if (coinTarget) cb(coinTarget);
  return () => targetSubscribers.delete(cb);
}

let anchorData = null;
export function publishCoinAnchor(data) {
  anchorData = data;
}
export function getCoinAnchor() {
  return anchorData;
}

let bounceData = null;
export function publishCoinBounce(data) {
  bounceData = data;
}
export function getCoinBounce() {
  return bounceData;
}
