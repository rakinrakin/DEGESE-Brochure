// Scales each brochure page to fit the window while keeping the design's exact layout.
(function () {
  var GUTTER = 32;
  function fit() {
    var sheets = document.querySelectorAll(".sheet");
    for (var i = 0; i < sheets.length; i++) {
      var sheet = sheets[i];
      var page = sheet.querySelector(".page");
      var w = page.offsetWidth, h = page.offsetHeight;
      var max = parseFloat(sheet.getAttribute("data-max-scale") || "1");
      var s = Math.min((document.documentElement.clientWidth - GUTTER * 2) / w, max);
      page.style.transform = "scale(" + s + ")";
      sheet.style.width = w * s + "px";
      sheet.style.height = h * s + "px";
    }
  }
  window.addEventListener("resize", fit);
  document.addEventListener("DOMContentLoaded", fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();
