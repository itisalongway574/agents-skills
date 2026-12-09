import * as THREE from "three";
import { Tempus, tickOrder } from "../core/ticker.js";

/**
 * Footer 離屏 Sprite Sheet 烘焙與 2D Canvas 硬幣雨
 * 1. 先用離屏 Three.js WebGL 渲染 24 個旋轉角度的硬幣，烘焙成單張 2D Sprite Sheet 後立即銷毀 WebGL Context。
 * 2. 在 2D Canvas 上用輕量物理模擬 (重力、反彈) 與 drawImage 繪製大量掉落硬幣。
 */
async function bakeFooterSheet(frames = 24, sizeCss = 176) {
  const offCanvas = document.createElement("canvas");
  offCanvas.style.cssText = `position:fixed;left:-9999px;top:0;width:${sizeCss}px;height:${sizeCss}px`;
  document.body.appendChild(offCanvas);

  const dpr = Math.min(window.devicePixelRatio, 2);
  const px = Math.round(sizeCss * dpr);

  const renderer = new THREE.WebGLRenderer({ canvas: offCanvas, alpha: true, antialias: true });
  renderer.setPixelRatio(dpr);
  renderer.setSize(sizeCss, sizeCss, false);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 20);
  camera.position.set(0, 0, 4.2);

  const key = new THREE.DirectionalLight(0xfff4e0, 2.5);
  key.position.set(3, 4, 5);
  scene.add(key, new THREE.AmbientLight(0xffffff, 1.1));

  const tex = await new THREE.TextureLoader().loadAsync("/textures/coin-wear.jpg").catch(() => null);
  const geo = new THREE.CylinderGeometry(1, 1, 0.16, 48);
  geo.rotateX(Math.PI / 2);
  const mat = new THREE.MeshStandardMaterial({
    color: 0xd48d3b,
    metalness: 0.78,
    roughness: 0.34,
    roughnessMap: tex,
  });
  const mesh = new THREE.Mesh(geo, mat);
  scene.add(mesh);

  const sheet = document.createElement("canvas");
  sheet.width = px * frames;
  sheet.height = px;
  const ctx = sheet.getContext("2d");

  if (ctx) {
    for (let i = 0; i < frames; i++) {
      mesh.rotation.y = (i / frames) * Math.PI * 2;
      renderer.render(scene, camera);
      ctx.drawImage(offCanvas, i * px, 0, px, px);
    }
  }

  // 烘焙完成後立即釋放 WebGL Context，避免佔用 GPU 資源
  geo.dispose();
  mat.dispose();
  tex?.dispose();
  renderer.dispose();
  renderer.getContext()?.getExtension("WEBGL_lose_context")?.loseContext();
  offCanvas.remove();

  return ctx ? { sheet, px, frames } : null;
}

export function initFooterRain() {
  const canvas = document.getElementById("footer-rain");
  const footer = canvas?.parentElement;
  if (!canvas || !footer) return () => {};

  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const FRAMES = 24;
  const coins = [];
  let sprite = null;
  let baking = false;
  let lastX = 0;
  let lastY = 0;
  let hasPrev = false;

  const ensureBaked = () => {
    if (sprite || baking) return;
    baking = true;
    bakeFooterSheet(FRAMES, 176).then((res) => {
      baking = false;
      sprite = res;
    });
  };

  const resize = () => {
    const r = footer.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio, 2);
    canvas.width = Math.round(r.width * dpr);
    canvas.height = Math.round(r.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  const spawn = (x, y, vx, vy) => {
    if (coins.length >= 34) coins.shift();
    coins.push({
      x,
      y,
      vx,
      vy,
      r: (176 * (0.3 + 0.22 * Math.random())) / 2,
      a: Math.random() * FRAMES,
      va: (Math.random() * 2 - 1) * 24,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() * 2 - 1) * 3.2,
    });
  };

  const onMove = (e) => {
    const r = footer.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    if (!hasPrev) {
      hasPrev = true;
      lastX = x;
      lastY = y;
      ensureBaked();
      return;
    }
    const dx = x - lastX;
    const dy = y - lastY;
    if (Math.hypot(dx, dy) >= 58) {
      lastX = x;
      lastY = y;
      spawn(x, y, dx * 5, dy * 5 - 120);
    }
  };

  const onClick = (e) => {
    const r = footer.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    ensureBaked();
    for (let i = 0; i < 3; i++) {
      spawn(x + (Math.random() * 2 - 1) * 26, y + (Math.random() * 2 - 1) * 26, (Math.random() * 2 - 1) * 260, -(650 + Math.random() * 300));
    }
  };

  footer.addEventListener("pointermove", onMove, { passive: true });
  footer.addEventListener("click", onClick);
  window.addEventListener("resize", resize);

  const removeTick = Tempus.add(
    ({ deltaTime }) => {
      const r = footer.getBoundingClientRect();
      const visible = r.bottom > 0 && r.top < window.innerHeight;
      if (!visible || coins.length === 0) return;

      const dt = Math.min(0.033, deltaTime / 1000);
      for (const c of coins) {
        c.vy += 1800 * dt;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        c.a = (c.a + c.va * dt + FRAMES) % FRAMES;
        c.rot += c.vrot * dt;
        if (c.y > r.height - c.r) {
          c.y = r.height - c.r;
          c.vy *= -0.52;
          c.vx *= 0.85;
        }
      }

      ctx.clearRect(0, 0, r.width, r.height);
      if (sprite) {
        for (const c of coins) {
          const frame = Math.floor(c.a) % FRAMES;
          ctx.save();
          ctx.translate(c.x, c.y);
          ctx.rotate(c.rot);
          ctx.drawImage(sprite.sheet, frame * sprite.px, 0, sprite.px, sprite.px, -c.r, -c.r, c.r * 2, c.r * 2);
          ctx.restore();
        }
      }
    },
    { order: tickOrder.simulate, label: "footer-rain" }
  );

  return () => {
    removeTick();
    footer.removeEventListener("pointermove", onMove);
    footer.removeEventListener("click", onClick);
    window.removeEventListener("resize", resize);
  };
}
