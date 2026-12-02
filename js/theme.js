/* Theme: saved choice > system preference. Loaded in <head> to avoid a flash. */
(function () {
  var root = document.documentElement;
  root.classList.add("js");

  var KEY = "theme";
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function store(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* storage unavailable */ } }

  var media = window.matchMedia("(prefers-color-scheme: dark)");
  function apply(theme) {
    root.setAttribute("data-theme", theme);
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.setAttribute("aria-pressed", String(theme === "dark"));
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
  }

  apply(stored() || (media.matches ? "dark" : "light"));

  document.addEventListener("DOMContentLoaded", function () {
    apply(root.getAttribute("data-theme"));
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        store(next);
        apply(next);
      });
    }
  });

  // Follow system changes only while the visitor hasn't chosen manually
  var onChange = function (e) { if (!stored()) apply(e.matches ? "dark" : "light"); };
  if (media.addEventListener) media.addEventListener("change", onChange);
})();
