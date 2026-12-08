(() => {
  var b = (() => {
      let r = document.currentScript && document.currentScript.src;
      try {
        return r ? new URL("./scenes-manifesto.js", r).href : "";
      } catch {
        return "";
      }
    })(),
    h = 92,
    q = 900,
    H = 1300,
    U = 0.94,
    X = 0.07,
    w = 118,
    G = 0.22,
    k = 0.42,
    z = 0.35,
    D = 0.7;
  (function () {
    let r = document.querySelector('[data-scene="manifesto"]');
    if (!r) return;
    let n = window,
      f = (n.VARSITY && n.VARSITY.gsap) || n.gsap,
      i = (n.VARSITY && n.VARSITY.ScrollTrigger) || n.ScrollTrigger;
    if (!f || !i) return;
    try {
      f.registerPlugin(i);
    } catch {}
    let u = r.querySelector("[data-manifesto-row]"),
      M = r.querySelector("[data-manifesto-track]"),
      S = r.closest("[data-manifesto-scope]"),
      l =
        (S && S.querySelector("[data-cord-mount]")) ||
        r.querySelector("[data-cord-mount]"),
      x = M ? Array.from(M.querySelectorAll(".co")) : [],
      y = x.length,
      L = matchMedia("(prefers-reduced-motion: reduce)").matches,
      Y = () => matchMedia("(max-width:767px)").matches,
      t = {
        energy: 0,
        sliderPos: 0,
        slide: 0,
        exit: 0,
        exitTarget: 0,
        dir: 1,
        enter: 0,
        enterTarget: 0,
        visible: !1,
        userScrolled: !1,
      },
      C = Math.max(0, y - 1) * h,
      T = q + H,
      m = q / T;
    if (
      (i.create({
        trigger: r,
        start: "top top",
        end: "+=" + T,
        pin: !0,
        pinSpacing: !0,
        refreshPriority: 0,
        onUpdate: (e) => {
          let o = e.progress;
          ((t.slide = Math.min(1, o / m)),
            (t.sliderPos = t.slide * C),
            (t.exitTarget = Math.max(0, Math.min(1, (o - m) / (1 - m)))));
          let a = e.getVelocity();
          (a !== 0 && (t.dir = a > 0 ? 1 : -1),
            (t.energy = Math.min(1, t.energy + Math.abs(a) * 8e-5)));
        },
      }),
      L)
    )
      ((t.enter = 1), (t.enterTarget = 1), (t.userScrolled = !0));
    else {
      addEventListener(
        "scroll",
        () => {
          t.userScrolled = !0;
        },
        { passive: !0, once: !0 },
      );
      let e = (o) => {
        ((t.enterTarget = o.progress),
          t.userScrolled || (t.enter = o.progress));
      };
      i.create({
        trigger: r,
        start: "top bottom",
        end: "top top",
        onUpdate: e,
        onRefresh: e,
      });
    }
    let d = null,
      A = !1,
      N = () => {
        d ||
          A ||
          !l ||
          !b ||
          ((A = !0),
          import(b)
            .then((e) => {
              d = e.mountManifestoCords(l);
            })
            .catch(() => {}));
      };
    new IntersectionObserver(
      (e) => {
        e.forEach((o) => {
          ((t.visible = o.isIntersecting), o.isIntersecting && N());
        });
      },
      { rootMargin: "400px" },
    ).observe(r);
    let F = () => {
      ((t.energy *= U),
        (t.exit += (t.exitTarget - t.exit) * X),
        (t.enter += (t.enterTarget - t.enter) * 0.12));
      let e = h ? t.sliderPos / h : 0,
        o = Y(),
        a = o ? w * 1.4 : w,
        V = a * 1,
        E = 0.6;
      for (let s = 0; s < y; s++) {
        let c = x[s];
        if (!c) continue;
        let R = Math.min(0.3, s * 0.03),
          $ = Math.max(
            0,
            Math.min(1, (Math.max(0, (t.enter - E) / (1 - E)) - R) / (1 - R)),
          ),
          v = 1 - Math.pow(1 - $, 3),
          O = s - e,
          p = Math.abs(O),
          _ = Math.max(0.5, 1 - p * G),
          P = (O * a + (1 - v) * V).toFixed(1);
        ((c.style.transform = o
          ? `translate(calc(-50% + ${P}px), -50%) scale(${_.toFixed(3)})`
          : `translateY(calc(-50% + ${P}px)) scale(${_.toFixed(3)})`),
          (c.style.opacity = (Math.max(0, 1 - p * k) * v).toFixed(3)),
          c.classList.toggle("active", p < 0.5));
      }
      if (u) {
        let s = Math.min(1, t.exit / z);
        ((u.style.transform = `translateY(${(-s * 60).toFixed(1)}vh)`),
          (u.style.opacity = (1 - s).toFixed(3)));
      }
      let I = Math.max(0, (t.exit - D) / (1 - D)),
        g = l && l.querySelector("canvas");
      if (g) {
        let c = I <= 0.72 ? 1 : Math.max(0, 1 - (I - 0.72) / 0.28);
        ((g.style.opacity = c.toFixed(3)),
          (g.style.visibility = c <= 0.001 ? "hidden" : "visible"));
      }
      (d && d.frame(t), requestAnimationFrame(F));
    };
    requestAnimationFrame(F);
  })();
})();
