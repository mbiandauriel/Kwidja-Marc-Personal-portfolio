/* Small site-wide touches. Feature code lives in its own file (see index.html). */
(function () {
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
