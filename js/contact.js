/* Contact form: validation + submission.
 *
 * Set the form's data-endpoint attribute in index.html (Formspree, Netlify, your own API...).
 * With no endpoint, nothing is "sent": the visitor's email app opens with the message pre-filled.
 */
(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;
  var status = document.getElementById("form-status");
  var TO = "mbiandauriel@gmail.com";
  var fields = ["name", "email", "subject", "message"];

  function validate() {
    var firstBad = null;
    fields.forEach(function (name) {
      var input = form.elements[name];
      var err = document.getElementById("cf-" + name + "-err");
      var value = input.value.trim();
      var ok = value.length > 0 && (name !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value));
      input.setAttribute("aria-invalid", String(!ok));
      if (ok) { input.removeAttribute("aria-describedby"); } else { input.setAttribute("aria-describedby", err.id); }
      err.hidden = ok;
      if (!ok && !firstBad) firstBad = input;
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  function say(text) { status.textContent = text; }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    say("");
    if (!validate()) return;
    if (form.elements._gotcha.value) return; // honeypot: bots only

    var data = new FormData(form);
    var endpoint = form.dataset.endpoint;

    if (!endpoint) {
      var body = data.get("message") + "\n\n— " + data.get("name") + " (" + data.get("email") + ")";
      window.location.href = "mailto:" + TO + "?subject=" + encodeURIComponent(data.get("subject")) + "&body=" + encodeURIComponent(body);
      say("Your email app should open with the message ready to send. If nothing happens, write to " + TO + ".");
      return;
    }

    var button = form.querySelector("button[type=submit]");
    button.disabled = true;
    say("Sending…");
    fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
      .then(function (res) {
        if (!res.ok) throw new Error("bad status");
        form.reset();
        say("Thank you — your message has been sent.");
      })
      .catch(function () { say("Sorry, that didn’t go through. Please email " + TO + " directly."); })
      .finally(function () { button.disabled = false; });
  });

  // Clear an error as soon as the visitor fixes the field
  fields.forEach(function (name) {
    form.elements[name].addEventListener("input", function () {
      if (form.elements[name].getAttribute("aria-invalid") === "true" && form.elements[name].value.trim()) {
        form.elements[name].setAttribute("aria-invalid", "false");
        document.getElementById("cf-" + name + "-err").hidden = true;
      }
    });
  });
})();
