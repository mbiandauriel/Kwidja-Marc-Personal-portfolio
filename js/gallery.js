/* Accessible lightbox for photo galleries ([data-gallery] groups). */
(function () {
  var box = document.getElementById("lightbox");
  if (!box || typeof box.showModal !== "function") return;

  var img = document.getElementById("lightbox-img");
  var caption = document.getElementById("lightbox-caption");
  var prev = box.querySelector(".lightbox__prev");
  var next = box.querySelector(".lightbox__next");
  var closeBtn = box.querySelector(".lightbox__close");
  var group = [], index = 0, opener = null;

  function show(i) {
    index = (i + group.length) % group.length;
    var item = group[index];
    img.src = item.dataset.full;
    img.alt = item.querySelector("img").alt;
    caption.textContent = item.dataset.caption || "";
    var single = group.length < 2;
    prev.hidden = next.hidden = single;
  }

  document.querySelectorAll("[data-gallery]").forEach(function (gallery) {
    var items = Array.prototype.slice.call(gallery.querySelectorAll(".gallery__item"));
    items.forEach(function (item, i) {
      item.setAttribute("aria-label", "View larger: " + (item.dataset.caption || item.querySelector("img").alt));
      item.addEventListener("click", function () {
        group = items; opener = item; show(i); box.showModal();
      });
    });
  });

  prev.addEventListener("click", function () { show(index - 1); });
  next.addEventListener("click", function () { show(index + 1); });
  closeBtn.addEventListener("click", function () { box.close(); });
  box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
  box.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });
  box.addEventListener("close", function () { img.removeAttribute("src"); if (opener) opener.focus(); });
})();
