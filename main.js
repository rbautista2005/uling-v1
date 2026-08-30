/* Uling Coffee — cursor, scroll reveals, photo fallbacks. */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Photo fallbacks ─────────────────────────────────────────
     A missing photo drops out and its frame becomes a labelled
     charcoal placeholder, so the layout reads as finished before
     real photography lands.                                     */
  function dropPhoto(img) {
    var frame = img.closest('[data-photo]');
    img.remove();
    if (frame) frame.classList.add('is-empty');
  }

  // Anything that already failed while this file was still loading.
  // A finished image with no intrinsic width did not decode.
  Array.prototype.forEach.call(
    document.querySelectorAll('[data-photo] img'),
    function (img) { if (img.complete && img.naturalWidth === 0) dropPhoto(img); }
  );

  // And anything still in flight. Capturing: `error` does not bubble.
  document.addEventListener('error', function (e) {
    if (e.target && e.target.tagName === 'IMG') dropPhoto(e.target);
  }, true);

  /* ── Scroll reveals ──────────────────────────────────────── */
  var targets = document.querySelectorAll('.reveal, .reveal-self');
  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8%' });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ── The ember cursor ────────────────────────────────────────
     A hot dot that opens into a ring over anything actionable.
     Fine pointers only — touch and coarse pointers keep the
     native cursor, and so does reduced motion.                  */
  var dot = document.getElementById('cursor');
  var fine = window.matchMedia('(pointer: fine)').matches;
  if (!dot || !fine || reduced) return;

  document.body.classList.add('has-cursor');

  var x = -100, y = -100, drawn = false;

  (function tick() {
    if (drawn) dot.style.transform = 'translate(' + x + 'px,' + y + 'px) translate(-50%,-50%)';
    requestAnimationFrame(tick);
  })();

  document.addEventListener('mousemove', function (e) {
    x = e.clientX; y = e.clientY; drawn = true;
    dot.classList.remove('is-off');
  }, { passive: true });

  document.addEventListener('mouseleave', function () { dot.classList.add('is-off'); });
  document.addEventListener('mouseenter', function () { dot.classList.remove('is-off'); });

  var HOT = 'a, button, .photo, .m-row, .btn';
  document.addEventListener('mouseover', function (e) {
    dot.classList.toggle('is-big', !!e.target.closest(HOT));
  }, { passive: true });
})();
