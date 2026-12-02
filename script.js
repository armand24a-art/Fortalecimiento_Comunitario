(function () {
  "use strict";

  /* Mobile nav toggle */
  var toggle = document.getElementById("navToggle");
  var navlinks = document.getElementById("navlinks");
  if (toggle && navlinks) {
    toggle.addEventListener("click", function () {
      var open = navlinks.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navlinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        navlinks.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Active nav link on scroll */
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var navA = Array.prototype.slice.call(document.querySelectorAll(".navlink"));
  function setActive() {
    var pos = window.scrollY + 120;
    var current = null;
    sections.forEach(function (s) {
      if (s.offsetTop <= pos) current = s.id;
    });
    navA.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + current);
    });
  }
  window.addEventListener("scroll", setActive, { passive: true });
  setActive();

  /* Back to top */
  var totop = document.getElementById("totop");
  if (totop) {
    window.addEventListener("scroll", function () {
      totop.classList.toggle("show", window.scrollY > 700);
    }, { passive: true });
    totop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* Scroll reveal via IntersectionObserver */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealEls = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* Staggered reveal for timeline items within the same section */
  document.querySelectorAll(".timeline .t-item").forEach(function (el, i) {
    el.style.transitionDelay = "0ms";
    el.style.animationDelay = (i % 6) * 70 + "ms";
  });

  /* Subtle parallax on hero blobs (desktop only, respects reduced motion) */
  if (!reduceMotion && window.innerWidth > 720) {
    var blobs = document.querySelectorAll(".hero-scene .blob");
    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      blobs.forEach(function (b, i) {
        b.style.transform = "translate3d(0," + (y * (0.08 + i * 0.03)) + "px,0)";
      });
    }, { passive: true });
  }
})();
