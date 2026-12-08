// Footer 品牌字標 Clip-Path 捲動揭露動畫
/* Footer Varsity : revelation du wordmark au scroll (port de src/Footer.jsx).
   Hooks : section [data-scene="footer"] > .footer_wordmark
   Dependance : GSAP + ScrollTrigger (window.gsap de Webflow, sinon window.VARSITY).
   Le wordmark reste EN PLACE ; un clip-path le decouvre de bas en haut, scrube,
   complete pile au bas de page. Sans JS ou en reduced-motion : visible, pas d'anim. */
(function () {
  var host =
    document.currentScript &&
    document.currentScript.closest('[data-scene="footer"]');
  function init() {
    var W = window,
      V = W.VARSITY || {};
    var gsap = W.gsap || V.gsap,
      ST = W.ScrollTrigger || V.ScrollTrigger;
    var roots = host
      ? [host]
      : [].slice.call(document.querySelectorAll('[data-scene="footer"]'));
    if (!gsap || !ST || !roots.length) return;
    if (
      W.matchMedia &&
      W.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    gsap.registerPlugin(ST);
    roots.forEach(function (footer) {
      var wm = footer.querySelector(".footer_wordmark");
      if (!wm || footer.__footerRevealed) return;
      footer.__footerRevealed = true;
      // scrub : le clip se referme (bas -> haut) au fil du scroll
      gsap.fromTo(
        wm,
        { clipPath: "inset(100% 0 0 0)" },
        {
          clipPath: "inset(0% 0 0 0)",
          ease: "none",
          scrollTrigger: {
            trigger: footer,
            start: "top 80%",
            end: "bottom bottom",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        },
      );
      // l'image peut charger apres : on recale le trigger
      if (!wm.complete)
        wm.addEventListener(
          "load",
          function () {
            ST.refresh();
          },
          { once: true },
        );
    });
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();
})();
