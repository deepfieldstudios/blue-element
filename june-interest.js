/* ============================================================
   BLUE ELEMENT: June 2027 CMAS register-interest form (june-2027.html)

   Posts name, email, country, disciplines and best depth to the same
   FormSubmit endpoint the enquire page uses (team inbox). No payment.
   If the post fails, the visitor gets a mailto link with their answers
   already written in, so nothing is lost.
   ============================================================ */
(function () {
  var ENDPOINT = 'https://formsubmit.co/ajax/blueelementfreediving@gmail.com'; // same as inquiry.js (enquire.html)
  var MAIL = 'blueelementfreediving@gmail.com';
  var SUBJECT = 'June 2027 CMAS – register interest';

  var form = document.getElementById('jnForm');
  if (!form) return;
  var card = document.getElementById('jnCard');
  var msg = document.getElementById('jnMsg');
  var send = document.getElementById('jnSend');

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
      _subject: SUBJECT + ': ' + name, _replyto: email, _template: 'table',
      // FormSubmit emails this to the visitor straight away (9 Dec 2026: an automatic reply for every sign-up).
      _autoresponse: 'Thanks for registering your interest in the CMAS June 2027 competition, Blue Element × DARS, 5–14 June 2027 in Soufrière Bay, Dominica. ' +
        'Entry is $1,200 USD. We’ll email you the entry link and terms as soon as CMAS confirms the event. ' +
        'Event page: https://blueelementdominica.com/june-2027.html. Questions? Email blueelementfreediving@gmail.com or WhatsApp +44 7554 739347. Blue Element Freediving, Soufrière, Dominica.'
    };
    send.disabled = true;
    send.textContent = 'Sending…';
    say('');
    fetch(ENDPOINT, {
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
      msg.textContent = 'That didn’t go through. Please try again, or ';
      msg.appendChild(a);
      msg.appendChild(document.createTextNode(' (your answers are filled in).'));
    }).then(function () {
      send.disabled = false;
      send.textContent = 'Register my interest';
    });
  });
})();
