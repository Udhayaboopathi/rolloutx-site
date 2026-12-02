document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = new FormData(form);
    var subject = encodeURIComponent('RolloutX Early Access — ' + (data.get('company') || data.get('name') || ''));
    var body = encodeURIComponent(
      'Name: ' + data.get('name') + '\nEmail: ' + data.get('email') +
      '\nCompany: ' + (data.get('company') || '-') + '\n\n' + data.get('message'));
    window.location.href = 'mailto:hello@rolloutx.tech?subject=' + subject + '&body=' + body;
    document.getElementById('formNote').textContent =
      'Opening your email app to send this to hello@rolloutx.tech — thank you!';
  });
});

// Reveal-on-scroll (subtle; disabled automatically for reduced-motion users via CSS)
document.addEventListener('DOMContentLoaded', function () {
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || !els.length) {
    els.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(function (el) { io.observe(el); });
  setTimeout(function () { els.forEach(function (el) { el.classList.add('in'); }); }, 1400);
});

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.querySelector('.nav nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
});
