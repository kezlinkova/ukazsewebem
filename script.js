/* ═══════════════════════════════════════════════════════════
   ukaž se webem — script.js
   ─────────────────────────────────────────────────────────── */

/* ── 1. NAV BEHAVIOUR ────────────────────────────────────── */
(function () {
  var nav        = document.getElementById('nav');
  var hamburger  = nav.querySelector('.nav__hamburger');
  var overlay    = document.getElementById('nav-overlay');
  var overlayLinks = overlay.querySelectorAll('.nav__overlay-link, .nav__overlay-cta');

  // Scroll shadow
  window.addEventListener('scroll', function () {
    nav.classList.toggle('nav--scrolled', window.scrollY > 10);
  }, { passive: true });

  // Hamburger toggle
  hamburger.addEventListener('click', function () {
    var isOpen = nav.classList.toggle('nav--open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
    overlay.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on overlay link click
  overlayLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('nav--open')) closeMenu();
  });

  function closeMenu() {
    nav.classList.remove('nav--open');
    hamburger.setAttribute('aria-expanded', 'false');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
})();

/* ── 2. PORTFOLIO FILTER ─────────────────────────────────── */
(function () {
  var filterBtns = document.querySelectorAll('.filter-btn');
  var cards      = document.querySelectorAll('.portfolio__card');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.dataset.filter;

      // Update active button
      filterBtns.forEach(function (b) {
        b.classList.toggle('filter-btn--active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });

      // Show / hide cards
      cards.forEach(function (card) {
        var match = filter === 'vse' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });
})();

/* ── 3. INTERSECTION OBSERVER REVEAL ────────────────────── */
(function () {
  if (!('IntersectionObserver' in window)) {
    // Fallback: show all
    document.querySelectorAll('.reveal').forEach(function (el) {
      el.classList.add('is-visible');
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(function (el) {
    observer.observe(el);
  });
})();

/* ── 4. CONTACT FORM (FORMSPREE) ─────────────────────────── */
(function () {
  var form    = document.getElementById('contact-form');
  var submit  = document.getElementById('form-submit');
  var success = document.getElementById('form-success');
  var error   = document.getElementById('form-error');

  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Basic client-side validation
    var name  = form.querySelector('#name').value.trim();
    var email = form.querySelector('#email').value.trim();
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !emailRe.test(email)) {
      error.hidden = false;
      error.textContent = 'Vyplňte prosím jméno a platný e-mail.';
      return;
    }

    submit.disabled = true;
    submit.textContent = 'Odesílám…';
    error.hidden = true;
    success.hidden = true;

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    })
    .then(function (res) {
      if (res.ok) {
        form.hidden = true;
        success.hidden = false;
      } else {
        throw new Error('server error');
      }
    })
    .catch(function () {
      error.hidden = false;
      error.innerHTML = 'Nepodařilo se odeslat. Zkuste to prosím znovu nebo napište přímo na <a href="mailto:veronika@ukazsewebem.cz">veronika@ukazsewebem.cz</a>.';
      submit.disabled = false;
      submit.textContent = 'Odeslat zprávu →';
    });
  });
})();
