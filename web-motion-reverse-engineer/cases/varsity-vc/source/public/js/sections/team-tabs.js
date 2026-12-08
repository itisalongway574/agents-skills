// Team 成員自動輪播與分頁切換控制
(() => {
  (function () {
    "use strict";
    var B = 12e3;
    function k(n) {
      var r = parseFloat(
        (n.getAttribute("data-tab-duration") || "").replace(",", "."),
      );
      return r > 0 ? Math.round(r * 1e3) : B;
    }
    var I = 580,
      E = [0.62, 0.05, 0.2, 1],
      O = 40,
      F = 0.65,
      w = [
        [2, 1],
        [1, 2],
        [3, 2],
        [2, 3],
      ],
      V = "(max-width: 860px)";
    function x(n, r, e) {
      return Math.min(e, Math.max(r, n));
    }
    function M(n, r, e) {
      var i = 1 - e;
      return 3 * i * i * e * n + 3 * i * e * e * r + e * e * e;
    }
    function j(n) {
      for (
        var r = E[0], e = E[1], i = E[2], l = E[3], f = 0, s = 1, u = 0;
        u < 24;
        u++
      ) {
        var p = (f + s) / 2;
        M(e, l, p) < n ? (f = p) : (s = p);
      }
      return M(r, i, (f + s) / 2);
    }
    function P(n, r, e) {
      return n <= r
        ? r > 0
          ? (r - n) / r
          : 0
        : e - r > 0
          ? (n - r) / (e - r)
          : 1;
    }
    function A(n, r, e, i) {
      var l = P(n, e, i),
        f = P(r, e, i);
      return [e >= n && e <= r ? 0 : Math.min(l, f), Math.max(l, f)];
    }
    function z(n, r) {
      var e = n.getBoundingClientRect(),
        i = n.querySelector(".team_panel-bg"),
        l = i && getComputedStyle(i).transform,
        f = !!l && l.indexOf("matrix") === 0 && parseFloat(l.slice(7)) > 0.01,
        s = parseFloat(n.style.getPropertyValue("--ox")) || 0,
        u = parseFloat(n.style.getPropertyValue("--oy")) || 0;
      f ||
        ((s = r ? x(r.x - (e.left + scrollX), 0, e.width) : 0),
        (u = r ? x(r.y - (e.top + scrollY), 0, e.height) : 0),
        n.style.setProperty("--ox", s + "px"),
        n.style.setProperty("--oy", u + "px"));
      for (
        var p = n.querySelectorAll(".team_panel-inner > *"), d = 0;
        d < p.length;
        d++
      ) {
        var g = p[d].getBoundingClientRect(),
          b = A(g.left - e.left, g.right - e.left, s, e.width),
          h = A(g.top - e.top, g.bottom - e.top, u, e.height),
          t = Math.max(b[0], h[0]),
          a = Math.max(b[1], h[1]),
          o = x(t + F * (a - t), 0, 1);
        p[d].style.setProperty("--d", Math.round(j(o) * I + O) + "ms");
      }
    }
    function D(n, r, e) {
      if (n) {
        var i = n.getBoundingClientRect();
        (n.style.setProperty("--ox", x(r - i.left, 0, i.width) + "px"),
          n.style.setProperty("--oy", x(e - i.top, 0, i.height) + "px"));
      }
    }
    var N = [
      ".team_panel-bg{background:var(--accent);transform:scale(0);transform-origin:var(--ox,0px) var(--oy,0px);transition:transform .58s cubic-bezier(.62,.05,.2,1) .06s}",
      ".team_card.is-open .team_panel-bg{transform:scale(1);transition-delay:0s}",
      ".team_card.is-open .team_panel{pointer-events:auto}",
      ".team_cap{transition:opacity .28s ease .18s}",
      ".team_card.is-open .team_cap{opacity:0;transition-delay:0s}",
      ".team_panel-inner>*{opacity:0;transform:translateY(10px);transition:opacity .18s ease,transform .28s cubic-bezier(.3,.8,.3,1)}",
      ".team_card.is-open .team_panel-inner>*{opacity:1;transform:none;transition:opacity .3s ease,transform .42s cubic-bezier(.3,.8,.3,1)}",
      ".team_card.is-open .team_tabs{transition-delay:var(--d,.26s)}",
      ".team_card.is-open .team_quotes{transition-delay:var(--d,.4s)}",
      ".team_card.is-open .team_quote-line{transition-delay:var(--d,.48s)}",
      ".team_card.is-open .team_quote-foot{transition-delay:var(--d,.53s)}",
      ".team_tab{opacity:.28;transition:opacity .25s ease}",
      ".team_tab.is-active{opacity:1}",
      ".team_tab:hover{opacity:.7}.team_tab.is-active:hover{opacity:1}",
      ".team_quote span{display:block;animation:teamQuoteIn .4s ease}",
      "@keyframes teamQuoteIn{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}",
      "@keyframes teamProgress{from{width:0}to{width:100%}}",
      "@media(max-width:860px){.team_grid{grid-template-columns:1fr}.team_title{grid-column:1;grid-row:auto;order:-1;aspect-ratio:auto;padding:9vw 6vw;border:0}}",
      "@media(prefers-reduced-motion:reduce){.team_panel-bg,.team_panel-inner>*,.team_cap{transition:none}.team_quote span{animation:none}.team_quote-progress{animation:none}}",
    ].join("");
    function Q() {
      if (!document.getElementById("varsity-team-css")) {
        var n = document.createElement("style");
        ((n.id = "varsity-team-css"),
          (n.textContent = N),
          document.head.appendChild(n));
      }
    }
    function G(n) {
      var r = k(n),
        e = [].slice.call(n.querySelectorAll(".team_card"));
      if (!e.length) return;
      var i = matchMedia("(prefers-reduced-motion: reduce)"),
        l = matchMedia("(hover: none)"),
        f = matchMedia(V),
        s = null,
        u = null;
      function p() {
        for (var t = f.matches, a = 0; a < e.length; a++)
          !t && a < 4
            ? ((e[a].style.gridColumn = String(w[a][0])),
              (e[a].style.gridRow = String(w[a][1])))
            : ((e[a].style.gridColumn = ""), (e[a].style.gridRow = ""));
      }
      var d = e.map(function (t) {
        var a = (
            (t.querySelector(".team_accentref") || {}).textContent || ""
          ).trim(),
          o = (
            (t.querySelector(".team_posref") || {}).textContent || ""
          ).trim();
        if (a) {
          t.style.setProperty("--accent", a);
          var c = t.querySelector(".team_name");
          c && (c.style.color = a);
        }
        var Y = t.querySelector(".team_photo");
        Y && o && (Y.style.objectPosition = o);
        var q = [].slice.call(t.querySelectorAll(".team_tab")),
          T = q.map(function (_) {
            var y = _.querySelector(".team_quoteref");
            return y ? y.textContent.trim() : "";
          }),
          S = t.querySelector(".team_quote"),
          v = t.querySelector(".team_quote-progress"),
          m = {
            card: t,
            tabs: q,
            quotes: T,
            quoteEl: S,
            progressEl: v,
            tab: 0,
            manual: !1,
            open: !1,
          };
        function X() {
          return m.open && !m.manual && m.tabs.length > 1 && !i.matches;
        }
        function K() {
          v &&
            ((v.style.animation = "none"),
            v.offsetWidth,
            X() &&
              (v.style.animation = "teamProgress " + r + "ms linear forwards"));
        }
        v &&
          v.addEventListener("animationend", function () {
            X() && C((m.tab + 1) % m.tabs.length);
          });
        function C(_) {
          m.tab = _;
          for (var y = 0; y < q.length; y++)
            q[y].classList.toggle("is-active", y === _);
          if (S) {
            S.textContent = "";
            var L = document.createElement("span");
            ((L.textContent = T[_] || ""), S.appendChild(L));
          }
          K();
        }
        return (
          (m.setTab = C),
          (m.reset = function () {
            ((m.tab = 0), (m.manual = !1), v && (v.style.animation = "none"));
          }),
          q.forEach(function (_, y) {
            _.addEventListener("click", function (L) {
              (L.stopPropagation(), (m.manual = !0), C(y));
            });
          }),
          C(0),
          m
        );
      });
      function g(t) {
        for (var a = 0; a < d.length; a++) if (d[a].card === t) return d[a];
        return null;
      }
      function b(t, a) {
        var o = g(t);
        if (!(!o || o.open) && o.tabs.length) {
          ((o.open = !0), t.classList.add("is-open"), i.matches || z(t, a));
          var c = t.getBoundingClientRect();
          ((s = {
            el: t,
            x: c.left + scrollX + c.width / 2,
            y: c.top + scrollY + c.height / 2,
          }),
            o.reset(),
            o.setTab(0));
        }
      }
      function h(t, a, o) {
        var c = g(t);
        !c ||
          !c.open ||
          ((c.open = !1),
          a != null && D(t, a, o),
          t.classList.remove("is-open"),
          c.reset());
      }
      (e.forEach(function (t) {
        (t.addEventListener("mouseenter", function () {
          if (!l.matches) {
            var a = s && s.el !== t ? { x: s.x, y: s.y } : null;
            b(t, a);
          }
        }),
          t.addEventListener("mouseleave", function (a) {
            l.matches || h(t, a.clientX + scrollX, a.clientY + scrollY);
          }),
          t.addEventListener("focusin", function (a) {
            if (
              !l.matches &&
              a.target.matches &&
              a.target.matches(":focus-visible")
            ) {
              var o = s && s.el !== t ? { x: s.x, y: s.y } : null;
              b(t, o);
            }
          }),
          t.addEventListener("focusout", function (a) {
            l.matches || t.contains(a.relatedTarget) || h(t);
          }),
          t.addEventListener("click", function (a) {
            if (
              l.matches &&
              !(a.target.closest && a.target.closest(".team_tab"))
            ) {
              var o = { x: a.clientX + scrollX, y: a.clientY + scrollY },
                c = g(t);
              if (c && c.open) {
                (h(t, o.x, o.y), (u = null));
                return;
              }
              (u && u !== t && h(u, o.x, o.y), b(t, o), (u = t));
            }
          }));
      }),
        document.addEventListener("pointerdown", function (t) {
          !l.matches ||
            !u ||
            (t.target.closest && t.target.closest(".team_card")) ||
            (h(u, t.clientX + scrollX, t.clientY + scrollY), (u = null));
        }),
        p(),
        addEventListener("resize", p, { passive: !0 }));
    }
    function R() {
      Q();
      for (
        var n = document.querySelectorAll('[data-scene="team"]'), r = 0;
        r < n.length;
        r++
      )
        G(n[r]);
    }
    document.readyState === "loading"
      ? document.addEventListener("DOMContentLoaded", R)
      : R();
  })();
})();
