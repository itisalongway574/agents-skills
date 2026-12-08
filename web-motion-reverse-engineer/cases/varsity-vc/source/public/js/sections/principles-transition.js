// Principles 區塊進場與 Manifesto 背景溶解接軌轉場
/* Principles : reveal sticky + raccord manifesto (v3, 24/09/2026, meme modele que le proto).
   Structure : wrapper [data-manifesto-scope] > .cords-stage (canvas sticky) + .backers + .principles-section.
   .principles-section (margin-top -120svh, fond transparent) > .principles-stage (sticky, centre) > .principles,
   puis .principles-hold (course du reveal, 60svh) et .principles-rest (pause, 50svh).
   - reveal : .principles opacity 0->1 + scale .94->1, scrube sur la course de .principles-hold, a partir du
     moment ou le haut de la section touche le haut de l'ecran (20svh avant la fin du pin manifesto) ;
   - .backers (papier #F6F6F6 sur body blanc) se dissout pendant la remontee de la section et a fini a
     'top top', donc AVANT de se decoller (sinon son bord bas se verrait) ; scrub:true = sans retard ;
   - signature : l'anim DrawSVG de principles.js est gardee, redeclenchee quand le HAUT de .sig passe a 80 %
     de l'ecran ("top 80%"). Calcul sur la SECTION (meme formule que sigStart de src/signature.js) : .sig est
     dans un bloc sticky, ScrollTrigger mesurerait mal sa position. Elle reste a son decalage dans le stage
     pendant le collage ; si ce decalage est sous 80 % (90 % @1440x900), le passage a lieu au decollage.
     Jamais avant 75 % du reveal (contenu encore en fondu).
   principles.js cree ses triggers a la demande : on attend qu'ils existent puis on reprend la main.
   Depend de GSAP/ScrollTrigger (window.VARSITY sinon Webflow). */
(function () {
  function init() {
    var W = window,
      g = (W.VARSITY && W.VARSITY.gsap) || W.gsap,
      ST = (W.VARSITY && W.VARSITY.ScrollTrigger) || W.ScrollTrigger;
    var sec = document.querySelector(".principles-section");
    if (!sec) return;
    var content = sec.querySelector(".principles"),
      sig = sec.querySelector(".sig"),
      hold = sec.querySelector(".principles-hold");
    var stage = sec.querySelector(".principles-stage");
    var backers = document.querySelector(".backers");
    if (!g || !ST || !content || !hold) return;
    try {
      g.registerPlugin(ST);
    } catch (e) {}
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      content.style.opacity = "1";
      return;
    }
    function H() {
      return hold.offsetHeight;
    }
    function sigStart() {
      var minS = H() * 0.75;
      if (!stage) return "top top-=" + Math.round(minS);
      var off = 0,
        n = sig;
      while (n && n !== stage) {
        off += n.offsetTop;
        n = n.offsetParent;
      }
      if (n !== stage)
        off =
          sig.getBoundingClientRect().top - stage.getBoundingClientRect().top;
      var line = 0.8 * innerHeight,
        stuck = sec.offsetHeight - stage.offsetHeight;
      var s = Math.round(Math.max(minS, off - line + (off > line ? stuck : 0)));
      return "top top" + (s >= 0 ? "-=" + s : "+=" + -s);
    }
    function take(n) {
      var sigT = null;
      ST.getAll().forEach(function (t) {
        if (t.trigger === sig) sigT = t;
      });
      if (sig && !sigT && n < 60) {
        setTimeout(function () {
          take(n + 1);
        }, 100);
        return;
      }
      var anim = sigT && sigT.animation;
      // on retire le reveal de principles.js (trigger = section) et son declencheur de signature
      ST.getAll().forEach(function (t) {
        if (t.trigger === sec) t.kill();
      });
      if (sigT) sigT.kill(false, true);
      g.fromTo(
        content,
        { opacity: 0, scale: 0.94 },
        {
          opacity: 1,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sec,
            start: "top top",
            end: function () {
              return "+=" + H();
            },
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        },
      );
      if (backers) {
        g.fromTo(
          backers,
          { opacity: 1 },
          {
            opacity: 0,
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: sec,
              start: "top bottom",
              end: "top top",
              scrub: true,
              onUpdate: function (s) {
                backers.style.visibility =
                  s.progress >= 0.999 ? "hidden" : "visible";
              },
            },
          },
        );
      }
      if (anim) {
        ST.create({
          trigger: sec,
          invalidateOnRefresh: true,
          start: sigStart,
          onEnter: function () {
            anim.play();
          },
          onLeaveBack: function () {
            anim.reverse();
          },
        });
      }
      ST.refresh();
    }
    take(0);
  }
  if (document.readyState === "complete") init();
  else window.addEventListener("load", init);
})();
