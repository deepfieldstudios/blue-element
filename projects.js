/* ============================================================
   BLUE ELEMENT — Projects page (projects.html)

   HOW TO ADD A PROJECT
   Add one object to PROJECTS below. Nothing else needs touching.
   - status 'live'    → full card; clicking opens the case file with the film.
   - status 'embargo' → locked card, no names; flips to an "under wraps" note.
   When an embargoed project launches, change its status to 'live' and
   fill in title, client, blurb, body, provided, facts and videos.
   videos[].id is the YouTube video id (the part after watch?v=).
   Each live project can be linked to directly: projects.html#<id>
   ============================================================ */
(function () {
  'use strict';

  var PROJECTS = [
    {
      id: 'inkfish',
      status: 'live',
      cat: 'science',
      tag: 'Science expedition',
      when: 'Jan–Feb 2026',
      depth: 'Sampled to 80 m',
      title: 'What happens to oxygen at 80 metres?',
      client: 'Inkfish Expeditions',
      blurb: 'A physiology study sampling elite freedivers’ blood at 20, 40, 60 and 80 metres, run from our platform.',
      body: [
        'Ocean research group Inkfish Expeditions spent two weeks on our platform in early 2026, measuring how oxygen and carbon dioxide change in elite freedivers as they go deeper. Blood was sampled at 20, 40, 60 and 80 metres to see how pressure and lung compression affect the body.',
        'We closed the platform to everyone else for the expedition and did the set-up work before they arrived: moorings, rigging and safety preparation.'
      ],
      provided: ['Exclusive platform hire', 'Moorings & rigging', 'Safety preparation'],
      facts: [
        ['Client', 'Inkfish Expeditions'],
        ['When', 'January–February 2026'],
        ['Sampling depths', '20 · 40 · 60 · 80 m'],
        ['Film', 'Inkfish Expeditions · 17 min']
      ],
      poster: 'assets/media/clean/platform-under.jpg',
      videos: [{ id: 'bB0d2Wz0HQ8', label: 'The film' }]
    },
    {
      id: 'diveye',
      status: 'live',
      cat: 'broadcast',
      tag: 'Live broadcast',
      when: 'Nov 2026',
      depth: 'World-record status',
      title: 'Six days live from the line',
      client: 'Diveye × AIDA Blue Element November 2026',
      blurb: 'A world-record-status competition, streamed live every dive day with Diveye’s underwater camera on the line.',
      body: [
        'For the AIDA Blue Element November 2026 competition, Diveye streamed all six dive days live from Soufrière Bay, with their underwater camera on the competition line.',
        'We ran the event around the broadcast: the platform and line, the safety and medical team, a camera mooring for Diveye, and athlete media releases collected before the first dive.'
      ],
      provided: ['Competition platform', 'Safety & medical team', 'Camera mooring', 'Athlete media releases'],
      facts: [
        ['Event', 'AIDA Blue Element November 2026'],
        ['Dive days', 'Six, all streamed live'],
        ['Status', 'AIDA world-record status'],
        ['Broadcast', 'Diveye']
      ],
      poster: 'assets/media/clean/line-fish-school.jpg',
      videos: [
        { id: '-wJWJ4PNddw', label: 'Day 1 · 10 Nov' },
        { id: 'v6PYPR-topw', label: 'Day 2 · 11 Nov' },
        { id: '24Og-uyLoJU', label: 'Day 3 · 13 Nov' },
        { id: 'DLseNB0SDAE', label: 'Day 4 · 14 Nov' },
        { id: 'ziNXpdhwagM', label: 'Day 5 · 16 Nov' },
        { id: '-jQ9q2UNQ5s', label: 'Day 6 · 17 Nov' }
      ]
    },
    {
      id: 'campaign-2026',
      status: 'embargo',
      cat: 'film',
      tag: 'Brand campaign',
      when: 'Nov 2026',
      format: 'Stills & film, on the bay and the platform',
      note: 'Under embargo until launch',
      poster: 'assets/media/clean/baitball-descent.jpg'
    },
    {
      id: 'documentary-2026',
      status: 'embargo',
      cat: 'film',
      tag: 'Documentary',
      when: 'Nov 2026',
      format: 'Filmed from the platform during competition',
      note: 'In production',
      poster: 'assets/media/clean/deck-bay-wide.jpg'
    },
    {
      id: 'expedition-2027',
      status: 'embargo',
      cat: 'science',
      tag: 'Research expedition',
      when: 'Early 2027',
      format: 'Platform booked',
      note: 'Coming 2027',
      poster: 'assets/media/clean/calm-conditions.jpg'
    }
  ];

  var SERVICES = [
    { id: 'platform', t: 'Exclusive platform hire', s: 'Our platforms closed to everyone else while you work, so nothing crosses your shot.', icon: 'platform' },
    { id: 'depth', t: 'Depth to 150 m', s: '150 m of water under the platform, a sonar-tracked mainline, a second platform to 90 m and warm-up lines to 55 m.', icon: 'line' },
    { id: 'safety', t: 'Safety divers', s: 'A professional safety team with World Championship and world-record experience.', icon: 'safety' },
    { id: 'medical', t: 'Medics & oxygen', s: 'Medics on standby, deco oxygen, a defibrillator and a full evacuation plan.', icon: 'medical' },
    { id: 'boats', t: 'Boats', s: 'Crew transfers, camera and drone boats, and a radio-equipped evacuation boat.', icon: 'boat' },
    { id: 'talent', t: 'Freediving talent', s: 'Record-holding freedivers from our team, in front of the camera.', icon: 'talent' },
    { id: 'permits', t: 'Marine reserve permits', s: 'We sort the Soufrière Scotts Head Marine Reserve fees and paperwork.', icon: 'permit' },
    { id: 'crew', t: 'Housing, food & transport', s: 'Crew housing, lunches on the water and island transport.', icon: 'house' },
    { id: 'recce', t: 'Recces & fixing', s: 'Location scouts on land and water, plus local crew and suppliers.', icon: 'compass' }
  ];

  var ICONS = {
    platform: '<path d="M3 10h18M5 10v3h14v-3M8 13v7M16 13v7M2 20c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1"/>',
    line: '<path d="M12 2v20M8 6h8M9 11h6M10 16h4"/><circle cx="12" cy="20" r="1.6"/>',
    safety: '<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
    medical: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M12 10v7M8.5 13.5h7"/>',
    boat: '<path d="M3 15l2 4h14l2-4H3zM6 15V9h8l3 6M10 9V5"/>',
    talent: '<circle cx="12" cy="5" r="2"/><path d="M12 7v7M8 10l4 2 4-2M10 21l2-7 2 7"/>',
    permit: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    house: '<path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-5h4v5"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5 5-2z"/>'
  };

  var MAIL = 'blueelementfreediving@gmail.com';
  var WA = '447554739347';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function byId(id) { return document.getElementById(id); }
  function find(id) { for (var i = 0; i < PROJECTS.length; i++) if (PROJECTS[i].id === id) return PROJECTS[i]; return null; }

  /* ---------- hero video: respect reduced motion and data saver ---------- */
  var vid = byId('heroImg');
  if (vid && vid.tagName === 'VIDEO') {
    var save = navigator.connection && navigator.connection.saveData;
    if (reduced || save) { vid.removeAttribute('autoplay'); vid.pause(); vid.preload = 'none'; }
    else { var p = vid.play(); if (p && p.catch) p.catch(function () {}); }
  }

  /* ---------- render the work ---------- */
  var liveGrid = byId('pjLive');
  var lockGrid = byId('pjLocked');

  PROJECTS.forEach(function (p, i) {
    if (p.status === 'live') {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'pj-card reveal' + (i % 2 ? ' d1' : '');
      b.setAttribute('data-cat', p.cat);
      b.setAttribute('data-id', p.id);
      b.setAttribute('aria-label', 'Open case file: ' + p.title);
      b.innerHTML =
        '<span class="pj-poster"><img src="' + esc(p.poster) + '" alt="" loading="lazy" decoding="async" /></span>' +
        '<span class="pj-shade"></span>' +
        '<span class="pj-top"><span class="pj-tag">' + esc(p.tag) + '</span><span class="pj-when">' + esc(p.when) + '</span></span>' +
        '<span class="pj-play" aria-hidden="true"><span></span></span>' +
        '<span class="pj-body">' +
          '<span class="pj-client">' + esc(p.client) + '</span>' +
          '<span class="pj-title">' + esc(p.title) + '</span>' +
          '<span class="pj-blurb">' + esc(p.blurb) + '</span>' +
          '<span class="pj-foot"><span class="pj-depth">' + esc(p.depth) + '</span><span class="pj-open">' +
            (p.videos.length > 1 ? 'Watch ' + p.videos.length + ' films' : 'Watch the film') + ' <span class="arrow">→</span></span></span>' +
        '</span>';
      b.addEventListener('click', function () { openCase(p.id, true); });
      liveGrid.appendChild(b);
    } else {
      var c = document.createElement('div');
      c.className = 'pj-lock reveal' + (i % 3 === 1 ? ' d1' : i % 3 === 2 ? ' d2' : '');
      c.setAttribute('data-cat', p.cat);
      c.innerHTML =
        '<button type="button" class="pj-flip" aria-expanded="false" aria-label="' + esc(p.tag + ', ' + p.when + ': under embargo') + '">' +
          '<span class="pj-face pj-front">' +
            '<span class="pj-poster"><img src="' + esc(p.poster) + '" alt="" loading="lazy" decoding="async" /></span>' +
            '<span class="pj-shade"></span>' +
            '<span class="pj-top"><span class="pj-tag pj-tag-lock"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>' + esc(p.note) + '</span></span>' +
            '<span class="pj-body">' +
              '<span class="pj-client">' + esc(p.tag) + ' · ' + esc(p.when) + '</span>' +
              '<span class="pj-redact" aria-hidden="true"><i style="width:86%"></i><i style="width:58%"></i></span>' +
              '<span class="pj-blurb">' + esc(p.format) + '</span>' +
            '</span>' +
          '</span>' +
          '<span class="pj-face pj-back">' +
            '<span class="pj-back-in">' +
              '<span class="pj-tag pj-tag-lock"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>Under wraps</span>' +
              '<span class="pj-title">We can’t show this one yet.</span>' +
              '<span class="pj-blurb">It goes up here the day it launches. Working on something of your own? Tell us about it.</span>' +
              '<span class="pj-open">Plan a production <span class="arrow">→</span></span>' +
            '</span>' +
          '</span>' +
        '</button>';
      var flip = c.querySelector('.pj-flip');
      flip.addEventListener('click', function () {
        if (c.classList.contains('flipped')) {
          var brief = byId('brief');
          if (brief) brief.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
          return;
        }
        lockGrid.querySelectorAll('.pj-lock.flipped').forEach(function (o) { o.classList.remove('flipped'); o.querySelector('.pj-flip').setAttribute('aria-expanded', 'false'); });
        c.classList.add('flipped');
        flip.setAttribute('aria-expanded', 'true');
      });
      lockGrid.appendChild(c);
    }
  });

  /* chrome.js only watches .reveal elements that existed at load; watch ours too */
  var made = document.querySelectorAll('#pjLive .reveal, #pjLocked .reveal');
  if (document.documentElement.classList.contains('anim') && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    made.forEach(function (el) { io.observe(el); });
    setTimeout(function () { made.forEach(function (el) { el.classList.add('in'); }); }, 2500);
  } else {
    made.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- filter chips ---------- */
  var chips = document.querySelectorAll('.pj-chip');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('active'); c.setAttribute('aria-pressed', 'false'); });
      chip.classList.add('active');
      chip.setAttribute('aria-pressed', 'true');
      var f = chip.getAttribute('data-filter');
      document.querySelectorAll('.pj-card, .pj-lock').forEach(function (el) {
        var show = f === 'all' || el.getAttribute('data-cat') === f;
        el.hidden = !show;
        if (show) el.classList.add('in');
      });
      ['pjLive', 'pjLocked'].forEach(function (gid) {
        var g = byId(gid);
        var any = g.querySelector('.pj-card:not([hidden]), .pj-lock:not([hidden])');
        var wrap = g.closest('[data-group]');
        if (wrap) wrap.hidden = !any;
      });
    });
  });

  /* ---------- case file dialog ---------- */
  var dlg = byId('pjCase');
  var lastFocus = null;

  function player(v, title) {
    return '<button type="button" class="pj-facade" data-vid="' + esc(v.id) + '" aria-label="Play ' + esc(title + (v.label ? ', ' + v.label : '')) + '">' +
      '<img src="https://i.ytimg.com/vi/' + esc(v.id) + '/hqdefault.jpg" alt="" />' +
      '<span class="pj-play big" aria-hidden="true"><span></span></span></button>';
  }

  function loadVideo(slot, v, title) {
    slot.innerHTML = player(v, title);
    slot.querySelector('.pj-facade').addEventListener('click', function () {
      slot.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id) +
        '?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="' + esc(title + (v.label ? ' — ' + v.label : '')) +
        '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    });
  }

  function openCase(id, push) {
    var p = find(id);
    if (!p || p.status !== 'live' || !dlg) return;
    lastFocus = document.activeElement;
    var tabs = p.videos.length > 1
      ? '<div class="pj-tabs" role="tablist" aria-label="Choose a film">' + p.videos.map(function (v, i) {
          return '<button type="button" role="tab" class="pj-tabbtn' + (i ? '' : ' active') + '" aria-selected="' + (i ? 'false' : 'true') + '" data-i="' + i + '">' + esc(v.label) + '</button>';
        }).join('') + '</div>'
      : '';
    dlg.querySelector('.pj-case-in').innerHTML =
      '<button type="button" class="pj-close" aria-label="Close">×</button>' +
      '<div class="pj-case-media">' + tabs + '<div class="pj-screen"></div>' +
        '<a class="pj-yt" href="https://www.youtube.com/watch?v=' + esc(p.videos[0].id) + '" target="_blank" rel="noopener">Watch on YouTube ↗</a></div>' +
      '<div class="pj-case-text">' +
        '<p class="eyebrow on-dark">' + esc(p.tag) + ' · ' + esc(p.when) + '</p>' +
        '<h2 id="pjCaseTitle">' + esc(p.title) + '</h2>' +
        '<p class="pj-case-client">' + esc(p.client) + '</p>' +
        p.body.map(function (t) { return '<p class="pj-case-p">' + esc(t) + '</p>'; }).join('') +
        '<p class="pj-case-h">What we provided</p>' +
        '<ul class="pj-provided">' + p.provided.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
        '<dl class="pj-facts">' + p.facts.map(function (f) { return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>' +
        '<a class="btn btn-teal pj-case-cta" href="#brief">Plan a production like this</a>' +
      '</div>';
    var screen = dlg.querySelector('.pj-screen');
    var yt = dlg.querySelector('.pj-yt');
    loadVideo(screen, p.videos[0], p.title);
    dlg.querySelectorAll('.pj-tabbtn').forEach(function (t) {
      t.addEventListener('click', function () {
        dlg.querySelectorAll('.pj-tabbtn').forEach(function (o) { o.classList.remove('active'); o.setAttribute('aria-selected', 'false'); });
        t.classList.add('active'); t.setAttribute('aria-selected', 'true');
        var v = p.videos[+t.getAttribute('data-i')];
        loadVideo(screen, v, p.title);
        yt.href = 'https://www.youtube.com/watch?v=' + v.id;
      });
    });
    dlg.querySelector('.pj-close').addEventListener('click', closeCase);
    dlg.querySelector('.pj-case-cta').addEventListener('click', function () { closeCase(); });
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    document.documentElement.classList.add('pj-locked');
    if (push && history.replaceState) history.replaceState(null, '', '#' + p.id);
    var first = dlg.querySelector('.pj-facade');
    if (first) first.focus();
  }

  function closeCase() {
    if (!dlg || !dlg.hasAttribute('open')) return;
    dlg.querySelector('.pj-case-in').innerHTML = '';
    if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open');
    document.documentElement.classList.remove('pj-locked');
    if (location.hash && find(location.hash.slice(1)) && history.replaceState) history.replaceState(null, '', location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if (dlg) {
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); closeCase(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) closeCase(); });
  }
  function fromHash() { var id = location.hash.slice(1); if (find(id)) openCase(id, false); }
  window.addEventListener('hashchange', fromHash);
  fromHash();

  /* ---------- production brief ---------- */
  var tiles = byId('pjServices');
  var picked = {};
  SERVICES.forEach(function (s) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'pj-svc';
    b.setAttribute('aria-pressed', 'false');
    b.setAttribute('data-id', s.id);
    b.innerHTML =
      '<span class="pj-svc-ic"><svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[s.icon] + '</svg></span>' +
      '<span class="pj-svc-t">' + esc(s.t) + '</span>' +
      '<span class="pj-svc-s">' + esc(s.s) + '</span>' +
      '<span class="pj-svc-add" aria-hidden="true"><span class="plus">+ Add</span><span class="tick">✓ Added</span></span>';
    b.addEventListener('click', function () {
      picked[s.id] = !picked[s.id];
      b.setAttribute('aria-pressed', picked[s.id] ? 'true' : 'false');
      renderSummary();
    });
    tiles.appendChild(b);
  });

  var list = byId('pjPicked');
  var count = byId('pjCount');
  function chosen() { return SERVICES.filter(function (s) { return picked[s.id]; }); }
  function renderSummary() {
    var c = chosen();
    count.textContent = c.length ? c.length + (c.length === 1 ? ' item' : ' items') : 'Nothing yet';
    list.innerHTML = c.length
      ? c.map(function (s) { return '<li><span>' + esc(s.t) + '</span><button type="button" data-id="' + s.id + '" aria-label="Remove ' + esc(s.t) + '">×</button></li>'; }).join('')
      : '<li class="empty">Tap what you need on the left, or just tell us about the project below.</li>';
    list.querySelectorAll('button[data-id]').forEach(function (x) {
      x.addEventListener('click', function () {
        var id = x.getAttribute('data-id');
        picked[id] = false;
        var t = tiles.querySelector('.pj-svc[data-id="' + id + '"]');
        if (t) t.setAttribute('aria-pressed', 'false');
        renderSummary();
      });
    });
  }
  renderSummary();

  function val(id) { var el = byId(id); return el ? el.value.trim() : ''; }

  function briefText() {
    var lines = [
      'Production brief (from blueelementdominica.com/projects)',
      '',
      'Name: ' + val('pjName'),
      'Email: ' + val('pjEmail'),
      'Company / production: ' + (val('pjCompany') || '-'),
      'Type: ' + (val('pjType') || '-'),
      'Dates: ' + (val('pjDates') || '-'),
      'Crew size: ' + (val('pjCrew') || '-'),
      'Depth: ' + (val('pjDepth') || '-'),
      '',
      'What we need:'
    ];
    var c = chosen();
    if (c.length) c.forEach(function (s) { lines.push('- ' + s.t); }); else lines.push('- Not sure yet');
    lines.push('', 'Notes:', val('pjNotes') || '-');
    return lines.join('\n');
  }

  var form = byId('pjForm');
  var done = byId('pjDone');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    var subj = 'Production brief' + (val('pjCompany') ? ': ' + val('pjCompany') : '') + (val('pjType') ? ' (' + val('pjType') + ')' : '');
    window.location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(briefText());
    done.hidden = false;
  });

  byId('pjWhatsApp').addEventListener('click', function (e) {
    e.preventDefault();
    var c = chosen().map(function (s) { return s.t; });
    var bits = ['Hi Blue Element, I have a production enquiry.'];
    if (val('pjType') || val('pjCompany')) bits.push((val('pjType') || 'A production') + (val('pjCompany') ? ' for ' + val('pjCompany') : '') + '.');
    if (val('pjDates')) bits.push('Dates: ' + val('pjDates') + '.');
    if (val('pjCrew')) bits.push('Crew of ' + val('pjCrew') + '.');
    if (c.length) bits.push('We need: ' + c.join(', ') + '.');
    if (val('pjName')) bits.push('— ' + val('pjName'));
    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(bits.join(' ')), '_blank', 'noopener');
  });
})();
