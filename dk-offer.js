/* Blue Element site: Double K partner offer. A permanent fixture (Harry, 1 Jan 2027: "I want the double K
   discount thing back on the website forever"). Started as the Christmas card of 25 Dec 2026 (xmas-offer.js).
   Small, dismissible card, not a blocking modal. Loaded from chrome.js on every page except booking and form pages.
   - Shows about 3 s after the page opens (4 s on phones), or sooner if the visitor scrolls. Harry, 1 Jan 2027: "I dont see
     the discount double k thing on the site" (it used to wait 15 s, or 1.6 screens of scrolling on phones).
   - Seasonal visuals only, the words never change. Season is worked out in Dominica time. Each season has a
     photo banner (assets/media/dk/<season>.jpg, 8–22 KB, only the current one loads) and moving particles:
       winter  (Dec–Feb)  snow: near flakes big and soft, far flakes small and sharp, drifting side to side
       spring  (Mar–May)  rain: angled streaks, splashes on the sea at the bottom
       summer  (Jun–Aug)  bubbles rising and wobbling, light rays shifting
       autumn  (Sep–Nov)  maple and oval leaves tumbling in 3D as they fall
     Harry, 1 Jan 2027: "a little more photo realistic or add some movement".
   - Closing it hides it for the rest of that season; it comes back, in the new season's look, next season.
   - Reduced motion: everything stays still.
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

  var MAPLE = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 0l1.6 4.2 2.6-1.4-.6 4.6 3.8-1.8-1 3.4 4.4.6-3.2 3 1.4 1.4-5.6 1.4.8 3.2-3.4-1.8-.2 7.2h-1.2l-.2-7.2-3.4 1.8.8-3.2L3 14l1.4-1.4-3.2-3 4.4-.6-1-3.4 3.8 1.8-.6-4.6 2.6 1.4z'/%3E%3C/svg%3E\")";
  var OVAL = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 .5C6.5 4.5 3.6 10.5 6.2 16.4c1.3 3 3.6 4.7 5.2 5.2V24h1.2v-2.4c1.6-.5 3.9-2.2 5.2-5.2C20.4 10.5 17.5 4.5 12 .5z'/%3E%3C/svg%3E\")";

  var css = [
    '.dk-offer{position:fixed;right:24px;bottom:24px;z-index:9999;width:396px;max-width:calc(100vw - 32px);overflow:hidden;',
    'background:#fff;color:var(--be-deep,#033c62);border-radius:var(--be-radius-md,16px);',
    'box-shadow:var(--be-shadow-lg,0 24px 60px rgba(2,27,46,.38)),0 0 0 1px rgba(4,79,125,.08);font-family:var(--be-font-body,"Archivo",system-ui,sans-serif);',
    'opacity:0;transform:translateY(16px);transition:opacity .5s cubic-bezier(.16,1,.3,1),transform .5s cubic-bezier(.16,1,.3,1)}',
    '.dk-offer.is-in{opacity:1;transform:none}',
    '.has-wa-float .dk-offer{bottom:calc(88px + env(safe-area-inset-bottom,0px))}',

    /* season looks: photo + grade overlay (keeps the white text and particles readable) */
    '.dk-s-winter{--dk-bg:linear-gradient(135deg,rgba(2,30,58,.82) 0%,rgba(6,62,104,.55) 100%),url(assets/media/dk/winter.jpg) center/cover,#033c62}',
    '.dk-s-spring{--dk-bg:linear-gradient(180deg,rgba(38,54,64,.62) 0%,rgba(8,52,70,.5) 100%),url(assets/media/dk/spring.jpg) center/cover,#0d5664}',
    '.dk-s-summer{--dk-bg:linear-gradient(90deg,rgba(2,40,74,.72) 0%,rgba(2,40,74,.2) 70%),url(assets/media/dk/summer.jpg) center/cover,#044f7d}',
    '.dk-s-autumn{--dk-bg:linear-gradient(135deg,rgba(40,22,8,.62) 0%,rgba(190,104,36,.38) 100%),url(assets/media/dk/autumn.jpg) center/cover,#5b4636}',

    /* banner */
    '.dk-offer__banner{position:relative;display:flex;align-items:center;gap:16px;padding:18px 60px 18px 20px;background:var(--dk-bg);color:#fff;overflow:hidden}',
    '.dk-offer__tile{position:relative;z-index:1;flex:none;width:72px;height:72px;border-radius:14px;background:#fff;display:grid;place-items:center;box-shadow:0 6px 18px rgba(2,27,46,.35)}',
    '.dk-offer__logo{width:auto;height:58px}',
    '.dk-offer__eyebrow{position:relative;z-index:1;margin:0;font-weight:600;font-size:11.5px;letter-spacing:.18em;text-transform:uppercase;color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.45)}',
    '.dk-offer__close{position:absolute;z-index:3;top:10px;right:10px;width:36px;height:36px;border:0;border-radius:999px;background:transparent;',
    'color:#fff;font-size:22px;line-height:1;cursor:pointer;text-shadow:0 1px 6px rgba(0,0,0,.45)}',
    '.dk-offer__close:hover,.dk-offer__close:focus-visible{background:rgba(255,255,255,.18)}',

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
    '.dk-offer__line{display:none;position:relative;z-index:2;margin:0;font-weight:700;font-size:15px;line-height:1.2;color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.5)}',
    '.dk-offer__line em{font-style:normal;color:#c9f1f8}',

    /* particles: <i> falls (or rises), <b> sways, b::after is the flake/drop/leaf/bubble */
    '.dk-fx{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;--fall:130px}',
    '.dk-fx--pill{display:none;--fall:72px}',
    '.dk-fx i{position:absolute;top:0;left:var(--x);will-change:transform;animation:dk-drop var(--d) linear var(--dl) infinite}',
    '.dk-fx b{position:absolute;left:0;top:0;animation:dk-sway var(--sd) ease-in-out var(--dl) infinite alternate}',
    '.dk-fx b::after{content:"";position:absolute;left:0;top:0;opacity:var(--o)}',
    '@keyframes dk-drop{from{transform:translate3d(0,-28px,0)}to{transform:translate3d(var(--dx),calc(var(--fall) + 28px),0)}}',
    '@keyframes dk-rise{from{transform:translate3d(0,calc(var(--fall) + 20px),0) scale(.75)}to{transform:translate3d(var(--dx),-28px,0) scale(1.15)}}',
    '@keyframes dk-sway{from{transform:translateX(calc(var(--sw) * -1))}to{transform:translateX(var(--sw))}}',
    '@keyframes dk-tumble{from{transform:rotate3d(var(--ax),var(--ay),.35,0deg)}to{transform:rotate3d(var(--ax),var(--ay),.35,360deg)}}',
    '@keyframes dk-splash{0%{transform:scale(.15);opacity:0}12%{opacity:.85}100%{transform:scale(1.5);opacity:0}}',
    '@keyframes dk-rays{from{transform:translateX(-18px) skewX(-4deg);opacity:.55}to{transform:translateX(18px) skewX(4deg);opacity:1}}',

    /* winter: snow, soft bokeh up close */
    '.dk-s-winter .dk-fx b::after{width:var(--s);height:var(--s);margin:calc(var(--s) / -2);border-radius:50%;',
    'background:radial-gradient(circle,#fff 0 32%,rgba(255,255,255,.55) 52%,rgba(255,255,255,0) 72%);filter:blur(var(--bl))}',
    /* spring: rain streaks + splashes */
    '.dk-s-spring .dk-fx b::after{width:var(--w);height:var(--s);margin-top:calc(var(--s) * -1);border-radius:1px;transform:rotate(14deg);transform-origin:bottom;',
    'background:linear-gradient(to bottom,rgba(255,255,255,0),rgba(228,244,255,.95))}',
    '.dk-splash{position:absolute;left:var(--x);bottom:var(--y);width:var(--s);height:calc(var(--s) * .28);margin-left:calc(var(--s) / -2);border-radius:50%;',
    'border:1px solid rgba(235,248,255,.8);opacity:0;animation:dk-splash var(--d) ease-out var(--dl) infinite}',
    /* summer: bubbles + shifting light rays */
    '.dk-s-summer .dk-fx i{animation-name:dk-rise}',
    '.dk-s-summer .dk-fx b::after{width:var(--s);height:var(--s);margin:calc(var(--s) / -2);border-radius:50%;',
    'background:radial-gradient(circle at 30% 28%,rgba(255,255,255,.95) 0 9%,rgba(255,255,255,.2) 22%,rgba(255,255,255,.05) 48%,rgba(255,255,255,.45) 70%,rgba(255,255,255,0) 75%)}',
    '.dk-rays{position:absolute;inset:-10% -20%;z-index:0;pointer-events:none;mix-blend-mode:screen;',
    'background:repeating-linear-gradient(104deg,rgba(255,255,255,0) 0 22px,rgba(255,255,255,.10) 30px 38px,rgba(255,255,255,0) 48px 74px);',
    '-webkit-mask-image:linear-gradient(to bottom,#000,transparent 90%);mask-image:linear-gradient(to bottom,#000,transparent 90%);',
    'animation:dk-rays 7s ease-in-out infinite alternate}',
    /* autumn: tumbling leaves */
    '.dk-s-autumn .dk-fx b{perspective:70px}',
    '.dk-s-autumn .dk-fx b::after{width:var(--s);height:var(--s);margin:calc(var(--s) / -2);',
    'background:linear-gradient(160deg,var(--c) 15%,var(--c2) 95%);filter:blur(var(--bl));',
    '-webkit-mask:' + OVAL + ' center/contain no-repeat;mask:' + OVAL + ' center/contain no-repeat;animation:dk-tumble var(--td) linear var(--dl) infinite}',
    '.dk-s-autumn .dk-fx i.mp b::after{-webkit-mask:' + MAPLE + ' center/contain no-repeat;mask:' + MAPLE + ' center/contain no-repeat}',

    /* Phones: a one-line bar above the WhatsApp button, in the season look, shown only after the visitor has scrolled */
    '@media (max-width:560px){.dk-offer{left:12px;right:12px;bottom:12px;width:auto;max-width:none;padding:8px 46px 8px 14px;display:flex;align-items:center;gap:10px;border-radius:999px;background:var(--dk-bg)}',
    '.dk-offer__banner,.dk-offer__title,.dk-offer__body,.dk-offer__shop{display:none}',
    '.dk-offer__main{display:contents}.dk-offer__line{display:block;flex:1 1 auto}.dk-fx--pill{display:block}',
    '.dk-offer__row{position:relative;z-index:2;flex:none;flex-wrap:nowrap}',
    '.dk-offer__code{padding:11px 16px;font-size:15px;min-height:44px;background:#fff;color:var(--be-ocean-blue,#044f7d)}',
    '.dk-offer__close{top:50%;right:4px;margin-top:-22px;width:44px;height:44px}',
    '.has-wa-float .dk-offer{bottom:calc(84px + env(safe-area-inset-bottom,0px))}}',
    '@media (prefers-reduced-motion:reduce){.dk-offer{transition:none}',
    '.dk-fx i,.dk-fx b,.dk-fx b::after,.dk-rays{animation:none!important}.dk-fx i{transform:translate3d(0,var(--y),0)}.dk-splash{display:none}}'
  ].join('');

  var LEAF = [['#e8862f', '#b5421f'], ['#d1502a', '#8e2a18'], ['#eec04f', '#c77a22'], ['#b8461f', '#6f2a12'], ['#e3a13a', '#a8551d']];
  function r(a, b) { return a + Math.random() * (b - a); }
  function f(n, d) { return n.toFixed(d == null ? 1 : d); }

  function particles(n, fall) {
    var h = '';
    for (var k = 0; k < n; k++) {
      var z = r(0.35, 1), v, st;   // z: depth, 1 = nearest
      if (season === 'winter') {
        var d = 10 - z * 5.5;
        v = { s: 2 + z * 7, d: d, dx: r(-14, 14), sw: r(6, 18) * z, sd: r(1.8, 3.6), o: 0.5 + z * 0.45, bl: z > 0.85 ? 1.4 : (z < 0.5 ? 0 : 0.4) };
      } else if (season === 'spring') {
        v = { s: 12 + z * 16, w: 0.8 + z * 0.9, d: 0.75 - z * 0.32, dx: -(fall + 56) * 0.25, sw: 0, sd: 1, o: 0.35 + z * 0.55, bl: 0 };
      } else if (season === 'summer') {
        v = { s: 3 + z * 9, d: 7 - z * 3, dx: r(-8, 8), sw: r(2, 5), sd: r(0.5, 1.1), o: 0.55 + z * 0.4, bl: 0 };
      } else {
        v = { s: 10 + z * 10, d: 8.5 - z * 3, dx: r(-30, 30), sw: r(14, 32), sd: r(1.6, 2.8), o: 0.85 + z * 0.15, bl: z > 0.9 ? 0.8 : 0 };
      }
      var c = LEAF[k % LEAF.length];
      st = '--x:' + f(r(-4, 102)) + '%;--s:' + f(v.s) + 'px;--w:' + f(v.w || 1) + 'px;--d:' + f(v.d, 2) + 's;--dl:-' + f(r(0, v.d), 2) + 's;--dx:' + f(v.dx, 0) +
        'px;--sw:' + f(v.sw) + 'px;--sd:' + f(v.sd, 2) + 's;--o:' + f(v.o, 2) + ';--bl:' + f(v.bl) + 'px;--y:' + f(r(0, fall), 0) +
        'px;--c:' + c[0] + ';--c2:' + c[1] + ';--td:' + f(r(2.2, 4.4), 2) + 's;--ax:' + f(r(0.2, 1), 2) + ';--ay:' + f(r(0.2, 1), 2);
      h += '<i' + (season === 'autumn' && k % 3 !== 2 ? ' class="mp"' : '') + ' style="' + st + '"><b></b></i>';
    }
    if (season === 'spring') {
      var sp = Math.round(n / 4);
      for (var j = 0; j < sp; j++) {
        var sd = r(0.7, 1.2);
        h += '<span class="dk-splash" style="--x:' + f(r(4, 96)) + '%;--y:' + f(r(2, fall > 100 ? 26 : 10), 0) + 'px;--s:' + f(r(8, 16)) +
          'px;--d:' + f(sd, 2) + 's;--dl:-' + f(r(0, sd), 2) + 's"></span>';
      }
    }
    if (season === 'summer') h = '<div class="dk-rays"></div>' + h;
    return h;
  }

  function build() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var many = { winter: 34, spring: 46, summer: 20, autumn: 18 }[season];
    var box = document.createElement('aside');
    box.className = 'dk-offer dk-s-' + season;
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'false');
    box.setAttribute('aria-labelledby', 'dk-offer-title');
    box.innerHTML =
      '<div class="dk-fx dk-fx--pill" aria-hidden="true">' + particles(Math.round(many * 0.6), 72) + '</div>' +
      '<button class="dk-offer__close" type="button" aria-label="Close">&times;</button>' +
      '<div class="dk-offer__banner">' +
        '<div class="dk-fx" aria-hidden="true">' + particles(many, 130) + '</div>' +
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

    var fadeIn = function () { box.classList.add('is-in'); };
    requestAnimationFrame(function () { requestAnimationFrame(fadeIn); });
    setTimeout(fadeIn, 120); // in case animation frames are paused
  }

  var shown = false;
  function show() {
    if (shown) return; shown = true;
    window.removeEventListener('scroll', onScroll);
    build();
  }
  var PHONE = window.matchMedia && matchMedia('(max-width:560px)').matches;
  function onScroll() { if (window.scrollY > window.innerHeight * 0.35) show(); }
  function start() {
    if (force) return show();
    window.addEventListener('scroll', onScroll, { passive: true });
    setTimeout(show, PHONE ? 4000 : 3000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
