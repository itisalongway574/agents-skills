// Pillars 卡片 Sticky 堆疊高度與文字進退場動畫
/* Pillars (section_pillars) : pile de cartes sticky + surcouche JS.
   L'empilement est du position:sticky natif (classes pillars_card + combos is-pillar-*) :
   sans ce script la section reste correcte (tops de repli des combos).
   Ce script :
   1. calcule le decalage d'empilement pour que la pile terminee occupe l'ecran moins
      le padding lateral en haut et en bas (top de chaque carte + hauteur de .pillars_hold) ;
      en portrait, agrandit les cartes au lieu de les laisser au ratio ;
   2. pose la marge basse de sortie ((n-1-i) x 2rem) : la pile quitte l'ecran avec 2rem
      entre chaque carte au lieu de se tasser ;
   3. anime chaque mot (scrub) :
      - il monte depuis le bas de sa carte en grandissant (WORD_SCALE -> 1, origine bas-gauche)
        et se BLOQUE a STOP_AT (20 %) du haut de sa carte quand elle se colle ;
      - il reste bloque pendant toute la pile, puis DEBORDE du haut de sa carte (OVERFLOW) des que
        la carte SUIVANTE se decolle, sur 100vh de scroll pour tous (overflowLen) : meme vitesse,
        fins decalees comme les departs (vague reguliere).
        Derniere carte : pas de debordement, reste a STOP_AT.
      - Mobile (<= 767px) : montee et debordement reduits (MOBILE_MOTION).
   Hooks : [data-scene="pillars"] > .pillars_stack > .pillars_card > .pillars_word, .pillars_hold.
   N cartes : tout est calcule en bouclant sur le DOM.
   Dependance : GSAP + ScrollTrigger (window.VARSITY en priorite, comme hero/manifesto, sinon Webflow). */
(function () {
  var OUT_REM = 2; // ecart conserve entre deux cartes quand la pile part
  var OFF_MAX = 0.5; // decalage max (fraction de carte) avant le mode cartes hautes (portrait)
  var WORD_SCALE = 0.75; // echelle du mot au depart de sa montee (1 = pas de zoom)
  var STOP_AT = 0.2; // haut du mot bloque a 20 % de la hauteur de sa carte
  var OVERFLOW = 0.6; // debordement au-dessus du haut de la carte, en fraction de sa hauteur
  var MOBILE_MOTION = 0.5; // mobile : montee et debordement multiplies par ce facteur

  // Position de FLUX d'une carte (offsetTop d'une boite sticky integre son decalage de collage
  // sous Chrome) : reconstruite depuis le conteneur statique, les marges (fusionnees) et les hauteurs.
  function flowTop(card) {
    var stack = card.parentElement,
      y = stack.offsetTop,
      prevMb = 0;
    for (var k = 0; k < stack.children.length; k++) {
      var el = stack.children[k],
        cs = getComputedStyle(el);
      y += Math.max(parseFloat(cs.marginTop) || 0, prevMb);
      if (el === card) return y;
      y += el.offsetHeight;
      prevMb = parseFloat(cs.marginBottom) || 0;
    }
    return y;
  }
  function stickTop(c) {
    return parseFloat(c.style.top) || parseFloat(getComputedStyle(c).top) || 0;
  }
  function mb(c) {
    return parseFloat(getComputedStyle(c).marginBottom) || 0;
  }
  function pb(stack) {
    return parseFloat(getComputedStyle(stack).paddingBottom) || 0;
  }
  // Facteur de mouvement : relu a chaque refresh (fonctions de tween + invalidateOnRefresh).
  function motion() {
    return window.matchMedia("(max-width: 767px)").matches ? MOBILE_MOTION : 1;
  }
  // translateY qui place le haut de la boite du mot a frac x hauteur de carte (frac < 0 = au-dessus
  // du bord). offsetTop = mise en page, insensible au transform -> vaut a toute taille, portrait compris.
  function yAt(word, card, frac) {
    return frac * card.offsetHeight - word.offsetTop;
  }
  // Position (viewport) du bas de la pile a l'instant ou la carte c cesse d'etre sticky : une boite
  // sticky se decolle quand le bas de sa boite de MARGE atteint le bas du CONTENU de son conteneur.
  function unstickY(c, stack) {
    return stickTop(c) + c.offsetHeight + mb(c) + pb(stack);
  }
  // Longueur de scroll de CHAQUE debordement : 100vh, identique pour tous (meme vitesse).
  function overflowLen() {
    return window.innerHeight;
  }

  function setup(root) {
    if (root.__pillars) return;
    root.__pillars = true;
    var stack = root.querySelector(".pillars_stack");
    var cards = [].slice.call(root.querySelectorAll(".pillars_card"));
    var hold = root.querySelector(".pillars_hold");
    var n = cards.length;
    if (!stack || !n) return;
    var W = window;
    var gsap = (W.VARSITY && W.VARSITY.gsap) || W.gsap;
    var ST = (W.VARSITY && W.VARSITY.ScrollTrigger) || W.ScrollTrigger;
    var reduced =
      W.matchMedia && W.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1 + 2. Decalage calcule : off = ((H - 2*inset) / hauteur_carte - 1) / (n - 1).
    // Ecran portrait (mobile, tablette) : au ratio 1374/360 les cartes sont trop basses pour
    // remplir l'ecran meme sans se recouvrir. Le decalage est alors fige a OFF_MAX et c'est la
    // HAUTEUR de carte qui grandit pour que la pile terminee fasse 100svh - 2*inset.
    function fit() {
      var ch = (cards[0].offsetWidth * 360) / 1374; // hauteur au ratio, depuis la largeur
      if (!ch) return;
      var inset = parseFloat(getComputedStyle(stack).paddingLeft) || 0;
      var H = W.innerHeight,
        avail = H - 2 * inset;
      var off = n > 1 ? (avail / ch - 1) / (n - 1) : 0;
      var tall = off > OFF_MAX;
      if (tall) off = OFF_MAX;
      off = Math.max(0.02, off);
      var h = tall ? avail / (1 + (n - 1) * off) : ch;
      var pad = Math.max(0, (H - h * (1 + (n - 1) * off)) / 2);
      cards.forEach(function (c, i) {
        c.style.top = (pad + i * off * h).toFixed(1) + "px";
        c.style.marginBottom = (n - 1 - i) * OUT_REM + "rem";
        var w = c.querySelector(".pillars_word");
        var wordH = w
          ? 0.8468 * (parseFloat(getComputedStyle(w).fontSize) || 0)
          : 0;
        c.style.aspectRatio = tall ? "auto" : "";
        c.style.height = tall ? h.toFixed(1) + "px" : "";
        c.style.alignItems = tall ? "flex-start" : "";
        c.style.paddingTop = tall
          ? Math.max(0, (off * h - wordH) / 2).toFixed(1) + "px"
          : "";
      });
      if (hold) hold.style.height = pad.toFixed(1) + "px";
      // Reduced-motion : pas d'animation, le mot est pose a STOP_AT.
      if (reduced)
        cards.forEach(function (c) {
          var w = c.querySelector(".pillars_word");
          if (w)
            w.style.transform =
              "translateY(" + yAt(w, c, STOP_AT).toFixed(1) + "px)";
        });
    }
    fit();
    var lastW = W.innerWidth,
      lastH = W.innerHeight;
    W.addEventListener("resize", function () {
      if (W.innerWidth === lastW && W.innerHeight === lastH) return;
      lastW = W.innerWidth;
      lastH = W.innerHeight;
      fit();
      if (ST) ST.refresh();
    });

    // 3. Animation des mots.
    if (!gsap || !ST || reduced) return;
    cards.forEach(function (card, i) {
      var word = card.querySelector(".pillars_word");
      if (!word) return;
      // Montee + zoom, bloque a STOP_AT quand la carte se colle (course x motion() en mobile).
      gsap.fromTo(
        word,
        {
          y: function () {
            var s = yAt(word, card, STOP_AT);
            return s + motion() * (card.offsetHeight - s);
          },
          scale: WORD_SCALE,
          transformOrigin: "0% 100%",
        },
        {
          y: function () {
            return yAt(word, card, STOP_AT);
          },
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            // bornes en forme CHAINE (des nombres donnaient des bornes fausses)
            start: function () {
              return "top+=" + flowTop(card) + " bottom";
            },
            end: function () {
              return "top+=" + flowTop(card) + " " + stickTop(card) + "px";
            },
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
      // Debordement : des le decollage de la carte SUIVANTE, sur 100vh de scroll (identique pour
      // tous : meme vitesse ; amplitude x motion() en mobile). Derniere carte : aucun debordement.
      var next = cards[i + 1];
      if (next)
        gsap.fromTo(
          word,
          {
            y: function () {
              return yAt(word, card, STOP_AT);
            },
          },
          {
            y: function () {
              var s = yAt(word, card, STOP_AT);
              return s + motion() * (yAt(word, card, -OVERFLOW) - s);
            },
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: stack,
              start: function () {
                return "bottom " + unstickY(next, stack).toFixed(1) + "px";
              },
              end: function () {
                return (
                  "bottom " +
                  (unstickY(next, stack) - overflowLen()).toFixed(1) +
                  "px"
                );
              },
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
    });
    ST.refresh();
  }

  function init() {
    document.querySelectorAll('[data-scene="pillars"]').forEach(setup);
  }
  // Attend le moteur GSAP (script de site, ~3 s max) et les polices (hauteur du mot).
  function ready(t) {
    var W = window;
    if (!((W.VARSITY && W.VARSITY.gsap) || W.gsap) && t < 60)
      return setTimeout(function () {
        ready(t + 1);
      }, 50);
    (document.fonts && document.fonts.ready
      ? document.fonts.ready
      : Promise.resolve()
    ).then(init);
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", function () {
      ready(0);
    });
  else ready(0);
})();
