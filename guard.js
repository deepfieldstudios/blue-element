/* ============================================================
   BLUE ELEMENT — bot check for the public forms (guard.js)

   Cloudflare Turnstile (Harry, 11 Dec 2026: "we need captcha as well
   to buff security"). Every form that sends to a server gets a token
   from Cloudflare and posts it with the answers as
   "cf-turnstile-response". The be-new-diver and be-athlete-info
   Workers check it with Cloudflare before they store or send anything.

   - Cloudflare's script loads only once someone starts on a form, so a
     plain page view carries no extra weight.
   - Managed widget shown "interaction-only": nearly everyone sees
     nothing. Cloudflare shows a tick box only when it wants one, and a
     short note above it says why the form is waiting.
   - Tokens are single-use and last 5 minutes. The widget renews an
     expired one itself, and a used one is replaced before the next send.
   - BeGuard.token(form) never fails. If the check can't run (script
     blocked, Cloudflare down) it gives '' and the Worker decides, so the
     visitor always gets the form's own error message and fallback.

   API:  BeGuard.watch(form, action, beforeEl, now)   start on first touch (or now); widget goes before beforeEl
         BeGuard.token(form)    -> Promise<token or ''>
         BeGuard.fetch(form, url, init)  fetch() with the token added to a JSON body
         BeGuard.refused(form)  true if the last BeGuard.fetch was turned away by the check

   SITE_KEY is public (it is in every page that shows the widget). The
   secret lives only in the Workers (TURNSTILE_SECRET).
   Local testing (localhost / 127.0.0.1 only): Cloudflare's test keys,
   ?ts=pass (default) | fail | ask (forces the tick box).
   ============================================================ */
(function () {
  if (window.BeGuard) return;
  var SITE_KEY = '0x4AAAAAAGq15SGam_f66PU1';   // the "Blue Element forms" widget, Deep Field Cloudflare account (public key)
  var TEST_KEYS = { pass: '1x00000000000000000000BB', fail: '2x00000000000000000000BB', ask: '3x00000000000000000000FF' };
  var API = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=beGuardReady';
  var FIELD = 'cf-turnstile-response';
  var WAIT = 20000;        // how long a send waits for a token
  var ASK_WAIT = 180000;   // ... once Cloudflare has asked for a tick

  var key = SITE_KEY;
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
    var m = '';
    try { m = new URLSearchParams(location.search).get('ts') || ''; } catch (e) {}
    key = TEST_KEYS[m] || TEST_KEYS.pass;
  }

  var loading = null;
  function api() {
    if (window.turnstile && window.turnstile.render) return Promise.resolve(window.turnstile);
    if (!loading) loading = new Promise(function (ok, no) {
      window.beGuardReady = function () { ok(window.turnstile); };
      var s = document.createElement('script');
      s.src = API; s.async = true; s.defer = true;
      s.onerror = function () { loading = null; no(new Error('blocked')); };
      document.head.appendChild(s);
    });
    return loading;
  }

  function state(form) {
    if (!form.__beGuard) form.__beGuard = { form: form, action: 'form', before: null, box: null, id: null, token: '', used: false, err: '', asking: false, refused: false, waiters: [], rendering: null };
    return form.__beGuard;
  }

  function place(s) {
    if (s.box) return;
    var box = document.createElement('div');
    box.className = 'be-guard';
    box.style.cssText = 'grid-column:1/-1;max-width:100%;margin:0';
    var note = document.createElement('p');
    note.className = 'be-guard-note';
    note.hidden = true;
    note.setAttribute('role', 'status');
    note.style.cssText = 'margin:0 0 8px;font-size:14px;line-height:1.45';
    note.textContent = 'One quick check to keep out spam: tick the box below and your form sends.';
    var slot = document.createElement('div');
    box.appendChild(note); box.appendChild(slot);
    var at = s.before || s.form.querySelector('[type="submit"]');
    if (at && at.parentNode) at.parentNode.insertBefore(box, at); else s.form.appendChild(box);
    s.box = box; s.note = note; s.slot = slot;
  }

  function asking(s, on) {
    s.asking = on;
    s.note.hidden = !on;
    s.box.style.margin = on ? '14px 0 16px' : '0';
    if (on && s.box.scrollIntoView) try { s.box.scrollIntoView({ block: 'nearest' }); } catch (e) {}
  }

  function wake(s) { var w = s.waiters; s.waiters = []; w.forEach(function (f) { f(); }); }

  function render(s) {
    if (s.id !== null || !key) return Promise.resolve(s);
    place(s);
    if (!s.rendering) s.rendering = api().then(function (ts) {
      if (s.id === null) s.id = ts.render(s.slot, {
        sitekey: key, action: s.action, theme: 'light', size: 'flexible',
        appearance: 'interaction-only', 'response-field': false, 'refresh-expired': 'auto',
        callback: function (t) { s.token = t; s.used = false; s.err = ''; wake(s); },
        'expired-callback': function () { s.token = ''; },
        'timeout-callback': function () { s.token = ''; },
        'error-callback': function (code) { s.token = ''; s.err = String(code || 'error'); wake(s); return true; },
        'before-interactive-callback': function () { asking(s, true); },
        'after-interactive-callback': function () { asking(s, false); }
      });
      return s;
    }).catch(function () { s.rendering = null; return s; });
    return s.rendering;
  }

  function token(form) {
    if (!form || !key) return Promise.resolve('');
    var s = state(form);
    return render(s).then(function () {
      if (s.id === null) return '';
      if (s.used || s.err) {   // spent or failed: ask Cloudflare for a fresh one
        s.used = false; s.err = ''; s.token = '';
        try { window.turnstile.reset(s.id); } catch (e) {}
      }
      return new Promise(function (done) {
        var timer, extended = false;
        function finish(t) {
          clearTimeout(timer);
          s.waiters = s.waiters.filter(function (f) { return f !== check; });
          if (t) s.used = true;
          done(t || '');
        }
        function check() {
          if (s.token) finish(s.token);
          else if (s.err) finish('');
          else s.waiters.push(check);
        }
        function expire() {
          if (s.asking && !extended) { extended = true; timer = setTimeout(expire, ASK_WAIT); return; }
          finish('');
        }
        timer = setTimeout(expire, WAIT);
        check();
      });
    }, function () { return ''; });
  }

  function watch(form, action, before, now) {
    if (!form) return;
    var s = state(form);
    if (action) s.action = action;
    if (before) s.before = before;
    if (!key) return;
    function start() {
      form.removeEventListener('focusin', start);
      form.removeEventListener('pointerdown', start);
      render(s);
    }
    if (now) return start();
    form.addEventListener('focusin', start);
    form.addEventListener('pointerdown', start);
  }

  function send(form, url, init) {
    var s = form ? state(form) : null;
    return token(form).then(function (t) {
      var o = {}, k, body = {};
      for (k in init) o[k] = init[k];
      try { body = JSON.parse(init.body || '{}'); } catch (e) {}
      body[FIELD] = t;
      o.body = JSON.stringify(body);
      return fetch(url, o).then(function (r) {
        if (!s) return r;
        s.refused = false;
        if (r.status !== 403) return r;
        return r.clone().json().then(function (j) { s.refused = !!(j && j.captcha); return r; }, function () { return r; });
      });
    });
  }

  window.BeGuard = {
    FIELD: FIELD,
    watch: watch,
    token: token,
    fetch: send,
    refused: function (form) { return !!(form && form.__beGuard && form.__beGuard.refused); }
  };
})();
