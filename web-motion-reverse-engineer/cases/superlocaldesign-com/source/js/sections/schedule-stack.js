import { Tempus, tickOrder } from "../core/ticker.js";
import { publishCoinAnchor, publishCoinBounce } from "../core/bridge.js";

/**
 * Cronograma 區 Sticky 卡片堆疊與無縫退場
 * 1. 在單一 Sticky 舞台內，依序推進多張日程卡片的 --y 位移與 --cut 內文裁切。
 * 2. 動態設定外層 Section 總高與負 margin-bottom，讓最後一張卡片停留後平順退場至 Partners 區。
 * 3. 發布邊界座標給 Lineup 硬幣，同步頂起轉場。
 */
const CFG = { aire: 0.035, subida: 0.65, read: 0.2, escalon: 0.05 };
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const range01 = (v, a, b) => clamp01((v - a) / Math.max(1e-6, b - a));
const smoothstep = (t) => t * t * (3 - 2 * t);
const cubicBias = (t, k) => k * t + (3 - 2 * k) * t * t + (k - 2) * t * t * t;

export function initScheduleStack() {
  const section = document.getElementById("cronograma");
  const stage = document.getElementById("schedule-stage");
  if (!section || !stage) return () => {};

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return () => {};

  const cards = [...stage.querySelectorAll("[data-day]")];
  const bodies = cards.map((c) => c.querySelector(".schedule-body"));
  const state = {
    vh: stage.offsetHeight,
    bands: cards.map(() => 0),
    bodies: cards.map(() => 0),
  };
  const frames = cards.map(() => ({ y: 0, open: 0, gone: 0, shown: 0 }));
  const cacheY = cards.map(() => NaN);
  const cacheCut = cards.map(() => NaN);
  let sectionTop = 0;
  let dirty = true;

  const extraRoll = (s, i) => Math.max(0, s.bands[i] + s.bodies[i] - s.vh);
  const visibleBody = (s, i) => Math.min(s.bodies[i], Math.max(0, s.vh - s.bands[i]));

  const calcLead = (s) => {
    let sum = 0;
    for (let i = 0; i < Math.min(3, s.bands.length); i++) sum += s.bands[i];
    return Math.max(0, (1 - CFG.aire) * s.vh - sum);
  };

  const calcTotalH = (s) => {
    let h = s.vh - calcLead(s);
    for (let i = 0; i < s.bands.length; i++) {
      h += (CFG.subida + CFG.read) * s.vh + extraRoll(s, i);
    }
    return h;
  };

  const calcTail = (s) => {
    const last = s.bands.length - 1;
    return Math.max(0, s.vh - s.bands[last] - s.bodies[last]);
  };

  const measure = () => {
    state.vh = stage.offsetHeight;
    cards.forEach((card, i) => {
      const band = card.querySelector(".schedule-band");
      const body = bodies[i];
      state.bands[i] = band?.offsetHeight ?? 0;
      state.bodies[i] = body?.offsetHeight ?? 0;
    });

    section.style.marginBottom = `${-Math.round(calcTail(state))}px`;
    section.style.setProperty("--schedule-h", `${Math.round(calcTotalH(state))}px`);
    sectionTop = section.getBoundingClientRect().top + window.scrollY;

    const lead = calcLead(state);
    const climb = CFG.subida * state.vh;
    publishCoinAnchor({
      from: sectionTop - lead,
      until: sectionTop - lead + climb,
      shift: (y) => {
        const rel = y - sectionTop;
        const limit = -lead + climb;
        return rel <= -lead ? 0 : rel > limit ? limit - rel : 0;
      },
    });

    dirty = true;
  };

  const update = () => {
    const relY = window.scrollY - sectionTop;
    const vh = state.vh;
    const climb = CFG.subida * vh;
    const read = CFG.read * vh;
    const lead = calcLead(state);
    let cursor = -lead;
    let prevCursor = 0;
    let stackAcc = 0;

    for (let i = 0; i < cards.length; i++) {
      const tEndClimb = cursor + climb;
      const tEndRead = tEndClimb + read;
      const rollDist = extraRoll(state, i);
      const tEndRoll = tEndRead + rollDist;

      const enterY =
        relY <= -lead
          ? -relY
          : lead * (1 - cubicBias(clamp01((relY + lead) / Math.max(1e-6, climb)), lead > 0 ? Math.min(3, climb / lead) : 3));

      const baseGone = i < 2 ? 0 : 1;
      const prevShift = i < 2 ? 0 : smoothstep(range01(relY, prevCursor, prevCursor + climb));
      const pClimb = range01(relY, cursor, tEndClimb);
      const open = clamp01(baseGone - prevShift + (i === 0 ? cubicBias(pClimb, 3) : smoothstep(pClimb)));
      const gone = i === cards.length - 1 ? 0 : smoothstep(range01(relY, tEndRoll, tEndRoll + climb));
      const roll = rollDist * range01(relY, tEndRead, tEndRoll);

      const f = frames[i];
      f.y = enterY + stackAcc - roll;
      f.open = open;
      f.gone = gone;
      f.shown = open * visibleBody(state, i) + roll;

      stackAcc += (1 - gone) * (state.bands[i] + open * visibleBody(state, i));
      prevCursor = cursor;
      cursor = tEndRoll;
    }

    const tail = calcTail(state);
    const clipBottom = Math.round(Math.min(Math.max(0, relY - (calcTotalH(state) - vh) + tail), tail));
    stage.style.clipPath = clipBottom > 0 ? `inset(0 0 ${clipBottom}px 0)` : "";

    const preOffset = Math.max(0, -relY);
    publishCoinBounce({ edge: frames[0].y, tint: "#ff661a" });

    cards.forEach((card, i) => {
      const yVal = Math.round((frames[i].y - preOffset) * 10) / 10;
      if (yVal !== cacheY[i]) {
        cacheY[i] = yVal;
        card.style.setProperty("--y", `${yVal}px`);
      }
      const body = bodies[i];
      if (!body) return;
      const cutVal = Math.max(0, Math.round(state.bodies[i] - frames[i].shown - 1));
      if (cutVal !== cacheCut[i]) {
        cacheCut[i] = cutVal;
        body.style.setProperty("--cut", `${cutVal}px`);
      }
    });
  };

  measure();
  update();

  const onScroll = () => {
    dirty = true;
  };
  const ro = new ResizeObserver(measure);
  ro.observe(stage);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", measure);

  const removeTick = Tempus.add(
    () => {
      if (dirty) {
        update();
        dirty = false;
      }
    },
    { order: tickOrder.layout, label: "schedule-stack" }
  );

  return () => {
    removeTick();
    ro.disconnect();
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", measure);
  };
}
