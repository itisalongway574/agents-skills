// Talent 橫幅背景視差滾動效果
/* Parallax .talent_bg : scale 1.3 -> 1 + Y -12% -> 0.
   Debut : haut du bandeau au bas de l'ecran. Fin : haut du bandeau en haut de l'ecran, OU fin de page
   si elle arrive avant (la section est pres du bas : sans ca l'anim plafonnait a mi-course).
   Progression lue sur getBoundingClientRect a chaque frame, pas de ScrollTrigger : les pins hero/
   manifesto, crees plus tard, fausseraient ses bornes. |Y| <= (scale-1)/2 -> l'image couvre toujours
   le bandeau (overflow:hidden). rAF actif seulement quand le bandeau est proche du viewport. */
(function () {
  if (window.__talentParallax) return;
  window.__talentParallax = 1;
  var S0 = 1.3,
    Y0 = -12;
  function init() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document
      .querySelectorAll(".section_talent .talent_banner")
      .forEach(function (b) {
        var img = b.querySelector(".talent_bg");
        if (!img) return;
        var on = false,
          raf = 0,
          cur = -1;
        function tick() {
          var r = b.getBoundingClientRect(),
            vh = innerHeight;
          var maxS = document.documentElement.scrollHeight - vh;
          var endTop = Math.max(0, r.top - (maxS - scrollY));
          var p = Math.min(
            1,
            Math.max(0, (vh - r.top) / Math.max(1, vh - endTop)),
          );
          cur = cur < 0 ? p : cur + (p - cur) * 0.14;
          if (Math.abs(p - cur) < 0.0005) cur = p;
          var k = 1 - cur;
          img.style.transform =
            "translate3d(0," +
            (Y0 * k).toFixed(3) +
            "%,0) scale(" +
            (1 + (S0 - 1) * k).toFixed(4) +
            ")";
          raf = on || cur !== p ? requestAnimationFrame(tick) : 0;
        }
        new IntersectionObserver(
          function (e) {
            on = e[0].isIntersecting;
            if (on && !raf) raf = requestAnimationFrame(tick);
          },
          { rootMargin: "200px 0px" },
        ).observe(b);
        tick();
      });
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();
})();
