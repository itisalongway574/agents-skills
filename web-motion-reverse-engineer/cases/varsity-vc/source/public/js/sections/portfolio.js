(() => {
  var z = [
      {
        hover: "#1c231a",
        ink: "light",
        cord: ["#aee76e", "#1c231a", "#f4efe0"],
      },
      {
        hover: "#aee76e",
        ink: "dark",
        cord: ["#606a30", "#1c231a", "#f4efe0"],
      },
      {
        hover: "#a6c0da",
        ink: "dark",
        cord: ["#ef2d11", "#1c231a", "#f4efe0"],
      },
      {
        hover: "#890143",
        ink: "light",
        cord: ["#890143", "#ef2d11", "#ffc6ef"],
      },
      {
        hover: "#ffc6ef",
        ink: "dark",
        cord: ["#ef1453", "#890143", "#ffc6ef"],
      },
      {
        hover: "#ef2d11",
        ink: "light",
        cord: ["#a6c0da", "#31563c", "#aee76e"],
      },
      {
        hover: "#f7b519",
        ink: "dark",
        cord: ["#ebecda", "#1c231a", "#aee76e"],
      },
      {
        hover: "#ebecda",
        ink: "dark",
        cord: ["#606a30", "#1c231a", "#f4efe0"],
      },
      {
        hover: "#694102",
        ink: "light",
        cord: ["#ffc6ef", "#890143", "#ef2d11"],
      },
    ],
    Ae = (d) => z[((d % z.length) + z.length) % z.length];
  var Ce = (() => {
      let d = document.currentScript && document.currentScript.src;
      try {
        return d ? new URL("./scenes.js", d).href : "";
      } catch {
        return "";
      }
    })(),
    Be = 24,
    Ne = 13,
    qe = 90,
    Ve = 0.3,
    L = "All sectors",
    $e = (d, p, S) => Math.max(p, Math.min(S, d));
  function Oe(d) {
    let p = d.querySelector("[data-portfolio-list]"),
      S = d.querySelector("[data-cord-mount]");
    if (!p || !S) return () => {};
    let x = d.querySelector("[data-portfolio-badge]"),
      q = x && x.querySelector("[data-portfolio-badge-name]"),
      G = q && q.parentElement,
      Q = x && x.querySelector(".portfolio_badge-label"),
      y = d.querySelector("[data-portfolio-filter]"),
      Z = Array.from(p.querySelectorAll(".portfolio_row"));
    if (!Z.length) return () => {};
    let _ = matchMedia("(prefers-reduced-motion: reduce)"),
      A = _.matches,
      ee = () => {
        A = _.matches;
      };
    _.addEventListener("change", ee);
    let k = Z.map((e, o) => {
        let t = Ae(o),
          r = t.hover,
          i = t.ink === "light";
        ((e.dataset.portfolioIndex = String(o)),
          e.style.setProperty("--hover-color", r),
          e.style.setProperty("--hover-ink", i ? "#ffffff" : "inherit"));
        let n = e.getAttribute("href");
        (!n || n === "#") &&
          (e.removeAttribute("href"), e.setAttribute("tabindex", "0"));
        let l = e.querySelector("[data-portfolio-sector]"),
          u = e.querySelector("[data-portfolio-logo]"),
          s = e.querySelector(".portfolio_name"),
          h = ((s && s.textContent) || "").trim(),
          J = /^stealth$/i.test(h);
        if (J) {
          let R = e.querySelector(".portfolio_arrow");
          R && (R.style.visibility = "hidden");
        }
        return {
          row: e,
          index: o,
          dark: i,
          stealth: J,
          item: e.closest(".w-dyn-item") || e,
          sector: ((l && l.textContent) || "").trim(),
          name: h,
          logo: (u && u.getAttribute("src")) || "",
        };
      }),
      g = L,
      te = Array.from(new Set(k.map((e) => e.sector).filter(Boolean))),
      c = d.querySelector("[data-portfolio-chips]"),
      D = c && c.querySelector("[data-portfolio-chip]"),
      b = [];
    if (D) {
      let e = (t, r) => {
          let i = t.querySelector("[data-portfolio-chip-count]");
          i && (i.textContent = String(r).padStart(2, "0"));
        },
        o = (t, r) => {
          let i = t.querySelector("[data-portfolio-chip-label]");
          i ? (i.textContent = r) : (t.textContent = r);
        };
      (c.setAttribute("role", "group"),
        c.hasAttribute("aria-label") ||
          c.setAttribute("aria-label", "Filter by sector"),
        D.setAttribute("type", "button"),
        e(D, k.length),
        b.push({ node: D, value: L, hex: "#1c231a", dark: !0 }),
        te.forEach((t) => {
          let r = D.cloneNode(!0);
          o(r, t);
          let i = k.filter((l) => l.sector === t);
          e(r, i.length);
          let n = i[0].row.style.getPropertyValue("--hover-color") || "#1c231a";
          (c.appendChild(r),
            b.push({ node: r, value: t, hex: n, dark: i[0].dark }));
        }));
    } else
      y &&
        !y.options.length &&
        (y.appendChild(new Option("Sector", L)),
        te.forEach((e) => y.appendChild(new Option(e, e))));
    let Pe = () =>
        b.forEach((e) => {
          let o = e.value === g;
          (e.node.setAttribute("aria-pressed", o ? "true" : "false"),
            o
              ? (e.node.style.setProperty("--chip-bg", e.hex),
                e.node.style.setProperty("--chip-line", e.hex),
                e.node.style.setProperty(
                  "--chip-ink",
                  e.dark ? "#ffffff" : "#1c231a",
                ))
              : ["--chip-bg", "--chip-line", "--chip-ink"].forEach((t) =>
                  e.node.style.removeProperty(t),
                ));
        }),
      B = [],
      oe = (e) => {
        (B.forEach((t) => t.cancel()), (B = []));
        let o = 0;
        (k.forEach((t) => {
          let r = g === L || t.sector === g;
          ((t.item.style.display = r ? "" : "none"),
            r &&
              e &&
              !A &&
              t.item.animate &&
              B.push(
                t.item.animate(
                  [
                    { opacity: 0, transform: "translateY(0.75rem)" },
                    { opacity: 1, transform: "none" },
                  ],
                  {
                    duration: 480,
                    delay: Math.min(o++, 10) * 35,
                    easing: "cubic-bezier(.2,.7,.2,1)",
                    fill: "backwards",
                  },
                ),
              ));
        }),
          y &&
            !b.length &&
            (y.style.width = g === L ? "102px" : `${g.length * 0.65 + 3}em`),
          Pe(),
          Re());
      },
      f = b.length ? d.querySelector("[data-portfolio-toggle]") : null,
      N = f && f.querySelector("[data-portfolio-chevron]"),
      C = f && f.querySelector("[data-portfolio-current]"),
      m = f ? d.querySelector("[data-portfolio-reset]") : null,
      v = !1,
      ne = (e) => {
        if (!m) return;
        let o = g !== L && !v,
          t = m.style.display !== "none";
        ((m.style.display = o ? "" : "none"),
          N && (N.style.display = o ? "none" : ""),
          o &&
            !t &&
            e &&
            !A &&
            m.animate &&
            m.animate(
              [
                { opacity: 0, transform: "rotate(-90deg) scale(.6)" },
                { opacity: 1, transform: "none" },
              ],
              { duration: 320, easing: "cubic-bezier(.2,.7,.2,1)" },
            ));
      },
      T = [],
      Re = () => {
        if (!C) return;
        let e = b.find((t) => t.value === g),
          o = e && e.value !== L;
        ((C.style.display = o ? "" : "none"),
          ne(!0),
          o &&
            ((C.textContent = e.value),
            C.style.setProperty("--chip-bg", e.hex),
            C.style.setProperty("--chip-ink", e.dark ? "#ffffff" : "#1c231a")));
      },
      M = (e, o = !0) => {
        if (!f || e === v) return;
        ((v = e),
          f.setAttribute("aria-expanded", v ? "true" : "false"),
          N && (N.style.transform = v ? "rotate(180deg)" : ""),
          C && (C.style.opacity = v ? "0" : ""),
          ne(o),
          T.forEach((r) => r.cancel()),
          (T = []));
        let t = o && !A && c.animate;
        if (v)
          ((c.style.display = ""),
            t &&
              b.forEach((r, i) =>
                T.push(
                  r.node.animate(
                    [
                      { opacity: 0, transform: "translateX(-0.75rem)" },
                      { opacity: 1, transform: "none" },
                    ],
                    {
                      duration: 420,
                      delay: i * 30,
                      easing: "cubic-bezier(.2,.7,.2,1)",
                      fill: "backwards",
                    },
                  ),
                ),
              ));
        else if (t) {
          let r = c.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 180,
            easing: "ease-out",
          });
          (T.push(r),
            (r.onfinish = () => {
              v || (c.style.display = "none");
            }));
        } else c.style.display = "none";
      };
    f &&
      (c.id || (c.id = "portfolio-chips"),
      f.setAttribute("type", "button"),
      f.setAttribute("aria-controls", c.id),
      M(!0, !1),
      M(!1, !1));
    let re = () => M(!v),
      ie = () => {
        (H(L), f.focus());
      },
      se = (e) => {
        v && !f.contains(e.target) && !c.contains(e.target) && M(!1);
      },
      ae = (e) => {
        v && e.key === "Escape" && (M(!1), f.focus());
      },
      H = (e) => {
        e !== g && ((g = e), w(null), oe(!0));
      },
      ce = () => H(y.value),
      le = (e) => {
        let o = e.target.closest && e.target.closest("[data-portfolio-chip]"),
          t = o && b.find((r) => r.node === o);
        t && (H(t.value === g ? L : t.value), M(!1));
      };
    (b.length
      ? c.addEventListener("click", le)
      : y && y.addEventListener("change", ce),
      f &&
        (f.addEventListener("click", re),
        m &&
          (m.setAttribute("type", "button"),
          m.hasAttribute("aria-label") ||
            m.setAttribute("aria-label", "Clear sector filter"),
          m.addEventListener("click", ie)),
        document.addEventListener("pointerdown", se),
        document.addEventListener("keydown", ae)),
      oe(!1));
    let E = -1,
      a = { x: 0, y: 0, visible: !1 },
      V = { force: 0, speed: 0 },
      fe = {
        top: 0,
        bottom: 0,
        targetTop: 0,
        targetBottom: 0,
        topVelocity: 0,
        bottomVelocity: 0,
        topDelay: 0,
        bottomDelay: 0,
        visible: !1,
      },
      De = (e) => {
        let o = e ? e.index : -1;
        if (
          o !== E &&
          (E >= 0 && k[E] && k[E].row.style.removeProperty("--arrow-filter"),
          (E = o),
          e &&
            (e.dark &&
              e.row.style.setProperty(
                "--arrow-filter",
                "brightness(0) invert(1)",
              ),
            q && (q.textContent = e.name),
            Q && (Q.style.display = e.stealth ? "none" : ""),
            G))
        ) {
          let t = G.querySelector(".portfolio_badge-img");
          if (e.logo) {
            let r =
              t ||
              Object.assign(document.createElement("img"), {
                className: "portfolio_badge-img",
                alt: "",
              });
            ((r.src = e.logo),
              t || G.appendChild(r),
              (r.style.display = ""),
              (q.style.display = "none"));
          } else (t && (t.style.display = "none"), (q.style.display = ""));
        }
      },
      w = (e) => {
        let o = e ? k.find((n) => n.row === e) : null,
          t = !!o && o.item.style.display !== "none",
          r = (t ? o.index : -1) !== E;
        De(t ? o : null);
        let i = fe;
        if (t) {
          let n = p.getBoundingClientRect(),
            l = o.row.getBoundingClientRect(),
            u = l.top - n.top,
            s = l.bottom - n.top;
          if (!i.visible)
            ((i.top = u),
              (i.bottom = s),
              (i.topVelocity = 0),
              (i.bottomVelocity = 0),
              (i.topDelay = 0),
              (i.bottomDelay = 0));
          else if (r) {
            let h = performance.now();
            ((i.topDelay = u > i.top ? h + qe : 0),
              (i.bottomDelay = s < i.bottom ? h + qe : 0));
          }
          ((i.targetTop = u), (i.targetBottom = s));
        }
        ((i.visible = t),
          (S.style.opacity = t ? "1" : "0"),
          t || (V.force = 0));
      },
      Te = (e, o) => {
        let t = p.getBoundingClientRect();
        if (o < t.top || o > t.bottom || e < t.left || e > t.right) return null;
        let r = null,
          i = 1 / 0;
        for (let n of k) {
          if (n.item.style.display === "none") continue;
          let l = n.row.getBoundingClientRect();
          if (o >= l.top && o <= l.bottom) return n.row;
          let u = o < l.top ? l.top - o : o - l.bottom;
          u < i && ((i = u), (r = n.row));
        }
        return r;
      },
      $ = matchMedia("(hover: none)"),
      O = $.matches,
      de = () => {
        ((O = $.matches), O && ((a.visible = !1), w(null)));
      };
    $.addEventListener("change", de);
    let F = !1,
      I = (e) => {
        if (((F = e.pointerType === "touch"), F)) {
          a.visible = !1;
          return;
        }
        ((a.x = e.clientX), (a.y = e.clientY));
      },
      pe = () => {
        if (O || F) {
          (a.visible || E >= 0) && ((a.visible = !1), w(null));
          return;
        }
        let e = Te(a.x, a.y);
        ((a.visible = !!e), w(e));
      },
      ue = () => {
        ((a.visible = !1), w(null));
      },
      me = (e) => {
        e.pointerType !== "touch" &&
          ((V.speed = $e(
            (e.clientX - a.x + (e.clientY - a.y) * 0.6) / 40,
            -1,
            1,
          )),
          (V.force = (e.clientX / window.innerWidth - 0.5) * 2),
          (a.x = e.clientX),
          (a.y = e.clientY),
          (a.visible = !0),
          w(e.target.closest ? e.target.closest(".portfolio_row") : null));
      },
      he = () => {
        ((a.visible = !1), w(null));
      },
      ye = (e) => {
        let o = e.target.closest && e.target.closest(".portfolio_row");
        o && w(o);
      },
      ve = (e) => {
        d.contains(e.relatedTarget) || w(null);
      };
    (window.addEventListener("pointermove", I, { passive: !0 }),
      window.addEventListener("pointerdown", I, { passive: !0 }),
      window.addEventListener("scroll", pe, { passive: !0 }),
      window.addEventListener("blur", ue),
      p.addEventListener("pointermove", me),
      p.addEventListener("pointerleave", he),
      p.addEventListener("focusin", ye),
      p.addEventListener("focusout", ve));
    let P = null,
      j = 0,
      X = !1,
      Y = 0,
      U = 0,
      ge = !1,
      W = performance.now(),
      be = (e) => {
        j = requestAnimationFrame(be);
        let o = Math.min((e - W) / 1e3, 1 / 30);
        W = e;
        let t = S.getBoundingClientRect(),
          r = t.height,
          i = t.width,
          n = fe;
        if (n.visible) {
          if (A)
            ((n.top = n.targetTop),
              (n.bottom = n.targetBottom),
              (n.topVelocity = 0),
              (n.bottomVelocity = 0));
          else
            for (let s of ["top", "bottom"]) {
              let h = s === "top" ? n.targetTop : n.targetBottom;
              if (e < n[`${s}Delay`]) continue;
              let R = (s === "top" ? h < n[s] : h > n[s]) ? Be : Ne,
                Le = n[s] - h,
                xe = n[`${s}Velocity`],
                ke = Math.exp(-R * o),
                Se = xe + R * Le;
              ((n[s] = h + (Le + Se * o) * ke),
                (n[`${s}Velocity`] = (xe - R * Se * o) * ke),
                Math.abs(n[s] - h) < 0.05 &&
                  Math.abs(n[`${s}Velocity`]) < 0.5 &&
                  ((n[s] = h), (n[`${s}Velocity`] = 0)));
            }
          let l = Math.max(0, Math.min(n.top, n.bottom)),
            u = Math.min(r, Math.max(n.top, n.bottom));
          S.style.clipPath = `inset(${l}px 0 ${Math.max(0, r - u)}px 0)`;
        }
        if (
          (P &&
            P.frame(r, i, {
              active: E,
              reducedMotion: A,
              visible: n.visible || Math.abs(n.bottom - n.top) > 1.5,
            }),
          x)
        ) {
          let l = Math.min(a.x + 20, window.innerWidth - 200),
            u = Math.min(a.y + 14, window.innerHeight - 65);
          ge || ((Y = l), (U = u), (ge = !0));
          let s = A ? 1 : Ve;
          ((Y += (l - Y) * s),
            (U += (u - U) * s),
            (x.style.transform = `translate3d(${Math.max(8, Y)}px,${Math.max(8, U)}px,0)`),
            (x.style.visibility = a.visible && !O && !F ? "visible" : "hidden"),
            (x.style.opacity = E >= 0 ? "1" : "0"));
        }
      },
      _e = () => {
        X ||
          ((X = !0), (W = performance.now()), (j = requestAnimationFrame(be)));
      },
      Ee = () => {
        X && ((X = !1), cancelAnimationFrame(j));
      },
      K = !1,
      we = new IntersectionObserver(
        (e) => {
          if (!e.some((t) => t.isIntersecting)) {
            Ee();
            return;
          }
          (_e(),
            !(P || K || !Ce) &&
              ((K = !0),
              import(Ce)
                .then(({ mountPortfolioCord: t }) => {
                  P = t(S, V);
                })
                .catch(() => {
                  K = !1;
                })));
        },
        { rootMargin: "400px 0px" },
      );
    return (
      we.observe(d),
      () => {
        (we.disconnect(),
          Ee(),
          _.removeEventListener("change", ee),
          window.removeEventListener("pointermove", I),
          window.removeEventListener("pointerdown", I),
          $.removeEventListener("change", de),
          window.removeEventListener("scroll", pe),
          window.removeEventListener("blur", ue),
          p.removeEventListener("pointermove", me),
          p.removeEventListener("pointerleave", he),
          p.removeEventListener("focusin", ye),
          p.removeEventListener("focusout", ve),
          y && y.removeEventListener("change", ce),
          c && c.removeEventListener("click", le),
          m && m.removeEventListener("click", ie),
          f &&
            (f.removeEventListener("click", re),
            document.removeEventListener("pointerdown", se),
            document.removeEventListener("keydown", ae)),
          T.forEach((e) => e.cancel()),
          B.forEach((e) => e.cancel()),
          P && P.dispose());
      }
    );
  }
  var Me = () => {
    document.querySelectorAll('[data-scene="portfolio-cord"]').forEach(Oe);
  };
  document.readyState === "loading"
    ? document.addEventListener("DOMContentLoaded", Me)
    : Me();
})();
