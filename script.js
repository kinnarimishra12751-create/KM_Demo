/* =====================================================================
   Kinnari Vijaykumar Mishra - Academic Portfolio
   script.js  |  Vanilla JavaScript, no frameworks or libraries
   ---------------------------------------------------------------------
   Contents:
     1.  Configuration (edit typing text, contact email here)
     2.  Helpers
     3.  Loader
     4.  Theme toggle (light / dark, remembered)
     5.  Mobile menu
     6.  Sticky nav, scroll progress, back-to-top
     7.  Active menu highlighting
     8.  Typing animation (hero)
     9.  Animated background (particles)
    10.  Scroll-triggered reveal, counters, skill bars
    11.  Ripple effect
    12.  Lightbox gallery
    13.  Contact form (opens email client)
    14.  Placeholder links, CV link, footer year
   ===================================================================== */

(function () {
  'use strict';

  /* ---------- 1. Configuration ---------- */
  const CONFIG = {
    // Lines typed in the hero section. Edit freely.
    typingWords: [
      'Researcher in Machine Learning & Emotion Recognition',
      'Assistant Professor, Computer Engineering',
      'Manager, ICT Cell, Parul University',
      'Educator, Mentor & Author'
    ],
    contactEmail: 'mishrakinnari@gmail.com'
  };

  /* ---------- 2. Helpers ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Safe localStorage access (some browsers block it, e.g. private mode)
  const store = {
    get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    set(key, val) { try { localStorage.setItem(key, val); } catch (e) { /* ignore */ } }
  };

  /* ---------- 3. Loader ---------- */
  window.addEventListener('load', function () {
    const loader = $('#loader');
    if (loader) {
      setTimeout(function () { loader.classList.add('hide'); }, 400);
    }
  });

  /* ---------- 4. Theme toggle ---------- */
  const root = document.documentElement;
  const themeBtn = $('#theme-toggle');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    const icon = themeBtn.querySelector('i');
    if (theme === 'dark') {
      icon.className = 'fa-solid fa-sun';
      themeBtn.setAttribute('aria-label', 'Switch to light mode');
    } else {
      icon.className = 'fa-solid fa-moon';
      themeBtn.setAttribute('aria-label', 'Switch to dark mode');
    }
  }

  // Use saved preference, otherwise follow the visitor's system setting
  const savedTheme = store.get('km-theme');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(savedTheme || (systemDark ? 'dark' : 'light'));

  themeBtn.addEventListener('click', function () {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    store.set('km-theme', next);
  });

  /* ---------- 5. Mobile menu ---------- */
  const menuBtn = $('#menu-toggle');
  const navLinks = $('#nav-links');

  function setMenu(open) {
    navLinks.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.querySelector('i').className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  }

  menuBtn.addEventListener('click', function () {
    setMenu(!navLinks.classList.contains('open'));
  });
  // Close the menu after choosing a link
  $$('a', navLinks).forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });

  /* ---------- 6. Sticky nav, scroll progress, back-to-top ---------- */
  const navbar = $('#navbar');
  const progress = $('#scroll-progress');
  const backToTop = $('#back-to-top');

  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    navbar.classList.toggle('scrolled', y > 10);
    backToTop.classList.toggle('visible', y > 500);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  /* ---------- 7. Active menu highlighting ---------- */
  const navAnchors = $$('#nav-links a');
  const sectionMap = new Map();
  navAnchors.forEach(function (a) {
    const target = document.getElementById(a.getAttribute('href').slice(1));
    if (target) sectionMap.set(target, a);
  });

  const activeObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        navAnchors.forEach(function (a) { a.classList.remove('active'); });
        const link = sectionMap.get(entry.target);
        if (link) link.classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  sectionMap.forEach(function (_, section) { activeObserver.observe(section); });

  /* ---------- 8. Typing animation (hero) ---------- */
  const typedEl = $('#typed-text');

  function typeLoop(words) {
    if (prefersReducedMotion) {
      typedEl.textContent = words[0];
      return;
    }
    let wordIndex = 0, charIndex = 0, deleting = false;

    function tick() {
      const word = words[wordIndex];
      if (!deleting) {
        charIndex++;
        typedEl.textContent = word.slice(0, charIndex);
        if (charIndex === word.length) {
          deleting = true;
          return setTimeout(tick, 1800); // pause on a full line
        }
        setTimeout(tick, 70);
      } else {
        charIndex--;
        typedEl.textContent = word.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          return setTimeout(tick, 400);
        }
        setTimeout(tick, 35);
      }
    }
    tick();
  }
  typeLoop(CONFIG.typingWords);

  /* ---------- 9. Animated background (particle network) ---------- */
  const canvas = $('#bg-canvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let width = 0, height = 0, animId = null;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(70, Math.floor((width * height) / 22000));
      particles = Array.from({ length: count }, function () {
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.8 + 0.6
        };
      });
    }

    function colour() {
      return root.getAttribute('data-theme') === 'dark' ? '45, 212, 191' : '13, 148, 136';
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const rgb = colour();
      particles.forEach(function (p, i) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + rgb + ', 0.7)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = 'rgba(' + rgb + ', ' + (0.18 * (1 - dist / 130)) + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      });
      animId = requestAnimationFrame(draw);
    }

    // Pause the animation while the tab is hidden to save battery
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        cancelAnimationFrame(animId);
      } else {
        animId = requestAnimationFrame(draw);
      }
    });

    window.addEventListener('resize', resize);
    resize();
    draw();
  } else if (canvas) {
    canvas.style.display = 'none';
  }

  /* ---------- 10. Scroll-triggered reveal, counters, skill bars ---------- */
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    if (isNaN(target)) return;
    if (prefersReducedMotion) { el.textContent = target; return; }
    const duration = 1600;
    const start = performance.now();
    function step(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(eased * target);
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function fillSkill(bar) {
    const level = parseInt(bar.getAttribute('data-level'), 10) || 0;
    bar.style.width = level + '%';
    const pct = bar.closest('.skill') && bar.closest('.skill').querySelector('.pct');
    if (pct) pct.textContent = level + '%';
  }

  const revealObserver = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add('in-view');

      // Counters and skill bars inside a revealed element
      $$('.count[data-target]', el).forEach(animateCounter);
      if (el.matches && el.matches('.count[data-target]')) animateCounter(el);
      $$('.fill', el).forEach(fillSkill);
      if (el.matches && el.matches('.fill')) fillSkill(el);

      obs.unobserve(el);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  $$('.reveal').forEach(function (el, i) {
    // Small stagger for siblings that appear together
    if (!el.classList.contains('delay-1') && i % 3 === 1) el.classList.add('delay-1');
    if (prefersReducedMotion) el.classList.add('in-view');
    revealObserver.observe(el);
  });

  /* ---------- 11. Ripple effect ---------- */
  $$('.ripple').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      if (prefersReducedMotion) return;
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const wave = document.createElement('span');
      wave.className = 'ripple-wave';
      wave.style.width = wave.style.height = size + 'px';
      wave.style.left = (e.clientX - rect.left - size / 2) + 'px';
      wave.style.top = (e.clientY - rect.top - size / 2) + 'px';
      btn.appendChild(wave);
      wave.addEventListener('animationend', function () { wave.remove(); });
    });
  });

  /* ---------- 12. Lightbox gallery ---------- */
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightbox-img');
  const lightboxClose = $('#lightbox-close');
  let lastFocused = null;

  function openLightbox(src, alt) {
    lastFocused = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    lightbox.hidden = false;
    lightboxClose.focus();
  }
  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = '';
    if (lastFocused) lastFocused.focus();
  }

  $$('.gallery-item img').forEach(function (img) {
    img.addEventListener('click', function () { openLightbox(img.currentSrc || img.src, img.alt); });
  });
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
  });

  /* ---------- 13. Contact form (opens the visitor's email app) ---------- */
  const form = $('#contact-form');
  const statusEl = $('#form-status');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;
    $$('input, textarea', form).forEach(function (field) {
      const wrap = field.closest('.field');
      const ok = field.checkValidity() && field.value.trim() !== '';
      wrap.classList.toggle('invalid', !ok);
      if (!ok) valid = false;
    });

    if (!valid) {
      statusEl.className = 'form-status err';
      statusEl.textContent = 'Please complete all fields with a valid email address.';
      return;
    }

    const data = new FormData(form);
    const subject = encodeURIComponent('[Website] ' + data.get('subject'));
    const body = encodeURIComponent(
      'Name: ' + data.get('name') + '\n' +
      'Email: ' + data.get('email') + '\n\n' +
      data.get('message')
    );
    window.location.href = 'mailto:' + CONFIG.contactEmail + '?subject=' + subject + '&body=' + body;

    statusEl.className = 'form-status ok';
    statusEl.textContent = 'Your email app should open with the message ready to send.';
    form.reset();
  });

  /* ---------- 14. Placeholder links, CV link, footer year ---------- */
  // Placeholder social links do nothing until you add a real URL
  $$('a.is-placeholder').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); });
  });

  // Single-file build: script inserts an embedded CV so it downloads without a separate file.
  // In the multi-file version window.CV_HREF is not set and links keep pointing to cv.pdf.
  if (window.CV_HREF) {
    $$('a.cv-link').forEach(function (a) { a.href = window.CV_HREF; });
  }

  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Close the mobile menu when the window is resized to desktop width
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) setMenu(false);
  });
})();
