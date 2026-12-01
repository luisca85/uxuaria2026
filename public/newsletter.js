/* Newsletter signup (spec 20-boletin): sends the form with fetch and shows the
   result in place. Without JS the form posts to /api/boletin and gets a page back. */
(function () {
  var MESSAGES = {
    ok: 'Listo, ya estás en la lista. Te escribiremos cuando publiquemos algo nuevo.',
    email: 'Revisa el email: parece que no está bien escrito.',
    error: 'No se pudo enviar. Intenta de nuevo o escríbenos a info@uxuaria.com.'
  };
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setStatus(form, text, state) {
    var status = form.querySelector('.newsletter__status');
    status.textContent = text;
    form.setAttribute('data-state', state);
  }

  document.querySelectorAll('form[data-newsletter]').forEach(function (form) {
    var input = form.querySelector('input[name="email"]');
    var button = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var email = input.value.trim();
      if (!EMAIL_RE.test(email)) {
        input.setAttribute('aria-invalid', 'true');
        setStatus(form, MESSAGES.email, 'error');
        input.focus();
        return;
      }
      input.removeAttribute('aria-invalid');
      button.disabled = true;
      setStatus(form, 'Enviando…', 'sending');

      fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form)
      })
        .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
        .then(function (data) {
          if (data.ok) {
            form.reset();
            setStatus(form, MESSAGES.ok, 'ok');
            // GA4 only exists after cookie consent (cookies.js)
            if (window.gtag) window.gtag('event', 'newsletter_signup', { origin: form.getAttribute('data-origin') });
          } else {
            if (data.error === 'email') input.setAttribute('aria-invalid', 'true');
            setStatus(form, data.error === 'email' ? MESSAGES.email : MESSAGES.error, 'error');
          }
        })
        .catch(function () { setStatus(form, MESSAGES.error, 'error'); })
        .then(function () { button.disabled = false; });
    });
  });
})();
