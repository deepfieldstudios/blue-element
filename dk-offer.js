/* Blue Element site: Double K partner offer. A permanent fixture (Harry, 1 Jan 2027: "I want the double K
   discount thing back on the website forever"). Started as the Christmas card of 25 Dec 2026 (xmas-offer.js).
   Small, dismissible card, not a blocking modal. Loaded from chrome.js on every page except booking and form pages.
   - Shows once the visitor scrolls past the first screen (or after 15 s on desktop), so it never covers the hero.
   - Seasonal visuals only, the words never change: winter (Dec–Feb) snow, spring (Mar–May) rain,
     summer (Jun–Aug) rising bubbles, autumn (Sep–Nov) falling leaves. Season is worked out in Dominica time.
   - Closing it hides it for the rest of that season; it comes back, in new colours, next season.
   - Reduced motion: the particles stay still.
   - Checking: ?offer forces it on (ignores a close); ?season=winter|spring|summer|autumn picks the look.
   - Code: harrymccahill30 (30% off at divingkk.net, from Jun at Double K, 23 Dec 2026). */
(function () {
  var CODE = 'harrymccahill30';
  var SHOP = 'https://www.divingkk.net/';
  var q = location.search;
  var force = /[?&]offer\b/.test(q);

  // Season, in Dominica time (UTC-4, no DST).
  var ast = new Date(Date.now() - 4 * 3600 * 1000);
  var m = ast.getUTCMonth(); // 0 = Jan
  var SEASONS = ['winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter'];
  var season = SEASONS[m];
  var pick = q.match(/[?&]season=(winter|spring|summer|autumn)\b/);
  if (pick) season = pick[1];
  var seasonYear = ast.getUTCFullYear() - (m < 2 ? 1 : 0); // Dec–Feb counts as the December's winter
  var KEY = 'be-dk-closed-' + season + '-' + seasonYear;
  try { if (!force && localStorage.getItem(KEY)) return; } catch (e) {}

  var css = [
    '.dk-offer{position:fixed;right:24px;bottom:24px;z-index:9999;width:396px;max-width:calc(100vw - 32px);overflow:hidden;',
    'background:#fff;color:var(--be-deep,#033c62);border-radius:var(--be-radius-md,16px);',
    'box-shadow:var(--be-shadow-lg,0 24px 60px rgba(2,27,46,.38)),0 0 0 1px rgba(4,79,125,.08);font-family:var(--be-font-body,"Archivo",system-ui,sans-serif);',
    'opacity:0;transform:translateY(16px);transition:opacity .5s cubic-bezier(.16,1,.3,1),transform .5s cubic-bezier(.16,1,.3,1)}',
    '.dk-offer.is-in{opacity:1;transform:none}',
    '.has-wa-float .dk-offer{bottom:calc(88px + env(safe-area-inset-bottom,0px))}',

    /* season colours */
    '.dk-s-winter{--dk-bg:linear-gradient(135deg,#033c62 0%,#0b5f8f 100%)}',
    '.dk-s-spring{--dk-bg:linear-gradient(135deg,#0d5664 0%,#2a93a8 100%)}',
    '.dk-s-summer{--dk-bg:linear-gradient(160deg,#1390bd 0%,#044f7d 100%)}',
    '.dk-s-autumn{--dk-bg:linear-gradient(135deg,#033c62 0%,#5b4636 100%)}',

    /* banner */
    '.dk-offer__banner{position:relative;display:flex;align-items:center;gap:16px;padding:18px 60px 18px 20px;background:var(--dk-bg);color:#fff;overflow:hidden}',
    '.dk-offer__tile{position:relative;z-index:1;flex:none;width:72px;height:72px;border-radius:14px;background:#fff;display:grid;place-items:center;box-shadow:0 6px 18px rgba(2,27,46,.28)}',
    '.dk-offer__logo{width:auto;height:58px}',
    '.dk-offer__eyebrow{position:relative;z-index:1;margin:0;font-weight:600;font-size:11.5px;letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.92)}',
    '.dk-offer__close{position:absolute;z-index:2;top:10px;right:10px;width:36px;height:36px;border:0;border-radius:999px;background:transparent;',
    'color:#fff;font-size:22px;line-height:1;cursor:pointer}',
    '.dk-offer__close:hover,.dk-offer__close:focus-visible{background:rgba(255,255,255,.16)}',

    /* body */
    '.dk-offer__main{padding:20px 24px 22px}',
    '.dk-offer__title{margin:0;font-family:var(--be-font-display,"Archivo",system-ui,sans-serif);font-weight:700;font-size:24px;line-height:1.12;letter-spacing:-.005em;color:var(--be-deep,#033c62)}',
    '.dk-offer__title em{font-style:normal;color:var(--be-teal,#207d92)}',
    '.dk-offer__body{margin:12px 0 10px;font-size:14.5px;line-height:1.5;color:#4b5b66}',
    '.dk-offer__row{display:flex;flex-wrap:wrap;gap:10px}',
    '.dk-offer__code,.dk-offer__shop{display:inline-flex;align-items:center;justify-content:center;gap:.5em;border-radius:999px;',
    'font-family:var(--be-font-body,"Archivo",system-ui,sans-serif);font-weight:600;cursor:pointer;text-decoration:none;white-space:nowrap;',
    'transition:transform .16s cubic-bezier(.16,1,.3,1),background .32s,border-color .32s,filter .16s}',
    '.dk-offer__code{border:1px solid transparent;background:var(--be-ocean-blue,#044f7d);color:#fff;font-size:16px;letter-spacing:.04em;padding:12px 20px}',
    '.dk-offer__code:hover{transform:translateY(-1px);filter:brightness(1.07)}',
    '.dk-offer__code small{font-size:10px;letter-spacing:.15em;text-transform:uppercase;opacity:.8}',
    '.dk-offer__shop{border:1px solid rgba(4,79,125,.32);background:transparent;color:var(--be-ocean-blue,#044f7d);font-size:12px;letter-spacing:.15em;text-transform:uppercase;padding:13px 18px}',
    '.dk-offer__shop:hover{background:rgba(4,79,125,.06);transform:translateY(-1px)}',
    '.dk-offer :focus-visible{outline:2px solid var(--be-surface-teal,#2a93a8);outline-offset:3px}',
    '.dk-offer__line{display:none;position:relative;z-index:1;margin:0;font-weight:700;font-size:15px;line-height:1.2;color:#fff}',
    '.dk-offer__line em{font-style:normal;color:#bfeef6}',

    /* particles */
    '.dk-fx{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;--fall:140px}',
    '.dk-fx--pill{display:none;--fall:96px}',
    '.dk-fx i{position:absolute;top:-14px;left:var(--x);display:block;opacity:var(--o);will-change:transform;',
    'animation:dk-fall var(--d) linear var(--dl) infinite}',
    '@keyframes dk-fall{from{transform:translate3d(0,0,0) rotate(0)}to{transform:translate3d(var(--dx),var(--fall),0) rotate(var(--r))}}',
    '@keyframes dk-rise{from{transform:translate3d(0,0,0)}50%{transform:translate3d(var(--dx),calc(var(--fall) * -.5),0)}to{transform:translate3d(0,calc(var(--fall) * -1),0)}}',
    '.dk-s-winter .dk-fx i{width:var(--s);height:var(--s);border-radius:50%;background:#fff}',
    '.dk-s-spring .dk-fx i{width:1.5px;height:calc(var(--s) * 3);border-radius:1px;background:rgba(255,255,255,.75);rotate:12deg}',
    '.dk-s-summer .dk-fx i{top:auto;bottom:-14px;width:var(--s);height:var(--s);border-radius:50%;border:1.5px solid rgba(255,255,255,.8);background:rgba(255,255,255,.08);animation-name:dk-rise}',
    '.dk-s-autumn .dk-fx i{width:calc(var(--s) * 1.6);height:var(--s);border-radius:0 85% 0 85%;background:var(--c)}',

    /* Phones: a one-line bar above the WhatsApp button, in the season colours, shown only after the visitor has scrolled */
    '@media (max-width:560px){.dk-offer{left:12px;right:12px;bottom:12px;width:auto;max-width:none;padding:8px 46px 8px 14px;display:flex;align-items:center;gap:10px;border-radius:999px;background:var(--dk-bg)}',
    '.dk-offer__banner,.dk-offer__title,.dk-offer__body,.dk-offer__shop{display:none}',
    '.dk-offer__main{display:contents}.dk-offer__line{display:block;flex:1 1 auto}.dk-fx--pill{display:block}',
    '.dk-offer__row{position:relative;z-index:1;flex:none;flex-wrap:nowrap}',
    '.dk-offer__code{padding:11px 16px;font-size:15px;min-height:44px;background:#fff;color:var(--be-ocean-blue,#044f7d)}',
    '.dk-offer__close{top:50%;right:4px;margin-top:-22px;width:44px;height:44px}',
    '.has-wa-float .dk-offer{bottom:calc(84px + env(safe-area-inset-bottom,0px))}}',
    '@media (prefers-reduced-motion:reduce){.dk-offer{transition:none}.dk-fx i{animation:none;transform:translate3d(0,var(--y),0)}',
    '.dk-s-summer .dk-fx i{transform:translate3d(0,calc(var(--y) * -1),0)}}'
  ].join('');

  var LEAF = ['#e07a2e', '#c8502a', '#e9b64a', '#a63d2a', '#d9902f'];
  function particles(n, fall) {
    var h = '';
    for (var k = 0; k < n; k++) {
      var r = function (a, b) { return a + Math.random() * (b - a); };
      var v = {
        winter: { s: r(3, 7), d: r(5, 9), dx: r(-22, 22), rot: 0, o: r(.55, .95) },
        spring: { s: r(5, 8), d: r(.7, 1.3), dx: r(-14, -8), rot: 0, o: r(.45, .85) },
        summer: { s: r(4, 10), d: r(3.5, 6.5), dx: r(-10, 10), rot: 0, o: r(.6, .95) },
        autumn: { s: r(6, 9), d: r(5, 9), dx: r(-40, 40), rot: r(300, 720), o: r(.8, 1) }
      }[season];
      var d = v.d;
      h += '<i style="--x:' + r(-2, 100).toFixed(1) + '%;--s:' + v.s.toFixed(1) + 'px;--d:' + d.toFixed(2) + 's;--dl:-' + r(0, d).toFixed(2) +
        's;--dx:' + v.dx.toFixed(0) + 'px;--r:' + v.rot.toFixed(0) + 'deg;--o:' + v.o.toFixed(2) + ';--y:' + r(0, fall).toFixed(0) +
        'px;--c:' + LEAF[k % LEAF.length] + '"></i>';
    }
    return h;
  }

  function build() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var many = season === 'spring' ? 26 : 16;
    var box = document.createElement('aside');
    box.className = 'dk-offer dk-s-' + season;
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'false');
    box.setAttribute('aria-labelledby', 'dk-offer-title');
    box.innerHTML =
      '<div class="dk-fx dk-fx--pill" aria-hidden="true">' + particles(Math.round(many * .6), 96) + '</div>' +
      '<button class="dk-offer__close" type="button" aria-label="Close">&times;</button>' +
      '<div class="dk-offer__banner">' +
        '<div class="dk-fx" aria-hidden="true">' + particles(many, 140) + '</div>' +
        '<div class="dk-offer__tile"><img class="dk-offer__logo" src="assets/logo/partners/double-k.png" alt="Double K" width="109" height="128"></div>' +
        '<p class="dk-offer__eyebrow">Partner offer</p>' +
      '</div>' +
      '<div class="dk-offer__main">' +
        '<p class="dk-offer__line">30% off <em>at Double K</em></p>' +
        '<h2 class="dk-offer__title" id="dk-offer-title">Please enjoy 30% off <em>at&nbsp;Double&nbsp;K.</em></h2>' +
        '<p class="dk-offer__body">Use this code at checkout, ' + (window.matchMedia && matchMedia('(hover: hover)').matches ? 'click' : 'tap') + ' to copy:</p>' +
        '<div class="dk-offer__row">' +
          '<button class="dk-offer__code" type="button" aria-live="polite">' + CODE + '</button>' +
          '<a class="dk-offer__shop" href="' + SHOP + '" target="_blank" rel="sponsored noopener">divingkk.net</a>' +
        '</div>' +
      '</div>';
    document.body.appendChild(box);

    var codeBtn = box.querySelector('.dk-offer__code');
    codeBtn.addEventListener('click', function () {
      var done = function () {
        codeBtn.innerHTML = 'Copied <small>' + CODE + '</small>';
        setTimeout(function () { codeBtn.textContent = CODE; }, 2200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(CODE).then(done, function () {});
      } else {
        var t = document.createElement('textarea'); t.value = CODE; document.body.appendChild(t);
        t.select(); try { document.execCommand('copy'); done(); } catch (e) {} t.remove();
      }
    });

    function close() {
      try { localStorage.setItem(KEY, '1'); } catch (e) {}
      box.classList.remove('is-in');
      setTimeout(function () { box.remove(); }, 500);
      document.removeEventListener('keydown', onKey);
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    box.querySelector('.dk-offer__close').addEventListener('click', close);
    document.addEventListener('keydown', onKey);

    requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add('is-in'); }); });
  }

  var shown = false;
  function show() {
    if (shown) return; shown = true;
    window.removeEventListener('scroll', onScroll);
    build();
  }
  var PHONE = window.matchMedia && matchMedia('(max-width:560px)').matches;
  function onScroll() { if (window.scrollY > window.innerHeight * (PHONE ? 1.6 : 0.6)) show(); }
  function start() {
    if (force) return show();
    window.addEventListener('scroll', onScroll, { passive: true });
    if (!PHONE) setTimeout(show, 15000); // phones: scroll only, never a timer over the hero
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
