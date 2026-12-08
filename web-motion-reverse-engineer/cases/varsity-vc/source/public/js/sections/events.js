(() => {
  var C = (() => {
      let t = document.currentScript && document.currentScript.src;
      try {
        return t ? new URL("./scenes.js", t).href : "";
      } catch {
        return "";
      }
    })(),
    y = 16,
    B = 40,
    I = (t, i) => {
      let d =
          i.map(() => "linear-gradient(#000,#000)").join(",") ||
          "linear-gradient(#000,#000)",
        c = i.map((r) => `${r.x}px ${r.y}px`).join(",") || "0 0",
        a = i.map((r) => `${r.w}px ${r.h}px`).join(",") || "0 0";
      ((t.style.maskImage = d),
        (t.style.webkitMaskImage = d),
        (t.style.maskPosition = c),
        (t.style.webkitMaskPosition = c),
        (t.style.maskSize = a),
        (t.style.webkitMaskSize = a),
        (t.style.maskRepeat = "no-repeat"),
        (t.style.webkitMaskRepeat = "no-repeat"));
    };
  function O(t) {
    let i = t.querySelector("[data-events-grid]"),
      d = t.querySelector("[data-cord-mount]");
    if (!i || !d) return () => {};
    let c = Array.from(i.querySelectorAll(".events_card"));
    if (!c.length) return () => {};
    for (let n of c) {
      let o = n.querySelector(".events_hoverref"),
        e = ((o && o.textContent) || "").trim();
      e && n.style.setProperty("--hover-color", e);
    }
    let a = -1,
      r = -1,
      m = 0,
      l = null,
      f = () => {
        let n = i.getBoundingClientRect(),
          o = [];
        for (let e of new Set([r, a])) {
          let s = c[e];
          if (!s) continue;
          let u = s.getBoundingClientRect();
          o.push({
            x: u.left - n.left,
            y: u.top - n.top,
            w: u.width,
            h: u.height,
          });
        }
        I(d, o);
      };
    f();
    let L = (n) => {
        let o = c[n];
        if (!o || !l) return !1;
        let e = i.getBoundingClientRect(),
          s = o.getBoundingClientRect(),
          u = s.left - e.left - e.width / 2 - y,
          b = u + s.width + 2 * y,
          q = e.height / 2 - (s.top - e.top) + y,
          j = q - s.height - 2 * y,
          E = l.nodes;
        for (let g = 0; g < B; g++) {
          let M = E[g * 2],
            R = E[g * 2 + 1];
          if (M >= u && M <= b && R >= j && R <= q) return !0;
        }
        return !1;
      },
      z = () => {
        cancelAnimationFrame(m);
        let n = () => {
          if (r !== a) {
            if (!L(r)) {
              ((r = a), f());
              return;
            }
            m = requestAnimationFrame(n);
          }
        };
        m = requestAnimationFrame(n);
      },
      v = (n) => {
        let o = document.elementFromPoint(n.clientX, n.clientY),
          e = o && o.closest && o.closest("[data-events-text]");
        if (!e) return;
        let s = c.indexOf(e);
        s < 0 || s === a || ((a = s), r < 0 && (r = s), f(), z());
      },
      k = () => f();
    (window.addEventListener("pointermove", v, { passive: !0 }),
      window.addEventListener("resize", k));
    let h = 0,
      p = !1,
      S = () => {
        ((h = requestAnimationFrame(S)), l && l.frame());
      },
      P = () => {
        p || ((p = !0), (h = requestAnimationFrame(S)));
      },
      x = () => {
        p && ((p = !1), cancelAnimationFrame(h));
      },
      w = !1,
      A = new IntersectionObserver(
        (n) => {
          if (!n.some((e) => e.isIntersecting)) {
            x();
            return;
          }
          getComputedStyle(d).display !== "none" &&
            (P(),
            !(l || w || !C) &&
              ((w = !0),
              import(C)
                .then(({ mountEventsCord: e }) => {
                  l = e(d);
                })
                .catch(() => {
                  w = !1;
                })));
        },
        { rootMargin: "400px 0px" },
      );
    return (
      A.observe(t),
      () => {
        (A.disconnect(),
          x(),
          cancelAnimationFrame(m),
          window.removeEventListener("pointermove", v),
          window.removeEventListener("resize", k),
          l && l.dispose());
      }
    );
  }
  var F = () => {
    document.querySelectorAll('[data-scene="events-cord"]').forEach(O);
  };
  document.readyState === "loading"
    ? document.addEventListener("DOMContentLoaded", F)
    : F();
})();
