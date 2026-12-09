/**
 * 統一 rAF 幀排程器（對應原站 Tempus）
 * 確保平滑捲動、物理模擬與 DOM 幾何計算在同一個動畫幀內依序執行，避免畫面撕裂與抖動。
 */
export const tickOrder = {
  scroll: 0,
  simulate: 1,
  layout: 2,
};

const listeners = [];
let rafId = null;
let lastTime = 0;

function loop(now) {
  const deltaTime = lastTime ? now - lastTime : 16.67;
  lastTime = now;

  for (let i = 0; i < listeners.length; i++) {
    listeners[i].fn({ time: now, deltaTime });
  }
  rafId = requestAnimationFrame(loop);
}

export const Tempus = {
  add(fn, { order = 1, label = "" } = {}) {
    const entry = { fn, order, label };
    listeners.push(entry);
    listeners.sort((a, b) => a.order - b.order);

    if (rafId === null) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      const idx = listeners.indexOf(entry);
      if (idx !== -1) listeners.splice(idx, 1);
      if (listeners.length === 0 && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };
  },
};
