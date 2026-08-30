/* Indy CoCreator, Standardized Service Website
 * Small, dependency-free enhancement script.
 *   1. Mobile navigation toggle
 *   2. Progressive contact-form handling:
 *      - If a real form endpoint is configured, submit via fetch (AJAX).
 *      - If no endpoint is set, fall back to opening the visitor's email client
 *        (mailto:) so the form still works with zero backend.
 */
(function () {
  'use strict';

  /* ---- Mobile nav ---- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---- Contact form ---- */
  var form = document.querySelector('.contact-form');
  if (!form) return;
  var statusEl = form.querySelector('.form-status');
  var action = (form.getAttribute('action') || '').trim();
  var fallbackEmail = form.getAttribute('data-fallback-email') || '';

  function setStatus(msg, ok) {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.className = 'form-status ' + (ok ? 'ok' : 'err');
  }

  form.addEventListener('submit', function (e) {
    // Honeypot: if filled, silently drop (bot).
    var hp = form.querySelector('input[name="_gotcha"]');
    if (hp && hp.value) { e.preventDefault(); return; }

    // No configured endpoint -> mailto fallback.
    if (!action || action.indexOf('REPLACE') !== -1) {
      e.preventDefault();
      var get = function (n) { var el = form.querySelector('[name="' + n + '"]'); return el ? el.value : ''; };
      var subject = encodeURIComponent('Website quote request from ' + (get('name') || 'a visitor'));
      var body = encodeURIComponent(
        'Name: ' + get('name') + '\n' +
        'Phone: ' + get('phone') + '\n' +
        'Email: ' + get('email') + '\n' +
        'Service: ' + get('service') + '\n\n' +
        get('message')
      );
      if (fallbackEmail) {
        window.location.href = 'mailto:' + fallbackEmail + '?subject=' + subject + '&body=' + body;
        setStatus('Opening your email app to send the message…', true);
      }
      return;
    }

    // Configured endpoint -> AJAX submit (works with Formspree, Web3Forms, etc.).
    e.preventDefault();
    var btn = form.querySelector('button[type="submit"]');
    if (btn) { btn.disabled = true; }
    setStatus('Sending…', true);

    fetch(action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    })
      .then(function (res) {
        if (res.ok) {
          form.reset();
          setStatus('Thanks! Your message has been sent. We’ll be in touch soon.', true);
        } else {
          setStatus('Something went wrong. Please call us or try again.', false);
        }
      })
      .catch(function () {
        setStatus('Network error. Please call us or try again.', false);
      })
      .finally(function () { if (btn) { btn.disabled = false; } });
  });
})();
