// Fade and slide sections in as they scroll into view. Skipped for reduced motion.
(function () {
  window.__revealReady = true;
  var root = document.documentElement;
  if (!root.classList.contains('reveal-on')) return;
  var sel = '.post-entry, .tl-item, .cv-entry, .paper-year, .post-content > h2, .post-content > ul > li, .post-content > figure, .post-content > p, .post-content > .fig-row';
  var els = document.querySelectorAll(sel);
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
  els.forEach(function (el) { io.observe(el); });
})();
