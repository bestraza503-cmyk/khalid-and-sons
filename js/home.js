/* =========================================================
   Khalid and Sons — Homepage JavaScript (Premium Redesign)
   ========================================================= */
(function () {
  'use strict';

  /* Fallback image for any broken remote images */
  const FALLBACK = 'images/solar-panels.jpg';

  /* ---------- Global image error handler ---------- */
  document.addEventListener('error', function (e) {
    const el = e.target;
    if (el && el.tagName === 'IMG' && !el.dataset.fallbackTried) {
      el.dataset.fallbackTried = '1';
      el.src = FALLBACK;
    }
  }, true);

  /* ---------- WhatsApp data-wa handler ---------- */
  document.addEventListener('click', function (e) {
    const wa = e.target.closest('[data-wa]');
    if (wa) {
      e.preventDefault();
      window.KS.openWA(wa.getAttribute('data-wa'));
    }
  });

  /* ---------- Smooth scroll for in-page anchors ---------- */
  document.addEventListener('click', function (e) {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (href.length <= 1) return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

})();