/* Contact form: validation and sending through Web3Forms (no server needed).
   The access key lives in index.html (hidden field "access_key"). */
(() => {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const body = form.querySelector('.form-body');
  const success = form.querySelector('.form-success');
  const status = form.querySelector('.form-status');
  const submit = form.querySelector('.form-submit');
  const required = [...form.querySelectorAll('[required]')];
  const de = (document.documentElement.lang || '').startsWith('de');
  const L = de
    ? { sending: 'Wird gesendet…', send: 'Nachricht senden', error: 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder schreiben Sie uns direkt per E-Mail.' }
    : { sending: 'Sending…', send: 'Send message', error: 'Something went wrong. Please try again or email us directly.' };
  const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

  const check = el => {
    const ok = el.type === 'email' ? emailOk(el.value) : el.value.trim().length > 0;
    el.closest('.field').classList.toggle('has-error', !ok);
    el.setAttribute('aria-invalid', String(!ok));
    return ok;
  };
  required.forEach(el => {
    el.addEventListener('blur', () => { if (el.value) check(el); });
    el.addEventListener('input', () => { if (el.closest('.field').classList.contains('has-error')) check(el); });
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    status.textContent = '';
    const bad = required.filter(el => !check(el));
    if (bad.length) { bad[0].focus(); return; }

    const data = Object.fromEntries(new FormData(form));
    data.services = [...form.querySelectorAll('input[name="services"]:checked')].map(c => c.value).join(', ') || '—';
    data.botcheck = form.botcheck.checked;

    submit.disabled = true;
    submit.querySelector('span').textContent = L.sending;
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data)
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message || 'Error');
      body.hidden = true;
      success.hidden = false;
      success.focus();
      form.reset();
      window.Picks?.clear();
    } catch (err) {
      status.textContent = L.error;
    } finally {
      submit.disabled = false;
      submit.querySelector('span').textContent = L.send;
    }
  });
})();
