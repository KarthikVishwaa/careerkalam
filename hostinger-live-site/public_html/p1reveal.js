/* Scroll reveal for the landing page: content below the hero fades in and slides up as it
   enters the viewport. Siblings (cards, list items) are staggered. After an element has
   finished animating its helper classes are removed, so the site's own hover transitions
   keep working. Skipped entirely for prefers-reduced-motion and old browsers.
   Lives at /p1reveal.js (not under /assets/) so the build-tag rename in phase1-patch.js
   never touches it; cache-bust with the ?v= query in index.html. */
(function () {
  if (!("IntersectionObserver" in window) || !("MutationObserver" in window)) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var TARGETS = [
    ".section-head",
    ".guidance-panel",
    ".guidance-video-block",
    ".social-proof-card",
    ".testimonials-status",
    ".opportunity-copy > *",
    ".opportunity-item",
    ".mentor-card",
    ".mentor-combined-badge",
    ".trust-statement",
    ".p1-section-cta",
    ".learn-card-grid > *",
    ".testimonial-carousel",
    ".testimonials-write-review",
    ".p1-pricing-list li",
    ".p1-pricing-foot",
    ".faq-grid > *",
    ".final-cta .container > *",
  ].join(",");
  var DURATION = 800; // keep in sync with phase1.css
  var STEP = 90;      // stagger between siblings
  var MAX_STAGGER = 6;

  function finish(el) {
    var delay = parseInt(el.style.getPropertyValue("--p1-d"), 10) || 0;
    setTimeout(function () {
      el.classList.remove("p1-reveal", "p1-in");
      el.style.removeProperty("--p1-d");
    }, DURATION + delay + 60);
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      io.unobserve(el);
      el.classList.add("p1-in");
      finish(el);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

  function scan() {
    var sections = document.querySelectorAll("main#top > section:not(.hero)");
    for (var s = 0; s < sections.length; s++) {
      var els = sections[s].querySelectorAll(TARGETS);
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (el.hasAttribute("data-p1r")) continue;
        el.setAttribute("data-p1r", "");
        // an ancestor already animates as one block — don't animate this twice
        var parent = el.parentElement && el.parentElement.closest("[data-p1r]");
        if (parent && sections[s].contains(parent)) continue;
        // already scrolled past (e.g. arrived via /#faq) — leave it visible
        if (el.getBoundingClientRect().bottom < 0) continue;

        var n = 0, sib = el.previousElementSibling;
        while (sib && n < MAX_STAGGER) {
          if (sib.hasAttribute && sib.hasAttribute("data-p1r")) n++;
          sib = sib.previousElementSibling;
        }
        el.style.setProperty("--p1-d", n * STEP + "ms");
        el.classList.add("p1-reveal");
        io.observe(el);
      }
    }
  }

  var pending;
  function queueScan() { clearTimeout(pending); pending = setTimeout(scan, 40); }

  function start() {
    var root = document.getElementById("root");
    if (!root) return;
    new MutationObserver(queueScan).observe(root, { childList: true, subtree: true });
    queueScan();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
