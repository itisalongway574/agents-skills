// === 1. ImageBitmap 引用計數紋理池 (gallery-blend-frame) ===
import { t as e } from "./preload-helper-7y9sWmk5.js";
var t = new WeakMap();
function n(e, n) {
  return (
    t.set(e, n),
    () => {
      t.delete(e);
    }
  );
}
function r(e) {
  e.querySelectorAll(`.gallery-blend`).forEach((e) => t.get(e)?.render());
}
var i = 1024,
  a = new Map();
function o(e) {
  try {
    let t = new URL(e, window.location.href);
    return (
      t.hostname === `images.prismic.io` ||
      t.hostname.endsWith(`.cdn.prismic.io`)
        ? t.searchParams.set(`w`, String(i))
        : t.hostname === `image.mux.com` &&
          t.searchParams.set(`width`, String(i)),
      t.href
    );
  } catch {
    return e;
  }
}
async function s(e) {
  if (typeof createImageBitmap == `function`) {
    let t = await fetch(o(e));
    if (!t.ok) throw Error(`Texture ${t.status}`);
    let n = await createImageBitmap(await t.blob()),
      r = Math.min(1, i / Math.max(n.width, n.height));
    if (r === 1) return n;
    try {
      let e = await createImageBitmap(n, {
        resizeWidth: Math.round(n.width * r),
        resizeHeight: Math.round(n.height * r),
        resizeQuality: `high`,
      });
      return (n.close(), e);
    } catch {
      return n;
    }
  }
  let t = new Image();
  return ((t.crossOrigin = `anonymous`), (t.src = o(e)), await t.decode(), t);
}
function c(e) {
  let t = a.get(e);
  if (!t) {
    let n = { source: null, failed: !1, references: 0 };
    (a.set(e, n),
      s(e).then(
        (e) => {
          n.references > 0 ? (n.source = e) : `close` in e && e.close();
        },
        () => {
          n.failed = !0;
        },
      ),
      (t = n));
  }
  return (t.references++, t);
}
function l(e) {
  let t = a.get(e);
  !t ||
    --t.references > 0 ||
    (a.delete(e), t.source && `close` in t.source && t.source.close());
}
function u(e) {
  if (typeof requestIdleCallback == `function`) {
    let t = requestIdleCallback(e, { timeout: 1500 });
    return () => cancelIdleCallback(t);
  }
  let t = setTimeout(e, 200);
  return () => clearTimeout(t);
}
function d(t) {
  let n = !1,
    r = [],
    i = (e) => {
      u(e);
    },
    a = [...new Set(t)],
    o = () => {
      if (n) return;
      let e = a.shift();
      e && (r.push(e), c(e), i(o));
    };
  return (
    i(() => {
      n ||
        (e(() => import(`./gallery-blend-CvyKfO92.js`), []).catch(() => {}),
        o());
    }),
    () => {
      ((n = !0), r.forEach(l));
    }
  );
}
export { d as a, c as i, l as n, u as o, r, n as t };

// === 2. 程式化網格矩陣與低解析 Echo Canvas (BackdropScope) ===
const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/gallery-blend-CvyKfO92.js",
      "assets/gallery-blend-frame-Cb9HMSuE.js",
      "assets/preload-helper-7y9sWmk5.js",
    ]),
) => i.map((i) => d[i]);
import { a as e, n as t, t as n } from "./jsx-runtime-Wy9s6hX0.js";
import { c as r, s as i, x as a } from "./src-DuRw1uAQ.js";
import { n as o } from "./src-BeX4EXZU.js";
import { t as s } from "./preload-helper-7y9sWmk5.js";
import { t as c } from "./motion-Bc2rJUEt.js";
import { a as l, o as u } from "./app-BXMAJsc2.js";
import { a as d } from "./prismic-BfAay5Il.js";
import { a as f, o as p } from "./gallery-blend-frame-Cb9HMSuE.js";
import { t as m, v as h } from "./Field-D5u-615q.js";
import {
  C as g,
  D as _,
  F as v,
  I as y,
  L as b,
  M as ee,
  N as te,
  O as ne,
  P as x,
  R as S,
  S as re,
  T as C,
  _ as ie,
  a as ae,
  b as oe,
  c as w,
  g as se,
  h as ce,
  i as le,
  j as ue,
  k as de,
  m as fe,
  n as T,
  o as pe,
  p as me,
  r as he,
  s as ge,
  t as E,
  u as D,
  x as _e,
  y as ve,
} from "./matrix-sound-DXlXRE3M.js";
import { t as O } from "./VideoPlayer-Dbu7ssEA.js";
var k = e(t(), 1),
  ye = [`strobe`, `wipe`, `flash`, `sweep`, `cut`],
  A = [1, 1, 2, 2, 3, 5];
function be(e) {
  let t = e >>> 0;
  return () => {
    t = (t + 1831565813) >>> 0;
    let e = t;
    return (
      (e = Math.imul(e ^ (e >>> 15), e | 1)),
      (e ^= e + Math.imul(e ^ (e >>> 7), e | 61)),
      ((e ^ (e >>> 14)) >>> 0) / 4294967296
    );
  };
}
function xe(e, t, n, r = !1, i = 120) {
  let a = be(e * 7919 + t * 104729 + 1),
    o = (e, t) => e + Math.floor(a() * (t - e + 1)),
    s = n.length + 1 + Math.ceil(n.length / 2),
    c = r ? 3 : 5,
    l = r ? 6 : 4;
  for (let e = 0; e < 24; e++) {
    let e = r ? o(2, 4) : o(2, 7),
      t = r ? o(3, 7) : o(2, 5);
    if (e * t >= s) {
      ((c = e), (l = t));
      break;
    }
  }
  let u = Array.from({ length: c }, () => A[o(0, A.length - 1)]),
    d = Array.from({ length: l }, () => A[o(0, A.length - 1)]),
    f = u.reduce((e, t) => e + t, 0),
    p = d.reduce((e, t) => e + t, 0),
    m = r ? 0.5 : 1.6,
    h = ye[o(0, ye.length - (e === 0 ? 2 : 1))],
    g = [];
  for (let e = 0; e < l; e++)
    for (let t = 0; t < c; t++)
      g.push({
        c: t,
        r: e,
        kind: `empty`,
        shape: ((u[t] / f) * m) / (d[e] / p),
        area: (u[t] / f) * (d[e] / p),
      });
  let _ = () => g.filter((e) => e.kind === `empty`),
    v = _().sort(
      (e, t) => t.shape * t.area ** 0.3 - e.shape * e.area ** 0.3,
    )[0];
  (v && (v.kind = `title`),
    n.forEach((e, t) => {
      let n = _();
      if (!n.length) return;
      let r = (t) =>
          Math.abs(Math.log(t.shape / e)) - 0.15 * Math.log(t.area * g.length),
        i = n
          .map((e) => ({ cell: e, value: r(e) + a() * 0.35 }))
          .sort((e, t) => e.value - t.value)[0].cell;
      ((i.kind = `frame`),
        (i.frame = t),
        (i.field = [-1, -1, 3, 3, 2, 0][o(0, 5)]));
    }));
  let y = [`plain`, `negative`, `mono`],
    b = _(),
    ee = n.length ? Math.ceil(b.length / 2) : 0;
  for (let e of b) {
    if (!ee) break;
    a() > 0.55 ||
      (ee--,
      (e.kind = `echo`),
      (e.frame = o(0, n.length - 1)),
      (e.echo = {
        zoom: 2.5 + a() * 4,
        x: a(),
        y: a(),
        treatment: y[o(0, 2)],
        grain: a() < 0.6 ? `pixel` : `blur`,
        block: o(10, 28),
      }));
  }
  for (let e of g) {
    if (h === `cut` || (e.kind === `empty` && a() > 0.4)) continue;
    let t = [
        o(0, 3),
        o(0, 3),
        e.field !== void 0 && e.field >= 0 ? e.field : o(0, 3),
      ],
      n = e.c / Math.max(1, c - 1);
    e.strobe =
      h === `wipe`
        ? { tones: t, delay: e.c * i, duration: i * 3 }
        : h === `sweep`
          ? { tones: t, delay: Math.round(n * 6) * i, duration: i * 3 }
          : h === `flash`
            ? { tones: t, delay: o(0, 1) * i, duration: i * 3 }
            : { tones: t, delay: o(0, 4) * i, duration: i * 3 };
  }
  return {
    cols: u,
    rows: d,
    cells: g.map(({ shape: e, area: t, ...n }) => n),
    program: h,
  };
}
function Se(e, t, n) {
  if (n !== null) return e.map((e, t) => +(t === n));
  if (t === null) return e;
  let r = e.reduce((e, t) => e + t, 0);
  return e.map((e, n) => (n === t ? Math.max(e * 2.4, r - e) : e));
}
function Ce(e, t) {
  return e.length < 2 || !t
    ? e
    : e.map((n, r) => n * Math.exp(t * 1.2 * ((r / (e.length - 1)) * 2 - 1)));
}
var we = null,
  Te = () => we;
function Ee(e) {
  we = e;
}
var De =
    `sound.mood.density.arp.arpRate.arpChance.drumChance.kickPattern.hatPattern.stumble.kickTune.kickDecay.kickDrive.hatTune.hatDecay.bpm.metronome.decay.bright.echo.space.lfoShape.lfoRate.lfoDepth.drone.spread.cutoff.resonance.drive.volume.offset.pluck.bell.bass.thump.hiss.bassAlgo.bassCoarse.bassFm.bellX.bellY.bellZ.bellOctave.pluckRise.pluckCurve.bellRise.bellFall.bellCurve.mathsTo.mathsAmount.gateType.pulseCount.detune.warp.twist.echoTime.echoFeedback.echoColor.echoModel.spaceSize.spaceTexture.spaceFeedback.compress.sidechain.harm.morph.eqLow.eqMid.eqHigh.next.previous`.split(
      `.`,
    ),
  Oe = `wrdlss-midi`,
  ke = {
    supported: !1,
    state: `off`,
    inputs: [],
    outputs: [],
    out: null,
    learn: !1,
    armed: null,
    map: {},
  },
  j = ke,
  M = null,
  N = ``,
  Ae = new Set(),
  P = (e) => {
    ((j = { ...j, ...e }), Ae.forEach((e) => e()));
  },
  F = (e = j.state === `on`) => {
    try {
      localStorage.setItem(Oe, JSON.stringify({ on: e, out: N, map: j.map }));
    } catch {}
  },
  je = {
    subscribe(e) {
      return (
        Ae.add(e),
        () => {
          Ae.delete(e);
        }
      );
    },
    get: () => j,
    server: () => ke,
  },
  Me = new Set();
function Ne(e) {
  return (
    Me.add(e),
    () => {
      Me.delete(e);
    }
  );
}
var I = (e, t) =>
    e.kind === t.kind && e.channel === t.channel && e.number === t.number,
  L = (e) => e in te && e !== `density`,
  R = (e) => e in ue,
  z = new Map();
function Pe(e, t, n) {
  let r = v.get();
  e !== `next` && e !== `previous` && e !== `sound` && l(e);
  let i = `${t.kind}:${t.channel}:${t.number}`,
    a = z.get(i) ?? 0;
  z.set(i, n);
  let o = t.kind === `note` || (a < 64 && n >= 64);
  if (L(e)) {
    let { min: t, max: i, step: a } = te[e],
      o = t + Math.round(((i - t) * n) / 127 / a) * a;
    o !== r[e] && _({ [e]: o });
  } else if (R(e)) {
    let i = ue[e],
      a = Math.max(0, i.indexOf(r[e])),
      s =
        t.kind === `note`
          ? o
            ? i[(a + 1) % i.length]
            : i[a]
          : i[Math.min(i.length - 1, Math.floor((n / 128) * i.length))];
    s !== r[e] && _({ [e]: s });
  } else if (e === `next` || e === `previous`) o && Me.forEach((t) => t(e));
  else if (t.kind === `note`)
    (e === `sound` && S(!r.on),
      e === `metronome` && C(!r.metronome),
      e === `mood` && _({ mood: x[(x.indexOf(r.mood) + 1) % x.length] }),
      e === `density` && _({ density: (r.density + 1) % 3 }),
      e === `arp` && _({ arp: E[(E.indexOf(r.arp) + 1) % E.length] }),
      e === `arpRate` &&
        _({ arpRate: T[(T.indexOf(r.arpRate) + 1) % T.length] }),
      e === `kickPattern` &&
        _({ kickPattern: D[(D.indexOf(r.kickPattern) + 1) % D.length] }),
      e === `hatPattern` &&
        _({ hatPattern: w[(w.indexOf(r.hatPattern) + 1) % w.length] }));
  else {
    if (
      (e === `sound` && n >= 64 !== r.on && S(n >= 64),
      e === `metronome` && n >= 64 !== r.metronome && C(n >= 64),
      e === `mood`)
    ) {
      let e = x[Math.min(x.length - 1, Math.floor((n / 128) * x.length))];
      e !== r.mood && _({ mood: e });
    }
    if (e === `density`) {
      let e = Math.min(2, Math.floor((n / 128) * 3));
      e !== r.density && _({ density: e });
    }
    if (e === `arp`) {
      let e = E[Math.min(E.length - 1, Math.floor((n / 128) * E.length))];
      e !== r.arp && _({ arp: e });
    }
    if (e === `arpRate`) {
      let e = T[Math.min(T.length - 1, Math.floor((n / 128) * T.length))];
      e !== r.arpRate && _({ arpRate: e });
    }
    if (e === `kickPattern`) {
      let e = D[Math.min(D.length - 1, Math.floor((n / 128) * D.length))];
      e !== r.kickPattern && _({ kickPattern: e });
    }
    if (e === `hatPattern`) {
      let e = w[Math.min(w.length - 1, Math.floor((n / 128) * w.length))];
      e !== r.hatPattern && _({ hatPattern: e });
    }
  }
}
function Fe(e) {
  let t = e.data;
  if (!t || t.length < 3 || t[0] >= 240) return;
  let n = t[0] & 240,
    r = t[0] & 15,
    i = n === 144 && t[2] > 0;
  if (!i && n !== 176) return;
  let a = { kind: i ? `note` : `cc`, channel: r, number: t[1] };
  if (j.learn && j.armed) {
    let e = {};
    for (let t of De) {
      let n = j.map[t];
      n && !I(n, a) && t !== j.armed && (e[t] = n);
    }
    ((e[j.armed] = a),
      z.set(`${a.kind}:${r}:${a.number}`, t[2]),
      P({ map: e, armed: null }),
      F());
    return;
  }
  let o = De.find((e) => {
    let t = j.map[e];
    return t && I(t, a);
  });
  o ? j.learn || Pe(o, a, t[2]) : i && ve(t[1], t[2] / 127);
}
function B() {
  if (!M) return;
  let e = [];
  M.inputs.forEach((t) => {
    ((t.onmidimessage = j.state === `on` ? Fe : null),
      t.state !== `disconnected` && e.push(t.name || `Input`));
  });
  let t = [];
  (M.outputs.forEach((e) => {
    e.state !== `disconnected` &&
      t.push({ id: e.id, name: e.name || `Output` });
  }),
    P({ inputs: e, outputs: t, out: t.find((e) => e.name === N)?.id ?? null }));
}
var V;
function H() {
  (V?.(),
    (V = ie((e) => {
      if (e.external || !M || !j.out || e.midi < 0 || e.midi > 127) return;
      let t = M.outputs.get(j.out);
      if (!t) return;
      let n = performance.now() + e.delay;
      (t.send(
        [144, e.midi, e.kind === `tick` ? 52 : e.kind === `hover` ? 92 : 104],
        n,
      ),
        t.send([128, e.midi, 0], n + (e.kind === `tick` ? 90 : 320)));
    })));
}
async function U(e) {
  if (j.supported) {
    if (!e)
      (V?.(),
        (V = void 0),
        P({ state: `off`, learn: !1, armed: null }),
        B(),
        F(!1));
    else if (j.state !== `on` && j.state !== `asking`) {
      P({ state: `asking` });
      try {
        ((M ??= await navigator.requestMIDIAccess()),
          (M.onstatechange = B),
          P({ state: `on` }),
          B(),
          H(),
          F(!0));
      } catch {
        P({ state: `blocked` });
      }
    }
  }
}
function W() {
  let e = typeof navigator < `u` && `requestMIDIAccess` in navigator,
    t = !1,
    n = {};
  try {
    let e = JSON.parse(localStorage.getItem(Oe) || `null`);
    e &&
      typeof e == `object` &&
      ((t = !!e.on),
      (N = typeof e.out == `string` ? e.out : ``),
      e.map && typeof e.map == `object` && (n = e.map));
  } catch {}
  (P({ supported: e, map: n }),
    e &&
      t &&
      j.state === `off` &&
      navigator.permissions
        ?.query({ name: `midi` })
        .then((e) => {
          e.state === `granted` && U(!0);
        })
        .catch(() => {}));
}
function G(e) {
  ((N = j.outputs.find((t) => t.id === e)?.name ?? ``),
    P({ out: N ? e : null }),
    F());
}
function K(e) {
  P({ learn: e && j.state === `on`, armed: null });
}
function Ie(e) {
  j.learn && P({ armed: j.armed === e ? null : e });
}
function Le() {
  (z.clear(), P({ map: {}, armed: null }), F());
}
var Re = [`C`, `C♯`, `D`, `D♯`, `E`, `F`, `F♯`, `G`, `G♯`, `A`, `A♯`, `B`],
  ze = (e) =>
    e.kind === `cc`
      ? `cc ${e.number}`
      : `note ${Re[e.number % 12]}${Math.floor(e.number / 12) - 1}`,
  q = n();
function Be({ text: e, className: t = `` }) {
  let [n, r] = (0, k.useState)([{ key: 0, text: e, state: `idle` }]),
    i = (0, k.useRef)(1);
  (0, k.useLayoutEffect)(() => {
    r((t) => {
      let n = t[t.length - 1];
      return n.text === e
        ? t
        : [
            { ...n, state: `leaving` },
            { key: i.current++, text: e, state: `entering` },
          ];
    });
  }, [e]);
  let a = (e) =>
    r((t) =>
      e.state === `leaving`
        ? t.filter((t) => t.key !== e.key)
        : t.map((t) => (t.key === e.key ? { ...t, state: `idle` } : t)),
    );
  return (0, q.jsx)(`span`, {
    className: `morph-text ${t}`,
    children: n.map((e) =>
      (0, q.jsx)(
        `span`,
        {
          "aria-hidden": e.state === `leaving` || void 0,
          className: `morph-text__layer${e.state === `idle` ? `` : ` morph-text__layer--${e.state}`}`,
          onAnimationEnd: (t) => {
            t.target === t.currentTarget && a(e);
          },
          children: e.text,
        },
        e.key,
      ),
    ),
  });
}
var J = {
    open: `Keep me posted`,
    label: `Your email, to hear when {title} is out`,
    placeholder: `Your email`,
    send: `Send`,
    sent: `Noted. You’ll hear first`,
    listed: `You’re on the list`,
    failed: `That didn’t go through. Try again.`,
  },
  Ve = [`project`, `gallery`],
  He = /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  Ue = /^[a-z0-9][a-z0-9_-]{0,119}$/,
  We = { email: `Check the email address.` };
function Ge(e) {
  let t = e && typeof e == `object` ? e : {},
    n = typeof t.project == `string` ? t.project.trim() : ``;
  if (!Ue.test(n)) return { values: null, error: `project` };
  let r = typeof t.email == `string` ? t.email.trim().toLowerCase() : ``;
  return r.length > 254 || !He.test(r)
    ? { values: null, error: `email` }
    : {
        values: {
          project: n,
          email: r,
          surface: Ve.find((e) => e === t.surface) ?? `project`,
        },
      };
}
var Ke = (e) => `wrdlss.interest.${e}`;
function qe({
  project: e,
  surface: t,
  className: n = ``,
  actionClassName: r = ``,
}) {
  let [i, a] = (0, k.useState)(`closed`),
    [o, s] = (0, k.useState)(``),
    [c, l] = (0, k.useState)(``),
    d = (0, k.useRef)(null),
    f = (0, k.useRef)(null),
    p = (0, k.useRef)(null),
    g = (0, k.useRef)(0),
    _ = () => {
      let e = d.current;
      e && e.toggleAttribute(`data-repaint`);
    };
  ((0, k.useEffect)(() => {
    (a(`closed`), s(``), l(``));
    try {
      localStorage.getItem(Ke(e.slug)) && a(`listed`);
    } catch {}
  }, [e.slug]),
    (0, k.useEffect)(() => {
      i === `open` && d.current?.focus({ preventScroll: !0 });
    }, [i]),
    (0, k.useEffect)(() => {
      if (i !== `open` || o.trim()) return;
      let e = (e) => {
        p.current?.contains(e.target) || a(`closed`);
      };
      return (
        document.addEventListener(`pointerdown`, e, !0),
        () => document.removeEventListener(`pointerdown`, e, !0)
      );
    }, [i, o]));
  function v() {
    (a(`closed`),
      l(``),
      window.requestAnimationFrame(() =>
        f.current?.focus({ preventScroll: !0 }),
      ));
  }
  async function y(n) {
    if ((n.preventDefault(), i === `sending`)) return;
    let { values: r, error: s } = Ge({ project: e.slug, email: o, surface: t });
    if (!r || s) (l(We.email), d.current?.focus());
    else {
      (l(``), a(`sending`));
      try {
        let t = await fetch(`/api/interest`, {
          method: `POST`,
          headers: {
            "Content-Type": `application/json`,
            Accept: `application/json`,
          },
          body: JSON.stringify({ ...r, startedAt: g.current, fax: `` }),
        });
        if (!t.ok) {
          let e = await t.json().catch(() => ({}));
          (a(`open`), l(e.field === `email` ? We.email : J.failed));
          return;
        }
        try {
          localStorage.setItem(Ke(e.slug), `1`);
        } catch {}
        (a(`sent`), u(`interest-left`, { project: e.slug }));
      } catch {
        (a(`open`), l(J.failed));
      }
    }
  }
  let b = i === `sent` ? J.sent : i === `listed` ? J.listed : ``,
    ee = i === `open` || i === `sending`;
  return (0, q.jsxs)(`div`, {
    className: `project-interest ${n}`.trim(),
    "data-state": i,
    children: [
      i === `closed` &&
        (0, q.jsx)(h, {
          ref: f,
          variant: `index`,
          className: `project-interest__open ${r}`.trim(),
          onClick: () => {
            ((g.current = Date.now()), a(`open`));
          },
          children: J.open,
        }),
      ee &&
        (0, q.jsxs)(`form`, {
          ref: p,
          className: `project-interest__form`,
          noValidate: !0,
          onSubmit: y,
          onBlur: (e) => {
            let t = e.relatedTarget;
            !o.trim() &&
              i === `open` &&
              t &&
              !e.currentTarget.contains(t) &&
              a(`closed`);
          },
          children: [
            (0, q.jsxs)(m.Root, {
              name: `keep-posted`,
              invalid: !!c,
              className: `project-interest__field`,
              children: [
                (0, q.jsx)(m.Label, {
                  className: `sr-only`,
                  children: J.label.replace(`{title}`, e.title),
                }),
                (0, q.jsx)(m.Control, {
                  ref: d,
                  variant: `line`,
                  type: `text`,
                  inputMode: `email`,
                  autoComplete: `off`,
                  enterKeyHint: `send`,
                  "data-1p-ignore": ``,
                  "data-lpignore": `true`,
                  "data-bwignore": ``,
                  "data-form-type": `other`,
                  spellCheck: !1,
                  autoCapitalize: `none`,
                  maxLength: 254,
                  placeholder: J.placeholder,
                  value: o,
                  onValueChange: (e) => {
                    (s(e), _(), c && l(``));
                  },
                  onSelect: _,
                  "aria-invalid": c ? !0 : void 0,
                  onKeyDown: (e) => {
                    e.key === `Escape` &&
                      i === `open` &&
                      (e.preventDefault(), e.stopPropagation(), v());
                  },
                }),
                c &&
                  (0, q.jsx)(m.Error, {
                    match: !0,
                    className: `project-interest__error`,
                    children: c,
                  }),
              ],
            }),
            (0, q.jsx)(h, {
              type: `submit`,
              variant: `index`,
              pending: i === `sending`,
              className: `project-interest__send ${r}`.trim(),
              children: J.send,
            }),
          ],
        }),
      (0, q.jsx)(`p`, {
        className: `project-interest__status`,
        role: `status`,
        children: b && (0, q.jsx)(Be, { text: b }),
      }),
    ],
  });
}
var Je = 100,
  Ye = 260,
  Xe = 90,
  Ze = 120,
  Qe = 4,
  $e = 420,
  et = 70,
  tt = 280,
  Y = () => r.get().reducedMotion,
  nt = (e) => String(e).padStart(2, `0`),
  rt = (e, t) => ((e % t) + t) % t,
  it = (e) => e.map((e) => `${e}fr`).join(` `),
  at = (e) => {
    try {
      return new URL(e).hostname.replace(/^www\./, ``);
    } catch {
      return ``;
    }
  };
function ot({ src: e }) {
  let [t, n] = (0, k.useState)(!1),
    [i, a] = (0, k.useState)(!1),
    o = (0, k.useSyncExternalStore)(r.subscribe, Y, () => !1);
  return (
    (0, k.useEffect)(() => {
      let e = window.setTimeout(() => n(!0), tt);
      return () => window.clearTimeout(e);
    }, []),
    o || !t
      ? null
      : (0, q.jsx)(O, {
          src: e,
          continuous: !0,
          sharp: !0,
          className: `mx-device__video project-plate__video${i ? ` mx-device__video--ready project-plate__video--ready` : ``}`,
          onReady: a,
        })
  );
}
var st = new Map();
function ct(e) {
  let t = e.naturalWidth,
    n = Math.max(2, Math.round(t * 0.008)),
    r = Math.round(n * 1.6) + 1,
    i = document.createElement(`canvas`);
  ((i.width = r), (i.height = r));
  let a = i.getContext(`2d`, { willReadFrequently: !0 });
  if (!a || t < r) return null;
  let o = Math.round(n * 1.3),
    s = Math.round(n * 0.75),
    c = [
      [o, 2],
      [2, o],
      [s, s],
    ],
    l = (n) => {
      (a.clearRect(0, 0, r, r),
        a.drawImage(e, n ? 0 : t - r, 0, r, r, 0, 0, r, r));
      let i = c.map(
        ([e, t]) => a.getImageData(n ? e : r - 1 - e, t, 1, 1).data,
      );
      return (
        i.sort((e, t) => e[0] + e[1] + e[2] - (t[0] + t[1] + t[2])),
        i[1]
      );
    };
  try {
    let e = a.createImageData(2, 1);
    return (
      e.data.set(l(!0), 0),
      e.data.set(l(!1), 4),
      (i.width = 2),
      (i.height = 1),
      a.putImageData(e, 0, 0),
      `url(${i.toDataURL()})`
    );
  } catch {
    return null;
  }
}
function lt({ media: e, address: t, playing: n }) {
  let r = e.width && e.height ? e.width / e.height : 1.6,
    i = e.device ?? (r < 0.8 ? `phone` : `browser`),
    a = (0, k.useRef)(null),
    [, o] = (0, k.useState)(0),
    s = (0, k.useCallback)(() => {
      let t = a.current;
      i === `browser` &&
        t?.naturalWidth &&
        !st.has(e.src) &&
        (st.set(e.src, ct(t)), o((e) => e + 1));
    }, [i, e.src]);
  (0, k.useEffect)(() => {
    a.current?.complete && s();
  }, [s]);
  let c = i === `browser` ? st.get(e.src) : null,
    l = { "--ratio": r, ...(c && { "--corners": c }) };
  return (0, q.jsxs)(`span`, {
    className: `mx-device mx-device--${i}`,
    style: l,
    children: [
      i === `browser` &&
        (0, q.jsxs)(`span`, {
          className: `mx-device__bar`,
          "aria-hidden": `true`,
          children: [
            (0, q.jsx)(`i`, {}),
            (0, q.jsx)(`i`, {}),
            (0, q.jsx)(`i`, {}),
            (0, q.jsx)(`span`, {
              className: `mx-device__address`,
              children: t,
            }),
          ],
        }),
      (0, q.jsxs)(`span`, {
        className: `mx-device__screen project-plate`,
        children: [
          (0, q.jsx)(`img`, {
            ref: a,
            src: e.src,
            alt: e.alt,
            draggable: !1,
            decoding: `async`,
            crossOrigin: `anonymous`,
            onLoad: s,
          }),
          n &&
            e.kind === `video` &&
            e.video &&
            (0, q.jsx)(ot, { src: e.video }),
        ],
      }),
    ],
  });
}
function ut({ frame: e, echo: t }) {
  let n = (0, k.useRef)(null);
  return (
    (0, k.useEffect)(() => {
      let r = n.current,
        i = r?.getContext(`2d`);
      if (!r || !i) return;
      let a = 0,
        o = () => {
          a = requestAnimationFrame(o);
          let n = t.grain === `pixel` ? t.block : 10,
            s = Math.ceil(r.clientWidth / n),
            c = Math.ceil(r.clientHeight / n);
          if (s < 2 || c < 2) return;
          (r.width !== s || r.height !== c) && ((r.width = s), (r.height = c));
          let l = r.closest(`.mx-stage`)?.querySelector(`[data-frame="${e}"]`),
            u = l?.querySelector(`video`),
            d = l?.querySelector(`img`),
            f =
              u && u.readyState >= 2 && u.videoWidth
                ? u
                : d?.complete && d.naturalWidth
                  ? d
                  : null;
          if (!f) return;
          let p = `videoWidth` in f ? f.videoWidth : f.naturalWidth,
            m = `videoHeight` in f ? f.videoHeight : f.naturalHeight,
            h = p / t.zoom,
            g = h / (s / c);
          (g > m && ((g = m), (h = Math.min(p, (s / c) * g))),
            i.drawImage(f, (p - h) * t.x, (m - g) * t.y, h, g, 0, 0, s, c));
        };
      return ((a = requestAnimationFrame(o)), () => cancelAnimationFrame(a));
    }, [e, t]),
    (0, q.jsx)(`canvas`, {
      ref: n,
      className: `mx-echo mx-echo--${t.treatment} mx-echo--${t.grain}`,
    })
  );
}
var X = 75,
  dt = 100,
  ft = 140,
  pt = 0.08,
  mt = 0.6,
  ht = 7,
  gt = 1,
  _t = 400;
function vt(e) {
  if (e.length <= ht) {
    let t = [];
    for (let n = 0; n < 1 << (e.length - 1); n++) {
      let r = [[e[0]]];
      for (let t = 1; t < e.length; t++)
        (n & (1 << (t - 1)) && r.push([]), r[r.length - 1].push(e[t]));
      t.push(r.map((e) => e.join(` `)));
    }
    return t;
  }
  let t = e.join(` `).length;
  return e.map((n, r) => {
    let i = Array.from({ length: r + 1 }, () => []),
      a = 0;
    for (let n of e)
      (i[a].length &&
        i[a].join(` `).length + n.length / 2 > t / (r + 1) &&
        a < r &&
        a++,
        i[a].push(n));
    return i.filter((e) => e.length).map((e) => e.join(` `));
  });
}
function yt(e, [t, n, r]) {
  return e <= t
    ? X
    : e >= r
      ? ft
      : e < n
        ? X + (25 * (e - t)) / (n - t)
        : dt + (40 * (e - n)) / (r - n);
}
function bt(e, t, n) {
  let r = Math.min(n / (e.length * gt), ...e.map(([e]) => t / e)),
    i = e.map((e) => yt(t / r, e)),
    a = e.map(([e, n, a], o) => {
      let s = i[o],
        c =
          s <= dt
            ? e + ((n - e) * (s - X)) / 25
            : n + ((a - n) * (s - dt)) / 40;
      return Math.min(1, (r * c) / t);
    }),
    o = a.reduce((e, t) => e + r * gt * t, 0) / n,
    s = a.reduce((e, t) => e + 1 - t, 0) / a.length,
    c = e.length > 1 ? (Math.max(...i) - Math.min(...i)) / 65 : 0;
  return {
    size: r,
    stretches: i,
    score: o - mt * s + pt * c - 0.01 * e.length,
  };
}
function xt(e, t) {
  (0, k.useLayoutEffect)(() => {
    let n = e.current,
      r = n?.parentElement;
    if (!n || !r) return;
    let i = t.split(/\s+/).filter(Boolean);
    if (!i.length) return;
    let a = vt(i),
      o = new Map(),
      s = (e) => {
        let t = e.filter((e) => !o.has(e));
        if (!t.length) return;
        let n = document.createElement(`span`);
        ((n.className = `mx-title__line`),
          (n.style.cssText = `position:absolute;visibility:hidden;font-size:${_t}px`),
          r.append(n));
        for (let e of t)
          ((n.textContent = e),
            o.set(
              e,
              [X, dt, ft].map(
                (e) => ((n.style.fontStretch = `${e}%`), n.offsetWidth / _t),
              ),
            ));
        n.remove();
      },
      c = [],
      l = () => {
        let e = getComputedStyle(r),
          t =
            r.clientWidth -
            parseFloat(e.paddingLeft) -
            parseFloat(e.paddingRight),
          i =
            r.clientHeight -
            parseFloat(e.paddingTop) -
            parseFloat(e.paddingBottom);
        if (t <= 4 || i <= 4) return;
        a.forEach(s);
        let l = { lines: a[0], size: 0, stretches: [], score: -1 / 0 };
        for (let e of a) {
          let n = e.map((e) => o.get(e));
          if (n.some(([e]) => !e)) return;
          let r = bt(n, t, i);
          r.score > l.score && (l = { lines: e, ...r });
        }
        (l.lines.join(`
`) !==
          c.join(`
`) &&
          (n.replaceChildren(
            ...l.lines.flatMap((e, t) => {
              let n = document.createElement(`span`);
              return (
                (n.className = `mx-title__line`),
                (n.textContent = e),
                t ? [` `, n] : [n]
              );
            }),
          ),
          (c = l.lines)),
          (n.style.fontSize = `${l.size}px`));
        let u = [...n.querySelectorAll(`.mx-title__line`)];
        u.forEach((e, t) => {
          e.style.fontStretch = `${l.stretches[t]}%`;
        });
        let d = u
            .map((e) => e.offsetWidth)
            .map((e, n) => {
              if (e <= t) return 1;
              let r = Math.max(X, (l.stretches[n] * t) / e);
              return ((u[n].style.fontStretch = `${r}%`), r === X ? t / e : 1);
            }),
          f = Math.min(...d);
        f < 1 && (n.style.fontSize = `${l.size * f}px`);
      };
    l();
    let u = new ResizeObserver(l);
    return (
      u.observe(r),
      document.fonts?.ready.then(() => {
        ((o = new Map()), l());
      }),
      () => u.disconnect()
    );
  }, [e, t]);
}
function St({ title: e }) {
  let t = (0, k.useRef)(null);
  return (
    xt(t, e),
    (0, q.jsx)(`span`, {
      className: `mx-title`,
      children: (0, q.jsx)(`span`, {
        ref: t,
        className: `mx-title__text`,
        children: e,
      }),
    })
  );
}
function Ct({
  projects: e,
  closeLabel: t = `Close`,
  decorative: n = !1,
  active: r = !0,
  revealed: i = !0,
  initialProjectSlug: a,
  stageRef: o,
  handle: s,
  onProject: c,
  onZoom: l,
  console: u,
  toggle: f,
}) {
  let p = (0, k.useRef)(Te()).current,
    m = p && p.project < e.length ? p : null,
    [g, _] = (0, k.useState)(() =>
      m
        ? { project: m.project, step: m.step, shuttle: !1 }
        : {
            project: Math.max(
              0,
              e.findIndex((e) => e.slug === a),
            ),
            step: 0,
            shuttle: !1,
          },
    ),
    [te, x] = (0, k.useState)(!1),
    [S, re] = (0, k.useState)(null),
    [C, w] = (0, k.useState)(m?.open ?? null),
    [ue, T] = (0, k.useState)(null),
    [E, D] = (0, k.useState)(!1),
    ve = (0, k.useSyncExternalStore)(v.subscribe, v.get, v.server),
    O = !n && ve.on,
    ye = O && ve.metronome,
    A = O ? ve.lag : 0,
    [be, we] = (0, k.useState)(0),
    [De, Oe] = (0, k.useState)(ge),
    ke = (0, k.useRef)(null),
    j = (0, k.useRef)(new Uint8Array(1024).fill(128)),
    M = (0, k.useRef)(0),
    N = (0, k.useRef)(0),
    Ae = (0, k.useRef)(g.step),
    P = (0, k.useRef)(0);
  P.current = A;
  let F = (0, k.useMemo)(() => (O ? b() : 0), [g.step, O]),
    je = (0, k.useRef)(ve.beat);
  je.current = ve.beat;
  let Me = (0, k.useRef)(null),
    I = o ?? Me,
    L = !n && r,
    R = !n && i && !g.shuttle && g.step !== (m?.step ?? -1),
    z = (0, k.useRef)(c);
  z.current = c;
  let Pe = (0, k.useRef)(l);
  Pe.current = l;
  let Fe = (0, k.useRef)(0),
    B = (0, k.useRef)(!1),
    V = (0, k.useRef)(!1);
  ((V.current = O), (N.current = g.step));
  let H = e.length,
    U = e[g.project],
    W = (0, k.useMemo)(() => (U ? d(U) : []), [U]),
    G = (0, k.useMemo)(
      () =>
        xe(
          g.step,
          g.project,
          W.map(({ media: e }) =>
            e.width && e.height ? e.width / e.height : 1.6,
          ),
          te,
          je.current,
        ),
      [g.step, g.project, W, te],
    ),
    K =
      C === null
        ? null
        : (G.cells.find((e) => e.kind === `frame` && e.frame === C) ?? null),
    Ie = Se(G.cols, S?.c ?? null, K?.c ?? null),
    Le = Se(G.rows, S?.r ?? null, K?.r ?? null),
    Re = ue?.axis === `cols` ? Ce(Ie, ue.amount) : Ie,
    ze = ue?.axis === `rows` ? Ce(Le, ue.amount) : Le,
    J = S ? G.cells.find((e) => e.c === S.c && e.r === S.r) : void 0,
    Ve = K ?? (J?.frame === void 0 ? void 0 : J),
    He = Ve?.frame === void 0 ? void 0 : W[Ve.frame]?.media.caption,
    Ue = U ? at(U.link) || U.slug : ``,
    We = K?.frame === void 0 ? `` : W[K.frame]?.media.link || U?.link || ``,
    Ge = (0, k.useRef)(null),
    Ke = K !== null;
  (0, k.useLayoutEffect)(() => {
    let e = Ge.current;
    if (!e || !Ke) return;
    let t = e.querySelector(`.mx-chrome__info`),
      n = e.querySelector(`.mx-foot`),
      r = () => {
        let r = n?.getBoundingClientRect().bottom ?? 0,
          i = t ? window.innerHeight - t.getBoundingClientRect().top : 0;
        e.style.setProperty(`--mx-clear`, `${Math.ceil(Math.max(r, i))}px`);
      };
    r();
    let i = new ResizeObserver(r);
    for (let e of [t, n]) e && i.observe(e);
    return (
      window.addEventListener(`resize`, r),
      () => {
        (i.disconnect(),
          window.removeEventListener(`resize`, r),
          e.style.removeProperty(`--mx-clear`));
      }
    );
  }, [Ke, C]);
  let tt = () => {
      (w(null), re(null), D(!1));
    },
    Y = (0, k.useCallback)(
      (e, t) => {
        (tt(),
          _((n) => ({
            project: rt(n.project + e, H),
            step: n.step + 1,
            shuttle: t,
          })));
      },
      [H],
    ),
    ot = (0, k.useCallback)(
      (e) => {
        !H ||
          performance.now() < Fe.current ||
          ((Fe.current = performance.now() + $e), Y(e, !1));
      },
      [H, Y],
    ),
    st = (0, k.useRef)(C);
  ((st.current = C),
    (0, k.useEffect)(() => {
      if (!(n || H < 2))
        return se(
          (e) =>
            st.current === null &&
            (window.setTimeout(
              () => {
                fe() && Y(1, !1);
              },
              Math.max(0, e - 60),
            ),
            !0),
        );
    }, [n, H, Y]),
    (0, k.useEffect)(() => {
      if (L) return Ne((e) => ot(e === `next` ? 1 : -1));
    }, [L, ot]),
    (0, k.useEffect)(() => {
      if (s)
        return (
          (s.current = {
            jump: (e) => {
              (tt(), _((t) => ({ project: e, step: t.step + 1, shuttle: !1 })));
            },
          }),
          () => {
            s.current = null;
          }
        );
    }, [s]),
    (0, k.useEffect)(() => {
      n ||
        (Ee({ project: g.project, step: g.step, open: C }),
        z.current?.(g.project));
    }, [n, g.project, g.step, C]),
    (0, k.useEffect)(() => {
      n || Pe.current?.(C !== null);
    }, [n, C]),
    (0, k.useEffect)(() => {
      L || (re(null), T(null));
    }, [L]),
    (0, k.useLayoutEffect)(() => {
      let e = window.matchMedia(`(max-aspect-ratio: 1 / 1)`),
        t = () => x(e.matches);
      return (
        t(),
        e.addEventListener(`change`, t),
        () => e.removeEventListener(`change`, t)
      );
    }, []),
    (0, k.useLayoutEffect)(() => {
      if (Ae.current === g.step || ((Ae.current = null), !V.current || !R))
        return;
      if ((me(), g.shuttle)) {
        de();
        return;
      }
      (oe(G.program, g.step, F), Oe(ge()));
      let e = Math.max(1, G.cols.length - 1),
        t = ee();
      for (let n of G.cells) {
        if (n.kind === `empty`) continue;
        let r = { c: n.c, r: n.r };
        if (!n.strobe) {
          G.program === `cut` && ae(n.c / e, r, F);
          continue;
        }
        let { duration: i, tones: a } = n.strobe,
          o = n.strobe.delay + F;
        (t > 1 && pe(n.c / e, a[1], o + i / 3, r),
          t > 0 && pe(n.c / e, a[2], o + (i * 2) / 3, r),
          le(n.c / e, o + i, r));
      }
    }, [g.step, g.shuttle, G, R, F]),
    (0, k.useEffect)(() => {
      let e = I.current;
      if (!e || !H || !L) return;
      let t = window.matchMedia(`(prefers-reduced-motion: reduce)`),
        n = 0,
        r = 0,
        i = 0,
        a = 0,
        o = (e) => {
          if (e.target?.closest?.(`.sound-list, .project-interest`)) return;
          e.preventDefault();
          let o = Math.abs(e.deltaY) >= Math.abs(e.deltaX),
            s = o ? e.deltaY : e.deltaX;
          if (r && Math.abs(s) < Qe) return;
          n += s;
          let c = r ? Ye : Je,
            l = performance.now();
          if (Math.abs(n) >= c) {
            if (l - i >= Xe) {
              let e = n > 0 ? 1 : -1;
              ((i = l), (n = 0), Y(e, r > 0), r++);
            } else n = Math.sign(n) * c;
          }
          (D(!1),
            T(
              t.matches
                ? null
                : {
                    axis: o ? `rows` : `cols`,
                    amount: Math.max(-1, Math.min(1, n / c)),
                  },
            ),
            window.clearTimeout(a),
            (a = window.setTimeout(() => {
              (r > 1 ? _((e) => ({ ...e, shuttle: !1 })) : D(!0),
                (n = 0),
                (r = 0),
                T(null));
            }, Ze)));
        },
        s = null,
        c = 0,
        l = null,
        u = (e) => {
          e.button === 0 &&
            ((s = { x: e.clientX, y: e.clientY, id: e.pointerId }),
            (c = 0),
            (B.current = !1));
        },
        d = (n) => {
          if (s && s.id === n.pointerId) {
            let e = n.clientX - s.x,
              t = n.clientY - s.y,
              r = Math.trunc((Math.abs(e) >= Math.abs(t) ? e : t) / et);
            if (r !== c) {
              let e = r > c ? -1 : 1;
              ((c = r), (B.current = !0), Y(e, !0));
            }
            return;
          }
          if (n.pointerType !== `mouse`) return;
          let r = n.target.closest(`[data-cell]`);
          if (r === l) return;
          (l?.isConnected &&
            !t.matches &&
            l
              .querySelector(`.mx-cell__trail`)
              ?.animate([{ opacity: 0.85 }, { opacity: 0 }], {
                duration: 420,
                easing: `steps(4, end)`,
              }),
            (l = r));
          let i = r ? { c: Number(r.dataset.c), r: Number(r.dataset.r) } : null;
          (re(i),
            D(!0),
            i &&
              r &&
              V.current &&
              he(i.c, i.r, r.offsetLeft / Math.max(1, e.clientWidth)));
        },
        f = (e) => {
          s &&
            s.id === e.pointerId &&
            ((s = null), B.current && _((e) => ({ ...e, shuttle: !1 })));
        },
        p = () => {
          ((l = null), re(null));
        },
        m = (e) => {
          e.target.closest(`.mx-cell--empty`) &&
            (B.current
              ? (B.current = !1)
              : (tt(), _((e) => ({ ...e, step: e.step + 1, shuttle: !1 }))));
        };
      return (
        window.addEventListener(`wheel`, o, { passive: !1 }),
        e.addEventListener(`pointerdown`, u),
        e.addEventListener(`pointermove`, d),
        e.addEventListener(`pointerleave`, p),
        e.addEventListener(`click`, m),
        window.addEventListener(`pointerup`, f),
        window.addEventListener(`pointercancel`, f),
        () => {
          (window.clearTimeout(a),
            window.removeEventListener(`wheel`, o),
            e.removeEventListener(`pointerdown`, u),
            e.removeEventListener(`pointermove`, d),
            e.removeEventListener(`pointerleave`, p),
            e.removeEventListener(`click`, m),
            window.removeEventListener(`pointerup`, f),
            window.removeEventListener(`pointercancel`, f));
        }
      );
    }, [H, Y, L, I]),
    (0, k.useEffect)(() => {
      if (!L) return;
      let e = (e) => {
        e.defaultPrevented ||
          e.metaKey ||
          e.ctrlKey ||
          e.altKey ||
          e.target?.closest?.(`.sound-list, .project-interest`) ||
          (e.key === `Escape`
            ? (D(!0), w(null))
            : ((e.key === `ArrowRight` || e.key === `ArrowDown`) &&
                (e.preventDefault(), ot(1)),
              (e.key === `ArrowLeft` || e.key === `ArrowUp`) &&
                (e.preventDefault(), ot(-1))));
      };
      return (
        window.addEventListener(`keydown`, e),
        () => window.removeEventListener(`keydown`, e)
      );
    }, [ot, L]),
    (0, k.useEffect)(() => {
      let e = ke.current,
        t = e?.getContext(`2d`);
      if (!e || !t) return;
      if (O) (y(N.current), Oe(ge()));
      else if (M.current <= 0) return;
      let n = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
        r = j.current,
        i = 0,
        a = () => {
          let o = +!!O;
          ((M.current = n ? o : M.current + (o - M.current) * 0.12),
            !O && M.current < 0.01
              ? (M.current = 0)
              : (i = requestAnimationFrame(a)));
          let s = Math.min(2, devicePixelRatio),
            c = Math.round(e.clientWidth * s),
            l = Math.round(e.clientHeight * s);
          if (c && l) {
            ((e.width !== c || e.height !== l) &&
              ((e.width = c), (e.height = l)),
              t.clearRect(0, 0, c, l),
              (t.strokeStyle = getComputedStyle(e).color),
              (t.lineWidth = s),
              t.beginPath(),
              O && !_e(r) && r.fill(128));
            for (let e = 0; e <= c; e += s) {
              let n = r[Math.floor((e / c) * (r.length - 1))],
                i = Math.max(
                  s,
                  Math.min(
                    l - s,
                    l / 2 + ((n - 128) / 128) * l * 2 * M.current,
                  ),
                );
              e ? t.lineTo(e, i) : t.moveTo(e, i);
            }
            t.stroke();
          }
        };
      return ((i = requestAnimationFrame(a)), () => cancelAnimationFrame(i));
    }, [O]));
  let ct = O && C !== null;
  (0, k.useEffect)(() => {
    if (ct) return (ne(!0), () => ne(!1));
  }, [ct]);
  let X = (0, k.useRef)(null);
  ((0, k.useEffect)(() => {
    let e = I.current,
      t = X.current,
      n = t?.getContext(`2d`);
    if (!O || !e || !t || !n) return;
    let r = window.matchMedia(`(prefers-reduced-motion: reduce)`),
      i = [],
      a = ie((t) => {
        let n = t.delay + P.current,
          a = !!t.cell || t.across !== void 0;
        if (
          (i.push({
            at: performance.now() + n,
            midi: t.midi,
            name: t.name,
            kind: t.kind,
            named: a,
          }),
          !a)
        )
          return;
        let o = !t.cell;
        window.setTimeout(() => {
          let n;
          if (t.cell)
            n = e.querySelector(
              `[data-c="${t.cell.c}"][data-r="${t.cell.r}"] .mx-cell__note`,
            );
          else {
            let r = [...e.querySelectorAll(`.mx-cell--frame, .mx-cell--echo`)],
              i = Math.max(
                1,
                ...[...e.querySelectorAll(`[data-cell]`)].map((e) =>
                  Number(e.dataset.c),
                ),
              ),
              a = (e) => Math.abs(Number(e.dataset.c) / i - t.across);
            n = r
              .sort((e, t) => a(e) - a(t))[0]
              ?.querySelector(`.mx-cell__note`);
          }
          n?.isConnected &&
            ((n.textContent = t.name),
            n.animate([{ opacity: 1 }, { opacity: 0 }], {
              duration: r.matches ? 0 : t.kind === `tick` ? 160 : o ? 900 : 520,
              easing: `steps(3, end)`,
            }));
        }, n);
      }),
      o = 9e3,
      s = 0,
      c = () => {
        s = requestAnimationFrame(c);
        let e = Math.min(2, devicePixelRatio),
          r = Math.round(t.clientWidth * e),
          a = Math.round(t.clientHeight * e);
        (t.width !== r || t.height !== a) && ((t.width = r), (t.height = a));
        let l = performance.now();
        for (; i.length && l - i[0].at > o;) i.shift();
        (n.clearRect(0, 0, r, a), (n.fillStyle = getComputedStyle(t).color));
        let u = Math.max(2, Math.round(a / 14)),
          d;
        for (let e of i) {
          if (e.at > l) continue;
          e.named && (d = e);
          let t = (r - a * 1.6) * (1 - (l - e.at) / o),
            i = a - u - ((e.midi - 52) / 44) * (a - 2 * u),
            s = e.kind === `tick` ? u / 2 : u;
          n.fillRect(
            Math.round(t - s),
            Math.round(i),
            Math.ceil(e.kind === `hover` ? s * 3 : s),
            Math.ceil(s),
          );
        }
        d &&
          l - d.at < 1200 &&
          ((n.font = `900 ${Math.round(a * 0.5)}px ${getComputedStyle(t).fontFamily}`),
          (n.textAlign = `right`),
          (n.textBaseline = `middle`),
          n.fillText(d.name, r - u * 2, a / 2));
      };
    return (
      (s = requestAnimationFrame(c)),
      () => {
        (a(), cancelAnimationFrame(s));
      }
    );
  }, [O, I]),
    (0, k.useEffect)(() => {
      if (!ye) return;
      let e = new Set(),
        t = ce((t) => {
          let n = window.setTimeout(() => {
            (e.delete(n), we((e) => e + 1));
          }, t.delay);
          e.add(n);
        });
      return () => {
        (t(), e.forEach((e) => window.clearTimeout(e)));
      };
    }, [ye]));
  function dt(e, t) {
    B.current
      ? (B.current = !1)
      : (D(!0), re(null), w((e) => (e === t ? null : t)));
  }
  function ft(e) {
    if (!U) return null;
    if (e.kind === `title`) return (0, q.jsx)(St, { title: U.title });
    if (e.frame === void 0 || !W[e.frame]) return null;
    let { media: t } = W[e.frame];
    if (e.kind === `echo` && e.echo) {
      let t = (0, q.jsx)(ut, { frame: e.frame, echo: e.echo });
      return n
        ? (0, q.jsx)(`span`, { className: `mx-cell__open`, children: t })
        : (0, q.jsx)(h, {
            variant: `index`,
            className: `mx-cell__open`,
            tabIndex: -1,
            "aria-hidden": `true`,
            onClick: (t) => dt(t, e.frame),
            children: t,
          });
    }
    let r = (0, q.jsx)(lt, { media: t, address: Ue, playing: !g.shuttle });
    return n
      ? (0, q.jsx)(`span`, {
          className: `mx-cell__open`,
          "data-frame": e.frame,
          children: r,
        })
      : (0, q.jsx)(h, {
          variant: `index`,
          className: `mx-cell__open`,
          "data-frame": e.frame,
          "aria-label": `${U.title}, frame ${e.frame + 1} of ${W.length}`,
          "aria-pressed": C === e.frame,
          onClick: (t) => dt(t, e.frame),
          children: r,
        });
  }
  let pt = { gridTemplateColumns: it(Re), gridTemplateRows: it(ze) };
  return (0, q.jsxs)(`div`, {
    ref: Ge,
    className: `mx${K ? ` mx--open` : ``}${g.shuttle ? ` mx--shuttle` : ``}`,
    style: { "--mx-lag": `${A}ms` },
    children: [
      (0, q.jsx)(`div`, {
        ref: I,
        className: `mx-stage${E ? ` mx-stage--warp` : ``}`,
        style: pt,
        children: G.cells.map((e) => {
          let t =
              e.kind === `frame`
                ? `frame-${W[e.frame]?.media._key}`
                : e.kind === `title`
                  ? `title-${g.project}`
                  : `${e.kind}-${e.c}-${e.r}`,
            n = e.strobe && {
              "--t1": `var(--mx-tone-${e.strobe.tones[0]})`,
              "--t2": `var(--mx-tone-${e.strobe.tones[1]})`,
              "--t3": `var(--mx-tone-${e.strobe.tones[2]})`,
              animationDelay: `${e.strobe.delay + A + F}ms`,
              animationDuration: `${e.strobe.duration}ms`,
            },
            r = {
              gridColumn: e.c + 1,
              gridRow: e.r + 1,
              "--field":
                e.field !== void 0 && e.field >= 0
                  ? `var(--mx-tone-${e.field})`
                  : void 0,
            };
          return (0, q.jsxs)(
            `div`,
            {
              className: `mx-cell mx-cell--${e.kind}${K === e ? ` mx-cell--open` : ``}`,
              "data-cell": !0,
              "data-c": e.c,
              "data-r": e.r,
              style: r,
              children: [
                ft(e),
                (0, q.jsx)(`i`, {
                  className: `mx-cell__trail`,
                  "aria-hidden": `true`,
                }),
                (0, q.jsx)(`i`, {
                  className: `mx-cell__note`,
                  "aria-hidden": `true`,
                }),
                n &&
                  R &&
                  (0, q.jsx)(
                    `i`,
                    {
                      className: `mx-cell__shade`,
                      style: n,
                      "aria-hidden": `true`,
                    },
                    g.step,
                  ),
              ],
            },
            t,
          );
        }),
      }),
      R &&
        G.program === `flash` &&
        (0, q.jsx)(
          `i`,
          {
            className: `mx-flash`,
            style: { animationDelay: `${A + F}ms` },
            "aria-hidden": `true`,
          },
          `flash-${g.step}`,
        ),
      R &&
        G.program === `sweep` &&
        (0, q.jsx)(
          `i`,
          {
            className: `mx-sweep`,
            style: { animationDelay: `${A + F}ms` },
            "aria-hidden": `true`,
          },
          `sweep-${g.step}`,
        ),
      R &&
        G.program === `cut` &&
        (0, q.jsx)(
          `i`,
          {
            className: `mx-cut`,
            style: { animationDelay: `${A + F}ms` },
            "aria-hidden": `true`,
          },
          `cut-${g.step}`,
        ),
      ye &&
        be > 0 &&
        (0, q.jsx)(
          `i`,
          { className: `mx-cut mx-cut--beat`, "aria-hidden": `true` },
          `beat-${be}`,
        ),
      O &&
        (0, q.jsx)(`canvas`, {
          ref: X,
          className: `mx-score`,
          "aria-hidden": `true`,
        }),
      !n &&
        (0, q.jsxs)(`div`, {
          className: `mx-chrome`,
          children: [
            (0, q.jsxs)(`div`, {
              className: `mx-chrome__info`,
              children: [
                (0, q.jsx)(`p`, {
                  className: `mx-caption`,
                  "aria-live": `polite`,
                  children:
                    He ||
                    (U
                      ? [U.category.join(`, `), U.client]
                          .filter(Boolean)
                          .join(` — `)
                      : ``),
                }),
                (0, q.jsx)(`div`, {
                  className: `mx-base`,
                  children: (0, q.jsxs)(`p`, {
                    className: `mx-readout`,
                    "aria-hidden": `true`,
                    children: [
                      nt(g.step),
                      ` / `,
                      G.cols.length,
                      ` × `,
                      G.rows.length,
                      ` / `,
                      G.program,
                    ],
                  }),
                }),
              ],
            }),
            (0, q.jsxs)(`div`, {
              className: `mx-chrome__sound`,
              children: [
                u,
                (0, q.jsxs)(`div`, {
                  className: `mx-sound-bar`,
                  children: [
                    (0, q.jsx)(`div`, {
                      className: `mx-sound-line`,
                      "data-on": O,
                      "aria-hidden": `true`,
                      children: (0, q.jsx)(`div`, {
                        className: `mx-sound-line__fold`,
                        children: (0, q.jsxs)(`div`, {
                          className: `mx-base mx-base--sound`,
                          children: [
                            (0, q.jsx)(`canvas`, {
                              ref: ke,
                              className: `mx-scope`,
                            }),
                            (0, q.jsx)(`p`, {
                              className: `mx-readout`,
                              children: (0, q.jsx)(Be, { text: De }),
                            }),
                          ],
                        }),
                      }),
                    }),
                    f,
                  ],
                }),
              ],
            }),
            K &&
              U &&
              K.frame !== void 0 &&
              (0, q.jsxs)(`div`, {
                className: `mx-foot`,
                children: [
                  U.personal
                    ? (0, q.jsx)(qe, {
                        project: U,
                        surface: `gallery`,
                        className: `mx-interest`,
                        actionClassName: `mx-interest__action`,
                      })
                    : We &&
                      (0, q.jsxs)(`a`, {
                        className: `mx-visit`,
                        href: We,
                        target: `_blank`,
                        rel: `noreferrer`,
                        children: [
                          `Visit `,
                          W[K.frame].media.linkLabel || at(We),
                        ],
                      }),
                  (0, q.jsx)(h, {
                    variant: `index`,
                    className: `mx-chrome__action`,
                    "aria-current": `true`,
                    onClick: () => {
                      (D(!0), w(null));
                    },
                    children: t,
                  }),
                ],
              }),
          ],
        }),
    ],
  });
}
var wt;
function Tt({
  source: e,
  colorVariable: t,
  active: n = !0,
  animate: a = !1,
  warm: l = !1,
}) {
  let [u, d] = (0, k.useState)(n),
    [m, h] = (0, k.useState)(!1),
    g = (0, k.useRef)(null),
    _ = (0, k.useRef)(null),
    v = (0, k.useRef)(n),
    y = (0, k.useRef)(t),
    b = (0, k.useRef)(a),
    ee = (0, k.useRef)(l);
  return (
    (ee.current = l),
    n && ((y.current = t), (b.current = a)),
    (0, k.useEffect)(() => {
      if (!l) {
        v.current || (h(!1), d(!1));
        return;
      }
      let t = [...(e.current?.querySelectorAll(`.project-plate img`) ?? [])]
          .map((e) => e.currentSrc || e.src)
          .filter(Boolean),
        n = f(t),
        r = p(() => d(!0));
      return () => {
        (r(), n());
      };
    }, [l, e]),
    (0, k.useLayoutEffect)(() => {
      let e = g.current,
        t = () => {
          ((v.current = !1), ee.current || (h(!1), d(!1)));
        };
      if (n) {
        if ((d(!0), (v.current = !0), !e)) return;
        if ((_.current?.wake(), !a)) {
          o.set(e, { opacity: 1 });
          return;
        }
        if (!m) {
          o.set(e, { opacity: 0 });
          return;
        }
      } else {
        if (!e) return;
        if (!b.current || !m) {
          (o.set(e, { opacity: 0 }), t());
          return;
        }
      }
      let s = i(c).gallery[n ? `blendEnter` : `blendExit`];
      if (s.duration <= 0) {
        (o.set(e, { opacity: +!!n }), n || t());
        return;
      }
      let l = o.to(e, {
          opacity: +!!n,
          duration: s.duration / 1e3,
          ease: s.ease,
          onComplete: n ? void 0 : t,
        }),
        u = r.subscribe(() => {
          r.get().reducedMotion && l.progress(1);
        });
      return () => {
        (u(), l.kill());
      };
    }, [n, u, m, a]),
    (0, k.useLayoutEffect)(() => {
      let t = g.current,
        n = e.current;
      if (!t || !n) return;
      let r = !1;
      v.current || o.set(t, { opacity: 0 });
      let a = (e) => {
        r ||
          (_.current = e(
            t,
            n,
            () => {
              let e = i(c).gallery;
              return {
                mode: e.blendMode,
                color: getComputedStyle(t).getPropertyValue(y.current).trim(),
                duration:
                  Number(getComputedStyle(t).opacity) > 0
                    ? e.blendEnter.duration
                    : 0,
                running: v.current,
              };
            },
            () => {
              r || h(!0);
            },
          ));
      };
      return (
        wt
          ? a(wt)
          : s(
              async () => {
                let { createGalleryBlend: e } = await import(
                  `./gallery-blend-CvyKfO92.js`
                );
                return { createGalleryBlend: e };
              },
              __vite__mapDeps([0, 1, 2]),
            )
              .then(({ createGalleryBlend: e }) => {
                ((wt = e), a(e));
              })
              .catch(() => {
                r || (t.style.visibility = `hidden`);
              }),
        () => {
          ((r = !0), _.current?.dispose(), (_.current = null));
        }
      );
    }, [e, u]),
    u
      ? (0, q.jsx)(`canvas`, {
          ref: g,
          className: `gallery-blend`,
          "aria-hidden": `true`,
        })
      : null
  );
}
var Et = {
    trigger: `Patch`,
    title: `Sputnik`,
    label: `Sputnik, the patch`,
    intro: `This is Sputnik, my modular synthesiser: 34 modules in four rows, and the instrument I think in. I drew the sound of this page on it the way I would patch it by hand. A cable lights when its voice plays. The knobs are the sound settings and the faders of the mixer are the level of each voice, so go ahead and move them.`,
    hint: `Point at a module to read what it does here.`,
    idle: `Not in this patch.`,
    cables: `Cables`,
    learnHint: `Press a knob or a fader, then move a control.`,
    reset: `Reset`,
    back: `Back`,
    copy: `Copy patch`,
    copied: `Copied`,
    copyFailed: `Not copied`,
    copyTitle: `Sputnik, patched on wrdlss.club`,
    copyCables: `Cables`,
    record: `Record`,
    stop: `Stop`,
    saving: `Saving`,
    saved: `Saved`,
    notSaved: `Not saved`,
    nothingMoved: `Nothing moved`,
    takes: `Patches`,
    takesIntro: `Patches recorded on Sputnik, by anyone who has opened it. Play one and its knobs and faders move as they were moved. Turn one yourself and it is yours again. To record your own, press Record, move the controls, then Stop: it is saved here.`,
    takesLoading: `Reading the patches…`,
    takesFailed: `The patches could not be read. Try again shortly.`,
    takesEmpty: `No patches yet. Record the first one.`,
    play: `Play`,
    loading: `Loading`,
    moves: `moves`,
    plays: [`play`, `plays`],
    likes: [`like`, `likes`],
    like: `Like`,
    liked: `Liked`,
  },
  Dt = { hp: 104, rows: 4 },
  Ot = [57, 50, 58, 68],
  kt = [
    { id: `thererec`, name: `Thererec`, row: 0, x: 0, hp: 6 },
    {
      id: `metropolix`,
      name: `Metropolix`,
      row: 0,
      x: 6,
      hp: 34,
      role: `The sequencer and the clock. Track 1 walks the chords, track 2 plays the bass. Gate is how long track 1 holds each chord on the drone (Short, Full, Tie, Hold), Pulses how many bars a chord lasts under the night music.`,
    },
    {
      id: `piston`,
      name: `Piston Honda MK III`,
      row: 0,
      x: 40,
      hp: 17,
      role: `The bell: the note that rings when a frame is revealed. X, Y and Z move through its wavetable: how metallic it is, how far the strike bends it and how long the strike lasts. Freq sets its octave.`,
    },
    {
      id: `ghost`,
      name: `Ghost`,
      row: 0,
      x: 57,
      hp: 16,
      role: `The filter and the drive on the held chord and the night drone, moved by the LFO. Comp squeezes them; Sidechain ducks them on each kick trigger from IDUM, so they breathe with the beat.`,
    },
    { id: `t43`, name: `T43`, row: 0, x: 73, hp: 4 },
    {
      id: `ensemble`,
      name: `Ensemble Oscillator`,
      row: 0,
      x: 77,
      hp: 16,
      role: `The held chord under everything, and the drone of the night music: Spread and Detune pull its voices apart, Warp folds its wave and Twist crushes it.`,
    },
    { id: `drum2`, name: `Drum2`, row: 0, x: 93, hp: 3 },
    {
      id: `mutant`,
      name: `Mutant Brain`,
      row: 0,
      x: 96,
      hp: 8,
      role: `MIDI in: keys and controls played from outside. Its CV and gate go to the quantiser.`,
    },
    { id: `coral`, name: `Coral`, row: 1, x: 0, hp: 14 },
    {
      id: `twin`,
      name: `Twin Waves MkII`,
      row: 1,
      x: 14,
      hp: 8,
      role: `The bass: one low note for each new chord. Param picks its wave, Coarse its octave, and FM/AM how much a second oscillator bends it.`,
    },
    {
      id: `uoc`,
      name: `uO_C`,
      row: 1,
      x: 22,
      hp: 8,
      role: `The quantiser: it pulls the notes Chaos throws, and the keys played on Mutant Brain, onto the mood and the chord in force.`,
    },
    {
      id: `beehive`,
      name: `Beehive`,
      row: 1,
      x: 30,
      hp: 8,
      role: `The pluck: the note of every cell. Bright opens it, Harm adds a harmonic over the note, and Mrph moves its saws towards a pulse.`,
    },
    {
      id: `monsoon`,
      name: `Monsoon`,
      row: 1,
      x: 38,
      hp: 12,
      role: `Space, on the mixer’s second send. Size sets how long it rings, Texture how bright it is, and FDB how much of it is fed back in, so it builds.`,
    },
    {
      id: `maths`,
      name: `MATHS`,
      row: 1,
      x: 50,
      hp: 20,
      role: `Envelopes and the LFO depth. Channel 1 shapes the pluck and channel 4 the bell: Rise, Fall and Vari (Vari-Response, the curve between). Channel 2 sets the depth of the LFO on its way to the filter. Channel 3 takes the pluck’s envelope to another voice: Out 3 picks which, Ch 3 how much, and below the middle it turns it upside down.`,
    },
    {
      id: `tetrapad`,
      name: `Tetrapad`,
      row: 1,
      x: 70,
      hp: 20,
      role: `The pointer: the cell under it plays its note.`,
    },
    { id: `tete`, name: `Tete`, row: 1, x: 90, hp: 8 },
    { id: `oxi`, name: `OXI Pipe`, row: 1, x: 98, hp: 6 },
    {
      id: `fire`,
      name: `FIRE`,
      row: 2,
      x: 1,
      hp: 28,
      role: `The drums: a kick and a hat, each from an output of its own. Its knobs tune them, set how long they ring and drive the kick. They play under the night music.`,
    },
    {
      id: `stolper`,
      name: `Stolperbeats`,
      row: 2,
      x: 29,
      hp: 26,
      role: `The drum sequencer. It takes the clock from Chaos and plays a beat for the kick and one for the hat under the night music. Stumble sets every second step late. It also clicks the metronome.`,
    },
    { id: `stolperx`, name: `Stolperbeats expander`, row: 2, x: 55, hp: 3 },
    {
      id: `idum`,
      name: `IDUM`,
      row: 2,
      x: 58,
      hp: 10,
      role: `Chance on the drums: each trigger from Stolperbeats gets through to FIRE as often as the knob allows.`,
    },
    { id: `divskip`, name: `Divskip`, row: 2, x: 68, hp: 8 },
    { id: `picodsp`, name: `Pico DSP`, row: 2, x: 76, hp: 3 },
    { id: `grainity`, name: `Grainity`, row: 2, x: 79, hp: 10 },
    { id: `picovoice`, name: `Pico Voice`, row: 2, x: 89, hp: 3 },
    { id: `metafx`, name: `META-FX`, row: 2, x: 92, hp: 6 },
    {
      id: `golden`,
      name: `Golden Master`,
      row: 2,
      x: 98,
      hp: 6,
      role: `The end of the chain: the Low, Mid and High bands of the whole mix. Its volume is Volume in the sound settings.`,
    },
    {
      id: `ochd`,
      name: `ochd`,
      row: 3,
      x: 0,
      hp: 4,
      role: `Eight LFOs that run free, fastest to slowest, not in time with the clock. Rate sets how fast the one patched here moves; while this view is open it moves the filter on the held chord.`,
    },
    {
      id: `ochdx`,
      name: `ochd expander`,
      row: 3,
      x: 4,
      hp: 4,
      role: `The LFO, reshaped: Out picks the output it is taken from, ochd’s own triangle, rectified, as triggers or as stepped random.`,
    },
    {
      id: `chaos`,
      name: `Chaos`,
      row: 3,
      x: 8,
      hp: 12,
      role: `Chance, in time with the clock: it throws the notes of the pluck and the bell, and the arpeggio the pluck plays under the night music: its order, its step and the chance of each note.`,
    },
    {
      id: `xcelon`,
      name: `Xcelon`,
      row: 3,
      x: 20,
      hp: 48,
      role: `The mixer. Each voice has a channel and a fader of its own; two sends feed the echo and the space.`,
    },
    {
      id: `sealegs`,
      name: `Sealegs`,
      row: 3,
      x: 68,
      hp: 20,
      role: `Echo, on the mixer’s first send. Time is the left repeat, clocked (the right falls half again later), FB how many repeats, Color how dark or bright they are, and Model its character: Tape wavers and saturates, BBD darkens, Digi stays clean.`,
    },
    {
      id: `io`,
      name: `IO`,
      row: 3,
      x: 88,
      hp: 8,
      role: `A breakout of the jacks of the case: the master passes through it on its way to TRS.`,
    },
    {
      id: `trs`,
      name: `TRS`,
      row: 3,
      x: 96,
      hp: 8,
      role: `The way out: balanced line outputs to your speakers. Delay corrects for how late they sound.`,
    },
  ],
  At = [`pluck`, `bell`, `bass`, `swell`, `hiss`, `thump`],
  jt = [
    {
      from: `metropolix`,
      to: `chaos`,
      carries: `clock`,
      signal: { voices: [`pluck`, `bell`] },
    },
    {
      from: `chaos`,
      to: `stolper`,
      carries: `clock`,
      signal: { voices: [`thump`, `hiss`] },
    },
    {
      from: `metropolix`,
      to: `ensemble`,
      carries: `track 1 pitch, the root`,
      signal: { voices: [`swell`] },
    },
    {
      from: `metropolix`,
      to: `twin`,
      carries: `track 2 pitch`,
      signal: { voices: [`bass`] },
    },
    {
      from: `metropolix`,
      to: `xcelon`,
      carries: `track 2 gate, to the level of channel 4`,
      signal: { voices: [`bass`] },
    },
    {
      from: `metropolix`,
      to: `uoc`,
      carries: `the chord in force`,
      signal: { voices: [`bass`] },
    },
    {
      from: `chaos`,
      to: `uoc`,
      carries: `pluck, unquantised`,
      signal: { voices: [`pluck`] },
    },
    {
      from: `uoc`,
      to: `beehive`,
      carries: `pitch`,
      signal: { voices: [`pluck`] },
    },
    {
      from: `chaos`,
      to: `maths`,
      carries: `gate`,
      signal: { voices: [`pluck`] },
    },
    {
      from: `maths`,
      to: `beehive`,
      carries: `envelope`,
      signal: { voices: [`pluck`] },
    },
    {
      from: `tetrapad`,
      to: `beehive`,
      carries: `touch`,
      signal: { source: `pointer` },
    },
    {
      from: `chaos`,
      to: `uoc`,
      carries: `bell, unquantised`,
      signal: { voices: [`bell`] },
    },
    {
      from: `uoc`,
      to: `piston`,
      carries: `pitch`,
      signal: { voices: [`bell`] },
    },
    {
      from: `chaos`,
      to: `maths`,
      carries: `gate`,
      signal: { voices: [`bell`] },
    },
    {
      from: `maths`,
      to: `xcelon`,
      carries: `envelope, to the level of channel 3`,
      signal: { voices: [`bell`] },
    },
    {
      from: `mutant`,
      to: `uoc`,
      carries: `CV A and gate 1: the keys played from outside`,
      signal: { source: `midi` },
    },
    {
      from: `stolper`,
      to: `idum`,
      carries: `kick trigger`,
      signal: { voices: [`thump`] },
    },
    {
      from: `stolper`,
      to: `idum`,
      carries: `hat trigger`,
      signal: { voices: [`hiss`] },
    },
    {
      from: `idum`,
      to: `fire`,
      carries: `kick trigger, by chance`,
      signal: { voices: [`thump`] },
    },
    {
      from: `idum`,
      to: `fire`,
      carries: `hat trigger, by chance`,
      signal: { voices: [`hiss`] },
    },
    { from: `ochd`, to: `maths`, carries: `LFO`, signal: { lfo: !0 } },
    { from: `maths`, to: `ghost`, carries: `cutoff`, signal: { lfo: !0 } },
    {
      from: `ensemble`,
      to: `ghost`,
      carries: `audio`,
      signal: { voices: [`swell`] },
    },
    {
      from: `ghost`,
      to: `xcelon`,
      carries: `audio, channel 1`,
      signal: { voices: [`swell`] },
    },
    {
      from: `beehive`,
      to: `xcelon`,
      carries: `audio, channel 2`,
      signal: { voices: [`pluck`] },
    },
    {
      from: `piston`,
      to: `xcelon`,
      carries: `audio, channel 3`,
      signal: { voices: [`bell`] },
    },
    {
      from: `twin`,
      to: `xcelon`,
      carries: `audio, channel 4`,
      signal: { voices: [`bass`] },
    },
    {
      from: `fire`,
      to: `xcelon`,
      carries: `kick, channel 5`,
      signal: { voices: [`thump`] },
    },
    {
      from: `fire`,
      to: `xcelon`,
      carries: `hat, channel 6`,
      signal: { voices: [`hiss`] },
    },
    {
      from: `xcelon`,
      to: `sealegs`,
      carries: `send 1`,
      signal: { send: `echo` },
    },
    {
      from: `sealegs`,
      to: `xcelon`,
      carries: `return 1`,
      signal: { send: `echo` },
    },
    {
      from: `xcelon`,
      to: `monsoon`,
      carries: `send 2`,
      signal: { send: `space` },
    },
    {
      from: `monsoon`,
      to: `xcelon`,
      carries: `return 2`,
      signal: { send: `space` },
    },
    { from: `xcelon`, to: `golden`, carries: `mix`, signal: { voices: At } },
    { from: `golden`, to: `io`, carries: `master`, signal: { voices: At } },
    {
      from: `io`,
      to: `trs`,
      carries: `balanced line out, to your speakers`,
      signal: { voices: At },
    },
  ],
  Mt = {
    from: `idum`,
    to: `ghost`,
    carries: `kick trigger, to trig in: the sidechain`,
    signal: { voices: [`thump`] },
  },
  Nt = {
    ghost: {
      from: `maths`,
      to: `ghost`,
      carries: `channel 3, the pluck’s envelope, to the cutoff`,
      signal: { voices: [`pluck`] },
    },
    twin: {
      from: `maths`,
      to: `twin`,
      carries: `channel 3, the pluck’s envelope, to FM/AM`,
      signal: { voices: [`pluck`] },
    },
    beehive: {
      from: `maths`,
      to: `beehive`,
      carries: `channel 3, the pluck’s envelope, to Morph`,
      signal: { voices: [`pluck`] },
    },
    ensemble: {
      from: `maths`,
      to: `ensemble`,
      carries: `channel 3, the pluck’s envelope, to Twist`,
      signal: { voices: [`pluck`] },
    },
  },
  Pt = [
    { module: `metropolix`, key: `bpm`, name: `Tempo` },
    { module: `metropolix`, key: `gateType`, name: `Gate` },
    { module: `metropolix`, key: `pulseCount`, name: `Pulses` },
    { module: `piston`, key: `bellX`, name: `X` },
    { module: `piston`, key: `bellY`, name: `Y` },
    { module: `piston`, key: `bellZ`, name: `Z` },
    { module: `piston`, key: `bellOctave`, name: `Freq` },
    { module: `ensemble`, key: `spread`, name: `Spread` },
    { module: `ensemble`, key: `detune`, name: `Detune` },
    { module: `ensemble`, key: `warp`, name: `Warp` },
    { module: `ensemble`, key: `twist`, name: `Twist` },
    { module: `twin`, key: `bassAlgo`, name: `Param` },
    { module: `twin`, key: `bassCoarse`, name: `Coarse` },
    { module: `twin`, key: `bassFm`, name: `FM/AM` },
    { module: `uoc`, key: `mood`, name: `Mood` },
    { module: `chaos`, key: `density`, name: `Notes` },
    { module: `chaos`, key: `arp`, name: `Arp` },
    { module: `chaos`, key: `arpRate`, name: `Step` },
    { module: `chaos`, key: `arpChance`, name: `Chance` },
    { module: `fire`, key: `kickTune`, name: `Kick tune` },
    { module: `fire`, key: `kickDecay`, name: `Kick decay` },
    { module: `fire`, key: `kickDrive`, name: `Kick drive` },
    { module: `fire`, key: `hatTune`, name: `Hat tune` },
    { module: `fire`, key: `hatDecay`, name: `Hat decay` },
    { module: `stolper`, key: `kickPattern`, name: `Kick beat` },
    { module: `stolper`, key: `hatPattern`, name: `Hat beat` },
    { module: `stolper`, key: `stumble`, name: `Stumble` },
    { module: `stolper`, key: `metronome`, name: `Metronome` },
    { module: `idum`, key: `drumChance`, name: `Chance` },
    { module: `beehive`, key: `bright`, name: `Bright` },
    { module: `beehive`, key: `harm`, name: `Harm` },
    { module: `beehive`, key: `morph`, name: `Mrph` },
    { module: `maths`, key: `pluckRise`, name: `Rise 1` },
    { module: `maths`, key: `decay`, name: `Fall 1` },
    { module: `maths`, key: `pluckCurve`, name: `Vari 1` },
    { module: `maths`, key: `lfoDepth`, name: `Ch 2` },
    { module: `maths`, key: `mathsAmount`, name: `Ch 3` },
    { module: `maths`, key: `mathsTo`, name: `Out 3` },
    { module: `maths`, key: `bellRise`, name: `Rise 4` },
    { module: `maths`, key: `bellFall`, name: `Fall 4` },
    { module: `maths`, key: `bellCurve`, name: `Vari 4` },
    { module: `ghost`, key: `cutoff`, name: `Cutoff` },
    { module: `ghost`, key: `resonance`, name: `Reso` },
    { module: `ghost`, key: `drive`, name: `Drive` },
    { module: `ghost`, key: `compress`, name: `Comp` },
    { module: `ghost`, key: `sidechain`, name: `Sidechain` },
    { module: `ochd`, key: `lfoRate`, name: `Rate` },
    { module: `ochdx`, key: `lfoShape`, name: `Out` },
    { module: `xcelon`, key: `drone`, name: `Drone`, as: `fader` },
    { module: `xcelon`, key: `pluck`, name: `Pluck`, as: `fader` },
    { module: `xcelon`, key: `bell`, name: `Bell`, as: `fader` },
    { module: `xcelon`, key: `bass`, name: `Bass`, as: `fader` },
    { module: `xcelon`, key: `thump`, name: `Kick`, as: `fader` },
    { module: `xcelon`, key: `hiss`, name: `Hat`, as: `fader` },
    { module: `sealegs`, key: `echo`, name: `Echo` },
    { module: `sealegs`, key: `echoTime`, name: `Time` },
    { module: `sealegs`, key: `echoFeedback`, name: `FB` },
    { module: `sealegs`, key: `echoColor`, name: `Color` },
    { module: `sealegs`, key: `echoModel`, name: `Model` },
    { module: `monsoon`, key: `space`, name: `Space` },
    { module: `monsoon`, key: `spaceSize`, name: `Size` },
    { module: `monsoon`, key: `spaceTexture`, name: `Texture` },
    { module: `monsoon`, key: `spaceFeedback`, name: `FDB` },
    { module: `golden`, key: `eqLow`, name: `Low` },
    { module: `golden`, key: `eqMid`, name: `Mid` },
    { module: `golden`, key: `eqHigh`, name: `High` },
    { module: `trs`, key: `offset`, name: `Delay` },
  ],
  Ft = 24,
  It = 700,
  Lt = {
    written: `Written`,
    up: `Up`,
    down: `Down`,
    updown: `Up-down`,
    random: `Random`,
  };
function Rt() {
  return (0, k.useSyncExternalStore)(v.subscribe, v.get, v.server);
}
function zt() {
  let e = Rt(),
    t = (0, k.useRef)(null);
  return (
    (0, k.useEffect)(() => {
      if (!e.on) return;
      let n = window.matchMedia(`(prefers-reduced-motion: reduce)`),
        r = new Set(),
        i = ie((e) => {
          if (e.kind === `tick` || n.matches) return;
          let i = window.setTimeout(() => {
            (r.delete(i),
              t.current?.animate(
                [{ transform: `scale(1.6)` }, { transform: `scale(1)` }],
                { duration: 320, easing: `cubic-bezier(.2, .7, .2, 1)` },
              ));
          }, e.delay + v.get().lag);
          r.add(i);
        });
      return () => {
        (i(), r.forEach((e) => window.clearTimeout(e)));
      };
    }, [e.on]),
    (0, q.jsx)(`i`, {
      ref: t,
      className: `sound-toggle__lamp`,
      "data-on": e.on || void 0,
      "aria-hidden": `true`,
    })
  );
}
function Bt({ words: e, text: t }) {
  return (0, q.jsxs)(`span`, {
    className: `sound-slot`,
    children: [
      e.map((e) =>
        (0, q.jsx)(
          `span`,
          { className: `sound-slot__size`, "aria-hidden": `true`, children: e },
          e,
        ),
      ),
      (0, q.jsx)(Be, { text: t }),
    ],
  });
}
function Vt({
  open: e,
  closeLabel: t,
  patchLabel: n,
  backLabel: r,
  patchOpen: i = !1,
  onToggle: a,
  onPatch: o,
  controls: s = `sound-settings`,
}) {
  let c = Rt(),
    l = [n, r].filter((e) => !!e);
  return (0, q.jsxs)(q.Fragment, {
    children: [
      n &&
        o &&
        (0, q.jsx)(`span`, {
          className: `sound-reset sound-reset--patch`,
          "data-open": c.on,
          inert: !c.on,
          children: (0, q.jsx)(`span`, {
            className: `sound-reset__fold`,
            children: (0, q.jsx)(h, {
              variant: `index`,
              className: `mx-chrome__action`,
              onClick: o,
              children: (0, q.jsx)(Bt, { words: l, text: i && r ? r : n }),
            }),
          }),
        }),
      (0, q.jsxs)(h, {
        variant: `index`,
        className: `mx-chrome__action sound-toggle`,
        "aria-expanded": e,
        "aria-controls": s,
        onClick: a,
        children: [
          (0, q.jsxs)(`span`, {
            className: `sound-toggle__text`,
            children: [
              (0, q.jsxs)(`span`, {
                className: `sound-toggle__label`,
                children: [
                  (0, q.jsx)(`span`, {
                    className: `sound-toggle__size`,
                    "aria-hidden": `true`,
                    children: `Sound`,
                  }),
                  (0, q.jsx)(`span`, {
                    className: `sound-toggle__size`,
                    "aria-hidden": `true`,
                    children: t,
                  }),
                  (0, q.jsx)(Be, { text: e ? t : `Sound` }),
                ],
              }),
              (0, q.jsx)(zt, {}),
            ],
          }),
          (0, q.jsx)(`span`, {
            className: `sr-only`,
            children: c.on ? `, sound on` : `, sound off`,
          }),
        ],
      }),
    ],
  });
}
function Ht() {
  return (0, k.useSyncExternalStore)(je.subscribe, je.get, je.server);
}
var Ut = (e, t = e) => ({ "--i": e, "--j": t });
function Wt({ name: e, target: t }) {
  let n = Ht();
  return !t || n.state !== `on`
    ? (0, q.jsx)(`span`, { className: `sound-list__name`, children: e })
    : (0, q.jsx)(h, {
        variant: `index`,
        className: `mx-chrome__action sound-word sound-list__name sound-list__name--key`,
        "data-word": e,
        disabled: !n.learn,
        "aria-pressed": n.learn ? n.armed === t : void 0,
        "aria-label": n.learn ? `${e}, learn a MIDI control` : void 0,
        onClick: () => Ie(t),
        children: e,
      });
}
function Gt({ target: e, children: t }) {
  let n = Ht();
  if (!e) return (0, q.jsx)(q.Fragment, { children: t });
  let r = n.learn,
    i = n.map[e];
  return (0, q.jsxs)(`span`, {
    className: `sound-list__side`,
    "data-learn": r,
    children: [
      (0, q.jsx)(`span`, {
        className: `sound-list__controls`,
        inert: r,
        children: t,
      }),
      n.state === `on` &&
        (0, q.jsx)(`output`, {
          className: `sound-list__bound`,
          "aria-hidden": !r,
          children: n.armed === e ? `listening` : i ? ze(i) : `none`,
        }),
    ],
  });
}
function Z({ name: e, index: t, within: n, target: r, wrap: i, children: a }) {
  return (0, q.jsxs)(`div`, {
    className: `sound-list__line${i ? ` sound-list__line--wrap` : ``}`,
    style: Ut(t, n),
    children: [
      (0, q.jsx)(Wt, { name: e, target: r }),
      (0, q.jsx)(Gt, { target: r, children: a }),
    ],
  });
}
function Kt({ shown: e, children: t }) {
  return (0, q.jsx)(`div`, {
    className: `sound-list__more`,
    "data-shown": e,
    inert: !e,
    children: (0, q.jsx)(`div`, {
      className: `sound-list__more-fold`,
      children: t,
    }),
  });
}
function Q({ lit: e, onPress: t, children: n }) {
  return (0, q.jsx)(h, {
    variant: `index`,
    className: `mx-chrome__action sound-word`,
    "data-word": n,
    "aria-pressed": e,
    onClick: t,
    children: n,
  });
}
function qt({
  name: e,
  index: t,
  target: n,
  value: r,
  shown: i,
  min: a,
  max: o,
  step: s,
  onSet: c,
  children: l,
}) {
  let u = (0, k.useRef)(null),
    d = (0, k.useRef)({ value: r, onSet: c });
  return (
    (d.current = { value: r, onSet: c }),
    (0, k.useEffect)(() => {
      let e = u.current;
      if (!e) return;
      let t = 0,
        n = (e) => {
          (e.preventDefault(),
            (t +=
              Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? -e.deltaY : e.deltaX));
          let n = Math.trunc(t / Ft);
          if (!n) return;
          t -= n * Ft;
          let r = Math.max(a, Math.min(o, d.current.value + n * s));
          r !== d.current.value && d.current.onSet(r);
        };
      return (
        e.addEventListener(`wheel`, n, { passive: !1 }),
        () => e.removeEventListener(`wheel`, n)
      );
    }, [a, o, s]),
    (0, q.jsxs)(`div`, {
      ref: u,
      className: `sound-list__line`,
      style: Ut(t),
      children: [
        (0, q.jsx)(Wt, { name: e, target: n }),
        (0, q.jsxs)(Gt, {
          target: n,
          children: [
            (0, q.jsx)(`span`, {
              className: `sound-list__track`,
              style: { "--reach": (r - a) / (o - a) },
              children: (0, q.jsx)(`input`, {
                className: `sound-list__input`,
                type: `range`,
                "aria-label": e,
                "aria-valuetext": i,
                min: a,
                max: o,
                step: s,
                value: r,
                onChange: (e) => c(Number(e.target.value)),
              }),
            }),
            (0, q.jsx)(`output`, {
              className: `sound-list__value`,
              children: i,
            }),
            l,
          ],
        }),
      ],
    })
  );
}
function Jt({ open: e, id: t = `sound-settings`, inPatch: n = !1 }) {
  let r = Rt(),
    i = Ht();
  ((0, k.useEffect)(() => {
    n || g();
  }, [n]),
    (0, k.useEffect)(() => {
      n || W();
    }, [n]));
  let [a, o] = (0, k.useState)(e);
  (0, k.useEffect)(() => {
    e || o(!1);
  }, [e]);
  let [s, c] = (0, k.useState)(!1);
  (0, k.useEffect)(() => {
    if (!e) {
      c(!1);
      return;
    }
    let t = window.setTimeout(() => c(!0), It);
    return () => window.clearTimeout(t);
  }, [e]);
  let l = i.state === `on`,
    d = 3 + (l ? 3 : 0);
  return (0, q.jsx)(`section`, {
    id: t,
    className: `sound-list${n ? ` sound-list--patch` : ``}`,
    "aria-label": `Sound settings`,
    "data-open": e,
    "data-settled": s,
    "data-still": a || void 0,
    "data-on": r.on,
    inert: !e,
    children: (0, q.jsx)(`div`, {
      className: `sound-list__fold`,
      children: (0, q.jsxs)(`div`, {
        className: `sound-list__lines`,
        children: [
          (0, q.jsxs)(Z, {
            index: 0,
            name: `Sound`,
            target: `sound`,
            children: [
              (0, q.jsx)(Q, {
                lit: !r.on,
                onPress: () => {
                  (S(!1), u(`sound`, { on: !1, from: `menu` }));
                },
                children: `Off`,
              }),
              (0, q.jsx)(Q, {
                lit: r.on,
                onPress: () => {
                  (S(!0), u(`sound`, { on: !0, from: `menu` }));
                },
                children: `On`,
              }),
            ],
          }),
          (0, q.jsx)(qt, {
            index: 1,
            name: `Volume`,
            target: `volume`,
            value: r.volume,
            shown: String(r.volume),
            ...te.volume,
            onSet: (e) => _({ volume: e }),
          }),
          i.supported &&
            (0, q.jsxs)(q.Fragment, {
              children: [
                (0, q.jsxs)(Z, {
                  index: 2,
                  name: `MIDI`,
                  children: [
                    i.state === `blocked` &&
                      (0, q.jsx)(`span`, {
                        className: `sound-list__remark`,
                        children: `Not allowed`,
                      }),
                    (0, q.jsx)(Q, {
                      lit: i.state !== `on`,
                      onPress: () => void U(!1),
                      children: `Off`,
                    }),
                    (0, q.jsx)(Q, {
                      lit: i.state === `on`,
                      onPress: () => void U(!0),
                      children: `On`,
                    }),
                  ],
                }),
                (0, q.jsxs)(Kt, {
                  shown: l,
                  children: [
                    (0, q.jsx)(Z, {
                      index: 3,
                      within: 0,
                      name: `MIDI in`,
                      children: (0, q.jsx)(`span`, {
                        className: `sound-list__remark`,
                        children: i.inputs.length
                          ? i.inputs.join(`, `)
                          : `No device`,
                      }),
                    }),
                    (0, q.jsxs)(Z, {
                      index: 4,
                      within: 1,
                      name: `MIDI out`,
                      wrap: !0,
                      children: [
                        (0, q.jsx)(Q, {
                          lit: !i.out,
                          onPress: () => G(null),
                          children: `None`,
                        }),
                        i.outputs.map((e) =>
                          (0, q.jsx)(
                            Q,
                            {
                              lit: i.out === e.id,
                              onPress: () => G(e.id),
                              children: e.name,
                            },
                            e.id,
                          ),
                        ),
                      ],
                    }),
                    (0, q.jsxs)(Z, {
                      index: 5,
                      within: 2,
                      name: `MIDI learn`,
                      children: [
                        (0, q.jsx)(Q, {
                          lit: !i.learn,
                          onPress: () => K(!1),
                          children: `Off`,
                        }),
                        (0, q.jsx)(Q, {
                          lit: i.learn,
                          onPress: () => K(!0),
                          children: `On`,
                        }),
                      ],
                    }),
                    (0, q.jsxs)(Kt, {
                      shown: i.learn,
                      children: [
                        n &&
                          (0, q.jsx)(`p`, {
                            className: `sound-list__line sound-list__hint`,
                            style: Ut(d, 0),
                            children: Et.learnHint,
                          }),
                        (0, q.jsx)(Z, {
                          index: d + 1,
                          within: 1,
                          name: `Next`,
                          target: `next`,
                        }),
                        (0, q.jsx)(Z, {
                          index: d + 2,
                          within: 2,
                          name: `Previous`,
                          target: `previous`,
                        }),
                        (0, q.jsx)(Z, {
                          index: d + 3,
                          within: 3,
                          name: ``,
                          children: (0, q.jsx)(Q, {
                            onPress: Le,
                            children: `Forget all`,
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
        ],
      }),
    }),
  });
}
var Yt = 1,
  $ = { swell: 0, peak: 0.05, at: -1 / 0 },
  Xt = 250;
function Zt({ shown: e }) {
  let t = Rt(),
    n = (0, k.useRef)(null),
    r = performance.now() - $.at < Xt,
    i = (0, k.useRef)(r ? $.swell : 0),
    o = (0, k.useRef)(r ? $.peak : 0.05),
    s = e && t.on,
    c = a().phase !== `idle`;
  return (
    (0, k.useEffect)(() => {
      let e = n.current,
        t = e?.getContext(`2d`);
      if (!e || !t || (!s && i.current <= 0)) return;
      let r = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
      s &&
        performance.now() - $.at < Xt &&
        ((i.current = Math.max(i.current, $.swell)),
        (o.current = $.peak),
        (e.style.transition = `none`),
        (e.dataset.shown = `true`),
        e.offsetWidth,
        (e.style.transition = ``));
      let a = new Float32Array(1024),
        c = 0,
        l = () => {
          let n = +!!s;
          i.current = r ? n : i.current + (n - i.current) * 0.08;
          let u = !s && i.current < 0.01;
          (u ? (i.current = 0) : (c = requestAnimationFrame(l)),
            (e.dataset.shown = String(!u)));
          let d = Math.min(2, devicePixelRatio),
            f = Math.round(e.clientWidth * d),
            p = Math.round(e.clientHeight * d);
          if (!f || !p) return;
          ((e.width !== f || e.height !== p) && ((e.width = f), (e.height = p)),
            t.clearRect(0, 0, f, p),
            (t.strokeStyle = getComputedStyle(e).color));
          let m = Yt * d;
          ((t.lineWidth = m),
            (t.lineCap = `round`),
            (t.lineJoin = `round`),
            t.beginPath(),
            (v.get().on && re(a)) || a.fill(0));
          let h = 0;
          for (let e of a) h = Math.max(h, Math.abs(e));
          ((o.current = Math.max(
            0.02,
            h > o.current ? h : o.current + (h - o.current) * 0.02,
          )),
            s &&
              (($.swell = i.current),
              ($.peak = o.current),
              ($.at = performance.now())));
          let g = (p / 2 - m) / o.current,
            _ = a.length / 2,
            y = 0;
          for (let e = 1; e < _; e++)
            if (a[e - 1] < 0 && a[e] >= 0) {
              y = e;
              break;
            }
          for (let e = 0; e <= f; e += d) {
            let n = y + (e / f) * (_ - 1),
              r = Math.floor(n),
              o = a[r] + (a[Math.min(r + 1, a.length - 1)] - a[r]) * (n - r),
              s = Math.max(m, Math.min(p - m, p / 2 + o * g * i.current));
            e ? t.lineTo(e, s) : t.moveTo(e, s);
          }
          t.stroke();
        };
      return (l(), () => cancelAnimationFrame(c));
    }, [s]),
    (0, q.jsx)(`canvas`, {
      ref: n,
      className: `backdrop-scope`,
      "data-shown": `false`,
      "data-moving": c || void 0,
      "aria-hidden": `true`,
    })
  );
}
export {
  Ct as _,
  Lt as a,
  Ie as b,
  Nt as c,
  Ot as d,
  Pt as f,
  Tt as g,
  Mt as h,
  Vt as i,
  jt as l,
  Dt as m,
  Bt as n,
  Ht as o,
  kt as p,
  Jt as r,
  Rt as s,
  Zt as t,
  Et as u,
  qe as v,
  ze as x,
  Be as y,
};
