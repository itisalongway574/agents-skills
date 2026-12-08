// Talent 表單本地預覽送出攔截
document.addEventListener("DOMContentLoaded", function () {
  var f = document.querySelector(".section_talent .talent_form");
  if (f)
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = document.querySelector(".talent_form-done");
      if (d) d.style.display = "block";
      f.style.display = "none";
    });
});
