/* Sticky header state, mobile menu, active-section highlighting. */
(function () {
  var header = document.querySelector(".site-header");
  var menu = document.getElementById("site-menu");
  var toggle = document.getElementById("nav-toggle");
  if (!header || !menu || !toggle) return;

  var mobile = window.matchMedia("(max-width: 960px)");

  /* Header background after scrolling */
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 24); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Mobile menu */
  function setMenu(open) {
    menu.classList.toggle("is-open", open);
    header.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  toggle.addEventListener("click", function () { setMenu(!menu.classList.contains("is-open")); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
  });
  mobile.addEventListener("change", function () { setMenu(false); });

  /* Active link: the last section whose top has passed the header.
     Sections without a nav link (e.g. Community, Education) keep the previous link active. */
  var links = Array.prototype.slice.call(menu.querySelectorAll("a[data-nav]"));
  var sections = Array.prototype.slice.call(document.querySelectorAll("main > section[id]"));
  var linkIds = links.map(function (a) { return a.dataset.nav; });
  var ticking = false;

  function updateActive() {
    ticking = false;
    var line = window.scrollY + header.offsetHeight + window.innerHeight * 0.25;
    var current = "home";
    sections.forEach(function (s) {
      if (s.offsetTop <= line) current = linkIds.indexOf(s.id) !== -1 ? s.id : current;
    });
    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) current = "contact";
    links.forEach(function (a) {
      var on = a.dataset.nav === current;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(updateActive); }
  }, { passive: true });
  window.addEventListener("resize", updateActive);
  updateActive();
})();
