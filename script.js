// ===== Mukisa Woodworks — interactions =====
(function () {
  "use strict";

  // Mobile navigation toggle
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Current year in footer
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Scroll reveal for major blocks
  var revealEls = document.querySelectorAll(
    ".section__head, .product, .feature, .review, .about__copy, .about__art, .gallery__item, .contact__form"
  );
  revealEls.forEach(function (el) { el.classList.add("reveal"); });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // Quote form -> opens WhatsApp / mailto with prefilled details (no backend needed)
  var form = document.getElementById("quoteForm");
  var note = document.getElementById("formNote");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var phone = form.phone.value.trim();
      var product = form.product.value;
      var message = form.message.value.trim();

      if (!name || !phone) {
        if (note) {
          note.style.color = "#b0341d";
          note.textContent = "Please enter your name and phone number.";
        }
        return;
      }

      var text =
        "Hello Mukisa Woodworks! I'd like a quote.%0A" +
        "Name: " + encodeURIComponent(name) + "%0A" +
        "Phone: " + encodeURIComponent(phone) + "%0A" +
        "Product: " + encodeURIComponent(product) + "%0A" +
        "Details: " + encodeURIComponent(message || "-");

      window.open("https://wa.me/256700000000?text=" + text, "_blank");

      if (note) {
        note.style.color = "#25803a";
        note.textContent = "Thanks " + name + "! Opening WhatsApp to send your request…";
      }
      form.reset();
    });
  }
})();
