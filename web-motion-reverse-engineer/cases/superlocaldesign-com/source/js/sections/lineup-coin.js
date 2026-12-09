import * as THREE from "three";
import { Tempus, tickOrder } from "../core/ticker.js";
import { publishCoinTarget, getCoinAnchor, getCoinBounce } from "../core/bridge.js";

/**
 * Lineup 區 Sticky 3D 硬幣與講者名單圓弧避讓
 * 1. 使用 requestIdleCallback 延遲建立 Three.js 硬幣，避免阻塞首屏。
 * 2. 依雙欄名單項目與硬幣中心的垂直距離，用圓弧公式計算水平推開量 --x。
 * 3. 讀取 Cronograma 發布的邊界狀態，在卡片頂上來時將硬幣向上頂起 (--coin-lift)。
 */
const SPEAKERS = [
  ["Superside", "Global"], ["Caja Baja", "UY"], ["Domestic Data Streamers", "ES"],
  ["Facundo Matiaude", "UY"], ["TATÚ", "UY"], ["Trioslighting", "UY"],
  ["UNKRNS Studio", "UY"], ["Carolina Ocampo", "UY"], ["Isho", "UY"],
  ["Reset Type Studio", "AR"], ["Mora Vieytes", "UY"], ["RIES", "AR"],
  ["Slantis", "AR"], ["Pedro Lipovetzky", "AR"], ["Gina Guasch", "ES"],
  ["Ale Pint", "UY"], ["Mariale Ariceta", "UY"], ["Poli Verrua", "AR"],
  ["Lucía Stagnaro", "UY"], ["Poly", "UY"], ["AMDA NYC", "US"], ["Eloisa Blitzer", "UY"],
];

const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);

export function initLineupCoin() {
  const section = document.getElementById("lineup");
  const listEl = document.getElementById("lineup-list");
  const coinPin = section?.querySelector(".coin-pin");
  const coinWrap = section?.querySelector(".coin");
  const coinGl = document.getElementById("coin-gl");
  const coinMeta = section?.querySelector(".coin-meta");
  const speakerNameEl = document.getElementById("coin-speaker-name");
  const speakerRoleEl = document.getElementById("coin-speaker-role");

  if (!section || !listEl || !coinPin || !coinWrap || !coinGl) return () => {};

  // 產生雙欄講者名單 DOM
  const rows = Math.ceil(SPEAKERS.length / 2);
  listEl.style.setProperty("--rows", String(rows));
  SPEAKERS.forEach(([name], i) => {
    const li = document.createElement("li");
    li.className = i < rows ? "lineup-cell-l" : "lineup-cell-r";
    const a = document.createElement("a");
    a.href = "#";
    a.className = "lineup-name";
    a.dataset.i = String(i);
    a.textContent = name;
    li.appendChild(a);
    listEl.appendChild(li);
  });

  const items = [...listEl.querySelectorAll(".lineup-name")].map((el) => ({
    el,
    i: Number(el.dataset.i),
    side: el.parentElement?.classList.contains("lineup-cell-l") ? -1 : 1,
    w: 0,
    oy: 0,
    x: null,
  }));

  const measureItems = () => {
    for (const it of items) {
      it.w = it.el.offsetWidth;
      it.oy = it.el.offsetTop + it.el.offsetHeight / 2;
      it.x = null;
    }
  };
  measureItems();

  // 延遲初始化 3D 硬幣
  let coinApi = null;
  let idleId = null;
  const setupCoin = () => {
    const canvas = document.createElement("canvas");
    canvas.className = "block size-full";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    coinGl.appendChild(canvas);

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 20);
    camera.position.set(0, 0, 4.2);

    const keyLight = new THREE.DirectionalLight(0xfff4e0, 2.4);
    keyLight.position.set(3, 4, 5);
    const rimLight = new THREE.DirectionalLight(0xff661a, 1.4);
    rimLight.position.set(-4, -2, 3);
    scene.add(keyLight, rimLight, new THREE.AmbientLight(0xffffff, 0.9));

    const texLoader = new THREE.TextureLoader();
    const wearTex = texLoader.load("/textures/coin-wear.jpg");

    const geo = new THREE.CylinderGeometry(1, 1, 0.14, 64);
    geo.rotateX(Math.PI / 2);
    const mat = new THREE.MeshStandardMaterial({
      color: 0xd48d3b,
      metalness: 0.78,
      roughness: 0.34,
      roughnessMap: wearTex,
      bumpMap: wearTex,
      bumpScale: 0.025,
    });
    const coinMesh = new THREE.Mesh(geo, mat);
    scene.add(coinMesh);

    const resizeCoin = () => {
      const w = coinGl.clientWidth || 300;
      const h = coinGl.clientHeight || 300;
      renderer.setSize(w, h, false);
    };
    resizeCoin();

    let travelAngle = 0;
    let aimX = 0;
    let aimY = 0;
    let active = false;

    const removeSim = Tempus.add(
      () => {
        if (!active) return;
        coinMesh.rotation.y += (travelAngle + aimX * 0.45 - coinMesh.rotation.y) * 0.12;
        coinMesh.rotation.x += (-aimY * 0.35 - coinMesh.rotation.x) * 0.12;
        renderer.render(scene, camera);
      },
      { order: tickOrder.simulate, label: "coin-3d" }
    );

    coinApi = {
      setTravel: (rad) => {
        travelAngle = rad;
      },
      aim: (x, y) => {
        aimX = x;
        aimY = y;
      },
      setActive: (v) => {
        active = v;
      },
      measure: resizeCoin,
      dispose: () => {
        removeSim();
        geo.dispose();
        mat.dispose();
        wearTex.dispose();
        renderer.dispose();
        canvas.remove();
      },
    };
  };

  if ("requestIdleCallback" in window) {
    idleId = requestIdleCallback(setupCoin, { timeout: 2000 });
  } else {
    idleId = setTimeout(setupCoin, 200);
  }

  // Hover 顯示講者標籤
  const onEnter = (e) => {
    const idx = Number(e.currentTarget.dataset.i);
    if (speakerNameEl) speakerNameEl.textContent = SPEAKERS[idx]?.[0] ?? "";
    if (speakerRoleEl) speakerRoleEl.textContent = SPEAKERS[idx]?.[1] ?? "";
    coinMeta?.classList.add("is-on");
  };
  const onLeave = () => coinMeta?.classList.remove("is-on");
  items.forEach((it) => {
    it.el.addEventListener("pointerenter", onEnter);
    it.el.addEventListener("pointerleave", onLeave);
  });

  let dirty = true;
  let lastLift = NaN;

  const onScroll = () => {
    dirty = true;
  };
  const onResize = () => {
    measureItems();
    coinApi?.measure();
    dirty = true;
  };
  const onPointerMove = (e) => {
    coinApi?.aim((e.clientX / window.innerWidth - 0.5) * 2, (e.clientY / window.innerHeight - 0.5) * 2);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize);
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  const removeLayout = Tempus.add(
    () => {
      if (!dirty) return;
      dirty = false;

      const coinRect = coinWrap.getBoundingClientRect();
      if (!coinRect.width) return;

      const secRect = section.getBoundingClientRect();
      const pinTop = parseFloat(getComputedStyle(coinPin).top) || window.innerHeight * 0.5;
      const dist = Math.max(1, window.innerHeight - pinTop);
      const startY = window.innerHeight + Math.min(0.8 * dist, 0.22 * window.innerHeight);
      const travelLen = startY + Math.max(1, secRect.height - window.innerHeight);
      const progress = clamp((startY - secRect.top) / travelLen, 0, 1);

      coinApi?.setTravel(3 * Math.pow(progress, 0.62) * Math.PI * 2);
      coinApi?.setActive(secRect.bottom > 0 && secRect.top < startY);

      // 計算與下方 Cronograma 交界時的垂直頂起位移 (--coin-lift)
      const entrance = clamp((startY - secRect.top) / (dist + Math.min(0.8 * dist, 0.22 * window.innerHeight)), 0, 1);
      let targetY = window.innerHeight - Math.pow(entrance, 1.5) * dist;
      let clampedTop = Math.max(secRect.top, pinTop);

      const anchor = getCoinAnchor();
      if (anchor && window.scrollY >= anchor.from) {
        clampedTop = Math.min(clampedTop, secRect.bottom);
        targetY = Math.min(pinTop, secRect.bottom + window.scrollY - anchor.from) + anchor.shift(window.scrollY);
      }

      const lift = targetY - clampedTop;
      const prevLift = Number.isNaN(lastLift) ? 0 : lastLift;
      if (lift !== lastLift) {
        lastLift = lift;
        coinWrap.style.setProperty("--coin-lift", `${lift.toFixed(1)}px`);
      }

      publishCoinTarget(
        coinRect.left + coinRect.width / 2,
        coinRect.top + coinRect.height / 2 - prevLift + lift,
        coinRect.width
      );

      // 名單圓形輪廓避讓計算
      const cx = coinRect.left + coinRect.width / 2;
      const cy = coinRect.top + coinRect.height / 2;
      const radiusX = (coinRect.width / 2) * 1.18;
      const radiusY = 1.5 * radiusX;
      const baseGap = 0.22 * radiusX;
      const listTop = listEl.getBoundingClientRect().top;
      const vw = document.documentElement.clientWidth;

      for (const it of items) {
        const normY = Math.min(1, Math.abs(listTop + it.oy - cy) / radiusY);
        let offset = baseGap + (radiusX - baseGap) * Math.sqrt(1 - normY * normY);
        offset = Math.max(0, Math.min(offset, (it.side < 0 ? cx : vw - cx) - 20 - it.w)) * it.side;
        if (offset !== it.x) {
          it.x = offset;
          it.el.style.setProperty("--x", `${offset.toFixed(1)}px`);
        }
      }
    },
    { order: tickOrder.layout, label: "lineup-layout" }
  );

  return () => {
    removeLayout();
    if ("cancelIdleCallback" in window && idleId) cancelIdleCallback(idleId);
    coinApi?.dispose();
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("pointermove", onPointerMove);
    items.forEach((it) => {
      it.el.removeEventListener("pointerenter", onEnter);
      it.el.removeEventListener("pointerleave", onLeave);
    });
  };
}
