/* ============================================================
   BLUE ELEMENT — shared chrome + behaviour (v2.0)
   Injects the header, mobile drawer and footer into every page
   from one source of truth, sets the active nav state from
   <body data-page="…">, then wires sticky header, mobile menu,
   scroll reveals and gentle hero parallax.
   ============================================================ */
(function () {
  var docEl = document.documentElement;
  var body = document.body;
  var current = body.getAttribute('data-page') || '';
  // Static fallback links (#staticNav) are for crawlers and no-JS visitors only;
  // the injected header and footer below replace them.
  var staticNav = document.getElementById('staticNav');
  if (staticNav) staticNav.parentNode.removeChild(staticNav);
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Analytics: Cloudflare Web Analytics (cookieless, no consent banner) ----
  // Client owns the data, Deep Field owns the method. Single config point.
  // OFF until the beacon token is set. To enable: create the site at
  // dash.cloudflare.com → Web Analytics (under the Blue Element account),
  // then paste its token below. No other change needed — it loads on every page.
  var CF_ANALYTICS_TOKEN = '34116ececf0b42b0a244a489950fd9e5'; // blueelementdominica.com
  if (CF_ANALYTICS_TOKEN) {
    var cfb = document.createElement('script');
    cfb.type = 'module';
    cfb.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    cfb.setAttribute('data-cf-beacon', '{"token":"' + CF_ANALYTICS_TOKEN + '"}');
    document.head.appendChild(cfb);
  }

  // ---- Double K Christmas offer (Harry, 25 Dec 2026): corner card with Harry's code, off after 6 Jan 2027 ----
  var XMAS_SKIP = ['book', 'enquire', 'athlete-info', 'headshot', 'new-diver', 'staff', 'onboarding', 'thankyou'];
  if (XMAS_SKIP.indexOf(current) === -1 && Date.now() < Date.parse('2027-01-07T04:00:00Z')) {
    var xo = document.createElement('script'); xo.src = 'xmas-offer.js?v=20261225'; xo.defer = true; document.head.appendChild(xo);
  }

  var LOGO = 'assets/logo/be_logo_darkblue_white.png';
  var MAIL = 'blueelementfreediving@gmail.com';

  // ---- Navigation model (single source of truth) ----
  var NAV = [
    { id: 'freedive', label: 'Freedive With Us', href: 'courses.html', pages: ['courses', 'training', 'camps', 'host', 'calendar'], items: [
      { t: 'Courses', s: 'AIDA & Molchanovs · to instructor', href: 'courses.html' },
      { t: 'Training', s: 'Autonomous & elite · to 90m+', href: 'training.html' },
      { t: 'Private Coaching & Camps', s: 'Depth camps · from $750 a week', href: 'camps.html' },
      { t: 'Host with us', s: 'Instructors · bring your camp to our platform', href: 'host-with-us.html' },
      { t: 'Calendar', s: "26/27 season · what's on, when", href: 'calendar.html' }
    ]},
    { id: 'competition', label: 'Competitions', href: 'competition.html', pages: ['competition'], items: [
      { t: 'USA Nationals 2027', s: 'AIDA & CMAS · Mar 18–23, 2027', href: 'march-mini-2027.html' },
      { t: 'Depth Games · May 2027', s: 'Freedive Ranking × DARS · May 6–19', href: 'may-open-2027.html' },
      { t: 'June 2027 · CMAS', s: 'With DARS · Jun 5–14, 2027', href: 'june-2027.html' },
      { t: 'Annual Competition', s: 'Every November · 2027 dates TBA', href: 'competition.html' },
      { t: 'Results & Records', s: 'National & world records set here', href: 'competition.html#results' },
      { t: 'Past Events', s: 'A decade of deep diving', href: 'competition.html#past' },
      { t: 'Calendar', s: "26/27 season · what's on, when", href: 'calendar.html' }
    ]},
    { id: 'athletes', label: 'Athletes', href: 'athletes.html', pages: ['athletes', 'sponsorship'], items: [
      { t: 'Harry McCahill', s: 'Managing Director · UK · CNF #1', href: 'athlete-harry.html' },
      { t: 'Arron Walker', s: 'Depth · UK · to 90m', href: 'athlete-arron.html' },
      { t: 'Natalie Bruce', s: 'Pool & Depth · USA · World #7', href: 'athlete-natalie.html' },
      { t: 'Kathleen Greubel', s: 'Depth · Germany · NR holder', href: 'athlete-kathleen.html' }
    ]},
    { id: 'projects', label: 'Projects', href: 'projects.html', pages: ['projects'], items: null },
    { id: 'about', label: 'About', href: 'about.html', pages: ['about'], items: [
      { t: 'Our Story', s: 'Why Blue Element exists', href: 'about.html' },
      { t: 'Meet the Team', s: 'Learn from record holders', href: 'about.html#team' },
      { t: 'Platform & Conditions', s: 'Built for performance & safety', href: 'about.html#platform' }
    ]},
    { id: 'dominica', label: 'Dominica', href: 'dominica.html', pages: ['dominica'], items: [
      { t: 'Discover Dominica', s: "The Caribbean's Nature Island", href: 'dominica.html' },
      { t: 'Travel & Logistics', s: 'Getting here, stay, transport', href: 'dominica.html#travel' }
    ]},
    { id: 'gallery', label: 'Gallery', href: 'gallery.html', pages: ['gallery'], items: null }
  ];

  function isActive(group) { return group.pages.indexOf(current) !== -1; }

  // ---- Build desktop nav ----
  var navHtml = NAV.map(function (g) {
    var active = isActive(g) ? ' active' : '';
    if (!g.items) {
      return '<div class="nav-item"><a class="nav-link' + active + '" href="' + g.href + '">' + g.label + '</a></div>';
    }
    var drop = g.items.map(function (i) {
      return '<a href="' + i.href + '"><span class="d-title">' + i.t + '</span><span class="d-sub">' + i.s + '</span></a>';
    }).join('');
    return '<div class="nav-item"><a class="nav-link' + active + '" href="' + g.href + '">' + g.label +
           ' <i class="caret"></i></a><div class="dropdown">' + drop + '</div></div>';
  }).join('');

  var headerHtml =
    '<div class="header-inner">' +
      '<a class="brand" href="index.html" aria-label="Blue Element — home"><img src="' + LOGO + '" alt="Blue Element Freediving" /></a>' +
      '<nav class="nav" aria-label="Primary">' + navHtml + '</nav>' +
      '<div class="header-cta">' +
        '<a class="btn btn-teal btn-sm" href="book.html">Book Now</a>' +
        '<button class="menu-toggle" id="menuToggle" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>' +
      '</div>' +
    '</div>';

  var header = document.createElement('header');
  header.className = 'site-header';
  header.id = 'header';
  header.innerHTML = headerHtml;

  // ---- Build mobile drawer ----
  var mobileHtml = NAV.map(function (g) {
    if (!g.items) return '<div class="m-group"><a class="m-head m-head-link" href="' + g.href + '">' + g.label + '</a></div>';
    var links = g.items.map(function (i) { return '<a class="m-link" href="' + i.href + '">' + i.t + '</a>'; }).join('');
    return '<div class="m-group"><div class="m-head">' + g.label + '</div>' + links + '</div>';
  }).join('');
  mobileHtml += '<a class="btn btn-teal btn-lg" href="book.html" style="margin-top:28px;width:100%;">Book Now</a>';

  var drawer = document.createElement('div');
  drawer.className = 'mobile-nav';
  drawer.id = 'mobileNav';
  drawer.innerHTML = mobileHtml;

  // ---- Footer enquiry form (Harry, 8 Dec 2026: "inquiry forms on the site can be good in a footer") ----
  // Email is the preferred channel, so the form sends to the team inbox through the same
  // endpoint as enquire.html (inquiry.js). Not shown where a full form already fills the page.
  // 11 Dec 2026: that endpoint is the be-new-diver Worker (Turnstile bot check, then the team
  // inbox), was FormSubmit. guard.js loads only once someone starts on the form.
  var ASK_ENDPOINT = 'https://be-new-diver.deepfieldstudios.workers.dev/api/enquiry';
  try {   // local testing only: <page>?api=http://127.0.0.1:8788
    var askApi = new URLSearchParams(location.search).get('api');
    if (askApi && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) ASK_ENDPOINT = askApi.replace(/\/$/, '') + '/api/enquiry';
  } catch (e) {}
  var askGuard = function () {
    if (window.BeGuard) return Promise.resolve(window.BeGuard);
    return new Promise(function (ok) {
      var s = document.createElement('script');
      s.src = 'guard.js?v=20261211';
      s.onload = function () { ok(window.BeGuard || null); };
      s.onerror = function () { ok(null); };
      document.head.appendChild(s);
    });
  };
  var ASK_SKIP = ['enquire', 'athlete-info', 'headshot', 'new-diver', 'staff', 'onboarding', 'thankyou'];
  var ASK_TOPICS = ['Courses', 'Training', 'Depth camps', 'Competitions', 'Something else'];
  var ASK_DEFAULT = { courses: 'Courses', training: 'Training', camps: 'Depth camps', 'camp-dec': 'Depth camps',
    competition: 'Competitions', 'march-mini-2027': 'Competitions', 'may-open-2027': 'Competitions', 'june-2027': 'Competitions', 'november-2026': 'Competitions' };
  var askHtml = '';
  if (ASK_SKIP.indexOf(current) === -1) {
    var askPick = ASK_DEFAULT[current] || '';
    askHtml =
      '<section class="footer-ask" aria-labelledby="faTitle">' +
        '<div class="footer-ask-intro">' +
          '<h2 id="faTitle">Ask us anything</h2>' +
          '<p>Email is the best way to reach us, for questions and for bookings. Send a note here and it goes straight to our inbox.</p>' +
          '<p class="footer-ask-alt"><a href="mailto:' + MAIL + '">' + MAIL + '</a> · <a href="https://wa.me/447554739347" target="_blank" rel="noopener">WhatsApp us</a></p>' +
        '</div>' +
        '<form class="footer-ask-form" id="faForm" novalidate>' +
          '<div class="fa-field"><label for="faName">Name</label><input id="faName" name="name" type="text" autocomplete="name" required /></div>' +
          '<div class="fa-field"><label for="faEmail">Email</label><input id="faEmail" name="email" type="email" autocomplete="email" inputmode="email" required /></div>' +
          '<div class="fa-field fa-wide"><label for="faTopic">I’m interested in</label><select id="faTopic" name="interest">' +
            (askPick ? '' : '<option value="" selected>Choose a topic (optional)</option>') +
            ASK_TOPICS.map(function (o) { return '<option' + (o === askPick ? ' selected' : '') + '>' + o + '</option>'; }).join('') +
          '</select></div>' +
          '<div class="fa-field fa-wide"><label for="faMsg">Message</label><textarea id="faMsg" name="message" rows="3" required></textarea></div>' +
          '<div class="fa-hp" aria-hidden="true"><label for="faHoney">Leave this empty</label><input id="faHoney" name="_honey" type="text" tabindex="-1" autocomplete="off" /></div>' +
          '<div class="fa-actions fa-wide"><button class="btn btn-teal" type="submit" id="faSend">Send</button>' +
            '<p class="fa-status" id="faStatus" role="status" aria-live="polite"></p></div>' +
        '</form>' +
      '</section>';
  }

  // ---- Build footer ----
  var footerHtml =
    '<div class="container-wide">' + askHtml + '<div class="footer-top">' +
      '<div class="footer-brand"><img src="' + LOGO + '" alt="Blue Element Freediving" />' +
        '<p>World-class freediving courses, training and competition in Soufrière, Dominica — the Caribbean\u2019s Nature Island.</p>' +
        '<p class="three">No waves. No current. No depth limit.</p></div>' +
      '<div class="footer-col"><h4>Freedive</h4>' +
        '<a href="courses.html">Courses</a><a href="training.html">Training</a><a href="camps.html">Private Coaching &amp; Camps</a><a href="enquire.html">Enquire</a><a href="about.html#platform">Platform &amp; Conditions</a></div>' +
      '<div class="footer-col"><h4>Competition</h4>' +
        '<a href="competition.html">Annual Competition</a><a href="athletes.html">Athletes</a><a href="gallery.html">Gallery &amp; Media</a><a href="projects.html">Projects &amp; Productions</a></div>' +
      '<div class="footer-col"><h4>Visit</h4>' +
        '<a href="dominica.html">Discover Dominica</a><a href="dominica.html#travel">Travel &amp; Logistics</a><a href="plan-your-trip.html">Plan Your Trip</a><a href="faq.html">FAQ</a><a href="about.html">About Us</a><a href="mailto:' + MAIL + '">Book / Contact</a><a href="terms.html">Terms &amp; Refunds</a><a href="privacy.html">Privacy</a></div>' +
    '</div>' +
    '<div class="footer-bottom">' +
      '<span>© 2026 Blue Element Freediving · Soufrière, Dominica · <a href="mailto:' + MAIL + '" style="color:var(--be-surface-teal);">' + MAIL + '</a> · <a href="terms.html" style="color:var(--be-surface-teal);">Terms &amp; refunds</a> · <a href="privacy.html" style="color:var(--be-surface-teal);">Privacy</a></span>' +
      '<div class="socials">' +
        '<a href="https://www.instagram.com/blueelementdominica/" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.3.8-.4.4-.6.8-.8 1.3-.2.4-.3 1-.4 2.1C2.6 9.9 2.6 10.3 2.6 12s0 2.1.1 3.3c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.3.4.4.8.6 1.3.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.3-.8.4-.4.6-.8.8-1.3.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-3.3s0-2.1-.1-3.3c-.1-1.1-.2-1.7-.4-2.1-.2-.5-.4-.9-.8-1.3-.4-.4-.8-.6-1.3-.8-.4-.2-1-.3-2.1-.4-1.2-.1-1.6-.1-4.7-.1zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8zm0 8.1a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zm6.2-8.3a1.1 1.1 0 1 1-2.3 0 1.1 1.1 0 0 1 2.3 0z"/></svg></a>' +
        '<a href="https://facebook.com/blueelementfreediving" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.6V3.6c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.3H8.2V13h2.4v8h2.9z"/></svg></a>' +
        '<a href="https://www.youtube.com/channel/UCymv2qwKlqjsaHUPPPdptKA" aria-label="YouTube"><svg viewBox="0 0 24 24"><path d="M23.5 7.2c-.3-1-1-1.8-2-2.1C19.7 4.6 12 4.6 12 4.6s-7.7 0-9.5.5c-1 .3-1.8 1.1-2 2.1C0 9 0 12 0 12s0 3 .5 4.8c.3 1 1 1.8 2 2.1 1.8.5 9.5.5 9.5.5s7.7 0 9.5-.5c1-.3 1.7-1.1 2-2.1.5-1.8.5-4.8.5-4.8s0-3-.5-4.8zM9.6 15.4V8.6l6.4 3.4-6.4 3.4z"/></svg></a>' +
      '</div>' +
    '</div></div>';

  var footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = footerHtml;

  // ---- Mount ----
  body.insertBefore(drawer, body.firstChild);
  body.insertBefore(header, body.firstChild);
  body.appendChild(footer);

  // ---- Footer enquiry form: send ----
  var askForm = document.getElementById('faForm');
  if (askForm) {
    var askStatus = document.getElementById('faStatus');
    var askSend = document.getElementById('faSend');
    var askSay = function (msg, kind) {
      askStatus.textContent = msg;
      askStatus.className = 'fa-status' + (kind ? ' is-' + kind : '');
    };
    var askFail = function () {
      askStatus.className = 'fa-status is-error';
      askStatus.innerHTML = (window.BeGuard && BeGuard.refused(askForm) ? 'The quick spam check didn’t go through. Press Send to try again, or email' : 'That didn’t send. Please email') +
        ' us at <a href="mailto:' + MAIL + '">' + MAIL + '</a>.';
    };
    var askStart = function () {
      askForm.removeEventListener('focusin', askStart);
      askGuard().then(function (G) { if (G) G.watch(askForm, 'footer', askForm.querySelector('.fa-actions'), true); });
    };
    askForm.addEventListener('focusin', askStart);
    askForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var f = askForm.elements;
      [f.name, f.email, f.message].forEach(function (el) { el.removeAttribute('aria-invalid'); });
      if (f._honey.value) { askForm.reset(); askSay('Thanks, we’ll be in touch.', 'ok'); return; }   // bot
      var name = String(f.name.value || '').trim();
      var email = String(f.email.value || '').trim();
      var msg = String(f.message.value || '').trim();
      var topic = f.interest.value || 'General';
      var bad = !name ? f.name : (email.indexOf('@') < 1 || email.indexOf('.') < 0) ? f.email : !msg ? f.message : null;
      if (bad) {
        bad.setAttribute('aria-invalid', 'true');
        bad.focus();
        askSay(bad === f.email ? 'Please check your email address: we need it to reply.' :
               'Please add your ' + (bad === f.name ? 'name' : 'message') + '.', 'error');
        return;
      }
      askSend.disabled = true;
      askSend.textContent = 'Sending…';
      askSay('');
      var askInit = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          form: 'footer', name: name, email: email, interest: topic, message: msg,
          page: location.href.split('#')[0],
          _subject: 'Website enquiry (footer): ' + topic + ', ' + name,
          _replyto: email, _template: 'table'
        })
      };
      askGuard().then(function (G) { return G ? G.fetch(askForm, ASK_ENDPOINT, askInit) : fetch(ASK_ENDPOINT, askInit); }).then(function (r) {
        if (!r.ok) throw new Error('bad status');
        return r.json().catch(function () { return {}; });
      }).then(function (j) {
        if (j && (j.success === false || j.success === 'false')) throw new Error('not sent');
        askForm.reset();
        askSay('Thanks, ' + name.split(' ')[0] + '. Your message is with the team and we’ll reply by email.', 'ok');
      }).catch(askFail).then(function () {
        askSend.disabled = false;
        askSend.textContent = 'Send';
      });
    });
  }

  // ---- WhatsApp quick contact (public pages only; forms and staff tools keep a clean screen) ----
  var WA_NUMBER = '447554739347';
  var WA_SKIP = ['athlete-info', 'headshot', 'new-diver', 'staff', 'onboarding', 'thankyou'];
  if (WA_SKIP.indexOf(current) === -1) {
    var wa = document.createElement('a');
    wa.className = 'wa-float';
    wa.href = 'https://wa.me/' + WA_NUMBER;
    wa.target = '_blank';
    wa.rel = 'noopener';
    wa.setAttribute('aria-label', 'Message Blue Element on WhatsApp');
    wa.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>';
    body.appendChild(wa);
    body.classList.add('has-wa-float');
  }

  // ---- Sticky header state ----
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 40); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // ---- Mobile menu ----
  var toggle = document.getElementById('menuToggle');
  toggle.addEventListener('click', function () {
    var open = drawer.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  });
  drawer.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      drawer.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // ---- Scroll reveal ----
  var reveals = document.querySelectorAll('.reveal');
  if (!prefersReduced && 'IntersectionObserver' in window) {
    docEl.classList.add('anim');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
    setTimeout(function () { reveals.forEach(function (el) { el.classList.add('in'); }); }, 2500);
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  // ---- Gentle hero parallax ----
  var heroImg = document.getElementById('heroImg');
  if (heroImg && !prefersReduced) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        var y = Math.min(window.scrollY, window.innerHeight);
        heroImg.style.transform = 'translateY(' + (y * 0.16) + 'px)';
        ticking = false;
      });
    }, { passive: true });
  }
})();
