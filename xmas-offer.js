/* Blue Element site: Double K Christmas offer (Harry, 25 Dec 2026). Small, dismissible card, not a blocking modal.
   Loaded from chrome.js on every page except booking and form pages.
   - Shows once the visitor scrolls past the first screen (or after 15 s), so it never covers the hero;
     stays away once closed (remembered in localStorage).
   - Switches itself off after END. Add ?offer to any URL to force it on for checking.
   - Code: harrymccahill30 (30% off at divingkk.net, from Jun at Double K, 23 Dec 2026). */
(function () {
  var END = new Date('2027-01-07T04:00:00Z'); // end of 6 Jan 2027, Dominica time
  var KEY = 'be-dk-xmas-2026-closed';
  var CODE = 'harrymccahill30';
  var SHOP = 'https://www.divingkk.net/';
  var force = /[?&]offer\b/.test(location.search);
  try { if (!force && (new Date() > END || localStorage.getItem(KEY))) return; } catch (e) {}

  var css = [
    '.dk-offer{position:fixed;right:24px;bottom:24px;z-index:9999;width:396px;max-width:calc(100vw - 32px);',
    'background:#fff;color:var(--be-deep,#033c62);border-radius:var(--be-radius-md,16px);padding:24px 24px 22px;',
    'box-shadow:var(--be-shadow-lg,0 24px 60px rgba(2,27,46,.38)),0 0 0 1px rgba(4,79,125,.08);font-family:var(--be-font-body,"Archivo",system-ui,sans-serif);',
    'opacity:0;transform:translateY(16px);transition:opacity .5s cubic-bezier(.16,1,.3,1),transform .5s cubic-bezier(.16,1,.3,1)}',
    '.dk-offer.is-in{opacity:1;transform:none}',
    '.has-wa-float .dk-offer{bottom:calc(88px + env(safe-area-inset-bottom,0px))}',
    '.dk-offer__close{position:absolute;top:10px;right:10px;width:36px;height:36px;border:0;border-radius:999px;background:transparent;',
    'color:#5b6b75;font-size:22px;line-height:1;cursor:pointer}',
    '.dk-offer__close:hover,.dk-offer__close:focus-visible{background:var(--be-sky-50,#e7eff2);color:var(--be-deep,#033c62)}',
    '.dk-offer__head{display:flex;align-items:center;gap:16px;padding-right:22px}',
    '.dk-offer__logo{width:auto;height:58px;flex:none}',
    '.dk-offer__eyebrow{margin:0 0 6px;font-weight:600;font-size:11.5px;letter-spacing:.18em;text-transform:uppercase;color:var(--be-teal,#207d92)}',
    '.dk-offer__title{margin:0;font-family:var(--be-font-display,"Archivo",system-ui,sans-serif);font-weight:700;font-size:24px;line-height:1.12;letter-spacing:-.005em;color:var(--be-deep,#033c62)}',
    '.dk-offer__title em{font-style:normal;color:var(--be-teal,#207d92)}',
    '.dk-offer__body{margin:16px 0 10px;font-size:14.5px;line-height:1.5;color:#4b5b66}',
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
    '.dk-offer__line{display:none;margin:0;font-weight:700;font-size:15px;line-height:1.2;color:var(--be-deep,#033c62)}',
    '.dk-offer__line em{font-style:normal;color:var(--be-teal,#207d92)}',
    /* Phones (Harry, 25 Dec 2026 review): a one-line bar above the WhatsApp button, shown only after the visitor has scrolled, so it never covers the hero buttons */
    '@media (max-width:560px){.dk-offer{left:12px;right:12px;bottom:12px;width:auto;max-width:none;padding:8px 46px 8px 14px;display:flex;align-items:center;gap:10px;border-radius:999px}',
    '.dk-offer__head,.dk-offer__body,.dk-offer__shop{display:none}.dk-offer__line{display:block;flex:1 1 auto}',
    '.dk-offer__row{flex:none;flex-wrap:nowrap}.dk-offer__code{padding:11px 16px;font-size:15px;min-height:44px}',
    '.dk-offer__close{top:50%;right:4px;margin-top:-22px;width:44px;height:44px}',
    '.has-wa-float .dk-offer{bottom:calc(84px + env(safe-area-inset-bottom,0px))}}',
    '@media (prefers-reduced-motion:reduce){.dk-offer{transition:none}}'
  ].join('');

  function build() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var box = document.createElement('aside');
    box.className = 'dk-offer';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'false');
    box.setAttribute('aria-labelledby', 'dk-offer-title');
    box.innerHTML =
      '<button class="dk-offer__close" type="button" aria-label="Close">&times;</button>' +
      '<p class="dk-offer__line">30% off <em>at Double K</em></p>' +
      '<div class="dk-offer__head">' +
        '<img class="dk-offer__logo" src="assets/logo/partners/double-k.png" alt="Double K" width="109" height="128">' +
        '<div><p class="dk-offer__eyebrow">Christmas offer</p>' +
        '<h2 class="dk-offer__title" id="dk-offer-title">Please enjoy 30% off <em>at Double K.</em></h2></div>' +
      '</div>' +
      '<p class="dk-offer__body">Use this code at checkout, ' + (window.matchMedia && matchMedia('(hover: hover)').matches ? 'click' : 'tap') + ' to copy:</p>' +
      '<div class="dk-offer__row">' +
        '<button class="dk-offer__code" type="button" aria-live="polite">' + CODE + '</button>' +
        '<a class="dk-offer__shop" href="' + SHOP + '" target="_blank" rel="sponsored noopener">divingkk.net</a>' +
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
