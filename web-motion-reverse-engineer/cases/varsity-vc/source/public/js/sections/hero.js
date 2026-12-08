(() => {
  var wi = /[achlmqstvz]|(-?\d*\.?\d*(?:e[\-+]?\d+)?)[0-9]/gi,
    _i = /(?:(-)?\d*\.?\d*(?:e[\-+]?\d+)?)[0-9]/gi,
    vi = /[\+\-]?\d*\.?\d+e[\+\-]?\d+/gi,
    bi = /(^[#\.][a-z]|[a-y][a-z])/i,
    Si = Math.PI / 180,
    Ti = 180 / Math.PI,
    Qe = Math.sin,
    et = Math.cos,
    Q = Math.abs,
    fe = Math.sqrt,
    Ei = Math.atan2,
    pt = 1e8,
    qt = function (e) {
      return typeof e == "string";
    },
    Gt = function (e) {
      return typeof e == "number";
    },
    Li = function (e) {
      return typeof e > "u";
    },
    Mi = {},
    Pi = {},
    tt = 1e5,
    zt = function (e) {
      return Math.round(((e + pt) % 1) * tt) / tt || (e < 0 ? 0 : 1);
    },
    A = function (e) {
      return Math.round(e * tt) / tt || 0;
    },
    Wt = function (e) {
      return Math.round(e * 1e10) / 1e10 || 0;
    },
    Vt = function (e, t, i, o) {
      var r = e[t],
        a = o === 1 ? 6 : dt(r, i, o);
      if ((a || !o) && a + i + 2 < r.length)
        return (e.splice(t, 0, r.slice(0, i + a + 2)), r.splice(0, i + a), 1);
    },
    Ft = function (e, t, i) {
      var o = e.length,
        r = ~~(i * o);
      if (e[r] > t) {
        for (; --r && e[r] > t;);
        r < 0 && (r = 0);
      } else for (; e[++r] < t && r < o;);
      return r < o ? r : o - 1;
    },
    Ai = function (e, t) {
      var i = e.length;
      for (t || e.reverse(); i--;) e[i].reversed || Ni(e[i]);
    },
    Yt = function (e, t) {
      return (
        (t.totalLength = e.totalLength),
        e.samples
          ? ((t.samples = e.samples.slice(0)),
            (t.lookup = e.lookup.slice(0)),
            (t.minLength = e.minLength),
            (t.resolution = e.resolution))
          : e.totalPoints && (t.totalPoints = e.totalPoints),
        t
      );
    },
    Ci = function (e, t) {
      var i = e.length,
        o = e[i - 1] || [],
        r = o.length;
      (i &&
        t[0] === o[r - 2] &&
        t[1] === o[r - 1] &&
        ((t = o.concat(t.slice(2))), i--),
        (e[i] = t));
    };
  function Be(n) {
    n = (qt(n) && bi.test(n) && document.querySelector(n)) || n;
    var e = n.getAttribute ? n : 0,
      t;
    return e && (n = n.getAttribute("d"))
      ? (e._gsPath || (e._gsPath = {}),
        (t = e._gsPath[n]),
        t && !t._dirty ? t : (e._gsPath[n] = Ie(n)))
      : n
        ? qt(n)
          ? Ie(n)
          : Gt(n[0])
            ? [n]
            : n
        : console.warn("Expecting a <path> element or an SVG path data string");
  }
  function Ri(n) {
    for (var e = [], t = 0; t < n.length; t++) e[t] = Yt(n[t], n[t].slice(0));
    return Yt(n, e);
  }
  function Ni(n) {
    var e = 0,
      t;
    for (n.reverse(); e < n.length; e += 2)
      ((t = n[e]), (n[e] = n[e + 1]), (n[e + 1] = t));
    n.reversed = !n.reversed;
  }
  var Oi = function (e, t) {
      var i = document.createElementNS("http://www.w3.org/2000/svg", "path"),
        o = [].slice.call(e.attributes),
        r = o.length,
        a;
      for (t = "," + t + ","; --r > -1;)
        ((a = o[r].nodeName.toLowerCase()),
          t.indexOf("," + a + ",") < 0 &&
            i.setAttributeNS(null, a, o[r].nodeValue));
      return i;
    },
    Di = {
      rect: "rx,ry,x,y,width,height",
      circle: "r,cx,cy",
      ellipse: "rx,ry,cx,cy",
      line: "x1,x2,y1,y2",
    },
    ki = function (e, t) {
      for (var i = t ? t.split(",") : [], o = {}, r = i.length; --r > -1;)
        o[i[r]] = +e.getAttribute(i[r]) || 0;
      return o;
    };
  function Xt(n, e) {
    var t = n.tagName.toLowerCase(),
      i = 0.552284749831,
      o,
      r,
      a,
      c,
      f,
      l,
      h,
      s,
      p,
      d,
      y,
      g,
      m,
      w,
      v,
      S,
      P,
      M,
      T,
      E,
      b,
      _;
    return t === "path" || !n.getBBox
      ? n
      : ((l = Oi(n, "x,y,width,height,cx,cy,rx,ry,r,x1,x2,y1,y2,points")),
        (_ = ki(n, Di[t])),
        t === "rect"
          ? ((c = _.rx),
            (f = _.ry || c),
            (r = _.x),
            (a = _.y),
            (d = _.width - c * 2),
            (y = _.height - f * 2),
            c || f
              ? ((g = r + c * (1 - i)),
                (m = r + c),
                (w = m + d),
                (v = w + c * i),
                (S = w + c),
                (P = a + f * (1 - i)),
                (M = a + f),
                (T = M + y),
                (E = T + f * i),
                (b = T + f),
                (o =
                  "M" +
                  S +
                  "," +
                  M +
                  " V" +
                  T +
                  " C" +
                  [
                    S,
                    E,
                    v,
                    b,
                    w,
                    b,
                    w - (w - m) / 3,
                    b,
                    m + (w - m) / 3,
                    b,
                    m,
                    b,
                    g,
                    b,
                    r,
                    E,
                    r,
                    T,
                    r,
                    T - (T - M) / 3,
                    r,
                    M + (T - M) / 3,
                    r,
                    M,
                    r,
                    P,
                    g,
                    a,
                    m,
                    a,
                    m + (w - m) / 3,
                    a,
                    w - (w - m) / 3,
                    a,
                    w,
                    a,
                    v,
                    a,
                    S,
                    P,
                    S,
                    M,
                  ].join(",") +
                  "z"))
              : (o =
                  "M" +
                  (r + d) +
                  "," +
                  a +
                  " v" +
                  y +
                  " h" +
                  -d +
                  " v" +
                  -y +
                  " h" +
                  d +
                  "z"))
          : t === "circle" || t === "ellipse"
            ? (t === "circle"
                ? ((c = f = _.r), (s = c * i))
                : ((c = _.rx), (f = _.ry), (s = f * i)),
              (r = _.cx),
              (a = _.cy),
              (h = c * i),
              (o =
                "M" +
                (r + c) +
                "," +
                a +
                " C" +
                [
                  r + c,
                  a + s,
                  r + h,
                  a + f,
                  r,
                  a + f,
                  r - h,
                  a + f,
                  r - c,
                  a + s,
                  r - c,
                  a,
                  r - c,
                  a - s,
                  r - h,
                  a - f,
                  r,
                  a - f,
                  r + h,
                  a - f,
                  r + c,
                  a - s,
                  r + c,
                  a,
                ].join(",") +
                "z"))
            : t === "line"
              ? (o = "M" + _.x1 + "," + _.y1 + " L" + _.x2 + "," + _.y2)
              : (t === "polyline" || t === "polygon") &&
                ((p = (n.getAttribute("points") + "").match(_i) || []),
                (r = p.shift()),
                (a = p.shift()),
                (o = "M" + r + "," + a + " L" + p.join(",")),
                t === "polygon" && (o += "," + r + "," + a + "z")),
        l.setAttribute("d", xt((l._gsRawPath = Ie(o)))),
        e &&
          n.parentNode &&
          (n.parentNode.insertBefore(l, n), n.parentNode.removeChild(n)),
        l);
  }
  function jt(n, e, t) {
    var i = n[e],
      o = n[e + 2],
      r = n[e + 4],
      a;
    return (
      (i += (o - i) * t),
      (o += (r - o) * t),
      (i += (o - i) * t),
      (a = o + (r + (n[e + 6] - r) * t - o) * t - i),
      (i = n[e + 1]),
      (o = n[e + 3]),
      (r = n[e + 5]),
      (i += (o - i) * t),
      (o += (r - o) * t),
      (i += (o - i) * t),
      A(Ei(o + (r + (n[e + 7] - r) * t - o) * t - i, a) * Ti)
    );
  }
  function gt(n, e, t) {
    ((t = Li(t) ? 1 : Wt(t) || 0), (e = Wt(e) || 0));
    var i = Math.max(0, ~~(Q(t - e) - 1e-8)),
      o = Ri(n);
    if (
      (e > t && ((e = 1 - e), (t = 1 - t), Ai(o), (o.totalLength = 0)),
      e < 0 || t < 0)
    ) {
      var r = Math.abs(~~Math.min(e, t)) + 1;
      ((e += r), (t += r));
    }
    o.totalLength || de(o);
    var a = t > 1,
      c = Ut(o, e, Mi, !0),
      f = Ut(o, t, Pi),
      l = f.segment,
      h = c.segment,
      s = f.segIndex,
      p = c.segIndex,
      d = f.i,
      y = c.i,
      g = p === s,
      m = d === y && g,
      w,
      v,
      S,
      P,
      M,
      T,
      E,
      b;
    if (a || i) {
      for (
        w = s < p || (g && d < y) || (m && f.t < c.t),
          Vt(o, p, y, c.t) &&
            (p++,
            w ||
              (s++,
              m ? ((f.t = (f.t - c.t) / (1 - c.t)), (d = 0)) : g && (d -= y))),
          Math.abs(1 - (t - e)) < 1e-5
            ? (s = p - 1)
            : !f.t && s
              ? s--
              : Vt(o, s, d, f.t) && w && p++,
          c.t === 1 && (p = (p + 1) % o.length),
          M = [],
          T = o.length,
          E = 1 + T * i,
          b = p,
          E += (T - p + s) % T,
          P = 0;
        P < E;
        P++
      )
        Ci(M, o[b++ % T]);
      o = M;
    } else if (((S = f.t === 1 ? 6 : dt(l, d, f.t)), e !== t))
      for (
        v = dt(h, y, m ? c.t / f.t : c.t),
          g && (S += v),
          l.splice(d + S + 2),
          (v || y) && h.splice(0, y + v),
          P = o.length;
        P--;
      )
        (P < p || P > s) && o.splice(P, 1);
    else
      ((l.angle = jt(l, d + S, 0)),
        (d += S),
        (c = l[d]),
        (f = l[d + 1]),
        (l.length = l.totalLength = 0),
        (l.totalPoints = o.totalPoints = 8),
        l.push(c, f, c, f, c, f, c, f));
    return ((o.totalLength = 0), o);
  }
  function Ii(n, e, t) {
    ((e = e || 0), n.samples || ((n.samples = []), (n.lookup = [])));
    var i = ~~n.resolution || 12,
      o = 1 / i,
      r = t ? e + t * 6 + 1 : n.length,
      a = n[e],
      c = n[e + 1],
      f = e ? (e / 6) * i : 0,
      l = n.samples,
      h = n.lookup,
      s = (e ? n.minLength : pt) || pt,
      p = l[f + t * i - 1],
      d = e ? l[f - 1] : 0,
      y,
      g,
      m,
      w,
      v,
      S,
      P,
      M,
      T,
      E,
      b,
      _,
      O,
      D,
      q,
      W,
      ue;
    for (l.length = h.length = 0, g = e + 2; g < r; g += 6) {
      if (
        ((m = n[g + 4] - a),
        (w = n[g + 2] - a),
        (v = n[g] - a),
        (M = n[g + 5] - c),
        (T = n[g + 3] - c),
        (E = n[g + 1] - c),
        (S = P = b = _ = 0),
        Q(m) < 0.01 && Q(M) < 0.01 && Q(v) + Q(E) < 0.01)
      )
        n.length > 8 && (n.splice(g, 6), (g -= 6), (r -= 6));
      else
        for (y = 1; y <= i; y++)
          ((D = o * y),
            (O = 1 - D),
            (S = P - (P = (D * D * m + 3 * O * (D * w + O * v)) * D)),
            (b = _ - (_ = (D * D * M + 3 * O * (D * T + O * E)) * D)),
            (W = fe(b * b + S * S)),
            W < s && (s = W),
            (d += W),
            (l[f++] = d));
      ((a += m), (c += M));
    }
    if (p) for (p -= d; f < l.length; f++) l[f] += p;
    if (l.length && s) {
      if (
        ((n.totalLength = ue = l[l.length - 1] || 0),
        (n.minLength = s),
        ue / s < 9999)
      )
        for (W = q = 0, y = 0; y < ue; y += s) h[W++] = l[q] < y ? ++q : q;
    } else n.totalLength = l[0] = 0;
    return e ? d - l[e / 2 - 1] : d;
  }
  function de(n, e) {
    var t, i, o;
    for (o = t = i = 0; o < n.length; o++)
      ((n[o].resolution = ~~e || 12), (i += n[o].length), (t += Ii(n[o])));
    return ((n.totalPoints = i), (n.totalLength = t), n);
  }
  function dt(n, e, t) {
    if (t <= 0 || t >= 1) return 0;
    var i = n[e],
      o = n[e + 1],
      r = n[e + 2],
      a = n[e + 3],
      c = n[e + 4],
      f = n[e + 5],
      l = n[e + 6],
      h = n[e + 7],
      s = i + (r - i) * t,
      p = r + (c - r) * t,
      d = o + (a - o) * t,
      y = a + (f - a) * t,
      g = s + (p - s) * t,
      m = d + (y - d) * t,
      w = c + (l - c) * t,
      v = f + (h - f) * t;
    return (
      (p += (w - p) * t),
      (y += (v - y) * t),
      n.splice(
        e + 2,
        4,
        A(s),
        A(d),
        A(g),
        A(m),
        A(g + (p - g) * t),
        A(m + (y - m) * t),
        A(p),
        A(y),
        A(w),
        A(v),
      ),
      n.samples &&
        n.samples.splice(((e / 6) * n.resolution) | 0, 0, 0, 0, 0, 0, 0, 0),
      6
    );
  }
  function Ut(n, e, t, i) {
    ((t = t || {}), n.totalLength || de(n), (e < 0 || e > 1) && (e = zt(e)));
    var o = 0,
      r = n[0],
      a,
      c,
      f,
      l,
      h,
      s,
      p;
    if (!e) ((p = s = o = 0), (r = n[0]));
    else if (e === 1)
      ((p = 1), (o = n.length - 1), (r = n[o]), (s = r.length - 8));
    else {
      if (n.length > 1) {
        for (f = n.totalLength * e, h = s = 0; (h += n[s++].totalLength) < f;)
          o = s;
        ((r = n[o]), (l = h - r.totalLength), (e = (f - l) / (h - l) || 0));
      }
      ((a = r.samples),
        (c = r.resolution),
        (f = r.totalLength * e),
        (s = r.lookup.length
          ? r.lookup[~~(f / r.minLength)] || 0
          : Ft(a, f, e)),
        (l = s ? a[s - 1] : 0),
        (h = a[s]),
        h < f && ((l = h), (h = a[++s])),
        (p = (1 / c) * ((f - l) / (h - l) + (s % c))),
        (s = ~~(s / c) * 6),
        i &&
          p === 1 &&
          (s + 6 < r.length
            ? ((s += 6), (p = 0))
            : o + 1 < n.length && ((s = p = 0), (r = n[++o]))));
    }
    return (
      (t.t = p),
      (t.i = s),
      (t.path = n),
      (t.segment = r),
      (t.segIndex = o),
      t
    );
  }
  function yt(n, e, t, i) {
    var o = n[0],
      r = i || {},
      a,
      c,
      f,
      l,
      h,
      s,
      p,
      d,
      y;
    if (((e < 0 || e > 1) && (e = zt(e)), o.lookup || de(n), n.length > 1)) {
      for (f = n.totalLength * e, h = s = 0; (h += n[s++].totalLength) < f;)
        o = n[s];
      ((l = h - o.totalLength), (e = (f - l) / (h - l) || 0));
    }
    return (
      (a = o.samples),
      (c = o.resolution),
      (f = o.totalLength * e),
      (s = o.lookup.length
        ? o.lookup[e < 1 ? ~~(f / o.minLength) : o.lookup.length - 1] || 0
        : Ft(a, f, e)),
      (l = s ? a[s - 1] : 0),
      (h = a[s]),
      h < f && ((l = h), (h = a[++s])),
      (p = (1 / c) * ((f - l) / (h - l) + (s % c)) || 0),
      (y = 1 - p),
      (s = ~~(s / c) * 6),
      (d = o[s]),
      (r.x = A(
        (p * p * (o[s + 6] - d) +
          3 * y * (p * (o[s + 4] - d) + y * (o[s + 2] - d))) *
          p +
          d,
      )),
      (r.y = A(
        (p * p * (o[s + 7] - (d = o[s + 1])) +
          3 * y * (p * (o[s + 5] - d) + y * (o[s + 3] - d))) *
          p +
          d,
      )),
      t &&
        (r.angle = o.totalLength
          ? jt(o, s, p >= 1 ? 1 - 1e-9 : p || 1e-9)
          : o.angle || 0),
      r
    );
  }
  function Ce(n, e, t, i, o, r, a) {
    for (var c = n.length, f, l, h, s, p; --c > -1;)
      for (f = n[c], l = f.length, h = 0; h < l; h += 2)
        ((s = f[h]),
          (p = f[h + 1]),
          (f[h] = s * e + p * i + r),
          (f[h + 1] = s * t + p * o + a));
    return ((n._dirty = 1), n);
  }
  function Bi(n, e, t, i, o, r, a, c, f) {
    if (!(n === c && e === f)) {
      ((t = Q(t)), (i = Q(i)));
      var l = (o % 360) * Si,
        h = et(l),
        s = Qe(l),
        p = Math.PI,
        d = p * 2,
        y = (n - c) / 2,
        g = (e - f) / 2,
        m = h * y + s * g,
        w = -s * y + h * g,
        v = m * m,
        S = w * w,
        P = v / (t * t) + S / (i * i);
      P > 1 && ((t = fe(P) * t), (i = fe(P) * i));
      var M = t * t,
        T = i * i,
        E = (M * T - M * S - T * v) / (M * S + T * v);
      E < 0 && (E = 0);
      var b = (r === a ? -1 : 1) * fe(E),
        _ = b * ((t * w) / i),
        O = b * -((i * m) / t),
        D = (n + c) / 2,
        q = (e + f) / 2,
        W = D + (h * _ - s * O),
        ue = q + (s * _ + h * O),
        Z = (m - _) / t,
        U = (w - O) / i,
        K = (-m - _) / t,
        ve = (-w - O) / i,
        Ye = Z * Z + U * U,
        Oe = (U < 0 ? -1 : 1) * Math.acos(Z / fe(Ye)),
        te =
          (Z * ve - U * K < 0 ? -1 : 1) *
          Math.acos((Z * K + U * ve) / fe(Ye * (K * K + ve * ve)));
      (isNaN(te) && (te = p),
        !a && te > 0 ? (te -= d) : a && te < 0 && (te += d),
        (Oe %= d),
        (te %= d));
      var Ue = Math.ceil(Q(te) / (d / 4)),
        ie = [],
        $ = te / Ue,
        ge = ((4 / 3) * Qe($ / 2)) / (1 + et($ / 2)),
        be = h * t,
        Se = s * t,
        ne = s * -i,
        Ge = h * i,
        I;
      for (I = 0; I < Ue; I++)
        ((o = Oe + I * $),
          (m = et(o)),
          (w = Qe(o)),
          (Z = et((o += $))),
          (U = Qe(o)),
          ie.push(m - ge * w, w + ge * m, Z + ge * U, U - ge * Z, Z, U));
      for (I = 0; I < ie.length; I += 2)
        ((m = ie[I]),
          (w = ie[I + 1]),
          (ie[I] = m * be + w * ne + W),
          (ie[I + 1] = m * Se + w * Ge + ue));
      return ((ie[I - 2] = c), (ie[I - 1] = f), ie);
    }
  }
  function Ie(n) {
    var e =
        (n + "")
          .replace(vi, function (_) {
            var O = +_;
            return O < 1e-4 && O > -1e-4 ? 0 : O;
          })
          .match(wi) || [],
      t = [],
      i = 0,
      o = 0,
      r = 2 / 3,
      a = e.length,
      c = 0,
      f = "ERROR: malformed path: " + n,
      l,
      h,
      s,
      p,
      d,
      y,
      g,
      m,
      w,
      v,
      S,
      P,
      M,
      T,
      E,
      b = function (O, D, q, W) {
        ((v = (q - O) / 3),
          (S = (W - D) / 3),
          g.push(O + v, D + S, q - v, W - S, q, W));
      };
    if (!n || !isNaN(e[0]) || isNaN(e[1])) return (console.log(f), t);
    for (l = 0; l < a; l++)
      if (
        ((M = d),
        isNaN(e[l]) ? ((d = e[l].toUpperCase()), (y = d !== e[l])) : l--,
        (s = +e[l + 1]),
        (p = +e[l + 2]),
        y && ((s += i), (p += o)),
        l || ((m = s), (w = p)),
        d === "M")
      )
        (g && (g.length < 8 ? (t.length -= 1) : (c += g.length)),
          (i = m = s),
          (o = w = p),
          (g = [s, p]),
          t.push(g),
          (l += 2),
          (d = "L"));
      else if (d === "C")
        (g || (g = [0, 0]),
          y || (i = o = 0),
          g.push(
            s,
            p,
            i + e[l + 3] * 1,
            o + e[l + 4] * 1,
            (i += e[l + 5] * 1),
            (o += e[l + 6] * 1),
          ),
          (l += 6));
      else if (d === "S")
        ((v = i),
          (S = o),
          (M === "C" || M === "S") &&
            ((v += i - g[g.length - 4]), (S += o - g[g.length - 3])),
          y || (i = o = 0),
          g.push(v, S, s, p, (i += e[l + 3] * 1), (o += e[l + 4] * 1)),
          (l += 4));
      else if (d === "Q")
        ((v = i + (s - i) * r),
          (S = o + (p - o) * r),
          y || (i = o = 0),
          (i += e[l + 3] * 1),
          (o += e[l + 4] * 1),
          g.push(v, S, i + (s - i) * r, o + (p - o) * r, i, o),
          (l += 4));
      else if (d === "T")
        ((v = i - g[g.length - 4]),
          (S = o - g[g.length - 3]),
          g.push(
            i + v,
            o + S,
            s + (i + v * 1.5 - s) * r,
            p + (o + S * 1.5 - p) * r,
            (i = s),
            (o = p),
          ),
          (l += 2));
      else if (d === "H") (b(i, o, (i = s), o), (l += 1));
      else if (d === "V") (b(i, o, i, (o = s + (y ? o - i : 0))), (l += 1));
      else if (d === "L" || d === "Z")
        (d === "Z" && ((s = m), (p = w), (g.closed = !0)),
          (d === "L" || Q(i - s) > 0.5 || Q(o - p) > 0.5) &&
            (b(i, o, s, p), d === "L" && (l += 2)),
          (i = s),
          (o = p));
      else if (d === "A") {
        if (
          ((T = e[l + 4]),
          (E = e[l + 5]),
          (v = e[l + 6]),
          (S = e[l + 7]),
          (h = 7),
          T.length > 1 &&
            (T.length < 3
              ? ((S = v), (v = E), h--)
              : ((S = E), (v = T.substr(2)), (h -= 2)),
            (E = T.charAt(1)),
            (T = T.charAt(0))),
          (P = Bi(
            i,
            o,
            +e[l + 1],
            +e[l + 2],
            +e[l + 3],
            +T,
            +E,
            (y ? i : 0) + v * 1,
            (y ? o : 0) + S * 1,
          )),
          (l += h),
          P)
        )
          for (h = 0; h < P.length; h++) g.push(P[h]);
        ((i = g[g.length - 2]), (o = g[g.length - 1]));
      } else console.log(f);
    return (
      (l = g.length),
      l < 6
        ? (t.pop(), (l = 0))
        : g[0] === g[l - 2] && g[1] === g[l - 1] && (g.closed = !0),
      (t.totalPoints = c + l),
      t
    );
  }
  function Zt(n, e) {
    e === void 0 && (e = 1);
    for (var t = n[0], i = 0, o = [t, i], r = 2; r < n.length; r += 2)
      o.push(t, i, n[r], (i = ((n[r] - t) * e) / 2), (t = n[r]), -i);
    return o;
  }
  function it(n, e) {
    Q(n[0] - n[2]) < 1e-4 && Q(n[1] - n[3]) < 1e-4 && (n = n.slice(2));
    var t = n.length - 2,
      i = +n[0],
      o = +n[1],
      r = +n[2],
      a = +n[3],
      c = [i, o, i, o],
      f = r - i,
      l = a - o,
      h = Math.abs(n[t] - i) < 0.001 && Math.abs(n[t + 1] - o) < 0.001,
      s,
      p,
      d,
      y,
      g,
      m,
      w,
      v,
      S,
      P,
      M,
      T,
      E,
      b,
      _;
    for (
      h &&
        (n.push(r, a),
        (r = i),
        (a = o),
        (i = n[t - 2]),
        (o = n[t - 1]),
        n.unshift(i, o),
        (t += 4)),
        e = e || e === 0 ? +e : 1,
        d = 2;
      d < t;
      d += 2
    )
      ((s = i),
        (p = o),
        (i = r),
        (o = a),
        (r = +n[d + 2]),
        (a = +n[d + 3]),
        !(i === r && o === a) &&
          ((y = f),
          (g = l),
          (f = r - i),
          (l = a - o),
          (m = fe(y * y + g * g)),
          (w = fe(f * f + l * l)),
          (v = fe(Math.pow(f / w + y / m, 2) + Math.pow(l / w + g / m, 2))),
          (S = ((m + w) * e * 0.25) / v),
          (P = i - (i - s) * (m ? S / m : 0)),
          (M = i + (r - i) * (w ? S / w : 0)),
          (T = i - (P + (((M - P) * ((m * 3) / (m + w) + 0.5)) / 4 || 0))),
          (E = o - (o - p) * (m ? S / m : 0)),
          (b = o + (a - o) * (w ? S / w : 0)),
          (_ = o - (E + (((b - E) * ((m * 3) / (m + w) + 0.5)) / 4 || 0))),
          (i !== s || o !== p) &&
            c.push(A(P + T), A(E + _), A(i), A(o), A(M + T), A(b + _))));
    return (
      i !== r || o !== a || c.length < 4
        ? c.push(A(r), A(a), A(r), A(a))
        : (c.length -= 2),
      c.length === 2
        ? c.push(i, o, i, o, i, o)
        : h && (c.splice(0, 6), (c.length = c.length - 6)),
      c
    );
  }
  function xt(n) {
    Gt(n[0]) && (n = [n]);
    var e = "",
      t = n.length,
      i,
      o,
      r,
      a;
    for (o = 0; o < t; o++) {
      for (
        a = n[o],
          e += "M" + A(a[0]) + "," + A(a[1]) + " C",
          i = a.length,
          r = 2;
        r < i;
        r++
      )
        e +=
          A(a[r++]) +
          "," +
          A(a[r++]) +
          " " +
          A(a[r++]) +
          "," +
          A(a[r++]) +
          " " +
          A(a[r++]) +
          "," +
          A(a[r]) +
          " ";
      a.closed && (e += "z");
    }
    return e;
  }
  var he,
    we,
    vt,
    rt,
    He,
    ot,
    nt,
    qe,
    oe = "transform",
    _t = oe + "Origin",
    Kt,
    $t = function (e) {
      var t = e.ownerDocument || e;
      for (
        !(oe in e.style) &&
        ("msTransform" in e.style) &&
        ((oe = "msTransform"), (_t = oe + "Origin"));
        t.parentNode && (t = t.parentNode);
      );
      if (((we = window), (nt = new We()), t)) {
        ((he = t),
          (vt = t.documentElement),
          (rt = t.body),
          (qe = he.createElementNS("http://www.w3.org/2000/svg", "g")),
          (qe.style.transform = "none"));
        var i = t.createElement("div"),
          o = t.createElement("div"),
          r = t && (t.body || t.firstElementChild);
        r &&
          r.appendChild &&
          (r.appendChild(i),
          i.appendChild(o),
          i.setAttribute(
            "style",
            "position:static;transform:translate3d(0,0,1px)",
          ),
          (Kt = o.offsetParent !== i),
          r.removeChild(i));
      }
      return t;
    },
    Hi = function (e) {
      for (var t, i; e && e !== rt;)
        ((i = e._gsap),
          i && i.uncache && i.get(e, "x"),
          i &&
            !i.scaleX &&
            !i.scaleY &&
            i.renderTransform &&
            ((i.scaleX = i.scaleY = 1e-4),
            i.renderTransform(1, i),
            t ? t.push(i) : (t = [i])),
          (e = e.parentNode));
      return t;
    },
    Jt = [],
    Qt = [],
    qi = function () {
      return (
        we.pageYOffset || he.scrollTop || vt.scrollTop || rt.scrollTop || 0
      );
    },
    Wi = function () {
      return (
        we.pageXOffset || he.scrollLeft || vt.scrollLeft || rt.scrollLeft || 0
      );
    },
    bt = function (e) {
      return (
        e.ownerSVGElement ||
        ((e.tagName + "").toLowerCase() === "svg" ? e : null)
      );
    },
    Vi = function n(e) {
      if (we.getComputedStyle(e).position === "fixed") return !0;
      if (((e = e.parentNode), e && e.nodeType === 1)) return n(e);
    },
    mt = function n(e, t) {
      if (e.parentNode && (he || $t(e))) {
        var i = bt(e),
          o = i
            ? i.getAttribute("xmlns") || "http://www.w3.org/2000/svg"
            : "http://www.w3.org/1999/xhtml",
          r = i ? (t ? "rect" : "g") : "div",
          a = t !== 2 ? 0 : 100,
          c = t === 3 ? 100 : 0,
          f =
            "position:absolute;display:block;pointer-events:none;margin:0;padding:0;",
          l = he.createElementNS
            ? he.createElementNS(o.replace(/^https/, "http"), r)
            : he.createElement(r);
        return (
          t &&
            (i
              ? (ot || (ot = n(e)),
                l.setAttribute("width", 0.01),
                l.setAttribute("height", 0.01),
                l.setAttribute("transform", "translate(" + a + "," + c + ")"),
                ot.appendChild(l))
              : (He || ((He = n(e)), (He.style.cssText = f)),
                (l.style.cssText =
                  f +
                  "width:0.1px;height:0.1px;top:" +
                  c +
                  "px;left:" +
                  a +
                  "px"),
                He.appendChild(l))),
          l
        );
      }
      throw "Need document and parent.";
    },
    Yi = function (e) {
      for (var t = new We(), i = 0; i < e.numberOfItems; i++)
        t.multiply(e.getItem(i).matrix);
      return t;
    },
    Ui = function (e) {
      var t = e.getCTM(),
        i;
      return (
        t ||
          ((i = e.style[oe]),
          (e.style[oe] = "none"),
          e.appendChild(qe),
          (t = qe.getCTM()),
          e.removeChild(qe),
          i
            ? (e.style[oe] = i)
            : e.style.removeProperty(
                oe.replace(/([A-Z])/g, "-$1").toLowerCase(),
              )),
        t || nt.clone()
      );
    },
    Gi = function (e, t) {
      var i = bt(e),
        o = e === i,
        r = i ? Jt : Qt,
        a = e.parentNode,
        c =
          a && !i && a.shadowRoot && a.shadowRoot.appendChild
            ? a.shadowRoot
            : a,
        f,
        l,
        h,
        s,
        p,
        d;
      if (e === we) return e;
      if (
        (r.length || r.push(mt(e, 1), mt(e, 2), mt(e, 3)), (f = i ? ot : He), i)
      )
        (o
          ? ((h = Ui(e)), (s = -h.e / h.a), (p = -h.f / h.d), (l = nt))
          : e.getBBox
            ? ((h = e.getBBox()),
              (l = e.transform ? e.transform.baseVal : {}),
              (l = l.numberOfItems
                ? l.numberOfItems > 1
                  ? Yi(l)
                  : l.getItem(0).matrix
                : nt),
              (s = l.a * h.x + l.c * h.y),
              (p = l.b * h.x + l.d * h.y))
            : ((l = new We()), (s = p = 0)),
          t && e.tagName.toLowerCase() === "g" && (s = p = 0),
          (o ? i : a).appendChild(f),
          f.setAttribute(
            "transform",
            "matrix(" +
              l.a +
              "," +
              l.b +
              "," +
              l.c +
              "," +
              l.d +
              "," +
              (l.e + s) +
              "," +
              (l.f + p) +
              ")",
          ));
      else {
        if (((s = p = 0), Kt))
          for (
            l = e.offsetParent, h = e;
            h && (h = h.parentNode) && h !== l && h.parentNode;
          )
            (we.getComputedStyle(h)[oe] + "").length > 4 &&
              ((s = h.offsetLeft), (p = h.offsetTop), (h = 0));
        if (
          ((d = we.getComputedStyle(e)),
          d.position !== "absolute" && d.position !== "fixed")
        )
          for (l = e.offsetParent; a && a !== l;)
            ((s += a.scrollLeft || 0),
              (p += a.scrollTop || 0),
              (a = a.parentNode));
        ((h = f.style),
          (h.top = e.offsetTop - p + "px"),
          (h.left = e.offsetLeft - s + "px"),
          (h[oe] = d[oe]),
          (h[_t] = d[_t]),
          (h.position = d.position === "fixed" ? "fixed" : "absolute"),
          c.appendChild(f));
      }
      return f;
    },
    wt = function (e, t, i, o, r, a, c) {
      return (
        (e.a = t),
        (e.b = i),
        (e.c = o),
        (e.d = r),
        (e.e = a),
        (e.f = c),
        e
      );
    },
    We = (function () {
      function n(t, i, o, r, a, c) {
        (t === void 0 && (t = 1),
          i === void 0 && (i = 0),
          o === void 0 && (o = 0),
          r === void 0 && (r = 1),
          a === void 0 && (a = 0),
          c === void 0 && (c = 0),
          wt(this, t, i, o, r, a, c));
      }
      var e = n.prototype;
      return (
        (e.inverse = function () {
          var i = this.a,
            o = this.b,
            r = this.c,
            a = this.d,
            c = this.e,
            f = this.f,
            l = i * a - o * r || 1e-10;
          return wt(
            this,
            a / l,
            -o / l,
            -r / l,
            i / l,
            (r * f - a * c) / l,
            -(i * f - o * c) / l,
          );
        }),
        (e.multiply = function (i) {
          var o = this.a,
            r = this.b,
            a = this.c,
            c = this.d,
            f = this.e,
            l = this.f,
            h = i.a,
            s = i.c,
            p = i.b,
            d = i.d,
            y = i.e,
            g = i.f;
          return wt(
            this,
            h * o + p * a,
            h * r + p * c,
            s * o + d * a,
            s * r + d * c,
            f + y * o + g * a,
            l + y * r + g * c,
          );
        }),
        (e.clone = function () {
          return new n(this.a, this.b, this.c, this.d, this.e, this.f);
        }),
        (e.equals = function (i) {
          var o = this.a,
            r = this.b,
            a = this.c,
            c = this.d,
            f = this.e,
            l = this.f;
          return (
            o === i.a &&
            r === i.b &&
            a === i.c &&
            c === i.d &&
            f === i.e &&
            l === i.f
          );
        }),
        (e.apply = function (i, o) {
          o === void 0 && (o = {});
          var r = i.x,
            a = i.y,
            c = this.a,
            f = this.b,
            l = this.c,
            h = this.d,
            s = this.e,
            p = this.f;
          return (
            (o.x = r * c + a * l + s || 0),
            (o.y = r * f + a * h + p || 0),
            o
          );
        }),
        n
      );
    })();
  function _e(n, e, t, i) {
    if (!n || !n.parentNode || (he || $t(n)).documentElement === n)
      return new We();
    var o = Hi(n),
      r = bt(n),
      a = r ? Jt : Qt,
      c = Gi(n, t),
      f = a[0].getBoundingClientRect(),
      l = a[1].getBoundingClientRect(),
      h = a[2].getBoundingClientRect(),
      s = c.parentNode,
      p = !i && Vi(n),
      d = new We(
        (l.left - f.left) / 100,
        (l.top - f.top) / 100,
        (h.left - f.left) / 100,
        (h.top - f.top) / 100,
        f.left + (p ? 0 : Wi()),
        f.top + (p ? 0 : qi()),
      );
    if ((s.removeChild(c), o))
      for (f = o.length; f--;)
        ((l = o[f]), (l.scaleX = l.scaleY = 0), l.renderTransform(1, l));
    return e ? d.inverse() : d;
  }
  var zi = "x,translateX,left,marginLeft,xPercent".split(","),
    Fi = "y,translateY,top,marginTop,yPercent".split(","),
    Xi = Math.PI / 180,
    ee,
    oi,
    Re,
    Tt,
    St,
    ei,
    ji = function () {
      return (
        ee ||
        (typeof window < "u" && (ee = window.gsap) && ee.registerPlugin && ee)
      );
    },
    Ve = function (e, t, i, o) {
      for (var r = t.length, a = o === 2 ? 0 : o, c = 0, f; c < r; c++)
        ((e[a] = f = parseFloat(t[c][i])), o === 2 && (e[a + 1] = 0), (a += 2));
      return e;
    },
    Ne = function (e, t, i) {
      return parseFloat(e._gsap.get(e, t, i || "px")) || 0;
    },
    ni = function (e) {
      var t = e[0],
        i = e[1],
        o;
      for (o = 2; o < e.length; o += 2) ((t = e[o] += t), (i = e[o + 1] += i));
    },
    ti = function (e, t, i, o, r, a, c, f, l) {
      if (c.type === "cubic") t = [t];
      else {
        (c.fromCurrent !== !1 && t.unshift(Ne(i, o, f), r ? Ne(i, r, l) : 0),
          c.relative && ni(t));
        var h = r ? it : Zt;
        t = [h(t, c.curviness)];
      }
      return (
        (t = a(ri(t, i, c))),
        lt(e, i, o, t, "x", f),
        r && lt(e, i, r, t, "y", l),
        de(t, c.resolution || (c.curviness === 0 ? 20 : 12))
      );
    },
    Zi = function (e) {
      return e;
    },
    Ki = /[-+\.]*\d+\.?(?:e-|e\+)?\d*/g,
    ii = function (e, t, i) {
      var o = _e(e),
        r = 0,
        a = 0,
        c;
      return (
        (e.tagName + "").toLowerCase() === "svg"
          ? ((c = e.viewBox.baseVal),
            c.width ||
              (c = {
                width: +e.getAttribute("width"),
                height: +e.getAttribute("height"),
              }))
          : (c = t && e.getBBox && e.getBBox()),
        t &&
          t !== "auto" &&
          ((r = t.push ? t[0] * (c ? c.width : e.offsetWidth || 0) : t.x),
          (a = t.push ? t[1] * (c ? c.height : e.offsetHeight || 0) : t.y)),
        i.apply(r || a ? o.apply({ x: r, y: a }) : { x: o.e, y: o.f })
      );
    },
    Et = function (e, t, i, o) {
      var r = _e(e.parentNode, !0, !0),
        a = r.clone().multiply(_e(t)),
        c = ii(e, i, r),
        f = ii(t, o, r),
        l = f.x,
        h = f.y,
        s;
      return (
        (a.e = a.f = 0),
        o === "auto" &&
          t.getTotalLength &&
          t.tagName.toLowerCase() === "path" &&
          ((s = t.getAttribute("d").match(Ki) || []),
          (s = a.apply({ x: +s[0], y: +s[1] })),
          (l += s.x),
          (h += s.y)),
        s && ((s = a.apply(t.getBBox())), (l -= s.x), (h -= s.y)),
        (a.e = l - c.x),
        (a.f = h - c.y),
        a
      );
    },
    ri = function (e, t, i) {
      var o = i.align,
        r = i.matrix,
        a = i.offsetX,
        c = i.offsetY,
        f = i.alignOrigin,
        l = e[0][0],
        h = e[0][1],
        s = Ne(t, "x"),
        p = Ne(t, "y"),
        d,
        y,
        g;
      return !e || !e.length
        ? Be("M0,0L0,0")
        : (o &&
            (o === "self" || (d = Tt(o)[0] || t) === t
              ? Ce(e, 1, 0, 0, 1, s - l, p - h)
              : (f && f[2] !== !1
                  ? ee.set(t, {
                      transformOrigin: f[0] * 100 + "% " + f[1] * 100 + "%",
                    })
                  : (f = [Ne(t, "xPercent") / -100, Ne(t, "yPercent") / -100]),
                (y = Et(t, d, f, "auto")),
                (g = y.apply({ x: l, y: h })),
                Ce(
                  e,
                  y.a,
                  y.b,
                  y.c,
                  y.d,
                  s + y.e - (g.x - y.e),
                  p + y.f - (g.y - y.f),
                ))),
          r
            ? Ce(e, r.a, r.b, r.c, r.d, r.e, r.f)
            : (a || c) && Ce(e, 1, 0, 0, 1, a || 0, c || 0),
          e);
    },
    lt = function (e, t, i, o, r, a) {
      var c = t._gsap,
        f = c.harness,
        l = f && f.aliases && f.aliases[i],
        h = l && l.indexOf(",") < 0 ? l : i,
        s = (e._pt = new oi(e._pt, t, h, 0, 0, Zi, 0, c.set(t, h, e)));
      ((s.u = Re(c.get(t, h, a)) || 0),
        (s.path = o),
        (s.pp = r),
        e._props.push(h));
    },
    $i = function (e, t) {
      return function (i) {
        return e || t !== 1 ? gt(i, e, t) : i;
      };
    },
    Lt = {
      version: "3.13.0",
      name: "motionPath",
      register: function (e, t, i) {
        ((ee = e),
          (Re = ee.utils.getUnit),
          (Tt = ee.utils.toArray),
          (St = ee.core.getStyleSaver),
          (ei = ee.core.reverting || function () {}),
          (oi = i));
      },
      init: function (e, t, i) {
        if (!ee)
          return (
            console.warn("Please gsap.registerPlugin(MotionPathPlugin)"),
            !1
          );
        (!(typeof t == "object" && !t.style) || !t.path) && (t = { path: t });
        var o = [],
          r = t,
          a = r.path,
          c = r.autoRotate,
          f = r.unitX,
          l = r.unitY,
          h = r.x,
          s = r.y,
          p = a[0],
          d = $i(t.start, "end" in t ? t.end : 1),
          y,
          g;
        if (
          ((this.rawPaths = o),
          (this.target = e),
          (this.tween = i),
          (this.styles = St && St(e, "transform")),
          (this.rotate = c || c === 0) &&
            ((this.rOffset = parseFloat(c) || 0),
            (this.radians = !!t.useRadians),
            (this.rProp = t.rotation || "rotation"),
            (this.rSet = e._gsap.set(e, this.rProp, this)),
            (this.ru = Re(e._gsap.get(e, this.rProp)) || 0)),
          Array.isArray(a) && !("closed" in a) && typeof p != "number")
        ) {
          for (g in p)
            !h && ~zi.indexOf(g) ? (h = g) : !s && ~Fi.indexOf(g) && (s = g);
          h && s
            ? o.push(
                ti(
                  this,
                  Ve(Ve([], a, h, 0), a, s, 1),
                  e,
                  h,
                  s,
                  d,
                  t,
                  f || Re(a[0][h]),
                  l || Re(a[0][s]),
                ),
              )
            : (h = s = 0);
          for (g in p)
            g !== h &&
              g !== s &&
              o.push(ti(this, Ve([], a, g, 2), e, g, 0, d, t, Re(a[0][g])));
        } else
          ((y = d(ri(Be(t.path), e, t))),
            de(y, t.resolution),
            o.push(y),
            lt(this, e, t.x || "x", y, "x", t.unitX || "px"),
            lt(this, e, t.y || "y", y, "y", t.unitY || "px"));
        i.vars.immediateRender && this.render(i.progress(), this);
      },
      render: function (e, t) {
        var i = t.rawPaths,
          o = i.length,
          r = t._pt;
        if (t.tween._time || !ei()) {
          for (e > 1 ? (e = 1) : e < 0 && (e = 0); o--;)
            yt(i[o], e, !o && t.rotate, i[o]);
          for (; r;)
            (r.set(r.t, r.p, r.path[r.pp] + r.u, r.d, e), (r = r._next));
          t.rotate &&
            t.rSet(
              t.target,
              t.rProp,
              i[0].angle * (t.radians ? Xi : 1) + t.rOffset + t.ru,
              t,
              e,
            );
        } else t.styles.revert();
      },
      getLength: function (e) {
        return de(Be(e)).totalLength;
      },
      sliceRawPath: gt,
      getRawPath: Be,
      pointsToSegment: it,
      stringToRawPath: Ie,
      rawPathToString: xt,
      transformRawPath: Ce,
      getGlobalMatrix: _e,
      getPositionOnPath: yt,
      cacheRawPathMeasurements: de,
      convertToPath: function (e, t) {
        return Tt(e).map(function (i) {
          return Xt(i, t !== !1);
        });
      },
      convertCoordinates: function (e, t, i) {
        var o = _e(t, !0, !0).multiply(_e(e));
        return i ? o.apply(i) : o;
      },
      getAlignMatrix: Et,
      getRelativePosition: function (e, t, i, o) {
        var r = Et(e, t, i, o);
        return { x: r.e, y: r.f };
      },
      arrayToRawPath: function (e, t) {
        t = t || {};
        var i = Ve(Ve([], e, t.x || "x", 0), e, t.y || "y", 1);
        return (
          t.relative && ni(i),
          [t.type === "cubic" ? i : it(i, t.curviness)]
        );
      },
    };
  ji() && ee.registerPlugin(Lt);
  (function () {
    let n = document.querySelector('[data-scene="hero"]');
    if (!n) return;
    let e = window,
      t = (e.VARSITY && e.VARSITY.gsap) || e.gsap,
      i = (e.VARSITY && e.VARSITY.ScrollTrigger) || e.ScrollTrigger,
      o = e.SplitText || (e.VARSITY && e.VARSITY.SplitText);
    if (!t || !i || !o) return;
    try {
      t.registerPlugin(i, o, Lt);
    } catch {}
    let r = n.querySelector("img.hpx_source"),
      a =
        n.dataset.heroImage ||
        "https://main.varsity-cords.pages.dev/hero/hero.jpg",
      c = (x) => {
        x && n.style.setProperty("--hero-img", 'url("' + x + '")');
      },
      f = 3,
      l = 2,
      h = {
        pink: { bg: "#F3A9D2", fg: "#2a0a1e" },
        bord: { bg: "#8E1250", fg: "#ffffff" },
        blue: { bg: "#A7C3D4", fg: "#0a2230" },
        khaki: { bg: "#AEAC84", fg: "#20200f" },
        red: { bg: "#F0431C", fg: "#ffffff" },
        lime: { bg: "#B9E356", fg: "#1f2a0a" },
        green: { bg: "#9BD84A", fg: "#123012" },
      },
      s = [
        { cell: 1, word: "RISK", c: "bord", x: 47, y: 14 },
        { cell: 3, word: "CAPITAL", c: "lime", x: 30, y: 41 },
        { cell: 5, word: "GROWTH", c: "pink", x: 86, y: 41 },
      ],
      p = [
        { word: "POTENTIAL", c: "pink", x: 25, y: 5 },
        { word: "VALUE", c: "blue", x: 6, y: 17 },
        { word: "VENTURES", c: "khaki", x: 71, y: 16 },
        { word: "UPSIDE", c: "red", x: 93, y: 19 },
        { word: "SEED", c: "green", x: 80, y: 61 },
        { word: "VENTURES", c: "bord", x: 13, y: 58 },
        { word: "NETWORK", c: "blue", x: 93, y: 76 },
        { word: "VENTURES", c: "pink", x: 40, y: 86 },
        { word: "PATTERN", c: "khaki", x: 15, y: 90 },
        { word: "TALENT", c: "red", x: 51, y: 96 },
      ],
      d = [
        { word: "FOUNDERS", c: "lime", x: -16, y: 22, outer: !0 },
        { word: "CONVICTION", c: "blue", x: -12, y: 66, outer: !0 },
        { word: "EARLY", c: "red", x: -20, y: 104, outer: !0 },
        { word: "SIGNAL", c: "khaki", x: 114, y: 31, outer: !0 },
        { word: "TRACTION", c: "pink", x: 118, y: 92, outer: !0 },
        { word: "OPERATORS", c: "bord", x: 110, y: -8, outer: !0 },
        { word: "MOMENTUM", c: "green", x: 34, y: -14, outer: !0 },
        { word: "EDGE", c: "red", x: 78, y: -18, outer: !0 },
        { word: "VENTURES", c: "blue", x: 24, y: 116, outer: !0 },
        { word: "CAPITAL", c: "khaki", x: 72, y: 120, outer: !0 },
      ],
      y = {
        0: ["ABOUT", !0, "#manifesto"],
        1: ["PORTFOLIO", !0, "#portfolio"],
        2: ["TEAM", !0, "#team"],
        4: ["NEWS", !0, "#stories"],
        5: ["CONTACT", !0, "#talent"],
      },
      g = n.querySelector(".svh-probe"),
      m = n.querySelector(".stage"),
      w = n.querySelector(".zoom"),
      v = n.querySelector(".headline"),
      S = n.querySelector(".final-bg"),
      P = n.querySelector(".ticker"),
      M = n.querySelector(".topbar"),
      T = n.querySelector(".nav"),
      E = n.querySelector(".hero-title");
    if (!m || !w || !v) return;
    let b = null,
      _ = [],
      O = null,
      D = null,
      q = null,
      W = !0,
      ue = -1,
      Z = -1,
      U = null,
      K = -1,
      ve = 3.75,
      Ye = [
        ...document.querySelectorAll(
          ".nav-wrap > .nav-ticker, .nav-wrap > .nav-bar",
        ),
      ];
    if (!document.getElementById("hpx-intro-css")) {
      let x = document.createElement("style");
      ((x.id = "hpx-intro-css"),
        (x.textContent =
          ".hpx .intro-img{position:absolute;z-index:2;overflow:hidden;background:#fff;pointer-events:none}.hpx .intro-img__photo{position:absolute;inset:0;background-image:var(--hero-img);background-color:#1c1c1c;background-repeat:no-repeat;transform-origin:50% 50%;will-change:transform,opacity}"),
        document.head.appendChild(x));
    }
    let Oe = window.matchMedia("(max-width: 767px)"),
      te = () => Oe.matches,
      Ue = 1,
      ie = 0.4,
      $ = y,
      ge = new Set(),
      be = 0,
      Se = 0,
      ne = (x, C) => x + Math.random() * (C - x),
      Ge = (x, C, j) => {
        let R = (x / 100) * C;
        return x < 0
          ? Math.min(R, -j / 2 - 4)
          : x > 100
            ? Math.max(R, C + j / 2 + 4)
            : R;
      },
      I = {
        amp: 60,
        startAt: 0.75,
        pauseMin: 0.35,
        pauseMax: 2.6,
        corr: 0.35,
        base: 0.18,
        distCoef: 0.006,
      };
    function Mt(x, C) {
      if (!C.alive) return;
      let j = I.amp,
        R = t.getProperty(x, "x"),
        k = t.getProperty(x, "y"),
        re = ne(0, Math.PI * 2),
        G = j * Math.pow(ne(0, 1), 0.55),
        V = Math.cos(re) * G,
        B = Math.sin(re) * G,
        F = Math.hypot(V - R, B - k),
        Te = Math.min(2.2, I.base + F * I.distCoef),
        Xe = (R + V) / 2,
        je = (k + B) / 2,
        Ee = -(B - k),
        pe = V - R,
        xe = Math.hypot(Ee, pe) || 1;
      ((Ee /= xe), (pe /= xe));
      let Le = ne(-0.2, 0.2) * F,
        De = Xe + Ee * Le,
        z = je + pe * Le,
        Me = F > 0.45 * j ? ne(1.02, 1.08) : 1,
        Y = R + (V - R) * Me,
        ct = k + (B - k) * Me;
      t.to(x, {
        duration: Te,
        ease: "power2.inOut",
        motionPath: {
          path: [
            { x: R, y: k },
            { x: De, y: z },
            { x: Y, y: ct },
          ],
          curviness: 1.25,
        },
        onComplete: () => {
          if (!C.alive) return;
          let me = () => {
            C.alive &&
              t.delayedCall(ne(I.pauseMin, I.pauseMax), () => Mt(x, C));
          };
          Me > 1 || Math.random() < I.corr
            ? t.to(x, {
                x: V,
                y: B,
                duration: ne(0.13, 0.24),
                ease: "power2.out",
                onComplete: me,
              })
            : me();
        },
      });
    }
    function Pt() {
      _.forEach((x) => {
        x.isCell && x.el.classList.remove("is-dim");
      });
    }
    function li(x) {
      _.forEach((C) => {
        C.isCell && C.el.classList.toggle("is-dim", C !== x);
      });
    }
    function ai(x) {
      W !== x &&
        ((W = x),
        x || Pt(),
        _.forEach((C) => {
          C.href && (C.el.style.cursor = x ? "pointer" : "");
        }),
        T.querySelectorAll("a.navrow").forEach((C) => {
          x ? C.removeAttribute("tabindex") : C.setAttribute("tabindex", "-1");
        }));
    }
    function at(x, C, j, R) {
      let k = document.createElement("div");
      k.className = "item";
      let re = null,
        G = null,
        V = null,
        B = null,
        F = null;
      return (
        C
          ? ((re = document.createElement("div")),
            (re.className = "media"),
            k.appendChild(re),
            (F = document.createElement("div")),
            (F.className = "dim"),
            k.appendChild(F))
          : k.classList.add("item--fly"),
        x &&
          ((B = document.createElement("div")),
          (B.className = "pill"),
          (G = document.createElement("div")),
          (G.className = "fill"),
          (G.style.background = h[x.c].bg),
          B.appendChild(G),
          (V = document.createElement("div")),
          (V.className = "chip"),
          (V.textContent = x.word),
          (V.style.color = h[x.c].fg),
          B.appendChild(V),
          k.appendChild(B)),
        w.insertBefore(k, v),
        {
          el: k,
          media: re,
          dim: F,
          fill: G,
          chip: V,
          pill: B,
          isCell: C,
          morph: !!x,
          col: j,
          row: R,
          cfg: x,
        }
      );
    }
    function se() {
      (b && (b.scrollTrigger && b.scrollTrigger.kill(), b.kill(), (b = null)),
        t.set(w, { scale: 1 }),
        D && (D.revert(), (D = null)),
        q && (q.revert(), (q = null)),
        O && (O.alive = !1),
        _.forEach((u) => u.el.remove()),
        (_ = []),
        (T.innerHTML = ""));
      let x = n.querySelector(".gridlines");
      x && x.remove();
      let C = n.querySelector(".bleed");
      (C && C.remove(),
        n.querySelectorAll(".intro-img").forEach((u) => u.remove()),
        r && r.currentSrc && c(r.currentSrc));
      let j = te();
      (($ = j ? {} : y),
        (ge = new Set(
          Object.keys($)
            .filter((u) => $[u][1])
            .map(Number),
        )));
      let R = m.clientWidth,
        k = m.clientHeight;
      ((ue = window.innerWidth), (Z = g.offsetHeight));
      let re = P.offsetHeight + M.offsetHeight,
        G = re,
        V = (k - re) * (j ? Ue : 1),
        B = R / f,
        F = V / l,
        Te = k - G,
        Xe = be || R,
        je = Se || Te,
        Ee = Math.max(R / Xe, Te / je),
        pe = Xe * Ee,
        xe = je * Ee,
        Le = (R - pe) / 2,
        De = (Te - xe) / 2;
      for (let u = 0; u < f * l; u++) {
        let L = u % f,
          X = Math.floor(u / f),
          J = s.find((Je) => Je.cell === u) || null,
          N = at(J, !0, L, X);
        _.push(N);
        let ce = (L + 0.5) * B,
          le = G + (X + 0.5) * F;
        (t.set(N.el, { left: ce, top: le, width: B, height: F }),
          (N.media.style.backgroundSize = pe + "px " + xe + "px"),
          (N.media.style.backgroundPosition =
            Le - L * B + "px " + (De - X * F) + "px"),
          t.set(N.media, { opacity: 1, clipPath: "inset(100% 0 0 0)" }),
          N.fill && t.set(N.fill, { opacity: 0 }),
          ge.has(u) &&
            window.matchMedia("(hover:hover)").matches &&
            (N.el.addEventListener("mouseenter", () => {
              W && li(N);
            }),
            N.el.addEventListener("mouseleave", () => {
              Pt();
            })));
        let H = $[u] && $[u][2];
        H &&
          ((N.href = H),
          W && (N.el.style.cursor = "pointer"),
          N.el.addEventListener("click", () => {
            W &&
              (location.hash === H
                ? document.querySelector(H)?.scrollIntoView()
                : (location.hash = H));
          }));
      }
      let z = null,
        Me = k - G - V;
      (Me > 1 &&
        ((z = document.createElement("div")),
        (z.className = "bleed"),
        (z.id = "bleed"),
        (z.style.left = "0px"),
        (z.style.top = G + V + "px"),
        (z.style.width = R + "px"),
        (z.style.height = Me + "px"),
        (z.style.backgroundSize = pe + "px " + xe + "px"),
        (z.style.backgroundPosition = Le + "px " + (De - V) + "px"),
        w.insertBefore(z, v),
        t.set(z, { opacity: 1, clipPath: "inset(100% 0 0 0)" })),
        p.forEach((u) => _.push(at(u, !1))),
        d.forEach((u) => _.push(at(u, !1))),
        _.forEach((u) => {
          u.chip &&
            ((u.chipW = u.chip.offsetWidth), (u.chipH = u.chip.offsetHeight));
        }),
        _.filter((u) => !u.isCell && !u.cfg.outer).forEach((u) => {
          let L = (u.cfg.y / 100) * k,
            X = u.cfg.x < 50 ? -0.28 * R : 1.28 * R;
          (t.set(u.el, {
            left: X,
            top: L + ne(-0.12, 0.12) * k,
            width: u.chipW,
            height: u.chipH,
            opacity: 0,
          }),
            t.set(u.fill, { opacity: 1 }),
            t.set(u.chip, { opacity: 1 }));
        }),
        _.filter((u) => u.cfg && u.cfg.outer).forEach((u) => {
          (t.set(u.el, {
            left: Ge(u.cfg.x, R, u.chipW),
            top: Ge(u.cfg.y, k, u.chipH),
            width: u.chipW,
            height: u.chipH,
            opacity: 1,
          }),
            t.set(u.fill, { opacity: 1 }),
            t.set(u.chip, { opacity: 1 }));
        }));
      let Y = document.createElement("div");
      ((Y.className = "gridlines"),
        (Y.id = "gridlines"),
        (Y.style.left = "0px"),
        (Y.style.top = G + "px"),
        (Y.style.width = R + "px"),
        (Y.style.height = V + "px"));
      for (let u = 1; u < f; u++) {
        let L = document.createElement("div");
        ((L.className = "ln"),
          (L.style.left = u * B + "px"),
          (L.style.top = "0"),
          (L.style.width = "1px"),
          (L.style.height = "100%"),
          Y.appendChild(L));
      }
      for (let u = 1; u < l; u++) {
        let L = document.createElement("div");
        ((L.className = "ln"),
          (L.style.top = u * F + "px"),
          (L.style.left = "0"),
          (L.style.height = "1px"),
          (L.style.width = "100%"),
          Y.appendChild(L));
      }
      (w.insertBefore(Y, v), t.set(Y, { opacity: j ? ie : 1 }));
      let ct =
        '<span class="arw"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M10.7804 7.33327L7.20442 3.75726L8.14722 2.81445L13.3327 7.99993L8.14722 13.1853L7.20442 12.2425L10.7804 8.6666H2.66602V7.33327H10.7804Z" fill="currentColor"/></svg></span>';
      Object.entries($).forEach(([u, [L, X]]) => {
        let J = +u,
          N = J % f,
          ce = Math.floor(J / f),
          le = $[u][2],
          H = document.createElement(le ? "a" : "div");
        ((H.className = "navrow"),
          le &&
            ((H.href = le),
            (H.style.textDecoration = "none"),
            W || H.setAttribute("tabindex", "-1")),
          (H.style.left = N * B + "px"),
          (H.style.width = B + "px"),
          (H.style.top = G + (ce + 1) * F - (j ? 33 : 42) + "px"),
          (H.style.height = "30px"),
          (H.innerHTML = "<span>" + L + "</span>" + (X ? ct : "<span></span>")),
          T.appendChild(H));
      });
      let me = j ? Math.max(14, R * 0.04) : Math.max(14, B * 0.06),
        si = (j ? R : B) - 2 * me,
        ci = F - 2 * me;
      ((E.style.display = "inline-block"),
        (E.style.left = me + "px"),
        (E.style.top = G + F + me + "px"),
        (E.style.bottom = "auto"),
        (E.style.width = "auto"),
        (E.style.fontSize = "100px"));
      let fi = Math.max(
        11,
        Math.floor(100 * Math.min(si / E.offsetWidth, ci / E.offsetHeight)),
      );
      ((E.style.fontSize = fi + "px"),
        (q = new o(E, {
          type: "lines,words",
          mask: "lines",
          linesClass: "hl-line",
        })),
        (D = new o(v, { type: "lines", mask: "lines", linesClass: "hl-line" })),
        t.set(S, { opacity: 0 }),
        t.set([P, M, T, E], { opacity: 1 }),
        t.set(q.lines, { yPercent: 0 }),
        t.set(v, {
          opacity: 1,
          xPercent: -50,
          yPercent: -50,
          x: 0,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
        }),
        t.set(D.lines, { yPercent: 120 }),
        U && (U.kill(), (U = null)));
      let Rt = _.filter((u) => u.isCell).map((u) => u.media);
      (z && Rt.push(z), t.set(Rt, { clipPath: "inset(0% 0 0 0)" }));
      let hi = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        ft = K < 0 ? 0 : (performance.now() - K) / 1e3;
      if (!hi && (K < 0 || ft < ve)) {
        K < 0 && (K = performance.now());
        let u = document.createElement("div");
        ((u.className = "intro-img"),
          (u.style.left = "0px"),
          (u.style.top = G + "px"),
          (u.style.width = R + "px"),
          (u.style.height = Te + "px"));
        let L = document.createElement("div");
        ((L.className = "intro-img__photo"),
          (L.style.backgroundSize = pe + "px " + xe + "px"),
          (L.style.backgroundPosition = Le + "px " + De + "px"),
          u.appendChild(L),
          w.insertBefore(u, Y));
        let X = [...Y.children].filter((ae) => ae.style.width === "1px"),
          J = [...Y.children].filter((ae) => ae.style.height === "1px");
        (t.set(L, { opacity: 0, scale: 1.28 }),
          t.set(X, { scaleY: 0, transformOrigin: "50% 0%" }),
          t.set(J, { scaleX: 0, transformOrigin: "0% 50%" }),
          t.set(Y, { borderColor: "rgba(255,255,255,0)" }),
          t.set(q.words, { yPercent: 110 }),
          t.set(T.children, { opacity: 0, y: 10 }));
        let N = Ye.filter((ae) => ae.offsetHeight);
        N.forEach((ae) =>
          t.set(ae, {
            yPercent:
              (-100 * (ae.offsetTop + ae.offsetHeight)) / ae.offsetHeight,
          }),
        );
        let ce = 0.15,
          le = 1.9,
          H = "power2.inOut",
          Je = 0.12;
        ((U = t.timeline({
          onComplete: () => {
            U = null;
          },
        })),
          U.to(L, { opacity: 1, duration: 0.7, ease: "power1.out" }, ce)
            .to(L, { scale: 1, duration: le, ease: H }, ce)
            .add(() => u.remove(), ce + le)
            .to(
              Y,
              { borderColor: "rgba(255,255,255,1)", duration: le, ease: H },
              ce,
            )
            .to(
              [...X, ...J],
              {
                scaleX: 1,
                scaleY: 1,
                ease: H,
                duration: le - Je * (X.length + J.length - 1),
                stagger: Je,
              },
              ce,
            )
            .to(
              q.words,
              { yPercent: 0, duration: 0.8, ease: "power3.out", stagger: 0.07 },
              1.3,
            )
            .to(
              T.children,
              {
                opacity: 1,
                y: 0,
                duration: 0.55,
                ease: "power2.out",
                stagger: 0.08,
              },
              2.2,
            )
            .to(
              N,
              { yPercent: 0, duration: 0.7, ease: "power3.out", stagger: 0.06 },
              2.95,
            ),
          ft > 0 && U.seek(ft));
      } else K < 0 && (K = 0);
      let ht = 3300,
        ke = m.offsetHeight || window.innerHeight,
        Nt = 1400,
        ui = 0.58,
        pi = 0.6,
        di = 8,
        Ot = ht + Nt + ke;
      b = t.timeline({
        scrollTrigger: {
          trigger: n,
          start: "top top",
          end: "+=" + Ot,
          pin: m,
          scrub: 0.3,
          anticipatePin: 1,
          refreshPriority: 1,
          onUpdate: (u) => {
            (ai(u.progress <= 1e-4), Ht(Math.min(1, (u.progress * Ot) / ht)));
          },
        },
      });
      let Pe = 0.12;
      (b.to(
        q.lines,
        { yPercent: 120, duration: 0.5, ease: "power2.in", stagger: 0.05 },
        0,
      ),
        b
          .to(Y, { opacity: 0, duration: 0.45, ease: "power1.in" }, 0)
          .to(
            [P, M],
            { opacity: 0, y: -20, duration: 0.4, ease: "power1.in" },
            0.05,
          )
          .to(T, { opacity: 0, duration: 0.3 }, 0.05)
          .to(
            S,
            { opacity: 1, duration: 1.2, ease: "power1.inOut" },
            Pe + 0.35,
          ),
        _.filter((u) => u.isCell && !u.morph).forEach((u, L) => {
          b.to(
            u.media,
            { opacity: 0, duration: 0.5, ease: "power1.inOut" },
            Pe + 0.15 + L * 0.05,
          );
        }),
        z &&
          b.to(
            z,
            { opacity: 0, duration: 0.5, ease: "power1.inOut" },
            Pe + 0.15,
          ),
        _.filter((u) => u.isCell && u.morph).forEach((u, L) => {
          let X = (u.cfg.x / 100) * R,
            J = (u.cfg.y / 100) * k,
            N = Pe + 0.1 + L * 0.08;
          b.to(u.fill, { opacity: 1, duration: 0.4, ease: "power1.inOut" }, N)
            .to(
              u.media,
              { opacity: 0, duration: 0.45, ease: "power1.in" },
              N + 0.1,
            )
            .to(
              u.el,
              {
                left: X,
                top: J,
                width: u.chipW,
                height: u.chipH,
                duration: 0.8,
                ease: "power2.inOut",
              },
              N + 0.55,
            )
            .to(u.chip, { opacity: 1, duration: 0.35 }, N + 0.75);
        }),
        _.filter((u) => !u.isCell && !u.cfg.outer).forEach((u, L) => {
          let X = (u.cfg.x / 100) * R,
            J = (u.cfg.y / 100) * k,
            N = Pe + 0.6 + L * 0.09;
          b.to(u.el, { opacity: 1, duration: 0.25 }, N).to(
            u.el,
            { left: X, top: J, duration: 1, ease: "power3.out" },
            N,
          );
        }));
      let Dt = Pe + 1.35,
        gi = 0.55 + 0.05 * Math.max(0, D.lines.length - 1);
      b.to(
        D.lines,
        { yPercent: 0, duration: 0.55, ease: "power3.out", stagger: 0.05 },
        Dt,
      );
      let ut = b.duration(),
        Ze = ut / ht,
        yi = Nt + ke,
        Ae = Math.min(ut, Dt + gi),
        Ke = ut + yi * Ze - Ae,
        kt = Ke - (ke / 2) * Ze;
      (b.to(w, { scale: ui, duration: Ke, ease: "none" }, Ae),
        b.to(v, { scale: pi, duration: Ke, ease: "none" }, Ae),
        b.to(
          v,
          { filter: "blur(" + di + "px)", duration: kt, ease: "power2.in" },
          Ae,
        ),
        b.to(v, { opacity: 0, duration: kt, ease: "power2.in" }, Ae));
      let It = _.filter((u) => u.el.classList.contains("item--fly")).map(
        (u) => u.el,
      );
      It.length &&
        b.to(
          It,
          { opacity: 0, duration: (ke / 2) * Ze, ease: "power1.in" },
          Ae + Ke - ke * Ze,
        );
      let Bt = _.filter((u) => u.pill),
        $e = !1;
      function xi() {
        O && (O.alive = !1);
        let u = { alive: !0 };
        ((O = u),
          Bt.forEach((L) => t.delayedCall(ne(0, 1.2), () => Mt(L.pill, u))));
      }
      function mi() {
        (O && (O.alive = !1),
          Bt.forEach((u) => {
            (t.killTweensOf(u.pill), t.set(u.pill, { x: 0, y: 0 }));
          }));
      }
      function Ht(u) {
        u >= I.startAt ? $e || (($e = !0), xi()) : $e && (($e = !1), mi());
      }
      se._maybeDrift = Ht;
    }
    function Ji(x) {
      se._maybeDrift && se._maybeDrift(x);
    }
    let ye = n.querySelector(".hpx-menu"),
      ze = M && M.querySelector(".topbar__burger"),
      st = (x) => {
        ye &&
          (ye.classList.toggle("is-open", x),
          ye.setAttribute("aria-hidden", x ? "false" : "true"),
          ze && ze.setAttribute("aria-expanded", x ? "true" : "false"));
      };
    if (
      (ze &&
        ze.addEventListener("click", () =>
          st(!ye.classList.contains("is-open")),
        ),
      ye)
    ) {
      let x = ye.querySelector(".hpx-menu__close");
      (x && x.addEventListener("click", () => st(!1)),
        ye
          .querySelectorAll(".hpx-menu__list a")
          .forEach((C) => C.addEventListener("click", () => st(!1))));
    }
    let Fe = () => {
      (se(), i.refresh());
    };
    if (r) {
      let x = () => {
        (c(r.currentSrc || r.src),
          (be = r.naturalWidth),
          (Se = r.naturalHeight));
      };
      r.complete && r.naturalWidth
        ? (x(), se())
        : (r.addEventListener(
            "load",
            () => {
              (x(), Fe());
            },
            { once: !0 },
          ),
          r.addEventListener(
            "error",
            () => {
              (c(a), se());
            },
            { once: !0 },
          ));
    } else {
      c(a);
      let x = new Image();
      ((x.onload = () => {
        ((be = x.naturalWidth), (Se = x.naturalHeight), Fe());
      }),
        (x.onerror = () => se()),
        (x.src = a),
        x.complete &&
          x.naturalWidth &&
          ((be = x.naturalWidth), (Se = x.naturalHeight), se()));
    }
    document.fonts && document.fonts.ready && document.fonts.ready.then(Fe);
    let At = null;
    window.addEventListener("resize", () => {
      (clearTimeout(At),
        (At = setTimeout(() => {
          (window.innerWidth === ue && g.offsetHeight === Z) ||
            (se(), i.refresh());
        }, 200)));
    });
    let Ct = () => i.refresh();
    (window.addEventListener("load", Ct),
      document.readyState === "complete" && setTimeout(Ct, 0),
      Oe.addEventListener("change", Fe));
  })();
})();
/*! Bundled license information:

gsap/utils/paths.js:
  (*!
   * paths 3.13.0
   * https://gsap.com
   *
   * Copyright 2008-2025, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/utils/matrix.js:
  (*!
   * matrix 3.13.0
   * https://gsap.com
   *
   * Copyright 2008-2025, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/MotionPathPlugin.js:
  (*!
   * MotionPathPlugin 3.13.0
   * https://gsap.com
   *
   * @license Copyright 2008-2025, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)
*/
