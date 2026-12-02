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
