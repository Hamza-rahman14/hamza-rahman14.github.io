/* =====================================================
   Premium Developer Portfolio — Interactions
   Vanilla JavaScript (no frameworks)
   ===================================================== */

(function () {
  'use strict';

  // Enable JS-only animation states while keeping content visible without JS
  document.documentElement.classList.add('js-enabled');

  /* ---------------------------------------------------
     Utilities
     --------------------------------------------------- */
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------
     1. Header scroll state
     --------------------------------------------------- */
  const header = $('.site-header');
  function updateHeader() {
    if (!header) return;
    if (window.scrollY > 20) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* ---------------------------------------------------
     2. Mobile navigation toggle
     --------------------------------------------------- */
  const navToggle = $('#nav-toggle');
  const navMenu = $('#nav-menu');
  const navLinks = $$('.nav-link');

  function setMenuOpen(isOpen) {
    if (!navToggle || !navMenu) return;
    navToggle.classList.toggle('is-active', isOpen);
    navMenu.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('is-open');
      setMenuOpen(!isOpen);
    });

    // Close menu when a nav link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    // Close menu on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });
  }

  /* ---------------------------------------------------
     3. Smooth scrolling & active section highlighting
     --------------------------------------------------- */
  const sections = $$('section[id]');

  function highlightActiveNav() {
    let current = '';
    const scrollPos = window.scrollY + window.innerHeight * 0.35;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }

  window.addEventListener('scroll', highlightActiveNav, { passive: true });
  highlightActiveNav();

  /* ---------------------------------------------------
     4. Scroll reveal animations
     --------------------------------------------------- */
  const revealElements = $$('.reveal');
  const skillBars = $$('.skill-bar');

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');

          // Animate skill bars when their card is revealed
          const bars = entry.target.querySelectorAll('.skill-bar');
          bars.forEach(bar => bar.classList.add('is-visible'));

          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback / reduced motion: show everything immediately
    revealElements.forEach(el => el.classList.add('is-visible'));
    skillBars.forEach(bar => bar.classList.add('is-visible'));
  }

  /* ---------------------------------------------------
     5. Back-to-top button
     --------------------------------------------------- */
  const backToTop = $('#back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------------------------------------------------
     6. Contact form validation
     --------------------------------------------------- */
  const contactForm = $('#contact-form');
  const submitBtn = $('#submit-btn');
  const formStatus = $('#form-status');

  const validators = {
    name: (value) => value.trim().length >= 2 ? '' : 'Please enter your full name (at least 2 characters).',
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Please enter a valid email address.',
    subject: (value) => value.trim().length >= 3 ? '' : 'Please enter a subject (at least 3 characters).',
    message: (value) => value.trim().length >= 10 ? '' : 'Please enter a message (at least 10 characters).'
  };

  function validateField(input) {
    const name = input.name;
    const errorEl = $(`#${name}-error`);
    const validator = validators[name];
    if (!validator) return true;

    const error = validator(input.value);
    if (error) {
      input.classList.add('is-invalid');
      input.setAttribute('aria-invalid', 'true');
      if (errorEl) errorEl.textContent = error;
      return false;
    } else {
      input.classList.remove('is-invalid');
      input.setAttribute('aria-invalid', 'false');
      if (errorEl) errorEl.textContent = '';
      return true;
    }
  }

  if (contactForm) {
    $$('.form-input', contactForm).forEach(input => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) validateField(input);
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const inputs = $$('.form-input', contactForm);
      const isValid = inputs.every(validateField);

      if (!isValid) {
        showStatus('Please fix the highlighted fields and try again.', 'error');
        const firstInvalid = $('.form-input.is-invalid', contactForm);
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Simulate user feedback without claiming the message was sent.
      setLoading(true);
      showStatus('Preparing your message…', 'success');

      // No backend connected: explain clearly after a short delay.
      setTimeout(() => {
        setLoading(false);
        showStatus(
          'This portfolio is currently front-end only, so no message was sent. To make this form functional, connect a backend service such as Formspree, EmailJS, or a server endpoint.',
          'success'
        );
      }, 1200);
    });
  }

  function setLoading(isLoading) {
    if (!submitBtn) return;
    submitBtn.disabled = isLoading;
    submitBtn.classList.toggle('is-loading', isLoading);
    submitBtn.setAttribute('aria-disabled', String(isLoading));
  }

  function showStatus(message, type) {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.className = 'form-status is-visible form-status--' + type;
  }

  /* ---------------------------------------------------
     7. Project modals
     --------------------------------------------------- */
  const modal = $('#modal');
  const modalTitle = $('#modal-title');
  const modalBody = $('#modal-body');
  const closeModalTriggers = $$('[data-close-modal]');

  const projectDetails = {
    'project-1': {
      title: 'Pakistan Stock Exchange Prediction System',
      body: `
        <p>A machine learning-based stock prediction project designed to analyze historical Pakistan Stock Exchange data and predict the next-day UP/DOWN movement of individual company stocks.</p>
        <ul>
          <li>Historical stock data collection</li>
          <li>Data cleaning using Python</li>
          <li>Data preprocessing and analysis</li>
          <li>Feature engineering</li>
          <li>Technical indicators such as RSI and MACD</li>
          <li>Machine learning model training</li>
          <li>Next-day stock movement prediction</li>
          <li>Python prediction API</li>
          <li>Web-based prediction dashboard</li>
        </ul>
        <p><strong>Technologies:</strong> Python, Machine Learning, Logistic Regression, Random Forest, XGBoost, LSTM.</p>
      `
    },
    'project-2': {
      title: 'Responsive Gym Website',
      body: `
        <p>A modern gym website interface focused on professional visual design, responsive layouts, navigation, and attractive hero sections.</p>
        <p><strong>Technologies:</strong> HTML, CSS, JavaScript.</p>
      `
    },
    'project-3': {
      title: 'Personal Portfolio Website',
      body: `
        <p>A personal portfolio website designed to present technical skills, projects, and professional information through an accessible and visually appealing interface.</p>
        <p><strong>Technologies:</strong> HTML5, CSS3, JavaScript.</p>
      `
    }
  };

  function openModal(projectId) {
    const data = projectDetails[projectId];
    if (!data || !modal || !modalTitle || !modalBody) return;

    modalTitle.textContent = data.title;
    modalBody.innerHTML = data.body;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Move focus into the modal for accessibility
    const closeBtn = $('.modal__close', modal);
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  $$('[data-modal]').forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.dataset.modal));
  });

  closeModalTriggers.forEach(trigger => {
    trigger.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  /* ---------------------------------------------------
     8. Ambient background canvas
     (subtle floating particles)
     --------------------------------------------------- */
  const canvas = $('#bg-canvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId = null;
    let isVisible = true;

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.35;
        this.vy = (Math.random() - 0.5) * 0.35;
        this.radius = Math.random() * 2 + 1;
        this.alpha = Math.random() * 0.25 + 0.05;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(234, 108, 54, ${this.alpha})`;
        ctx.fill();
      }
    }

    function initParticles() {
      particles = [];
      const count = Math.min(Math.floor((canvas.width * canvas.height) / 22000), 55);
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    }

    function drawConnections() {
      const maxDist = 100;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.08;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(234, 108, 54, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    }

    function animate() {
      if (!isVisible) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.update();
        p.draw();
      });

      drawConnections();
      animationId = requestAnimationFrame(animate);
    }

    function start() {
      resizeCanvas();
      initParticles();
      animate();
    }

    function stop() {
      if (animationId) cancelAnimationFrame(animationId);
    }

    // Pause canvas when tab is hidden to save battery
    document.addEventListener('visibilitychange', () => {
      isVisible = !document.hidden;
      if (isVisible) animate();
      else stop();
    });

    window.addEventListener('resize', () => {
      resizeCanvas();
      initParticles();
    });

    start();
  }

  /* ---------------------------------------------------
     9. External links warning
     --------------------------------------------------- */
  $$('a[href="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      // Placeholder links: give a subtle tooltip/alert so user knows to edit them
      if (link.getAttribute('href') === '#') {
        e.preventDefault();
        // Avoid alert fatigue; instead update aria-label temporarily
        const original = link.getAttribute('aria-label') || '';
        link.setAttribute('aria-label', 'Link placeholder — edit this URL in the HTML');
        setTimeout(() => link.setAttribute('aria-label', original), 2000);
      }
    });
  });
})();
