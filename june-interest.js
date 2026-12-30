/* ============================================================
   BLUE ELEMENT: June 2027 CMAS register-interest form (june-2027.html)

   Posts name, email, country, disciplines and best depth to the
   be-new-diver Worker's /api/enquiry, like the enquire page (11 Dec 2026,
   was FormSubmit): Turnstile bot check (guard.js), then the team inbox,
   plus the welcome email to the visitor with the info pack (29 Dec 2026;
   its text is in the Worker, src/june.js). No payment.
   If the post fails, the visitor gets a mailto link with their answers
   already written in, so nothing is lost.
   ============================================================ */
(function () {
  var ENDPOINT = 'https://be-new-diver.deepfieldstudios.workers.dev/api/enquiry'; // same as inquiry.js (enquire.html)
  // Local testing only: <page>?api=http://127.0.0.1:8788 sends to a local Worker
  try {
    var api = new URLSearchParams(location.search).get('api');
    if (api && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) ENDPOINT = api.replace(/\/$/, '') + '/api/enquiry';
  } catch (e) {}
  var MAIL = 'blueelementfreediving@gmail.com';
  var SUBJECT = 'June 2027 CMAS – register interest';

  var form = document.getElementById('jnForm');
  if (!form) return;
  var card = document.getElementById('jnCard');
  var msg = document.getElementById('jnMsg');
  var send = document.getElementById('jnSend');
  // Bot check (guard.js) adds the Turnstile token; without guard.js the request still goes and the Worker decides.
  function post(url, init) { return window.BeGuard ? BeGuard.fetch(form, url, init) : fetch(url, init); }
  if (window.BeGuard) BeGuard.watch(form, 'june', msg);

  function say(text, kind) {
    if (!text) { msg.hidden = true; msg.textContent = ''; return; }
    msg.hidden = false;
    msg.className = 'jn-msg' + (kind ? ' ' + kind : '');
    msg.textContent = text;
  }

  function val(name) { return (form.elements[name] && form.elements[name].value || '').trim(); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (val('_honey')) return; // bot
    var name = val('name'), email = val('email'), country = val('country'), best = val('best_depth');
    var disc = Array.prototype.slice.call(form.querySelectorAll('input[name="disciplines"]:checked'))
      .map(function (c) { return c.value; });
    var bad = !name ? form.elements.name :
              !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? form.elements.email :
              !country ? form.elements.country : null;
    ['name', 'email', 'country'].forEach(function (n) { form.elements[n].removeAttribute('aria-invalid'); });
    if (bad) {
      bad.setAttribute('aria-invalid', 'true');
      bad.focus();
      say(bad === form.elements.email ? 'Please check your email address: we need it to reply.' :
          'Please add your ' + (bad === form.elements.name ? 'name' : 'country') + '.', 'error');
      return;
    }
    var data = {
      name: name, email: email, country: country,
      disciplines: disc.length ? disc.join(', ') : 'Not chosen yet',
      best_depth: best ? best + ' m' : 'Not given',
      event: 'Blue Element × DARS · CMAS · 5–14 June 2027',
      page: location.href.split('#')[0],
      _subject: SUBJECT + ': ' + name, _replyto: email,
      // The Worker records them and sends the welcome email with the info pack (src/june.js, 29 Dec 2026).
      form: 'june-2027'
    };
    send.disabled = true;
    send.textContent = 'Sending…';
    say('');
    post(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    }).then(function (r) {
      if (!r.ok) throw new Error('bad status');
      return r.json().catch(function () { return {}; });
    }).then(function (j) {
      if (j && (j.success === false || j.success === 'false')) throw new Error('not sent');
      form.reset();
      card.classList.add('is-done');
    }).catch(function () {
      var body = 'Name: ' + name + '\nEmail: ' + email + '\nCountry: ' + country +
                 '\nDisciplines: ' + data.disciplines + '\nBest depth: ' + data.best_depth;
      var href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(SUBJECT) + '&body=' + encodeURIComponent(body);
      var a = document.createElement('a');
      a.href = href; a.textContent = 'email it to us instead'; a.style.color = 'var(--be-teal)';
      msg.hidden = false; msg.className = 'jn-msg error';
      msg.textContent = (window.BeGuard && BeGuard.refused(form) ? 'The quick spam check didn’t go through. ' : 'That didn’t go through. ') + 'Please try again, or ';
      msg.appendChild(a);
      msg.appendChild(document.createTextNode(' (your answers are filled in).'));
    }).then(function () {
      send.disabled = false;
      send.textContent = 'Register my interest';
    });
  });
})();
