// Puritana.co 核心動態邏輯抽離（僅供閱讀與 Mode B 移植參考，實際執行檔位於 public/assets/index-ecI2Q3pT.js）
var Am = { clip: `_clip_pk3lu_1`, inner: `_inner_pk3lu_7` },
  jm = [0.64, 0, 0.78, 0],
  Mm = [0.22, 1, 0.36, 1],
  Nm = 0.2,
  Pm = Nm * 3;
function Fm(e) {
  return (
    !e.startsWith(`http`) && !e.startsWith(`tel:`) && !e.startsWith(`mailto:`)
  );
}
function Im({ href: e, children: t, className: n, target: r, rel: i }) {
  let a = Gf(),
    { pathname: o } = Hf(),
    s = (0, b.useRef)(null),
    c = (0, b.useRef)(null),
    l = (0, b.useRef)(0),
    u = Fm(e),
    d = u && (o === e || o.startsWith(e + `/`)),
    f = u
      ? (t) => {
          (t.preventDefault(), a(e));
        }
      : void 0,
    p = (0, b.useCallback)(async () => {
      if (d || !window.matchMedia(`(hover: hover) and (pointer: fine)`).matches)
        return;
      let e = s.current;
      if (!e) return;
      c.current &&= (c.current.cancel(), null);
      let t = ++l.current;
      (Z(e, { y: `0%` }, { duration: 0 }),
        (c.current = Z(e, { y: `110%` }, { ease: jm, duration: Nm })),
        await c.current,
        !(l.current !== t || !s.current) &&
          (c.current = Z(
            e,
            { y: [`-110%`, `0%`] },
            { ease: Mm, duration: Pm },
          )));
    }, [d]);
  return (
    (0, b.useEffect)(
      () => () => {
        c.current?.cancel();
      },
      [],
    ),
    (0, O.jsx)(`a`, {
      href: e,
      onClick: f,
      onMouseEnter: p,
      className: n,
      target: r,
      rel: i,
      "data-active": d ? `` : void 0,
      children: (0, O.jsx)(`span`, {
        className: Am.clip,
        children: (0, O.jsx)(`span`, {
          ref: s,
          className: Am.inner,
          children: t,
        }),
      }),
    })
  );
}
var Lm = `/assets/logo-B-m3mdYJ.svg`,
  Rm = {
    header: `_header_mxs8o_1`,
    logo: `_logo_mxs8o_38`,
    nav: `_nav_mxs8o_49`,
    navItem: `_navItem_mxs8o_55`,
  };
function zm({ href: e, onNavigate: t, children: n, className: r }) {
  function i(n) {
    (n.preventDefault(), t(e));
  }
  return (0, O.jsx)(`a`, { href: e, onClick: i, className: r, children: n });
}
function Bm() {
  let { pathname: e } = Hf();
  return e === `/`
    ? { state: `home` }
    : e.startsWith(`/projetos/`)
      ? { state: `project` }
      : { state: `expanded` };
}
var Vm = {
  home: { top: `50%`, left: `50%`, x: `-50%`, y: `-50%` },
  expanded: {
    top: `var(--body-padding)`,
    left: `var(--body-padding)`,
    x: 0,
    y: 0,
  },
  project: {
    top: `var(--body-padding)`,
    left: `var(--body-padding)`,
    x: 0,
    y: 0,
  },
};
function Hm({ logoImgRef: e, hidden: t }) {
  let n = Gf(),
    { state: r } = Bm(),
    i = Yu(),
    a = (e) => n(e);
  return (0, O.jsxs)(qu.header, {
    className: Rm.header,
    initial: !1,
    "data-state": r,
    animate: { ...Vm[r], opacity: +!t },
    transition: i
      ? { duration: 0 }
      : {
          type: `spring`,
          duration: 0.5,
          bounce: 0.1,
          opacity: { type: `tween`, duration: 0.2, ease: `easeOut` },
        },
    children: [
      (0, O.jsx)(zm, {
        href: `/`,
        onNavigate: a,
        className: Rm.logo,
        children: (0, O.jsx)(`img`, { ref: e, src: Lm, alt: `Puritana Logo` }),
      }),
      (0, O.jsxs)(`nav`, {
        className: Rm.nav,
        children: [
          (0, O.jsx)(Im, {
            href: `/projetos`,
            className: Rm.navItem,
            children: `(1) Project Index`,
          }),
          (0, O.jsx)(Im, {
            href: `/sobre`,
            className: Rm.navItem,
            children: `(2) The Studio`,
          }),
          (0, O.jsx)(Im, {
            href: `/contato`,
            className: Rm.navItem,
            children: `(3) Contact`,
          }),
        ],
      }),
    ],
  });
}
var Um = `data:image/svg+xml,%3csvg%20width='343'%20height='347'%20viewBox='0%200%20343%20347'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M197.243%200H0V108.92H197.243V0Z'%20fill='black'/%3e%3cpath%20d='M197.243%20144.614H0V246.239H197.243V144.614Z'%20fill='black'/%3e%3cpath%20d='M197.243%20281.927H0V346.496H197.243V281.927Z'%20fill='black'/%3e%3cpath%20d='M232.93%20246.208C234.181%20246.251%20235.408%20246.397%20236.666%20246.397C294.056%20246.397%20340.69%20201.143%20342.674%20144.614H232.93V246.214V246.208Z'%20fill='black'/%3e%3cpath%20d='M232.93%200.201456C234.181%200.152618%20235.408%200%20236.666%200C294.056%200%20340.69%2048.4285%20342.674%20108.92H232.93V0.195355V0.201456Z'%20fill='black'/%3e%3c/svg%3e`,
  Wm = {
    overlay: `_overlay_1arsi_1`,
    clipContainer: `_clipContainer_1arsi_9`,
    pMark: `_pMark_1arsi_14`,
  },
  Gm = 18.84 / 152,
  Km = 347 / 343,
  qm = [0.22, 1, 0.36, 1],
  Jm = 0.5,
  Ym = 0.6,
  Xm = 300,
  Zm = 0.55,
  Qm = [0.64, 0, 0.78, 0],
  $m = Zm * 3,
  eh = 1.1,
  th = 0.8,
  nh = 0.6,
  rh = 0.4;
function ih({
  imagesLoaded: e,
  logoImgRef: t,
  onPMarkLanded: n,
  onExitComplete: r,
}) {
  let i = (0, b.useRef)(null),
    a = (0, b.useRef)(null),
    o = (0, b.useRef)(null),
    [s] = (0, b.useState)(() => {
      let e = Math.min(Math.max(200, window.innerWidth * 0.25), 343),
        t = Math.round(e * Km);
      return {
        left: Math.round((window.innerWidth - e) / 2),
        top: Math.round((window.innerHeight - t) / 2),
        width: Math.round(e),
        height: t,
      };
    }),
    c = (0, b.useRef)(e);
  return (
    (0, b.useEffect)(() => {
      c.current = e;
    }, [e]),
    (0, b.useEffect)(() => {
      let e = a.current,
        s = o.current,
        l = i.current,
        u = t.current;
      if (!e || !s || !l || !u) return;
      let d = !1,
        f = 0,
        p = (e) => new Promise((t) => setTimeout(t, e)),
        m = async () => {
          ((e.style.overflow = `visible`),
            await Z(s, { scale: eh }, { ease: qm, duration: th }));
          let t = u.getBoundingClientRect();
          (Z(s, { scale: 1 }, { ease: qm, duration: nh }),
            Z(
              e,
              {
                left: t.left,
                top: t.top,
                width: t.width * Gm,
                height: t.height,
              },
              { ease: qm, duration: nh },
            ).then(() => {
              (n(), Z(l, { opacity: 0 }, { ease: qm, duration: rh }).then(r));
            }));
        },
        h = async () => {
          let t = e.getBoundingClientRect().height;
          for (; !d;) {
            if (f >= 1 && c.current) {
              m();
              break;
            }
            if ((await p(Xm), d)) break;
            if (f >= 1 && c.current) {
              m();
              break;
            }
            if (
              (await Z(
                s,
                { y: t, opacity: [1, 0] },
                { ease: Qm, duration: Zm },
              ),
              d)
            )
              break;
            (await Z(
              s,
              { y: [-t, 0], opacity: [0.5, 1] },
              { ease: qm, duration: $m },
            ),
              f++);
          }
        },
        g = Z(
          s,
          { scale: [Jm, 1], opacity: [0, 1] },
          { ease: qm, duration: Ym },
        ),
        _ = setTimeout(h, Ym * 1e3);
      return () => {
        ((d = !0), clearTimeout(_), g.cancel());
      };
    }, []),
    (0, O.jsx)(`div`, {
      ref: i,
      className: Wm.overlay,
      children: (0, O.jsx)(`div`, {
        ref: a,
        className: Wm.clipContainer,
        style: s,
        children: (0, O.jsx)(`img`, {
          ref: o,
          src: Um,
          alt: ``,
          className: Wm.pMark,
          style: { opacity: 0 },
        }),
      }),
    })
  );
}
var ah = {
    projects: [
      {
        _createdAt: `2026-07-02T22:07:20Z`,
        _id: `jao-tourbook-placeholder`,
        _rev: `0HfJxTMlhFXrMiV825hToZ`,
        _system: {
          base: {
            id: `jao-tourbook-placeholder`,
            rev: `sQWcvZRwbnHWDvsvaaRR6w`,
          },
        },
        _type: `project`,
        _updatedAt: `2026-07-07T19:21:13Z`,
        description: `To document and celebrate Jão's SUPER Tour, we were invited by his team to design the graphic project for the tourbook, a 200-page hardcover book. As part of the project, we developed posters, scans, and exclusive, never-before-seen pages for the fans, resulting from a creative immersion that spanned half of 2025. Released right after the final stadium show in São Paulo, the book sold out in just a few hours.`,
        media: [
          {
            _key: `gp0ci4rsssf6`,
            _type: `image`,
            asset: {
              _ref: `image-011d322836fc762e19bd40e40c21b430c8f1e67c-1440x812-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/011d322836fc762e19bd40e40c21b430c8f1e67c-1440x812.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `zo1sx3a2stcr`,
            _type: `file`,
            asset: {
              _ref: `file-84eb9c6721db35cb6769384a890300d667ecaa82-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/84eb9c6721db35cb6769384a890300d667ecaa82.mp4`,
          },
          {
            _key: `6syx0xn3surn`,
            _type: `image`,
            asset: {
              _ref: `image-9ba574aaa2349a8e8356d65f1c9a4168888249fd-1080x1440-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/9ba574aaa2349a8e8356d65f1c9a4168888249fd-1080x1440.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `vmlay3lasw2p`,
            _type: `image`,
            asset: {
              _ref: `image-10674eed35ede12dd7e3baacdf903fe450b96a9b-1440x812-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/10674eed35ede12dd7e3baacdf903fe450b96a9b-1440x812.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `0oxl7lsnsxix`,
            _type: `image`,
            asset: {
              _ref: `image-1f4c1787fdfe32a461ec5460b4b9f0fbeb81ef36-1080x1440-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/1f4c1787fdfe32a461ec5460b4b9f0fbeb81ef36-1080x1440.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `no7hcteisz4a`,
            _type: `image`,
            asset: {
              _ref: `image-0ff6a1db6ae8fc543212cff9b6366c3fcb36d17b-1440x1080-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/0ff6a1db6ae8fc543212cff9b6366c3fcb36d17b-1440x1080.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `xdksty3nt0r1`,
            _type: `image`,
            asset: {
              _ref: `image-575735dd00a874f44fb64ed19e189d80d2391308-1440x812-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/575735dd00a874f44fb64ed19e189d80d2391308-1440x812.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `zle6sl0it1xg`,
            _type: `image`,
            asset: {
              _ref: `image-7e7946a334554c39e2bff8eaf4217617644760d5-1200x1600-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/7e7946a334554c39e2bff8eaf4217617644760d5-1200x1600.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `ooak6y4mt42h`,
            _type: `image`,
            asset: {
              _ref: `image-8ddc1167acb10509def3c636faf8393ee13dec8e-1080x1440-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/8ddc1167acb10509def3c636faf8393ee13dec8e-1080x1440.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `hddzkwwpt5rl`,
            _type: `image`,
            asset: {
              _ref: `image-d68acce06553d2bb21dc18302752e49ea2702bbc-1440x1080-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/d68acce06553d2bb21dc18302752e49ea2702bbc-1440x1080.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `f4ypc750t6s7`,
            _type: `image`,
            asset: {
              _ref: `image-03ca60da9868e01122c267babfde39d9ef03262f-1440x812-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/03ca60da9868e01122c267babfde39d9ef03262f-1440x812.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `xqds3ik8t8gg`,
            _type: `image`,
            asset: {
              _ref: `image-8b7e6b832394f5a5b342952bc575a5af92a0d13b-1080x1440-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/8b7e6b832394f5a5b342952bc575a5af92a0d13b-1080x1440.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `5tu627pcta3f`,
            _type: `image`,
            asset: {
              _ref: `image-736258b35ba6bf34f1ee4b63eb8b903872cdff79-1080x1440-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/736258b35ba6bf34f1ee4b63eb8b903872cdff79-1080x1440.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `dkl13utstbmz`,
            _type: `image`,
            asset: {
              _ref: `image-9fc5236151d110f72984807d917c29ed2ec54cf2-1080x1440-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/9fc5236151d110f72984807d917c29ed2ec54cf2-1080x1440.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `iuo1zofvtcox`,
            _type: `image`,
            asset: {
              _ref: `image-0f71eff8e4e2f909b307325b7910b6c81de65c6c-1440x812-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/0f71eff8e4e2f909b307325b7910b6c81de65c6c-1440x812.jpg?w=1920&q=80&fit=max&auto=format`,
          },
        ],
        orderRank: `0|100004:`,
        slug: `jao-super-tourbook`,
        specs: [
          {
            _key: `353eda7f-dcdf-4fa6-8690-5191cd68ab7b`,
            key: `Créditos`,
            value: `Editorial / Graphic Design`,
          },
        ],
        title: `Jão, "SUPER" Tourbook (2025)`,
        type: {
          _createdAt: `2026-06-13T18:28:21Z`,
          _id: `ee4a287b-e5ea-4615-9d5c-b65d453d94d3`,
          _rev: `gPKpdWWWUWi3wmdwjDcpf1`,
          _type: `projectType`,
          _updatedAt: `2026-06-13T18:28:26Z`,
          name: `Projeto Gráfico`,
        },
      },
      {
        _createdAt: `2026-06-13T18:30:19Z`,
        _id: `6fd9ab79-e863-4503-9f51-2c9ebb587b2c`,
        _rev: `0HfJxTMlhFXrMiV825hToZ`,
        _system: {
          base: {
            id: `6fd9ab79-e863-4503-9f51-2c9ebb587b2c`,
            rev: `MDh7A306aO3hJzqrDuKbZP`,
          },
        },
        _type: `project`,
        _updatedAt: `2026-07-07T19:21:13Z`,
        description: `We were invited by Liniker and her team to collaborate on the album's graphic design, as well as to develop the entire visual experience for Caju, which was broadcast in a screening at Cine Marquise in Dolby Atmos, supported by Apple Music and PURITANA.CO. Images by Caroline Lima.`,
        media: [
          {
            _key: `zmq8ptcle7aw`,
            _type: `image`,
            asset: {
              _ref: `image-fae60c5dd2d890b5e594393bad65e2117dae917e-1920x1080-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/fae60c5dd2d890b5e594393bad65e2117dae917e-1920x1080.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `b49a44ooebv6`,
            _type: `image`,
            asset: {
              _ref: `image-578b286e0d3ff7aebccf6c1b410a2348ee92c476-3000x3000-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/578b286e0d3ff7aebccf6c1b410a2348ee92c476-3000x3000.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `9ttkl17hecxw`,
            _type: `image`,
            asset: {
              _ref: `image-68b38f6b05088039d4b04b4245d0dfe1c75ea774-1000x1000-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/68b38f6b05088039d4b04b4245d0dfe1c75ea774-1000x1000.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `9sobs0icef0a`,
            _type: `file`,
            asset: {
              _ref: `file-78edf6c7dd82c10dd8cbb4f01923bb2a33fdfeaa-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/78edf6c7dd82c10dd8cbb4f01923bb2a33fdfeaa.mp4`,
          },
          {
            _key: `k6v1l5oaegwk`,
            _type: `image`,
            asset: {
              _ref: `image-8187efaef1a2cb0b107201920a4d7533feecb385-1623x1080-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/8187efaef1a2cb0b107201920a4d7533feecb385-1623x1080.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `8co6ae3xehql`,
            _type: `file`,
            asset: {
              _ref: `file-f4f2520aac938277e7fabbbb24cdd018109aa9b8-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/f4f2520aac938277e7fabbbb24cdd018109aa9b8.mp4`,
          },
          {
            _key: `abi5mwzsemjb`,
            _type: `image`,
            asset: {
              _ref: `image-8a89b6ef94fdc107a138acd62c355319daa80402-3508x4981-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/8a89b6ef94fdc107a138acd62c355319daa80402-3508x4981.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `vvi2g629esyv`,
            _type: `image`,
            asset: {
              _ref: `image-a674e6b4ccd1211db3f5bb7b6b5a24bcd4b96cd9-3508x4981-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/a674e6b4ccd1211db3f5bb7b6b5a24bcd4b96cd9-3508x4981.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `efxg5lsqevag`,
            _type: `file`,
            asset: {
              _ref: `file-dbc15521b28476d82b17c2b4c27d1bf7c87d6564-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/dbc15521b28476d82b17c2b4c27d1bf7c87d6564.mp4`,
          },
          {
            _key: `rjxiznk0f01k`,
            _type: `image`,
            asset: {
              _ref: `image-9fe7da837f8fe42e41ff852bc6cc4b28ccd72fb3-3508x4961-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/9fe7da837f8fe42e41ff852bc6cc4b28ccd72fb3-3508x4961.png?w=1920&q=80&fit=max&auto=format`,
          },
        ],
        orderRank: `0|100008:`,
        slug: `liniker-caju`,
        specs: [
          {
            _key: `d9ce5004-4668-4b24-b809-042d8dc1c91d`,
            key: `Créditos`,
            value: `Graphic Direction / Graphic Design / Experience Concept & Development`,
          },
        ],
        title: `Liniker, Caju (2024)`,
        type: {
          _createdAt: `2026-06-13T18:28:21Z`,
          _id: `ee4a287b-e5ea-4615-9d5c-b65d453d94d3`,
          _rev: `gPKpdWWWUWi3wmdwjDcpf1`,
          _type: `projectType`,
          _updatedAt: `2026-06-13T18:28:26Z`,
          name: `Projeto Gráfico`,
        },
      },
      {
        _createdAt: `2026-06-14T16:36:15Z`,
        _id: `MDh7A306aO3hJzqrDuY2oD`,
        _rev: `0HfJxTMlhFXrMiV825hToZ`,
        _type: `project`,
        _updatedAt: `2026-07-07T19:21:13Z`,
        description: `Invited by Marina Sena and Talita Morais, we designed the logo and full visual identity for ZUCA. The branding is inspired by the primary geometric shapes of the Brazilian national flag, reimagining their placement to create a timeless and powerful mark. The identity reflects the scale and ambition of the venue itself: one of Brazil's most significant modernist landmarks, officially protected for its historical, artistic, and architectural heritage.`,
        media: [
          {
            _key: `exxd2bqhf6e3`,
            _type: `image`,
            asset: {
              _ref: `image-2991bc8c2637fbbe33e7d44ea992b54a06936b67-2460x2460-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/2991bc8c2637fbbe33e7d44ea992b54a06936b67-2460x2460.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `x05ieqrpf7w2`,
            _type: `image`,
            asset: {
              _ref: `image-71097a85fa32142aece1d81205d066abedbb8dd1-2460x2460-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/71097a85fa32142aece1d81205d066abedbb8dd1-2460x2460.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `epqqbk9of8u7`,
            _type: `file`,
            asset: {
              _ref: `file-71fa0b8c6e3edc2a90df3b5d24036bdb539820de-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/71fa0b8c6e3edc2a90df3b5d24036bdb539820de.mp4`,
          },
          {
            _key: `qq7dq96gfc3q`,
            _type: `file`,
            asset: {
              _ref: `file-7e46dd2494b1f3c42c1b3d387ae82b6c018be4ef-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/7e46dd2494b1f3c42c1b3d387ae82b6c018be4ef.mp4`,
          },
          {
            _key: `79lid33ffijr`,
            _type: `image`,
            asset: {
              _ref: `image-bb8693b30389526aa1eda0e1cfdd4ae9e1d4d423-8951x4370-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/bb8693b30389526aa1eda0e1cfdd4ae9e1d4d423-8951x4370.png?w=1920&q=80&fit=max&auto=format`,
          },
        ],
        orderRank: `0|10000o:`,
        slug: `zuca-a-casa-da-musica-brasileira`,
        specs: [
          {
            _key: `e7276d77-4b31-44c6-a8b4-8e0553599ae8`,
            key: `Créditos`,
            value: `Visual Identity / Graphic Design`,
          },
        ],
        title: `ZUCA, A Casa da Música Brasileira (2024)`,
        type: {
          _createdAt: `2026-06-13T18:28:21Z`,
          _id: `ee4a287b-e5ea-4615-9d5c-b65d453d94d3`,
          _rev: `gPKpdWWWUWi3wmdwjDcpf1`,
          _type: `projectType`,
          _updatedAt: `2026-06-13T18:28:26Z`,
          name: `Projeto Gráfico`,
        },
      },
      {
        _createdAt: `2026-06-14T16:36:15Z`,
        _id: `MDh7A306aO3hJzqrDuY2ol`,
        _rev: `0HfJxTMlhFXrMiV825hToZ`,
        _type: `project`,
        _updatedAt: `2026-07-07T19:21:13Z`,
        description: `Directed by Gabe Lima and Gustavo Vieira, we crafted the graphic design for the album, weaving in visual cues and symbols inspired by the airport experience where its creative universe was born. Images by Wallace Rodrigues.`,
        media: [
          {
            _key: `9vqpr9ybfsul`,
            _type: `image`,
            asset: {
              _ref: `image-fe4ac62a7c4099adff50ad482edc09df38fd6bac-5896x4212-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/fe4ac62a7c4099adff50ad482edc09df38fd6bac-5896x4212.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `v6t2kk1jfvif`,
            _type: `image`,
            asset: {
              _ref: `image-e1c84585652ea7dcb5ca0b486a2e6624700cb7e6-3000x3000-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/e1c84585652ea7dcb5ca0b486a2e6624700cb7e6-3000x3000.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `7ekddtcug65y`,
            _type: `file`,
            asset: {
              _ref: `file-9d7d315917a844afbac3adc52dfa8e56b403a803-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/9d7d315917a844afbac3adc52dfa8e56b403a803.mp4`,
          },
          {
            _key: `41g371xvg9ft`,
            _type: `image`,
            asset: {
              _ref: `image-a9c1d887140829b9b634267de8047967f5ec29da-2926x4097-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/a9c1d887140829b9b634267de8047967f5ec29da-2926x4097.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `hnrjs6pugeyb`,
            _type: `image`,
            asset: {
              _ref: `image-830f2a56cdb897b3437562f6a7c31fdaf1ca2a1a-2926x4097-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/830f2a56cdb897b3437562f6a7c31fdaf1ca2a1a-2926x4097.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `5ti0aefkggza`,
            _type: `image`,
            asset: {
              _ref: `image-54c88e9e8c89a52ccf1e6b82fd6168283ab31d23-2000x2000-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/54c88e9e8c89a52ccf1e6b82fd6168283ab31d23-2000x2000.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `fcvf70rxgiuz`,
            _type: `image`,
            asset: {
              _ref: `image-add3185a714073314689ad0c73597647ed392ce2-1754x2480-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/add3185a714073314689ad0c73597647ed392ce2-1754x2480.png?w=1920&q=80&fit=max&auto=format`,
          },
        ],
        orderRank: `0|100014:`,
        slug: `irmas-de-pau-gambiarra-chic-pt-2`,
        specs: [
          {
            _key: `e68eadb8-118c-48f7-b238-7643b01c6366`,
            key: `Créditos`,
            value: `Graphic Direction / Graphic Design`,
          },
        ],
        title: `Irmãs de Pau, Gambiarra Chic Pt. 2 (2025)`,
        type: {
          _createdAt: `2026-06-13T18:28:21Z`,
          _id: `ee4a287b-e5ea-4615-9d5c-b65d453d94d3`,
          _rev: `gPKpdWWWUWi3wmdwjDcpf1`,
          _type: `projectType`,
          _updatedAt: `2026-06-13T18:28:26Z`,
          name: `Projeto Gráfico`,
        },
      },
      {
        _createdAt: `2026-06-14T16:36:15Z`,
        _id: `MDh7A306aO3hJzqrDuY2pJ`,
        _rev: `0HfJxTMlhFXrMiV825hToZ`,
        _type: `project`,
        _updatedAt: `2026-07-07T19:21:13Z`,
        description: `Visual identity and graphic project for LUDMILLA's album, Fragmentos. We crafted the graphic design, piecing together a visual universe that mirrors the themes and raw energy of the record.`,
        media: [
          {
            _key: `7d8ie31ugr4p`,
            _type: `file`,
            asset: {
              _ref: `file-763112766f158b48771e316ed863a50e6405bcba-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/763112766f158b48771e316ed863a50e6405bcba.mp4`,
          },
          {
            _key: `nxmx9oqxgsuj`,
            _type: `image`,
            asset: {
              _ref: `image-24dfaf812cfa0ab8feac6d1de9dfbd8d07634129-1440x1080-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/24dfaf812cfa0ab8feac6d1de9dfbd8d07634129-1440x1080.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `0yvkweurgy5h`,
            _type: `image`,
            asset: {
              _ref: `image-af66331606effe7d43129fb598a896a590da7763-5760x5760-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/af66331606effe7d43129fb598a896a590da7763-5760x5760.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `zgp8niw6h0su`,
            _type: `image`,
            asset: {
              _ref: `image-3cd6f4808adc087d5ddc66be985e9b6fd3f6c343-1920x1080-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/3cd6f4808adc087d5ddc66be985e9b6fd3f6c343-1920x1080.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `b4nrzyofh9dg`,
            _type: `file`,
            asset: {
              _ref: `file-c1ec0b7738981860072b339c1d424da32ee02d74-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/c1ec0b7738981860072b339c1d424da32ee02d74.mp4`,
          },
          {
            _key: `rqm2sks8hb47`,
            _type: `image`,
            asset: {
              _ref: `image-ff6e5eeb6857987c6167eacb3c52931f779745a8-2160x2160-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/ff6e5eeb6857987c6167eacb3c52931f779745a8-2160x2160.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `qplfmulhhcrq`,
            _type: `image`,
            asset: {
              _ref: `image-a4b6ce310acb8d84f092674c6a350a704f2a75ac-1920x1080-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/a4b6ce310acb8d84f092674c6a350a704f2a75ac-1920x1080.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `gaudtcrchenz`,
            _type: `image`,
            asset: {
              _ref: `image-ee311087148be784e20f77f60cce6bef0aca00c5-1440x1080-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/ee311087148be784e20f77f60cce6bef0aca00c5-1440x1080.jpg?w=1920&q=80&fit=max&auto=format`,
          },
        ],
        orderRank: `0|10001k:`,
        slug: `ludmilla-fragmentos`,
        specs: [
          {
            _key: `37db5705-6e62-46e7-9c09-e79ce6820560`,
            key: `Créditos`,
            value: `Visual Identity / Graphic Design`,
          },
        ],
        title: `Ludmilla, Fragmentos (2025)`,
        type: {
          _createdAt: `2026-06-13T18:28:21Z`,
          _id: `ee4a287b-e5ea-4615-9d5c-b65d453d94d3`,
          _rev: `gPKpdWWWUWi3wmdwjDcpf1`,
          _type: `projectType`,
          _updatedAt: `2026-06-13T18:28:26Z`,
          name: `Projeto Gráfico`,
        },
      },
      {
        _createdAt: `2026-06-14T16:36:15Z`,
        _id: `MDh7A306aO3hJzqrDuY2pr`,
        _rev: `0HfJxTMlhFXrMiV825hToZ`,
        _type: `project`,
        _updatedAt: `2026-07-07T19:21:13Z`,
        description: `We developed the complete visual identity for Jup do Bairro's debut album, JUÍZO FINAL, released in late 2024. The entire visual universe was crafted under the shared creative direction of Jup herself alongside Gabe Lima. We were also responsible for the audiovisual production of the album's teaser.`,
        media: [
          {
            _key: `zv7p1inxhmuk`,
            _type: `image`,
            asset: {
              _ref: `image-d70f50b5c757e5c76a6cb725fa490a9c0647468e-3000x3000-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/d70f50b5c757e5c76a6cb725fa490a9c0647468e-3000x3000.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `wc5wdg0shrb1`,
            _type: `image`,
            asset: {
              _ref: `image-147f19f857629e238a12fcbce7504f569bfd7b3e-3998x3998-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/147f19f857629e238a12fcbce7504f569bfd7b3e-3998x3998.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `lm014mmiizk7`,
            _type: `file`,
            asset: {
              _ref: `file-c42309a72377d6a56aa7785777dd640525ec4141-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/c42309a72377d6a56aa7785777dd640525ec4141.mp4`,
          },
          {
            _key: `px0oz28hj1ix`,
            _type: `image`,
            asset: {
              _ref: `image-c7761871dbc61d691e867493919941abc1fe3b3f-3456x2234-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/c7761871dbc61d691e867493919941abc1fe3b3f-3456x2234.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `di3esft2j2cl`,
            _type: `file`,
            asset: {
              _ref: `file-005fbd2b689566480f78c4481ff0d1d01a7d35c9-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/005fbd2b689566480f78c4481ff0d1d01a7d35c9.mp4`,
          },
        ],
        orderRank: `0|100020:`,
        slug: `jup-do-bairro-juizo-final`,
        specs: [
          {
            _key: `00722b23-c31a-46e0-bf7d-4f58586675de`,
            key: `Créditos`,
            value: `Visual Identity / Graphic Design / Visual Production`,
          },
        ],
        title: `Jup do Bairro, Juízo Final (2025)`,
        type: {
          _createdAt: `2026-06-13T18:28:21Z`,
          _id: `ee4a287b-e5ea-4615-9d5c-b65d453d94d3`,
          _rev: `gPKpdWWWUWi3wmdwjDcpf1`,
          _type: `projectType`,
          _updatedAt: `2026-06-13T18:28:26Z`,
          name: `Projeto Gráfico`,
        },
      },
      {
        _createdAt: `2026-06-14T16:36:15Z`,
        _id: `MDh7A306aO3hJzqrDuY2qP`,
        _rev: `MBu9F7YPvs6frMdAUzZxTb`,
        _system: {
          base: { id: `MDh7A306aO3hJzqrDuY2qP`, rev: `0HfJxTMlhFXrMiV825hToZ` },
        },
        _type: `project`,
        _updatedAt: `2026-07-10T18:59:28Z`,
        description: `We were responsible for creating the graphic project for the Mondepars Winter 2026 collection, directed by Sasha Meneghel. The identity honors Sasha's grandmother, Alda, weaving their personal history into the runway narrative. Every detail was crafted by hand, featuring a reinterpretation of Alda's signature and visual concepts derived from her home.`,
        media: [
          {
            _key: `c2jpgz3rjddn`,
            _type: `file`,
            asset: {
              _ref: `file-e79c5a43bfb804389fdfcfb00d4ba4ec18b5e5c9-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/e79c5a43bfb804389fdfcfb00d4ba4ec18b5e5c9.mp4`,
          },
          {
            _key: `bjsevnbcj5y9`,
            _type: `image`,
            asset: {
              _ref: `image-ec918d08977b9a788cd70d4e9cd0e7e60100054d-2160x2880-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/ec918d08977b9a788cd70d4e9cd0e7e60100054d-2160x2880.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `zg8lwtotjeph`,
            _type: `image`,
            asset: {
              _ref: `image-f41e69fea1a9f52e25982229adf99d7758bcdfe0-2160x2880-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/f41e69fea1a9f52e25982229adf99d7758bcdfe0-2160x2880.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `505xgk3ejg21`,
            _type: `image`,
            asset: {
              _ref: `image-25b2ec2e614dd4d9f8ed011efc35c59e95a67889-2160x2880-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/25b2ec2e614dd4d9f8ed011efc35c59e95a67889-2160x2880.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `l9i20fs7jht0`,
            _type: `image`,
            asset: {
              _ref: `image-e9513996cc23e538d4a4a832585540a77f312684-2160x2880-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/e9513996cc23e538d4a4a832585540a77f312684-2160x2880.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `6x0aab1zjjci`,
            _type: `image`,
            asset: {
              _ref: `image-f8f29e038ddd2a827d48e1aa42da977ab0fd34f9-2160x2880-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/f8f29e038ddd2a827d48e1aa42da977ab0fd34f9-2160x2880.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `uiu2p4w3jnoy`,
            _type: `file`,
            asset: {
              _ref: `file-3c7bebaefcd00e64eebd3a1ab3142efe07ec2288-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/3c7bebaefcd00e64eebd3a1ab3142efe07ec2288.mp4`,
          },
          {
            _key: `s9f1tbnfjogs`,
            _type: `file`,
            asset: {
              _ref: `file-d1f08fc85ee582b0f93c966c7367e8b4f79ceebe-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/d1f08fc85ee582b0f93c966c7367e8b4f79ceebe.mp4`,
          },
        ],
        orderRank: `0|10002g:`,
        slug: `mondepars-alda`,
        specs: [
          {
            _key: `10ea147d-13f8-4fac-b5c0-c2298991cb6d`,
            key: `Créditos`,
            value: `Visual Identity / Graphic Design`,
          },
        ],
        title: `Mondepars, Alda (2026)`,
        type: {
          _createdAt: `2026-06-13T18:28:21Z`,
          _id: `ee4a287b-e5ea-4615-9d5c-b65d453d94d3`,
          _rev: `gPKpdWWWUWi3wmdwjDcpf1`,
          _type: `projectType`,
          _updatedAt: `2026-06-13T18:28:26Z`,
          name: `Projeto Gráfico`,
        },
      },
      {
        _createdAt: `2026-06-14T16:36:15Z`,
        _id: `MDh7A306aO3hJzqrDuY2qx`,
        _rev: `0HfJxTMlhFXrMiV825hToZ`,
        _type: `project`,
        _updatedAt: `2026-07-07T19:21:13Z`,
        description: `We developed the complete visual universe for Rubel's album. The project included national and international vinyl editions, online promotional materials, and the full tour identity. Additionally, we crafted the immersive visual experience for the album's Dolby Atmos listening sessions at Cine Marquise (SP) and Circo Voador (RJ), which later expanded into visualizers available on the artist's YouTube channel.`,
        media: [
          {
            _key: `38b87zlmk27w`,
            _type: `image`,
            asset: {
              _ref: `image-ae652568e9a8454de816c17353e9a648965b930c-3000x3000-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/ae652568e9a8454de816c17353e9a648965b930c-3000x3000.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `qbqi7mvak5vb`,
            _type: `file`,
            asset: {
              _ref: `file-210019c4f0c0ff02305cd9f7eb5c56d59083c503-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/210019c4f0c0ff02305cd9f7eb5c56d59083c503.mp4`,
          },
          {
            _key: `9jturrcll6ie`,
            _type: `file`,
            asset: {
              _ref: `file-756ac72ab4d028ed5dc165310c58b5472c894204-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/756ac72ab4d028ed5dc165310c58b5472c894204.mp4`,
          },
          {
            _key: `vbasu43pl7qj`,
            _type: `image`,
            asset: {
              _ref: `image-0de38afecc6cc118ac964854fac30ca32c2315d1-1920x1080-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/0de38afecc6cc118ac964854fac30ca32c2315d1-1920x1080.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `v47vi77ml9cs`,
            _type: `image`,
            asset: {
              _ref: `image-13afed9ae468173d2365355473f6e478cc24df4a-1920x1080-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/13afed9ae468173d2365355473f6e478cc24df4a-1920x1080.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `s6hu9xqglgjj`,
            _type: `image`,
            asset: {
              _ref: `image-674233f65aebfd4618a801d578c95e2451eac6de-8000x4500-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/674233f65aebfd4618a801d578c95e2451eac6de-8000x4500.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `a3s8ma0zlhvd`,
            _type: `file`,
            asset: {
              _ref: `file-5aeaa4bf6414db14010d03a527b8fe82b3d6e31f-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/5aeaa4bf6414db14010d03a527b8fe82b3d6e31f.mp4`,
          },
          {
            _key: `o3ntbba7ljul`,
            _type: `image`,
            asset: {
              _ref: `image-99f856c52015be5d9923318c7caa7ae794159a1e-1630x1630-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/99f856c52015be5d9923318c7caa7ae794159a1e-1630x1630.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `0abqohxalmus`,
            _type: `file`,
            asset: {
              _ref: `file-21fd5318a2866fd8ea3575ebfd5406f4dcc5502d-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/21fd5318a2866fd8ea3575ebfd5406f4dcc5502d.mp4`,
          },
          {
            _key: `fa6kkl8qlo6k`,
            _type: `file`,
            asset: {
              _ref: `file-82663deb8dba433fac0fa00bf51dcb5da5617073-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/82663deb8dba433fac0fa00bf51dcb5da5617073.mp4`,
          },
          {
            _key: `xoezq3lxlq8m`,
            _type: `image`,
            asset: {
              _ref: `image-4fd97ece15b5ea6bf1cc2701522b4db3139cfb1d-2160x2700-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/4fd97ece15b5ea6bf1cc2701522b4db3139cfb1d-2160x2700.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `ozd82izels1x`,
            _type: `image`,
            asset: {
              _ref: `image-f539c215f12ca1d91624b224fff409c57d02f8ae-2160x2700-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/f539c215f12ca1d91624b224fff409c57d02f8ae-2160x2700.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `z6bs5lfslwb9`,
            _type: `file`,
            asset: {
              _ref: `file-43edc2cebefcc354753bcfd5ea74b4cdbbad8ee7-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/43edc2cebefcc354753bcfd5ea74b4cdbbad8ee7.mp4`,
          },
        ],
        orderRank: `0|10002w:`,
        slug: `rubel-beleza-mas-agora-a-gente-faz-o-que-com-isso`,
        specs: [
          {
            _key: `b325b9a7-6b66-413b-ad45-47073480bad7`,
            key: `Créditos`,
            value: `Graphic Direction / Graphic Design / Experience Concept & Development`,
          },
        ],
        title: `Rubel, Beleza. Mas Agora a Gente Faz o Que Com Isso? (2025)`,
        type: {
          _createdAt: `2026-06-13T18:28:21Z`,
          _id: `ee4a287b-e5ea-4615-9d5c-b65d453d94d3`,
          _rev: `gPKpdWWWUWi3wmdwjDcpf1`,
          _type: `projectType`,
          _updatedAt: `2026-06-13T18:28:26Z`,
          name: `Projeto Gráfico`,
        },
      },
      {
        _createdAt: `2026-06-14T16:36:15Z`,
        _id: `MDh7A306aO3hJzqrDuY2th`,
        _rev: `0HfJxTMlhFXrMiV825hToZ`,
        _type: `project`,
        _updatedAt: `2026-07-07T19:21:13Z`,
        description: `For his eighth studio album, Silva invited us to create the visual universe for Rolidei, a sun-drenched, light-pop record made for enjoying the good life by the sea. Inspired by surf magazines and the aesthetic of 1990s Brazilian beach towns, we developed the entire graphic design project—from the lead single "Virá" to the vinyl release and the tour's visual identity and visuals.`,
        media: [
          {
            _key: `0xu9q5f4m65p`,
            _type: `image`,
            asset: {
              _ref: `image-9e569ef74f72d84ff7286a6962026f259c51338c-2480x3508-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/9e569ef74f72d84ff7286a6962026f259c51338c-2480x3508.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `10gbvr0qmf6q`,
            _type: `image`,
            asset: {
              _ref: `image-cd728544dc90fdecddbf5845203701ba06d85ffb-7016x5100-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/cd728544dc90fdecddbf5845203701ba06d85ffb-7016x5100.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `ir8hpr4hmieu`,
            _type: `image`,
            asset: {
              _ref: `image-18420eac053c2d21f5eea5092308fb8c686affb3-2148x2480-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/18420eac053c2d21f5eea5092308fb8c686affb3-2148x2480.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `xrz343qvmlq4`,
            _type: `image`,
            asset: {
              _ref: `image-74a8fb5a525ba56433e9309e43b5d208baa21de6-3508x2480-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/74a8fb5a525ba56433e9309e43b5d208baa21de6-3508x2480.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `qqb0sem1mutf`,
            _type: `image`,
            asset: {
              _ref: `image-907b02b7a152e7bf912ce7ed2d3b853ef19e441f-3508x5052-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/907b02b7a152e7bf912ce7ed2d3b853ef19e441f-3508x5052.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `qn8wjrrsmyk9`,
            _type: `image`,
            asset: {
              _ref: `image-7d171b39cd21108d1b7793783ce9af0e7e2b839c-3395x1888-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/7d171b39cd21108d1b7793783ce9af0e7e2b839c-3395x1888.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `nxkvq7wqmzej`,
            _type: `file`,
            asset: {
              _ref: `file-ae1f3f4b56cca2c533fc93356359d23b3c7f029c-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/ae1f3f4b56cca2c533fc93356359d23b3c7f029c.mp4`,
          },
        ],
        orderRank: `0|10003c:`,
        slug: `silva-rolidei`,
        specs: [
          {
            _key: `3092cc93-b47f-475d-951a-5f6a033db1bb`,
            key: `Créditos`,
            value: `Graphic Direction / Graphic Design / Editorial`,
          },
        ],
        title: `Silva, Rolidei (2026)`,
        type: {
          _createdAt: `2026-06-13T18:28:21Z`,
          _id: `ee4a287b-e5ea-4615-9d5c-b65d453d94d3`,
          _rev: `gPKpdWWWUWi3wmdwjDcpf1`,
          _type: `projectType`,
          _updatedAt: `2026-06-13T18:28:26Z`,
          name: `Projeto Gráfico`,
        },
      },
      {
        _createdAt: `2026-06-14T16:36:15Z`,
        _id: `MDh7A306aO3hJzqrDuY2vL`,
        _rev: `lrOVZGsnmeTsDxDUcIAxtK`,
        _system: {
          base: { id: `MDh7A306aO3hJzqrDuY2vL`, rev: `MBu9F7YPvs6frMdAUzZ1Bz` },
        },
        _type: `project`,
        _updatedAt: `2026-07-10T18:53:15Z`,
        description: `Editorial and Film production by PURITANA.CO for TV Globo, under the direction of founders Gabe Lima and Gustavo Vieira. This project celebrates a lasting legacy: the figure of Globeleza and the historic impact of the women who embodied it, inspiring the beauty and self-esteem of Brazilian and Black women across generations. A privileged creative journey from concept to screen.`,
        media: [
          {
            _key: `q1cptls6o0cv`,
            _type: `file`,
            asset: {
              _ref: `file-cde0879b29d1e9599da8389e1784c7496025cb86-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/cde0879b29d1e9599da8389e1784c7496025cb86.mp4`,
          },
          {
            _key: `pehzxxixnh4p`,
            _type: `image`,
            asset: {
              _ref: `image-f1e14b7333a082a95f38bbeb5727f801d3005f91-8688x5792-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/f1e14b7333a082a95f38bbeb5727f801d3005f91-8688x5792.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `cqccaauunqz6`,
            _type: `image`,
            asset: {
              _ref: `image-9449ff1296f90a726f7842c0cbdcf38c29e6b7f8-5334x7111-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/9449ff1296f90a726f7842c0cbdcf38c29e6b7f8-5334x7111.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `tj81wcbvn7gc`,
            _type: `image`,
            asset: {
              _ref: `image-c21ad52a71b7771ea477034aa11d9729e5d8b0da-5501x7334-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/c21ad52a71b7771ea477034aa11d9729e5d8b0da-5501x7334.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `poyr483invf8`,
            _type: `image`,
            asset: {
              _ref: `image-2c06cf56fd8c2f2e9ff54d5417cc4b3493c357d3-8688x5792-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/2c06cf56fd8c2f2e9ff54d5417cc4b3493c357d3-8688x5792.jpg?w=1920&q=80&fit=max&auto=format`,
          },
        ],
        orderRank: `0|10003s:`,
        slug: `globo-globeleza-campaign`,
        specs: [
          {
            _key: `c44d3ec1-d036-444a-b505-20c44811ca18`,
            key: `Créditos`,
            value: `Creative Concept / Film Production`,
          },
        ],
        title: `Globo, Globeleza Campaign (2026)`,
        type: {
          _createdAt: `2026-06-13T18:28:35Z`,
          _id: `f7a1a446-daa5-43b6-bb4c-90b4f4cf4c16`,
          _rev: `tnyYlxYwVJ82BGNx9AZhN0`,
          _type: `projectType`,
          _updatedAt: `2026-06-13T18:29:58Z`,
          name: `Film`,
        },
      },
      {
        _createdAt: `2026-06-14T16:36:15Z`,
        _id: `MDh7A306aO3hJzqrDuY2un`,
        _rev: `0HfJxTMlhFXrMiV825hToZ`,
        _type: `project`,
        _updatedAt: `2026-07-07T19:21:13Z`,
        description: `A film produced by PURITANA.CO under the direction of founders Gabe Lima and Gustavo Vieira. Serving as a tribute to the energy and celebration of Latin America, the project was created at the invitation of TV Globo to announce Bad Bunny SuperBowl Halftime.`,
        media: [
          {
            _key: `jt0i4vf8o6bh`,
            _type: `file`,
            asset: {
              _ref: `file-c59dd14d204789b42915d84ee9b1700be2e73d84-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/c59dd14d204789b42915d84ee9b1700be2e73d84.mp4`,
          },
        ],
        orderRank: `0|100048:`,
        slug: `globo-bad-bunny-superbowl-halftime`,
        specs: [
          {
            _key: `478487be-9ff6-4a3b-9fe7-f093e5cd4508`,
            key: `Créditos`,
            value: `Creative Concept / Film Production`,
          },
        ],
        title: `Globo, Bad Bunny SuperBowl Halftime (2026)`,
        type: {
          _createdAt: `2026-06-13T18:28:35Z`,
          _id: `f7a1a446-daa5-43b6-bb4c-90b4f4cf4c16`,
          _rev: `tnyYlxYwVJ82BGNx9AZhN0`,
          _type: `projectType`,
          _updatedAt: `2026-06-13T18:29:58Z`,
          name: `Film`,
        },
      },
      {
        _createdAt: `2026-06-14T16:36:15Z`,
        _id: `MDh7A306aO3hJzqrDuY2wR`,
        _rev: `0HfJxTMlhFXrMiV825hToZ`,
        _type: `project`,
        _updatedAt: `2026-07-07T19:21:13Z`,
        description: `Directed by Enantios Dromos and Rosario, horsegiirL's new music video was filmed during her tour in Brazil in 2026, serving as the lead single for her upcoming album. We were responsible for the full production of the project—from pre-production to final delivery—leading a 100% Brazilian crew in close coordination with the artist's international team.`,
        media: [
          {
            _key: `fvrmtmffoov7`,
            _type: `file`,
            asset: {
              _ref: `file-1e146e643c2dc201a4b19a5a751893a15784f60c-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/1e146e643c2dc201a4b19a5a751893a15784f60c.mp4`,
          },
        ],
        orderRank: `0|10004o:`,
        slug: `horsegiirl-that-s-my-beach`,
        specs: [
          {
            _key: `e1c97430-fc9c-4e39-8257-71f95144d870`,
            key: `Créditos`,
            value: `Film Production`,
          },
        ],
        title: `horsegiirL, That's My Beach (2026)`,
        type: {
          _createdAt: `2026-06-13T18:28:35Z`,
          _id: `f7a1a446-daa5-43b6-bb4c-90b4f4cf4c16`,
          _rev: `tnyYlxYwVJ82BGNx9AZhN0`,
          _type: `projectType`,
          _updatedAt: `2026-06-13T18:29:58Z`,
          name: `Film`,
        },
      },
      {
        _createdAt: `2026-06-14T16:36:15Z`,
        _id: `MDh7A306aO3hJzqrDuY2vt`,
        _rev: `0HfJxTMlhFXrMiV825hToZ`,
        _type: `project`,
        _updatedAt: `2026-07-07T19:21:13Z`,
        description: `Starring Tasha & Tracie, Conceição Evaristo, and Adriano Imperador, we produced the promotional film for TV Globo's new telenovela "A Nobreza do Amor". The project anchors itself in the rite of passage from the ordinary to the extraordinary, where every element on screen acts as a catalyst for this transition. The visual is carefully guided to materialize the central pillars of the narrative: ancestry, African royalty, and Black empowerment.`,
        media: [
          {
            _key: `omcno4p9r9qk`,
            _type: `file`,
            asset: {
              _ref: `file-e63767aa7bc9b32a5925b99d4d5d0e62745efdf2-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/e63767aa7bc9b32a5925b99d4d5d0e62745efdf2.mp4`,
          },
        ],
        orderRank: `0|100054:`,
        slug: `globo-a-nobreza-do-amor`,
        specs: [
          {
            _key: `d4fe5836-6672-4f81-8bf9-007ea0bb666d`,
            key: `Créditos`,
            value: `Film Production`,
          },
        ],
        title: `Globo, A Nobreza do Amor (2026)`,
        type: {
          _createdAt: `2026-06-13T18:28:35Z`,
          _id: `f7a1a446-daa5-43b6-bb4c-90b4f4cf4c16`,
          _rev: `tnyYlxYwVJ82BGNx9AZhN0`,
          _type: `projectType`,
          _updatedAt: `2026-06-13T18:29:58Z`,
          name: `Film`,
        },
      },
      {
        _createdAt: `2026-06-14T16:36:15Z`,
        _id: `MDh7A306aO3hJzqrDuY2uF`,
        _rev: `0HfJxTMlhFXrMiV825hToZ`,
        _type: `project`,
        _updatedAt: `2026-07-07T19:21:13Z`,
        description: `During a cultural immersion in Salvador, Bahia, we produced and directed Havaianas' first major international film: "Feita de Ginga." Between set shoots and location filming, we spent a few days in the city exploring its textures, colors, and life to add layers of meaning to the project. The soundtrack, inspired by the sound of the berimbau, was composed by Carlos do Complexo. Campaign created by Tég Bureau.`,
        media: [
          {
            _key: `xqaqetnkrh9m`,
            _type: `file`,
            asset: {
              _ref: `file-010d5dbc4e3cadf1442d169aab3b8fd6007ea22d-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/010d5dbc4e3cadf1442d169aab3b8fd6007ea22d.mp4`,
          },
        ],
        orderRank: `0|10005k:`,
        slug: `havaianas-feita-de-ginga`,
        specs: [
          {
            _key: `0b212dea-c4e5-4edd-a83b-7123539bb74f`,
            key: `Créditos`,
            value: `Film Production`,
          },
        ],
        title: `Havaianas, Feita de Ginga (2025)`,
        type: {
          _createdAt: `2026-06-13T18:28:35Z`,
          _id: `f7a1a446-daa5-43b6-bb4c-90b4f4cf4c16`,
          _rev: `tnyYlxYwVJ82BGNx9AZhN0`,
          _type: `projectType`,
          _updatedAt: `2026-06-13T18:29:58Z`,
          name: `Film`,
        },
      },
      {
        _createdAt: `2026-06-19T21:01:57Z`,
        _id: `gilberto-gil-raca-humana`,
        _rev: `0HfJxTMlhFXrMiV825hToZ`,
        _type: `project`,
        _updatedAt: `2026-07-07T19:21:13Z`,
        description: `In celebration of the 40th anniversary of Gilberto Gil's album Raça Humana, we were invited to be part of a special reimagining of the project, which features collaborations between the iconic singer and emerging talents of Brazilian music. Through a manual and experimental approach, we reinterpreted the universe of this new version of the classic while preserving key elements from the original cover, such as the colors and the eyes.`,
        media: [
          {
            _key: `am3pqnc2rnny`,
            _type: `image`,
            asset: {
              _ref: `image-54caa898f8e74e187ada4c234f6815b8a760a613-4000x4000-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/54caa898f8e74e187ada4c234f6815b8a760a613-4000x4000.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `ebl0ztmwrppf`,
            _type: `image`,
            asset: {
              _ref: `image-201cd9c9952ecda0d75228cb4220e7a84848a9af-3000x3000-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/201cd9c9952ecda0d75228cb4220e7a84848a9af-3000x3000.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `haw2riois2mh`,
            _type: `image`,
            asset: {
              _ref: `image-c5c5d20d7c8b1f8cab1306483a0a5c2b802acb84-8006x6233-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/c5c5d20d7c8b1f8cab1306483a0a5c2b802acb84-8006x6233.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `p8r6osgxs3sm`,
            _type: `file`,
            asset: {
              _ref: `file-8986fb21868e6a2915d17140ba28d7559b6ca0e5-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/8986fb21868e6a2915d17140ba28d7559b6ca0e5.mp4`,
          },
        ],
        orderRank: `0|100060:`,
        slug: `gilberto-gil-raca-humana-reloaded`,
        specs: [
          {
            _key: `a80d0479-88e2-4fa9-a0fa-4047dc6a50e5`,
            key: `Créditos`,
            value: `Visual Identity / Graphic Design`,
          },
        ],
        title: `Gilberto Gil, Raça Humana Reloaded (2025)`,
        type: {
          _createdAt: `2026-06-13T18:28:21Z`,
          _id: `ee4a287b-e5ea-4615-9d5c-b65d453d94d3`,
          _rev: `gPKpdWWWUWi3wmdwjDcpf1`,
          _type: `projectType`,
          _updatedAt: `2026-06-13T18:28:26Z`,
          name: `Projeto Gráfico`,
        },
      },
      {
        _createdAt: `2026-06-14T16:36:15Z`,
        _id: `MDh7A306aO3hJzqrDuY2rV`,
        _rev: `0HfJxTMlhFXrMiV825hToZ`,
        _type: `project`,
        _updatedAt: `2026-07-07T19:21:13Z`,
        description: `We were invited by Rachel Reis's team to develop the visual identity and graphic design for the vinyl release of the album Divina Casca, distributed by the record label Rocinante/Três Selos. This 360º project spanned from the lead single to the tour kickoff, featuring handcrafted letterings and symbols that added depth and consistency to the overall project.`,
        media: [
          {
            _key: `tyxuxvpjsf6e`,
            _type: `image`,
            asset: {
              _ref: `image-6e5be12071d8a0241000680f268fbe54b5fc3b63-4213x2980-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/6e5be12071d8a0241000680f268fbe54b5fc3b63-4213x2980.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `dimwxonpsjnz`,
            _type: `image`,
            asset: {
              _ref: `image-0cd9d6d3e6254097b01ab82f5e0026e80bbbb36a-4213x2980-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/0cd9d6d3e6254097b01ab82f5e0026e80bbbb36a-4213x2980.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `0xjcyon4smuo`,
            _type: `image`,
            asset: {
              _ref: `image-fbadfd2c6d96582ffffd1313583ab7dc94b29adb-2480x3100-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/fbadfd2c6d96582ffffd1313583ab7dc94b29adb-2480x3100.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `wjdwr08ysnx8`,
            _type: `file`,
            asset: {
              _ref: `file-0aa2522746368fd3f0abd9b841e83906642b4578-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/0aa2522746368fd3f0abd9b841e83906642b4578.mp4`,
          },
          {
            _key: `ebyl3ij5sp0k`,
            _type: `file`,
            asset: {
              _ref: `file-da77543a03948ee7fd6a33fe330e9d467b6b18e4-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/da77543a03948ee7fd6a33fe330e9d467b6b18e4.mp4`,
          },
        ],
        orderRank: `0|10006g:`,
        slug: `rachel-reis-divina-casca`,
        specs: [
          {
            _key: `65a62dbc-baef-463c-9163-21454ccfc3ae`,
            key: `Créditos`,
            value: `Visual Identity / Graphic Design`,
          },
        ],
        title: `Rachel Reis, Divina Casca (2025)`,
        type: {
          _createdAt: `2026-06-13T18:28:21Z`,
          _id: `ee4a287b-e5ea-4615-9d5c-b65d453d94d3`,
          _rev: `gPKpdWWWUWi3wmdwjDcpf1`,
          _type: `projectType`,
          _updatedAt: `2026-06-13T18:28:26Z`,
          name: `Projeto Gráfico`,
        },
      },
      {
        _createdAt: `2026-07-03T22:16:43Z`,
        _id: `rCn8etgePdUqsE7Xw8vwwU`,
        _rev: `0HfJxTMlhFXrMiV825hToZ`,
        _type: `project`,
        _updatedAt: `2026-07-07T19:21:13Z`,
        description: `Kicking off her new era, Ludmilla teamed up with Victoria Monét for one of the most exciting releases of 2025. Their collaboration, the track "Cam Girl," served as the lead single for the album Fragmentos. We developed the visual identity for this international release, which acted as the starting point for the final project.`,
        media: [
          {
            _key: `fqekmy0vtg0e`,
            _type: `image`,
            asset: {
              _ref: `image-05cfd77f33ec93fa5a3d2509c02ec8175ee404a7-4000x4000-jpg`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/05cfd77f33ec93fa5a3d2509c02ec8175ee404a7-4000x4000.jpg?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `dizlybusthli`,
            _type: `image`,
            asset: {
              _ref: `image-1e622ca5b35da594306fd06fd7df1cfac167bd10-4096x2160-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/1e622ca5b35da594306fd06fd7df1cfac167bd10-4096x2160.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `devhp0ghtj2a`,
            _type: `image`,
            asset: {
              _ref: `image-61b76b2e34386391a6029426ecb19ca307aa4a9c-1080x1350-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/61b76b2e34386391a6029426ecb19ca307aa4a9c-1080x1350.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `v1ewj7tytl91`,
            _type: `file`,
            asset: {
              _ref: `file-0b97c1344ee1719e85d9c8a7f2b198d2dfaf6ad0-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/0b97c1344ee1719e85d9c8a7f2b198d2dfaf6ad0.mp4`,
          },
          {
            _key: `bd8qytahtpeo`,
            _type: `file`,
            asset: {
              _ref: `file-d0f02d0f6e2d70e06f99ea94d64acb0d937787fa-mp4`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/files/ujj2ztm9/production/d0f02d0f6e2d70e06f99ea94d64acb0d937787fa.mp4`,
          },
        ],
        orderRank: `0|10007c:`,
        slug: `ludmilla-feat-victoria-monet-cam-girl`,
        specs: [
          {
            _key: `4eed867c-5b0b-40f1-b04e-222da5f73718`,
            key: `Créditos`,
            value: `Visual Identity / Graphic Design`,
          },
        ],
        title: `Ludmilla feat. Victoria Monét, Cam Girl (2025)`,
        type: {
          _createdAt: `2026-06-13T18:28:21Z`,
          _id: `ee4a287b-e5ea-4615-9d5c-b65d453d94d3`,
          _rev: `gPKpdWWWUWi3wmdwjDcpf1`,
          _type: `projectType`,
          _updatedAt: `2026-06-13T18:28:26Z`,
          name: `Projeto Gráfico`,
        },
      },
      {
        _createdAt: `2026-07-03T22:17:00Z`,
        _id: `sQWcvZRwbnHWDvsvacKOAc`,
        _rev: `0HfJxTMlhFXrMiV825hToZ`,
        _type: `project`,
        _updatedAt: `2026-07-07T19:21:13Z`,
        description: `As the team responsible for the graphic design of Rubel's album from start to finish, we handcrafted the visual communication for "Carta de Maria," an unprecedented collaboration between the singer and Marina Sena. The project was inspired by the great classic duets of Brazilian music.`,
        media: [
          {
            _key: `gw08bxamtth5`,
            _type: `image`,
            asset: {
              _ref: `image-a5052779f7f39019fe0d2afe48e5f7781f36f073-3000x3000-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/a5052779f7f39019fe0d2afe48e5f7781f36f073-3000x3000.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `8ed1l4iktvhb`,
            _type: `image`,
            asset: {
              _ref: `image-580f274ef5a7ac88bad85d25b7d8c9ba4d12b16b-2160x2700-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/580f274ef5a7ac88bad85d25b7d8c9ba4d12b16b-2160x2700.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `t4h0oxa4tyj8`,
            _type: `image`,
            asset: {
              _ref: `image-219ec3c37fb25ba9a92fdb84a75af7d6eaf1aeb1-2160x2700-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/219ec3c37fb25ba9a92fdb84a75af7d6eaf1aeb1-2160x2700.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `em292q1nu08b`,
            _type: `image`,
            asset: {
              _ref: `image-cf8e44993fa76139f057549eba2754fb3aeee1fa-2048x2048-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/cf8e44993fa76139f057549eba2754fb3aeee1fa-2048x2048.png?w=1920&q=80&fit=max&auto=format`,
          },
          {
            _key: `rpy5tdnhu218`,
            _type: `image`,
            asset: {
              _ref: `image-30cb408743e97e79853c8f5d435a573a42fe2eca-1080x1920-png`,
              _type: `reference`,
            },
            columns: 12,
            url: `https://cdn.sanity.io/images/ujj2ztm9/production/30cb408743e97e79853c8f5d435a573a42fe2eca-1080x1920.png?w=1920&q=80&fit=max&auto=format`,
          },
        ],
        orderRank: `0|10007s:`,
        slug: `rubel-feat-marina-sena-carta-de-maria`,
        specs: [
          {
            _key: `95d567bc-fa96-46ce-8349-fe3cdc82a4fc`,
            key: `Créditos`,
            value: `Visual Identity / Graphic Design`,
          },
        ],
        title: `Rubel feat. Marina Sena, Carta de Maria (2025)`,
        type: {
          _createdAt: `2026-06-13T18:28:21Z`,
          _id: `ee4a287b-e5ea-4615-9d5c-b65d453d94d3`,
          _rev: `gPKpdWWWUWi3wmdwjDcpf1`,
          _type: `projectType`,
          _updatedAt: `2026-06-13T18:28:26Z`,
          name: `Projeto Gráfico`,
        },
      },
    ],
    projectTypes: [
      {
        _createdAt: `2026-06-13T18:28:21Z`,
        _id: `ee4a287b-e5ea-4615-9d5c-b65d453d94d3`,
        _rev: `gPKpdWWWUWi3wmdwjDcpf1`,
        _type: `projectType`,
        _updatedAt: `2026-06-13T18:28:26Z`,
        name: `Projeto Gráfico`,
      },
      {
        _createdAt: `2026-06-13T18:28:35Z`,
        _id: `f7a1a446-daa5-43b6-bb4c-90b4f4cf4c16`,
        _rev: `tnyYlxYwVJ82BGNx9AZhN0`,
        _type: `projectType`,
        _updatedAt: `2026-06-13T18:29:58Z`,
        name: `Film`,
      },
    ],
    sobre: {
      _createdAt: `2026-06-13T18:27:03Z`,
      _id: `sobre`,
      _rev: `Migl8jZGFCI4sjHYxvpAFA`,
      _system: { base: { id: `sobre`, rev: `tnyYlxYwVJ82BGNx9AZPLe` } },
      _type: `sobre`,
      _updatedAt: `2026-11-25T16:47:27Z`,
      content: `PURITANA.CO é um estúdio criativo multidisciplinar e produtora audiovisual, com foco nos processos colaborativos para o mercado da música, marcas e arte.`,
    },
    contato: {
      _createdAt: `2026-06-13T18:22:36Z`,
      _id: `contato`,
      _rev: `JO79x38gFDz7EOiXCv4ppK`,
      _system: { base: { id: `contato`, rev: `JO79x38gFDz7EOiXCv4lGS` } },
      _type: `contato`,
      _updatedAt: `2026-11-25T16:47:10Z`,
      email: `contato@puritana.co`,
      instagram: `@puritana.co`,
      instagramUrl: `https://www.instagram.com/puritana.co/`,
    },
    home: {
      items: [
        {
          _key: `001`,
          _type: `file`,
          url: `https://cdn.sanity.io/files/ujj2ztm9/production/f4f2520aac938277e7fabbbb24cdd018109aa9b8.mp4`,
          slug: `liniker-caju`,
          title: `Liniker, Caju (2024)`,
        },
        {
          _key: `002`,
          _type: `image`,
          url: `https://cdn.sanity.io/images/ujj2ztm9/production/830f2a56cdb897b3437562f6a7c31fdaf1ca2a1a-2926x4097.jpg?w=1920&q=80&fit=max&auto=format`,
          slug: `irmas-de-pau-gambiarra-chic-pt-2`,
          title: `Irmãs de Pau, Gambiarra Chic Pt. 2 (2025)`,
        },
        {
          _key: `003`,
          _type: `image`,
          url: `https://cdn.sanity.io/images/ujj2ztm9/production/2991bc8c2637fbbe33e7d44ea992b54a06936b67-2460x2460.png?w=1920&q=80&fit=max&auto=format`,
          slug: `zuca-a-casa-da-musica-brasileira`,
          title: `ZUCA, A Casa da Música Brasileira (2024)`,
        },
        {
          _key: `004`,
          _type: `image`,
          url: `https://cdn.sanity.io/images/ujj2ztm9/production/24dfaf812cfa0ab8feac6d1de9dfbd8d07634129-1440x1080.jpg?w=1920&q=80&fit=max&auto=format`,
          slug: `ludmilla-fragmentos`,
          title: `Ludmilla, Fragmentos (2025)`,
        },
        {
          _key: `005`,
          _type: `image`,
          url: `https://cdn.sanity.io/images/ujj2ztm9/production/c7761871dbc61d691e867493919941abc1fe3b3f-3456x2234.jpg?w=1920&q=80&fit=max&auto=format`,
          slug: `jup-do-bairro-juizo-final`,
          title: `Jup do Bairro, Juízo Final (2025)`,
        },
        {
          _key: `006`,
          _type: `image`,
          url: `https://cdn.sanity.io/images/ujj2ztm9/production/34378555908a42c2135a537a97b99171a7e8994a-2160x2880.png?w=1920&q=80&fit=max&auto=format`,
          slug: `mondepars-alda`,
          title: `Mondepars, Alda (2026)`,
        },
        {
          _key: `007`,
          _type: `image`,
          url: `https://cdn.sanity.io/images/ujj2ztm9/production/12d58f9699684be14e5af500db2511a9df34ffb4-3000x3000.png?w=1920&q=80&fit=max&auto=format`,
          slug: `rubel-beleza-mas-agora-a-gente-faz-o-que-com-isso`,
          title: `Rubel, Beleza. Mas Agora a Gente Faz o Que Com Isso? (2025)`,
        },
        {
          _key: `008`,
          _type: `image`,
          url: `https://cdn.sanity.io/images/ujj2ztm9/production/9e569ef74f72d84ff7286a6962026f259c51338c-2480x3508.png?w=1920&q=80&fit=max&auto=format`,
          slug: `silva-rolidei`,
          title: `Silva, Rolidei (2026)`,
        },
        {
          _key: `009`,
          _type: `image`,
          url: `https://cdn.sanity.io/images/ujj2ztm9/production/9449ff1296f90a726f7842c0cbdcf38c29e6b7f8-5334x7111.jpg?w=1920&q=80&fit=max&auto=format`,
          slug: `globo-globeleza-campaign`,
          title: `Globo, Globeleza Campaign (2026)`,
        },
        {
          _key: `010`,
          _type: `image`,
          url: `https://cdn.sanity.io/images/ujj2ztm9/production/8203ef6d3ab91a38a5a798f00c7b34ea27727cb4-6240x4160.png?w=1920&q=80&fit=max&auto=format`,
          slug: `globo-bad-bunny-superbowl-halftime`,
          title: `Globo, Bad Bunny SuperBowl Halftime (2026)`,
        },
        {
          _key: `011`,
          _type: `image`,
          url: `https://cdn.sanity.io/images/ujj2ztm9/production/3ba2204f20eff1d4693a84516b65733b83152e8a-3779x2519.jpg?w=1920&q=80&fit=max&auto=format`,
          slug: `globo-a-nobreza-do-amor`,
          title: `Globo, A Nobreza do Amor (2026)`,
        },
        {
          _key: `012`,
          _type: `image`,
          url: `https://cdn.sanity.io/images/ujj2ztm9/production/1f4c1787fdfe32a461ec5460b4b9f0fbeb81ef36-1080x1440.png?w=1920&q=80&fit=max&auto=format`,
          slug: `jao-super-tourbook`,
          title: `Jão, "SUPER" Tourbook (2025)`,
        },
        {
          _key: `013`,
          _type: `image`,
          url: `https://cdn.sanity.io/images/ujj2ztm9/production/5f4524b36912d5c68175bc6ae78f7657332f8a25-1080x1440.png?w=1920&q=80&fit=max&auto=format`,
          slug: `jao-super-tourbook`,
          title: `Jão, "SUPER" Tourbook (2025)`,
        },
        {
          _key: `014`,
          _type: `file`,
          url: `https://cdn.sanity.io/files/ujj2ztm9/production/8986fb21868e6a2915d17140ba28d7559b6ca0e5.mp4`,
          slug: `gilberto-gil-raca-humana-reloaded`,
          title: `Gilberto Gil, Raça Humana Reloaded (2025)`,
        },
        {
          _key: `015`,
          _type: `image`,
          url: `https://cdn.sanity.io/images/ujj2ztm9/production/61b76b2e34386391a6029426ecb19ca307aa4a9c-1080x1350.png?w=1920&q=80&fit=max&auto=format`,
        },
        {
          _key: `016`,
          _type: `image`,
          url: `https://cdn.sanity.io/images/ujj2ztm9/production/219ec3c37fb25ba9a92fdb84a75af7d6eaf1aeb1-2160x2700.png?w=1920&q=80&fit=max&auto=format`,
        },
        {
          _key: `017`,
          _type: `image`,
          url: `https://cdn.sanity.io/images/ujj2ztm9/production/fae60c5dd2d890b5e594393bad65e2117dae917e-1920x1080.jpg?w=1920&q=80&fit=max&auto=format`,
        },
      ],
    },
  },
  oh = `data:image/svg+xml,%3csvg%20width='343'%20height='347'%20viewBox='0%200%20343%20347'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M197.243%200H0V108.92H197.243V0Z'%20fill='black'/%3e%3cpath%20d='M197.243%20144.614H0V246.239H197.243V144.614Z'%20fill='black'/%3e%3cpath%20d='M197.243%20281.927H0V346.496H197.243V281.927Z'%20fill='black'/%3e%3cpath%20d='M232.93%20246.208C234.181%20246.251%20235.408%20246.397%20236.666%20246.397C294.056%20246.397%20340.69%20201.143%20342.674%20144.614H232.93V246.214V246.208Z'%20fill='black'/%3e%3cpath%20d='M232.93%200.201456C234.181%200.152618%20235.408%200%20236.666%200C294.056%200%20340.69%2048.4285%20342.674%20108.92H232.93V0.195355V0.201456Z'%20fill='black'/%3e%3c/svg%3e`,
  sh = {
    page: `_page_r48mw_1`,
    logo: `_logo_r48mw_10`,
    text: `_text_r48mw_15`,
    wordClip: `_wordClip_r48mw_26`,
    word: `_word_r48mw_26`,
  },
  ch = [0.22, 1, 0.36, 1],
  lh = [{ x: `-100%` }, { x: `100%` }, { y: `-100%` }, { y: `100%` }];
function uh() {
  let e = ah.sobre.content.split(/\s+/).filter(Boolean);
  return (0, O.jsxs)(`main`, {
    className: sh.page,
    children: [
      (0, O.jsx)(qu.img, {
        src: oh,
        alt: ``,
        className: sh.logo,
        initial: { scale: 0.9, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
        transition: { duration: 0.8, delay: 0.15, ease: ch },
      }),
      (0, O.jsx)(`p`, {
        className: sh.text,
        children: e.map((t, n) =>
          (0, O.jsxs)(
            b.Fragment,
            {
              children: [
                (0, O.jsx)(`span`, {
                  className: sh.wordClip,
                  children: (0, O.jsx)(qu.span, {
                    className: sh.word,
                    initial: lh[Math.floor(Math.random() * lh.length)],
                    animate: { x: 0, y: 0 },
                    transition: {
                      duration: 1.25,
                      delay: 0.15 + n * 0.05,
                      ease: ch,
                    },
                    children: t,
                  }),
                }),
                n < e.length - 1 ? ` ` : ``,
              ],
            },
            n,
          ),
        ),
      }),
    ],
  });
}
var dh = {
    page: `_page_jp9qn_6`,
    list: `_list_jp9qn_14`,
    row: `_row_jp9qn_20`,
    value: `_value_jp9qn_26`,
    valueInner: `_valueInner_jp9qn_34`,
    first: `_first_jp9qn_70`,
  },
  fh = window.matchMedia(`(max-width: 550px)`).matches,
  ph = fh ? 30 : 40,
  mh = 0,
  hh = 0;
function gh(e, t) {
  let n = document.createElement(`canvas`).getContext(`2d`);
  return ((n.font = t), n.measureText(e).width);
}
function _h() {
  let e = getComputedStyle(document.documentElement),
    t = parseFloat(e.fontSize),
    n = e.getPropertyValue(`--text-xxl`).trim();
  return `800 ${n.endsWith(`rem`) ? parseFloat(n) * t : parseFloat(n)}px "Helvetica Now Text", sans-serif`;
}
function vh(e) {
  let t = (0, b.useRef)(null),
    [n, r] = (0, b.useState)(() => e.length);
  return (
    (0, b.useLayoutEffect)(() => {
      let n = t.current;
      if (!n) return;
      let i = () => {
          let t = _h(),
            i = Math.max(...e.map((e) => gh(e, t))),
            a = n.offsetWidth,
            o = n.offsetHeight,
            s = Math.floor(o / ph),
            c = Math.max(e.length, Math.floor(s / e.length) * e.length),
            l = o / c,
            u = (a - i - mh) / (c - 1) + hh;
          (n.style.setProperty(`--contact-row-height`, `${l}px`),
            fh || n.style.setProperty(`--contact-step`, `${u}px`),
            r(c));
        },
        a = new ResizeObserver(i);
      return (a.observe(n), i(), () => a.disconnect());
    }, []),
    { listRef: t, rows: n }
  );
}
var yh = ah,
  bh = [0.22, 1, 0.36, 1],
  { instagram: xh, instagramUrl: Sh, phone: Ch, email: wh } = yh.contato,
  Th = [
    xh ? { value: xh, href: Sh, newTab: !!Sh } : null,
    Ch ? { value: Ch, href: `tel:${Ch}` } : null,
    wh ? { value: wh, href: `mailto:${wh}` } : null,
  ].filter(Boolean);
function Eh() {
  let { listRef: e, rows: t } = vh(Th.map((e) => e.value));
  return (0, O.jsx)(`div`, {
    className: dh.page,
    children: (0, O.jsx)(`main`, {
      ref: e,
      className: dh.list,
      children: Array.from({ length: t }, (e, t) => {
        let n = Th[t % Th.length];
        return (0, O.jsx)(
          `div`,
          {
            className: `${dh.row}${t % Th.length === 0 ? ` ${dh.first}` : ``}`,
            children: (0, O.jsx)(`span`, {
              className: dh.value,
              style: { marginLeft: `calc(${t} * var(--contact-step))` },
              children: (0, O.jsx)(qu.span, {
                className: dh.valueInner,
                initial: { x: `-100%` },
                animate: { x: 0 },
                transition: {
                  duration: 1.25,
                  delay: 0.15 + t * 0.08,
                  ease: bh,
                },
                children: n.href
                  ? (0, O.jsx)(Im, {
                      href: n.href,
                      ...(n.newTab
                        ? { target: `_blank`, rel: `noreferrer` }
                        : {}),
                      children: n.value,
                    })
                  : n.value,
              }),
            }),
          },
          t,
        );
      }),
    }),
  });
}
var Dh = 0.12,
  Oh = 25,
  kh = 0.7,
  Ah = `is-scrolling`,
  jh = 1.5;
function Mh(e, t, n, r) {
  let { parallaxFactors: i, onRecycle: a, disableAppearScale: o } = r ?? {},
    s = (0, b.useRef)([]),
    c = (0, b.useRef)(null),
    l = (0, b.useRef)(null);
  return (
    (0, b.useEffect)(() => {
      let r = e.current;
      if (!r) return;
      let u = t.map((e) => e.current).filter(Boolean);
      if (u.length === 0) return;
      s.current = u.map(() => ({ visualTop: 0, itemHeight: 0, isVisible: !1 }));
      let d = [],
        f = [],
        p = 0,
        m = 0,
        h = !1,
        g = Array(u.length).fill(NaN),
        _ = 0,
        v = 0,
        y,
        b = Array(u.length).fill(!1),
        x = Array(u.length).fill(1);
      function S() {
        ((m = u[0].offsetTop),
          (d = u.map((e) => e.offsetTop - m)),
          (f = u.map((e) => e.offsetHeight)));
        let e = u[u.length - 1];
        ((p = e.offsetTop + e.offsetHeight - m), (h = !0));
      }
      let C = u
        .flatMap((e) =>
          e instanceof HTMLImageElement || e instanceof HTMLVideoElement
            ? [e]
            : Array.from(e.querySelectorAll(`img, video`)),
        )
        .filter((e) =>
          e instanceof HTMLImageElement ? !e.complete : e.readyState < 1,
        );
      if (C.length === 0) S();
      else {
        let e = 0;
        C.forEach((t) => {
          t.addEventListener(
            t instanceof HTMLImageElement ? `load` : `loadedmetadata`,
            () => {
              ++e === C.length && S();
            },
            { once: !0 },
          );
        });
      }
      let w = new ResizeObserver(S);
      w.observe(r);
      function ee() {
        if (h && p > 0) {
          let e = c.current;
          if (e) {
            let t = e(v, _, p);
            t !== null &&
              ((_ = t.target), t.done && ((v = t.current), (c.current = null)));
          }
          v += (_ - v) * Dh;
          let t = Math.abs(_ - v) > jh;
          r.classList.toggle(Ah, t);
          let h = ((v % p) + p) % p,
            y = r.clientHeight;
          (u.forEach((e, t) => {
            let r = i ? (i[t % i.length] ?? 0) : 0,
              c = (((d[t] - h) % p) + p) % p,
              l = f[t],
              _ = 1 - r,
              S = (r * (y - l)) / 2;
            (c > (y - S) / _ - m && (c -= p), c < (-l - S) / _ - m && (c += p));
            let C = c - d[t],
              w = d[t] + m + C + l / 2,
              ee = C + r * (y / 2 - w),
              te = d[t] + m + ee,
              ne = te + l > 0 && te < y;
            (ne && !b[t] && ((e.style.opacity = `1`), o || (x[t] = 0)),
              !ne && b[t] && ((e.style.opacity = `0`), o || (x[t] = 0)),
              (b[t] = ne));
            let T = 1;
            if (ne && x[t] < 1) {
              x[t] = Math.min(1, x[t] + 1 / Oh);
              let e = 1 - (1 - x[t]) ** 3;
              T = kh + (1 - kh) * e;
            }
            s.current[t] = { visualTop: te, itemHeight: f[t], isVisible: ne };
            let re = T < 1 ? ` scale(${T.toFixed(4)})` : ``;
            if (((e.style.transform = n.current(t, ee) + re), a)) {
              let n = Math.round((C + v) / p);
              n !== g[t] && ((g[t] = n), a(e, t, t + n * u.length));
            }
          }),
            l.current?.(s.current, y));
        }
        y = requestAnimationFrame(ee);
      }
      let te = () => {
          c.current && ((c.current = null), (_ = v));
        },
        ne = (e) => {
          (e.preventDefault(), te(), (_ += e.deltaY));
        },
        T = 0,
        re = (e) => {
          (te(), (T = e.touches[0].clientY));
        },
        ie = (e) => {
          (e.preventDefault(),
            (_ += T - e.touches[0].clientY),
            (T = e.touches[0].clientY));
        };
      return (
        r.addEventListener(`wheel`, ne, { passive: !1 }),
        r.addEventListener(`touchstart`, re, { passive: !0 }),
        r.addEventListener(`touchmove`, ie, { passive: !1 }),
        (y = requestAnimationFrame(ee)),
        () => {
          (r.removeEventListener(`wheel`, ne),
            r.removeEventListener(`touchstart`, re),
            r.removeEventListener(`touchmove`, ie),
            cancelAnimationFrame(y),
            w.disconnect(),
            r.classList.remove(Ah));
        }
      );
    }, [t]),
    { perItemRef: s, scrollDriverRef: c, onAfterTickRef: l }
  );
}
var Nh = {
    grid: `_grid_1xzmt_1`,
    row: `_row_1xzmt_9`,
    cell: `_cell_1xzmt_17`,
    cellImage: `_cellImage_1xzmt_24`,
  },
  Ph = 3800;
function Fh(e) {
  let t = 0,
    n = 1,
    r = e;
  for (let i = 0; i < 8; i++) {
    let i = r * (3 * 0.16 * (1 - r) ** 2 + 3 * 0.3 * r * (1 - r) + r ** 2);
    if (Math.abs(i - e) < 1e-5) break;
    (i < e ? (t = r) : (n = r), (r = (t + n) / 2));
  }
  return r * (3 + r * (r - 3));
}
function Ih(e, t, n, r, i) {
  let { intro: a } = i,
    { scrollDriverRef: o, onAfterTickRef: s } = e;
  (0, b.useEffect)(() => {
    if (!a) return;
    let e = t.current;
    if (!e) return;
    let n = e.clientHeight * (a.viewportMultiple ?? 5),
      r = n,
      i = null;
    return (
      (o.current = (e, t, o) => {
        if (a.startRef && !a.startRef.current) return { current: e, target: e };
        i === null &&
          ((i = performance.now()), o > 0 && (r = Math.ceil(n / o) * o));
        let s = Math.min((performance.now() - i) / Ph, 1),
          c = -r * Fh(s);
        return s >= 1
          ? (a.onComplete?.(), { current: e, target: -r, done: !0 })
          : { current: c, target: c };
      }),
      () => {
        o.current = null;
      }
    );
  }, []);
  let c = (0, b.useRef)({ index: -1, sides: [] }),
    l = (0, b.useRef)({ index: -1, sides: [] });
  (0, b.useEffect)(() => {
    let e = (e) =>
      (e ?? []).map(() => (Math.random() < 0.5 ? `left` : `right`));
    return (
      (s.current = (t, i) => {
        let a = -1,
          o = -1;
        (t.forEach((e, t) => {
          let n = e.itemHeight;
          n <= 0 ||
            (e.visualTop < 0 && e.visualTop > -n && (a = t),
            e.visualTop > i - n && e.visualTop < i && (o = t));
        }),
          a !== c.current.index && (c.current = { index: a, sides: e(r[a]) }),
          o !== l.current.index && (l.current = { index: o, sides: e(r[o]) }),
          t.forEach((e, t) => {
            let s = n[t]?.current;
            if (!s) return;
            let u = e.itemHeight;
            if (t === a) {
              let n = Math.min(Math.max(1 + e.visualTop / u, 0), 1);
              ((s.style.transformOrigin = `top`),
                (s.style.transform = `translateY(${-s.offsetTop}px) scaleY(${n.toFixed(4)})`));
              let i = `scaleX(${n.toFixed(4)})`;
              r[t]?.forEach((e, t) => {
                if (!e?.current) return;
                let n = c.current.sides[t] ?? `right`;
                ((e.current.style.transformOrigin = `top ${n}`),
                  (e.current.style.transform = i));
              });
            } else if (t === o) {
              let n = Math.min(Math.max((i - e.visualTop) / u, 0), 1);
              ((s.style.transformOrigin = `bottom`),
                (s.style.transform = `translateY(${i - u - s.offsetTop}px) scaleY(${n.toFixed(4)})`));
              let a = `scaleX(${n.toFixed(4)})`;
              r[t]?.forEach((e, t) => {
                if (!e?.current) return;
                let n = l.current.sides[t] ?? `right`;
                ((e.current.style.transformOrigin = `bottom ${n}`),
                  (e.current.style.transform = a));
              });
            } else
              ((s.style.transformOrigin = ``),
                r[t]?.forEach((e) => {
                  e?.current &&
                    ((e.current.style.transformOrigin = ``),
                    (e.current.style.transform = ``));
                }));
          }));
      }),
      () => {
        s.current = null;
      }
    );
  }, [n, r]);
}
var Lh = ah.home.items,
  Rh = 768,
  zh = [
    [1, 0, 1, 0],
    [0, 1, 0, 1],
    [0, 1, 1, 0],
    [1, 0, 0, 1],
  ],
  Bh = [
    [1, 0],
    [0, 1],
    [1, 1],
  ];
function Vh(e) {
  let t = [],
    n = 0,
    r = 0;
  for (; n < Lh.length;) {
    let i = e[r % e.length].map((e) => (e && n < Lh.length ? Lh[n++] : null));
    (t.push(i), r++);
  }
  return t;
}
function Hh(e = Rh) {
  let [t, n] = (0, b.useState)(
    () => window.matchMedia(`(max-width: ${e}px)`).matches,
  );
  return (
    (0, b.useEffect)(() => {
      let t = window.matchMedia(`(max-width: ${e}px)`),
        r = () => n(t.matches);
      return (
        t.addEventListener(`change`, r),
        () => t.removeEventListener(`change`, r)
      );
    }, [e]),
    t
  );
}
function Uh({ onImagesLoaded: e, ready: t = !0 }) {
  let n = (0, b.useRef)(null),
    r = he(),
    i = Gf(),
    a = Hh();
  (0, b.useEffect)(() => {
    if (r) return (r.stop(), () => r.start());
  }, [r]);
  let o = (0, b.useMemo)(() => Vh(a ? Bh : zh), [a]),
    s = (0, b.useMemo)(() => o.map(() => (0, b.createRef)()), [o]),
    c = (0, b.useMemo)(
      () => o.map((e) => e.map((e) => (e ? (0, b.createRef)() : null))),
      [o],
    ),
    l = (0, b.useRef)((e, t) => `translateY(${t}px)`),
    u = (0, b.useRef)(t);
  ((0, b.useEffect)(() => {
    u.current = t;
  }, [t]),
    Ih(Mh(n, s, l, { disableAppearScale: !0 }), n, s, c, {
      intro: { viewportMultiple: 5, startRef: u },
    }));
  let d = (0, b.useRef)(e);
  (0, b.useEffect)(() => {
    d.current = e;
  }, [e]);
  let f = (0, b.useRef)(0),
    p = (0, b.useCallback)(() => {
      ((f.current += 1), f.current >= Lh.length && d.current?.());
    }, []);
  (0, b.useEffect)(() => {
    Lh.length === 0 && d.current?.();
  }, []);
  let m = (0, b.useCallback)(
    (e, t) => {
      (e.preventDefault(), !(!u.current || !t) && i(`/projetos/${t}`));
    },
    [i],
  );
  return (0, O.jsx)(`main`, {
    className: Nh.grid,
    ref: n,
    children: o.map((e, t) =>
      (0, O.jsx)(
        `div`,
        {
          className: Nh.row,
          ref: s[t],
          children: e.map((e, n) =>
            e
              ? (0, O.jsx)(
                  `a`,
                  {
                    href: e.slug ? `/projetos/${e.slug}` : `#`,
                    className: Nh.cell,
                    onClick: (t) => m(t, e.slug),
                    children:
                      e._type === `file`
                        ? (0, O.jsx)(`video`, {
                            ref: c[t][n],
                            src: e.url,
                            className: Nh.cellImage,
                            autoPlay: !0,
                            muted: !0,
                            loop: !0,
                            playsInline: !0,
                            onLoadedData: p,
                            onError: p,
                          })
                        : (0, O.jsx)(`img`, {
                            ref: c[t][n],
                            src: e.url,
                            alt: e.title ?? ``,
                            className: Nh.cellImage,
                            onLoad: p,
                            onError: p,
                          }),
                  },
                  e._key,
                )
              : (0, O.jsx)(`div`, { className: Nh.cell }, `empty-${t}-${n}`),
          ),
        },
        t,
      ),
    ),
  });
}
var Wh = {
    overlay: `_overlay_wzr6l_1`,
    mediaColumn: `_mediaColumn_wzr6l_16`,
    single: `_single_wzr6l_27`,
    mediaItem: `_mediaItem_wzr6l_34`,
    info: `_info_wzr6l_47`,
    description: `_description_wzr6l_63`,
    specs: `_specs_wzr6l_68`,
    specRow: `_specRow_wzr6l_77`,
  },
  Gh = ah;
function Kh(e) {
  return {
    gridColumn: `span ${Math.min(12, Math.max(1, Math.round(e ?? 12)))}`,
  };
}
function qh({ url: e, columns: t }) {
  return (0, O.jsx)(`video`, {
    src: e,
    autoPlay: !0,
    loop: !0,
    muted: !0,
    playsInline: !0,
    className: Wh.mediaItem,
    style: Kh(t),
    onClick: (e) => {
      e.stopPropagation();
      let t = e.currentTarget;
      (t.muted &&
        document.querySelectorAll(`video`).forEach((e) => {
          e !== t && (e.muted = !0);
        }),
        (t.muted = !t.muted));
    },
  });
}
function Jh() {
  let { slug: e } = Yf(),
    t = Gf(),
    n = he(),
    [r, i] = xd(),
    a = (0, b.useRef)(null),
    o = Gh.projects.find((t) => t.slug === e),
    s = o?.media ?? [],
    c = async () => {
      (await i(r.current, { opacity: 0 }, { duration: 0.4 }), t(`/projetos`));
    };
  return (
    (0, b.useEffect)(
      () => (
        n?.stop(),
        () => {
          n?.start();
        }
      ),
      [n],
    ),
    (0, b.useLayoutEffect)(() => {
      let e = r.current,
        t = a.current;
      if (!e || !t) return;
      let n = parseFloat(getComputedStyle(t).paddingTop),
        i = !1,
        o = () => {
          i || (e.scrollTop = n);
        };
      o();
      let s = Array.from(t.querySelectorAll(`img, video`)).filter((e) =>
        e instanceof HTMLImageElement ? !e.complete : e.readyState < 1,
      );
      s.forEach((e) => {
        e.addEventListener(
          e instanceof HTMLImageElement ? `load` : `loadedmetadata`,
          o,
          { once: !0 },
        );
      });
      let c = () => {
        i = !0;
      };
      return (
        e.addEventListener(`wheel`, c, { once: !0 }),
        e.addEventListener(`touchstart`, c, { once: !0 }),
        () => {
          ((i = !0),
            s.forEach((e) =>
              e.removeEventListener(
                e instanceof HTMLImageElement ? `load` : `loadedmetadata`,
                o,
              ),
            ),
            e.removeEventListener(`wheel`, c),
            e.removeEventListener(`touchstart`, c));
        }
      );
    }, [e]),
    (0, b.useEffect)(() => {
      let e = (e) => {
        e.key === `Escape` && c();
      };
      return (
        window.addEventListener(`keydown`, e),
        () => window.removeEventListener(`keydown`, e)
      );
    }, [t]),
    o
      ? (0, O.jsxs)(qu.div, {
          ref: r,
          className: Wh.overlay,
          "data-lenis-prevent": !0,
          onClick: c,
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.4 },
          children: [
            (0, O.jsx)(`div`, {
              className: `${Wh.mediaColumn} ${s.length === 1 ? Wh.single : ``}`,
              ref: a,
              children: s.map((e) =>
                e._type === `image`
                  ? (0, O.jsx)(
                      `img`,
                      {
                        src: e.url,
                        alt: ``,
                        decoding: `async`,
                        className: Wh.mediaItem,
                        style: Kh(e.columns),
                        onClick: (e) => e.stopPropagation(),
                      },
                      e._key,
                    )
                  : (0, O.jsx)(qh, { url: e.url, columns: e.columns }, e._key),
              ),
            }),
            (o.description || o.specs?.length) &&
              (0, O.jsxs)(`div`, {
                className: Wh.info,
                onClick: (e) => e.stopPropagation(),
                children: [
                  o.description &&
                    (0, O.jsx)(`p`, {
                      className: Wh.description,
                      children: o.description,
                    }),
                  o.specs &&
                    o.specs.length > 0 &&
                    (0, O.jsx)(`dl`, {
                      className: Wh.specs,
                      children: o.specs.map((e) =>
                        (0, O.jsxs)(
                          `div`,
                          {
                            className: Wh.specRow,
                            children: [
                              (0, O.jsx)(`dt`, { children: e.key }),
                              (0, O.jsx)(`dd`, { children: e.value }),
                            ],
                          },
                          e._key,
                        ),
                      ),
                    }),
                ],
              }),
          ],
        })
      : null
  );
}
function Yh(e, t, n, r) {
  Mh(e, t, n, r);
}
var Xh = {
    list: `_list_hqo6l_17`,
    row: `_row_hqo6l_42`,
    separator: `_separator_hqo6l_48`,
    content: `_content_hqo6l_54`,
    contentLeft: `_contentLeft_hqo6l_65`,
    textClip: `_textClip_hqo6l_79`,
    indexClip: `_indexClip_hqo6l_87`,
    typeClip: `_typeClip_hqo6l_92`,
  },
  Zh = { hidden: {}, visible: { transition: { staggerChildren: 0.03 } } },
  Qh = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } },
  $h = {
    hidden: { scaleX: 0 },
    visible: {
      scaleX: 1,
      transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] },
    },
  },
  eg = {
    hidden: { x: `-100%` },
    visible: {
      x: `0%`,
      transition: { duration: 1.6, ease: [0.23, 1, 0.32, 1] },
    },
  };
function tg() {
  let e = ah.projects.length * 40;
  return Math.max(1, Math.ceil((2 * window.innerHeight) / e));
}
function ng(e, t, n) {
  e.style.setProperty(`--step`, String(((n % 7) + 7) % 7));
}
function rg() {
  let e = Gf(),
    t = he(),
    n = (0, b.useRef)(null),
    [r] = (0, b.useState)(tg),
    i = (0, b.useMemo)(
      () => Array.from({ length: r }, () => ah.projects).flat(),
      [r],
    ),
    a = (0, b.useMemo)(() => i.map(() => (0, b.createRef)()), [i]),
    o = (0, b.useRef)((e, t) => `translateY(${t}px)`);
  return (
    (0, b.useEffect)(() => {
      if (t) return (t.stop(), () => t.start());
    }, [t]),
    Yh(n, a, o, { onRecycle: ng }),
    (0, O.jsxs)(O.Fragment, {
      children: [
        (0, O.jsx)(qu.main, {
          ref: n,
          className: Xh.list,
          variants: Zh,
          initial: `hidden`,
          animate: `visible`,
          children: i.map((t, n) => {
            let r = n % ah.projects.length;
            return (0, O.jsxs)(
              qu.div,
              {
                ref: a[n],
                className: Xh.row,
                variants: Qh,
                "aria-hidden": n >= ah.projects.length,
                onClick: () => e(`/projetos/${t.slug}`),
                style: { "--step": r % 7 },
                children: [
                  (0, O.jsx)(qu.div, { className: Xh.separator, variants: $h }),
                  (0, O.jsxs)(`div`, {
                    className: Xh.content,
                    children: [
                      (0, O.jsxs)(`div`, {
                        className: `${Xh.contentLeft}`,
                        children: [
                          (0, O.jsx)(`div`, {
                            className: `${Xh.textClip} ${Xh.indexClip}`,
                            children: (0, O.jsxs)(qu.span, {
                              variants: eg,
                              children: [`(`, r + 1, `)`],
                            }),
                          }),
                          (0, O.jsx)(`div`, {
                            className: `${Xh.textClip} ${Xh.typeClip}`,
                            children: (0, O.jsxs)(qu.span, {
                              variants: eg,
                              children: [`[`, t.type.name, `]`],
                            }),
                          }),
                        ],
                      }),
                      (0, O.jsx)(`div`, {
                        className: Xh.textClip,
                        children: (0, O.jsx)(qu.span, {
                          variants: eg,
                          children: t.title,
                        }),
                      }),
                    ],
                  }),
                ],
              },
              `${t._id}-${n}`,
            );
          }),
        }),
        (0, O.jsx)(yp, {}),
      ],
    })
  );
}
function ig({ onImagesLoaded: e, showLoading: t }) {
  let n = Hf(),
    r = `/` + n.pathname.split(`/`)[1],
    i = r === `/projetos`;
  return (0, O.jsx)(il, {
    mode: `wait`,
    children: (0, O.jsx)(
      qu.div,
      {
        initial: { opacity: +!!i },
        animate: { opacity: +!t },
        exit: { opacity: 0 },
        transition: { duration: 0.2 },
        children: (0, O.jsxs)(Sp, {
          location: n,
          children: [
            (0, O.jsx)(bp, {
              path: `/`,
              element: (0, O.jsx)(Uh, { onImagesLoaded: e, ready: !t }),
            }),
            (0, O.jsx)(bp, {
              path: `/projetos`,
              element: (0, O.jsx)(rg, {}),
              children: (0, O.jsx)(bp, {
                path: `:slug`,
                element: (0, O.jsx)(Jh, {}),
              }),
            }),
            (0, O.jsx)(bp, { path: `/sobre`, element: (0, O.jsx)(uh, {}) }),
            (0, O.jsx)(bp, { path: `/contato`, element: (0, O.jsx)(Eh, {}) }),
          ],
        }),
      },
      r,
    ),
  });
}
function ag() {
  let e = (0, b.useRef)(null),
    t = new URLSearchParams(window.location.search).get(`loading`),
    n = t !== null,
    r = n && t !== `` ? Number(t) : 400,
    [i, a] = (0, b.useState)(() => n || window.location.pathname === `/`),
    [o, s] = (0, b.useState)(!1),
    [c, l] = (0, b.useState)(() => n || window.location.pathname === `/`),
    u = (0, b.useCallback)(() => {
      setTimeout(() => s(!0), r);
    }, []),
    d = (0, b.useCallback)(() => {
      l(!1);
    }, []),
    f = (0, b.useCallback)(() => {
      a(!1);
    }, []);
  return (0, O.jsxs)(lm, {
    children: [
      (0, O.jsx)(Hm, { logoImgRef: e, hidden: c }),
      i &&
        (0, O.jsx)(ih, {
          imagesLoaded: o,
          logoImgRef: e,
          onPMarkLanded: d,
          onExitComplete: f,
        }),
      (0, O.jsx)(ig, { onImagesLoaded: i ? u : void 0, showLoading: i }),
    ],
  });
}
((history.scrollRestoration = `manual`),
  (0, x.createRoot)(document.getElementById(`root`)).render(
    (0, O.jsx)(b.StrictMode, {
      children: (0, O.jsx)(k, { root: !0, children: (0, O.jsx)(ag, {}) }),
    }),
  ));
