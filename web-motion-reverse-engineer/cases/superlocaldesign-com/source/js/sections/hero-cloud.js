import * as THREE from "three";
import { Tempus, tickOrder } from "../core/ticker.js";
import { subscribeCoinTarget } from "../core/bridge.js";

/**
 * Hero 區 WebGL 雲層與「SPRLCL」點陣字標變形
 * 1. 進場階段將點陣字標部分圓盤平滑插值飛入 3D 雲層球體。
 * 2. 捲動階段依序推進相機穿越雲層、展開標語、並在尾聲匯聚飛向 Lineup 3D 硬幣座標。
 */
const INTRO_DOTS = [
  [-1.15, -0.2, 0.155], [-1.15, 0.1, 0.155], [-1.15, 0.2, 0.155],
  [-0.97, -0.3, 0.155], [-0.97, 0.0, 0.155], [-0.97, 0.3, 0.155],
  [-0.8, -0.3, 0.155], [-0.8, 0.0, 0.155], [-0.8, 0.3, 0.155],
  [-0.63, -0.3, 0.155], [-0.63, 0.0, 0.155], [-0.63, 0.3, 0.155],
  [-0.45, -0.2, 0.155], [-0.45, -0.1, 0.155], [-0.45, 0.2, 0.155],
  [-0.25, -0.3, 0.1], [-0.25, -0.2, 0.1], [-0.25, -0.1, 0.1],
  [-0.25, 0.0, 0.1], [-0.25, 0.1, 0.1], [-0.25, 0.2, 0.1], [-0.25, 0.3, 0.1],
  [-0.14, 0.0, 0.1], [-0.14, 0.3, 0.1],
  [-0.02, 0.0, 0.1], [-0.02, 0.3, 0.1],
  [0.09, 0.0, 0.1], [0.09, 0.3, 0.1],
  [0.21, 0.1, 0.1], [0.21, 0.2, 0.1],
  [0.33, -0.3, 0.04], [0.33, -0.1, 0.04], [0.33, 0.1, 0.04], [0.33, 0.3, 0.04],
  [0.48, 0.0, 0.04], [0.48, 0.3, 0.04], [0.53, -0.3, 0.04],
  [0.6, -0.3, 0.03], [0.6, 0.0, 0.03], [0.6, 0.3, 0.03], [0.74, -0.3, 0.03],
  [0.82, -0.2, 0.04], [0.82, 0.0, 0.04], [0.82, 0.2, 0.04],
  [0.91, -0.3, 0.04], [0.91, 0.3, 0.04], [1.0, -0.2, 0.04], [1.0, 0.2, 0.04],
  [1.07, -0.3, 0.02], [1.07, 0.0, 0.02], [1.07, 0.3, 0.02], [1.15, -0.3, 0.02],
];

const PALETTE = [0xff661a, 0xf3c159, 0xd896ff, 0x94d2f4, 0x141210, 0xe8e8e8];
const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);
const lerp = (a, b, t) => a + (b - a) * t;
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function initHeroCloud(lenis) {
  const section = document.getElementById("sprlcl");
  const canvas = document.getElementById("hero-canvas");
  if (!section || !canvas) return () => {};

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 8.5);

  const cloudGroup = new THREE.Group();
  scene.add(cloudGroup);

  const discGeo = new THREE.CircleGeometry(0.5, 28);
  const discs = [];
  const DISC_COUNT = 26;

  // 建立雲層彩色圓盤與各自的三維目標歸位點
  for (let i = 0; i < DISC_COUNT; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / DISC_COUNT);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const radius = 2.6 + (i % 3) * 0.85;
    const home = new THREE.Vector3(
      radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.cos(phi) * 0.72,
      radius * Math.sin(phi) * Math.sin(theta)
    );
    const mat = new THREE.MeshBasicMaterial({
      color: PALETTE[i % PALETTE.length],
      transparent: true,
      opacity: 1,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(discGeo, mat);
    cloudGroup.add(mesh);
    discs.push({
      mesh,
      mat,
      home,
      scale: 0.45 + (i % 4) * 0.22,
      dotIndex: i % INTRO_DOTS.length,
      lag: (i / DISC_COUNT) * 0.45,
    });
  }

  // 建立「SPRLCL」點陣字標的 InstancedMesh
  const dotGeo = new THREE.CircleGeometry(0.5, 20);
  const dotMat = new THREE.MeshBasicMaterial({ color: 0x141210, transparent: true });
  const wordMesh = new THREE.InstancedMesh(dotGeo, dotMat, INTRO_DOTS.length);
  scene.add(wordMesh);

  let coinTarget = null;
  const unsubTarget = subscribeCoinTarget((t) => {
    coinTarget = t;
  });

  // 鎖住平滑捲動直到進場變形動畫完成或超過保護時限
  lenis?.stop();
  const introStart = performance.now();
  const HOLD_MS = 1200;
  const MORPH_MS = 1400;
  let unlocked = window.scrollY > window.innerHeight * 0.4;
  if (unlocked) {
    section.dataset.intro = "listo";
    lenis?.start();
  }

  let pointerAz = 0;
  let pointerEl = 0;
  let spinY = 0;
  let scrollProgress = 0;
  let inView = true;

  const onResize = () => {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
  };
  onResize();

  const onPointerMove = (e) => {
    pointerAz = (e.clientX / window.innerWidth - 0.5) * 0.8;
    pointerEl = (e.clientY / window.innerHeight - 0.5) * 0.6;
  };

  const onScroll = () => {
    const rect = section.getBoundingClientRect();
    const scrollable = Math.max(1, rect.height - window.innerHeight);
    scrollProgress = clamp(-rect.top / scrollable, 0, 1);
    inView = rect.bottom > 0 && rect.top < window.innerHeight;

    const read = clamp((scrollProgress - 0.25) / 0.3, 0, 1);
    const leave = clamp((scrollProgress - 0.72) / 0.28, 0, 1);
    section.style.setProperty("--read", read.toFixed(3));
    section.style.setProperty("--leave", leave.toFixed(3));
  };
  onScroll();

  window.addEventListener("resize", onResize);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });

  const dummy = new THREE.Object3D();
  const tmpPos = new THREE.Vector3();
  const sinkPos = new THREE.Vector3();

  const removeTick = Tempus.add(
    ({ time, deltaTime }) => {
      if (!inView) return;
      const dt = Math.min(0.05, deltaTime / 1000);
      const elapsed = unlocked ? HOLD_MS + MORPH_MS : time - introStart;
      const morphK = easeInOutCubic(clamp((elapsed - HOLD_MS) / MORPH_MS, 0, 1));

      if (!unlocked && elapsed >= HOLD_MS + MORPH_MS) {
        unlocked = true;
        section.dataset.intro = "listo";
        lenis?.start();
      }

      // 更新點陣字標實例
      const wordFade = clamp(scrollProgress / 0.22, 0, 1);
      dotMat.opacity = 1 - wordFade;
      for (let i = 0; i < INTRO_DOTS.length; i++) {
        const [dx, dy, ds] = INTRO_DOTS[i];
        const s = lerp(1, 0.2, morphK) * (1 - wordFade);
        dummy.position.set(dx * 2.1, dy * 2.1, 0);
        dummy.scale.set(ds * 2.1 * s, ds * 1.4 * s, 1);
        dummy.updateMatrix();
        wordMesh.setMatrixAt(i, dummy.matrix);
      }
      wordMesh.instanceMatrix.needsUpdate = true;

      // 更新相機推進與視差
      const targetZ = lerp(8.5, 4.2, clamp(scrollProgress / 0.45, 0, 1));
      camera.position.x = lerp(camera.position.x, pointerAz * 1.6, 1 - Math.exp(-4 * dt));
      camera.position.y = lerp(camera.position.y, -pointerEl * 1.2, 1 - Math.exp(-4 * dt));
      camera.position.z = lerp(camera.position.z, targetZ, 1 - Math.exp(-6 * dt));
      camera.lookAt(camera.position.x * 0.3, camera.position.y * 0.3, 0);

      spinY += dt * 0.18 * (1 - clamp(scrollProgress / 0.5, 0, 1));
      cloudGroup.rotation.y = spinY;

      // 計算尾聲收斂匯聚點（對準 Lineup 硬幣在螢幕上的投影座標）
      if (coinTarget) {
        const ndcX = (coinTarget.cx / window.innerWidth) * 2 - 1;
        const ndcY = 1 - (coinTarget.cy / window.innerHeight) * 2;
        sinkPos.set(ndcX, ndcY, 0.5).unproject(camera);
      } else {
        sinkPos.set(0, 0, 0);
      }

      const pLeave = clamp((scrollProgress - 0.72) / 0.28, 0, 1);
      for (const d of discs) {
        const [dx, dy, ds] = INTRO_DOTS[d.dotIndex];
        tmpPos.set(dx * 2.1, dy * 2.1, 0).lerp(d.home, morphK);
        let s = lerp(ds * 2.1, d.scale, morphK);

        if (pLeave > 0) {
          const t = clamp((pLeave - d.lag) / 0.55, 0, 1);
          const easeT = t * t;
          tmpPos.lerp(sinkPos, easeT);
          s *= 1 - 0.8 * easeT;
          d.mat.opacity = 1 - clamp((easeT - 0.8) / 0.2, 0, 1);
        } else {
          d.mat.opacity = morphK;
        }

        d.mesh.position.copy(tmpPos);
        d.mesh.scale.setScalar(Math.max(0.0001, s));
        d.mesh.quaternion.copy(camera.quaternion);
      }

      renderer.render(scene, camera);
    },
    { order: tickOrder.simulate, label: "hero-cloud" }
  );

  return () => {
    removeTick();
    unsubTarget();
    window.removeEventListener("resize", onResize);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("scroll", onScroll);
    discGeo.dispose();
    dotGeo.dispose();
    dotMat.dispose();
    discs.forEach((d) => d.mat.dispose());
    renderer.dispose();
  };
}
