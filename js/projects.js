/* Project filtering without page reload. Cards list their categories in data-category. */
(function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".filter"));
  var cards = Array.prototype.slice.call(document.querySelectorAll(".project-card"));
  var status = document.getElementById("filter-status");
  if (!buttons.length) return;

  var grid = document.getElementById("project-grid");

  function apply(filter) {
    var shown = 0;
    if (grid) grid.classList.toggle("is-filtered", filter !== "all");
    cards.forEach(function (card) {
      var match = filter === "all" || card.dataset.category.split(" ").indexOf(filter) !== -1;
      card.hidden = !match;
      card.classList.remove("is-entering");
      if (match) {
        shown++;
        card.classList.add("is-visible"); // make sure filtered-in cards are never stuck hidden by scroll-reveal
        void card.offsetWidth;
        card.classList.add("is-entering");
      }
    });
    buttons.forEach(function (b) {
      var on = b.dataset.filter === filter;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    if (status) status.textContent = shown + (shown === 1 ? " project" : " projects") + " shown";
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () { apply(b.dataset.filter); });
  });
})();
