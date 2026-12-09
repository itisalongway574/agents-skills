import Lenis from "lenis";
import { Tempus, tickOrder } from "./core/ticker.js";
import { initHeroCloud } from "./sections/hero-cloud.js";
import { initLineupCoin } from "./sections/lineup-coin.js";
import { initScheduleStack } from "./sections/schedule-stack.js";
import { initFooterRain } from "./sections/footer-rain.js";

/**
 * 應用程式總入口
 * 將 Lenis 設為 autoRaf: false，並交由統一的 Tempus ticker 驅動。
 */
const lenis = new Lenis({
  autoRaf: false,
  anchors: true,
});

Tempus.add(({ time }) => lenis.raf(time), {
  order: tickOrder.scroll,
  label: "lenis",
});

initHeroCloud(lenis);
initLineupCoin();
initScheduleStack();
initFooterRain();
