/* =========================================================
   梵 Coffee & Pub — JavaScript
   ========================================================= */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Header Scroll Effect ---------- */
  const header = document.querySelector('.site-header');
  const handleScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });

  /* ---------- Hamburger Menu ---------- */
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileNav   = document.getElementById('mobile-nav');

  hamburgerBtn.addEventListener('click', () => {
    const isOpen = hamburgerBtn.classList.toggle('open');
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    mobileNav.classList.toggle('open', isOpen);
    mobileNav.setAttribute('aria-hidden', String(!isOpen));
  });

  // Close mobile nav when a link is clicked
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburgerBtn.classList.remove('open');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('open');
      mobileNav.setAttribute('aria-hidden', 'true');
    });
  });

  /* ---------- Scroll Reveal ---------- */
  const revealTargets = [
    '.about-grid',
    '.about-text',
    '.about-info-card',
    '.message-card',
    '.message-cta-box',
    '.store-photo-wrap',
    '.access-grid',
    '.access-info',
    '.map-wrap',
    '.contact-tel-btn',
    '.section-title',
  ];

  const revealEls = document.querySelectorAll(revealTargets.join(', '));
  revealEls.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach(el => observer.observe(el));

  /* ---------- Smooth active nav highlight ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.main-nav a[href^="#"], .mobile-nav a[href^="#"]');

  const highlightNav = () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  };
  window.addEventListener('scroll', highlightNav, { passive: true });

  /* ---------- Google Maps — standard embed (no API key required) ---------- */
  const mapIframe = document.getElementById('google-map');
  if (mapIframe) {
    const address = encodeURIComponent('千葉県松戸市二十世紀が丘萩町225');
    mapIframe.src =
      `https://maps.google.com/maps?q=${address}&output=embed&hl=ja&z=17`;
  }

});
