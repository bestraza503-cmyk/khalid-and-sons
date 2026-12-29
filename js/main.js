/* =========================================================
   Khalid and Sons — Global JavaScript (Bulletproof)
   WhatsApp Number: 0308-3552505
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Announcement bar ---------- */
  const ANNOUNCEMENTS = [
    'Buy 2 Products & Get Free Shipping!',
    'Professional Solar Installation Services.',
    'Quality Solar Inverters at Competitive Prices.',
    'Contact Us for Solar System Installation.',
    'Reliable Inverter Repair Services.'
  ];

  function buildAnnouncements() {
    const track = document.getElementById('announceTrack');
    if (!track) return;
    const items = ANNOUNCEMENTS.map(m => `<span>${m}</span>`).join('');
    track.innerHTML = items + items;
  }

  /* ---------- Mobile nav ---------- */
  function initNav() {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    if (!toggle || !links) return;

    function closeMenu() {
      links.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const open = links.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });

    // Close menu when any link inside is clicked
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        // Don't prevent default — allow navigation
        setTimeout(closeMenu, 100);
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!links.classList.contains('open')) return;
      if (!links.contains(e.target) && !toggle.contains(e.target)) {
        closeMenu();
      }
    });
  }

  /* ---------- Sticky header shadow ---------- */
  function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Active nav link ---------- */
  function initActiveLink() {
    const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    document.querySelectorAll('.nav__links a').forEach(a => {
      const href = a.getAttribute('href');
      if (!href) return;
      const file = href.split('/').pop().split('?')[0].toLowerCase();
      if (file === page || (page === '' && file === 'index.html')) {
        a.classList.add('active');
        a.setAttribute('aria-current', 'page');
      }
    });
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => io.observe(el));
  }

  /* ---------- Back to top ---------- */
  function initToTop() {
    const btn = document.getElementById('toTop');
    if (!btn) return;
    const onScroll = () => btn.classList.toggle('show', window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------- Year in footer ---------- */
  function initYear() {
    document.querySelectorAll('[data-year]').forEach(el => {
      el.textContent = new Date().getFullYear();
    });
  }

  /* ---------- WhatsApp helper ---------- */
  window.KS = window.KS || {};
  window.KS.WA_NUMBER = '923083552505';  // Official WhatsApp: 0308-3552505
  window.KS.waLink = function (message) {
    return `https://wa.me/${window.KS.WA_NUMBER}?text=${encodeURIComponent(message)}`;
  };
  window.KS.openWA = function (message) {
    window.open(window.KS.waLink(message), '_blank', 'noopener');
  };

  /* ---------- Global [data-wa] handler ---------- */
  function initWhatsAppLinks() {
    document.addEventListener('click', function (e) {
      const wa = e.target.closest('[data-wa]');
      if (!wa) return;
      e.preventDefault();
      e.stopPropagation();
      const message = wa.getAttribute('data-wa') || 'Assalam-o-Alaikum! I need help from Khalid and Sons.';
      const url = `https://wa.me/${window.KS.WA_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank', 'noopener');
    });
  }

  /* ---------- Init ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    buildAnnouncements();
    initNav();
    initHeaderScroll();
    initActiveLink();
    initReveal();
    initToTop();
    initYear();
    initWhatsAppLinks();
  });
})();