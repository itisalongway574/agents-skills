// 導覽列滾動狀態與進場控制
(function () {
  function run() {
    var root = document.querySelector(".nav-wrap");
    if (!root) return;
    var dEl = root.querySelector("[data-nav-date]");
    var tEl = root.querySelector("[data-nav-time]");
    var dFmt, tFmt;
    try {
      dFmt = new Intl.DateTimeFormat("en-US", {
        timeZone: "Europe/Paris",
        month: "long",
        day: "numeric",
        year: "numeric",
      });
      tFmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Paris",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
    } catch (e) {}
    function tick() {
      var now = new Date();
      if (dEl && dFmt) dEl.textContent = dFmt.format(now);
      if (tEl && tFmt) tEl.textContent = tFmt.format(now);
    }
    tick();
    setInterval(tick, 1000);
    var lastY = window.pageYOffset || 0,
      busy = false,
      menuOpen = false;
    function upd() {
      var y = window.pageYOffset || 0;
      if (menuOpen) {
        lastY = y;
        busy = false;
        return;
      }
      if (y <= 40) root.style.transform = "translateY(0)";
      else if (y - lastY > 6) root.style.transform = "translateY(-100%)";
      else if (lastY - y > 6) root.style.transform = "translateY(0)";
      lastY = y;
      busy = false;
    }
    addEventListener(
      "scroll",
      function () {
        if (!busy) {
          busy = true;
          requestAnimationFrame(upd);
        }
      },
      { passive: true },
    );
    upd();
    var burger = root.querySelector(".nav-burger");
    var menu = root.querySelector(".nav-menu");
    var closeBtn = menu && menu.querySelector(".nav-menu-close");
    var links = menu ? menu.querySelectorAll(".nav-menu-link") : [];
    var hideT;
    function openMenu() {
      if (!menu) return;
      menuOpen = true;
      clearTimeout(hideT);
      menu.style.visibility = "visible";
      requestAnimationFrame(function () {
        menu.style.opacity = "1";
        menu.style.transform = "none";
        menu.style.pointerEvents = "auto";
      });
      document.documentElement.style.overflow = "hidden";
      if (burger) burger.setAttribute("aria-expanded", "true");
    }
    function closeMenu() {
      if (!menu) return;
      menuOpen = false;
      menu.style.opacity = "0";
      menu.style.transform = "translateY(-10px)";
      menu.style.pointerEvents = "none";
      document.documentElement.style.overflow = "";
      if (burger) burger.setAttribute("aria-expanded", "false");
      hideT = setTimeout(function () {
        menu.style.visibility = "hidden";
      }, 320);
    }
    if (burger) {
      burger.setAttribute("aria-expanded", "false");
      burger.addEventListener("click", function (e) {
        e.preventDefault();
        openMenu();
      });
    }
    if (closeBtn)
      closeBtn.addEventListener("click", function (e) {
        e.preventDefault();
        closeMenu();
      });
    Array.prototype.forEach.call(links, function (a) {
      a.addEventListener("click", function () {
        closeMenu();
      });
    });
    addEventListener("keydown", function (e) {
      if ((e.key === "Escape" || e.key === "Esc") && menuOpen) closeMenu();
    });
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", run);
  else run();
})();
