/* Scroll-reveal with IntersectionObserver. Content stays visible if it is unavailable. */
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (!items.length) return;

  // Stagger siblings that share a parent grid/list
  items.forEach(function (el) {
    var siblings = Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains("reveal"); });
    el.style.setProperty("--delay", Math.min(siblings.indexOf(el), 5) * 0.07 + "s");
  });
  document.querySelectorAll(".skill-card .tags").forEach(function (list) {
    Array.prototype.forEach.call(list.children, function (li, i) { li.style.setProperty("--i", i); });
  });

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || reduce) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });

  items.forEach(function (el) { io.observe(el); });
})();
