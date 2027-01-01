/* ============================================================
   BLUE ELEMENT — Stripe Payment Link wiring (single source of truth)
   Paste each product's Stripe Payment Link URL below. Any element with
   data-buy="<id>" becomes a live buy/checkout link pointing at it.
   Optional data-fallback="<url>" sets where the element goes until its
   Stripe link exists (otherwise it falls back to an enquiry email).
   ============================================================ */
window.STRIPE_LINKS = {
  'course-try': 'https://book.stripe.com/14A3cudxl7UR11C7wWdby04',
  'course-freediver': 'https://buy.stripe.com/8x23cueBp1wt39K04udby05',
  'course-advanced': 'https://buy.stripe.com/eVqcN48d10sp4dOaJ8dby06',
  'course-master': 'https://buy.stripe.com/fZuaEW2SHb735hS6sSdby07',
  'course-cnf': 'https://buy.stripe.com/cNi5kC50Pfnjh0A6sSdby0t', // CNF Course with Harry McCahill, $600, 3 days (created 1 Jan 2027)
  'course-vb-safety': 'https://buy.stripe.com/8x2fZgeBp2Ax6lW8B0dby08',
  'course-nolimits': 'https://buy.stripe.com/aFacN4gJx4IF8u4eZodby09',
  'course-instructor': 'https://buy.stripe.com/cNi8wO78XdfbfWw8B0dby0a',
  'eq-clinic': 'https://buy.stripe.com/14AdR864Tdfb9y85oOdby0b',
  'coaching-private': 'https://buy.stripe.com/8x2aEW50P5MJfWwdVkdby0f',
  // 'camp-week' (December Depth Camp) removed 8 Dec 2026: camp full, Stripe link deactivated.
  // 'comp-nov-aida' + 'comp-nov-aida-training' removed 9 Dec 2026: both Stripe links deactivated 8 Dec; no page uses them.
  'retreat-matt-hill': 'https://buy.stripe.com/00w8wO8d17UR25GcRgdby0d',
  'comp-mar-aida': 'https://book.stripe.com/5kQ6oG9h5grn6lWg3sdby02',
  'comp-mar-cmas': 'https://book.stripe.com/00w9ASeBpfnj11C7wWdby0l', // CMAS USA Nationals with Blue Element – Entry, $600, created 9 Dec 2026
  'comp-mar-ot': 'https://buy.stripe.com/fZudR8al90sp11CaJ8dby0n', // USA Nationals with Blue Element – Official Training, $250 per athlete (link made 18 Dec 2026; on the site from 26 Dec, Harry's 'add')
  // 'pkg-mar-*' (USA Nationals entry + training packages) dropped 11 Dec 2026, Harry: "no bundles". Training is booked separately.
  // 'comp-may-open' removed 8 Dec 2026: May Open becomes an 8-day event, entry fee TBD; the $850 Stripe link is deactivated.
  'train-auto-day': 'https://buy.stripe.com/4gM9AS8d15MJaCceZodby0g',
  'train-auto-week': 'https://buy.stripe.com/fZu6oGctha2Z4dO7wWdby0h',
  'train-auto-month': 'https://buy.stripe.com/fZu6oG1OD8YV39K4kKdby0i',
  'train-elite-day': 'https://buy.stripe.com/aFa7sK8d18YVaCc7wWdby0j',
  'train-elite-week': 'https://buy.stripe.com/7sY00i0Kz4IFaCc8B0dby0m', // Elite Support — Weekly, $225 (Harry, 11 Dec 2026; link created 12 Dec)
  'train-elite-month': 'https://buy.stripe.com/aFa8wO8d1b734dO8B0dby0k',
  // 50% deposits (Harry, 21 Dec 2026): camps + Freediver, Advanced, Master and Instructor courses, for starts
  // more than 30 days away. One half-price Stripe link per product takes the deposit and, from the balance
  // email, the balance. Empty = no deposit option shown (the [data-deposit] line stays hidden).
  // Keep in step with DEPOSITS in workers/new-diver/src/products.js.
  'retreat-matt-hill-deposit': 'https://buy.stripe.com/eVqcN41OD2Ax5hSg3sdby0o',   // $375, March Depth Camp – 50% deposit or balance (plink_1Up6YeBz5w4gBnPUaqY0fCOO)
  'course-freediver-deposit': 'https://buy.stripe.com/14AfZg9h5dfb39KbNcdby0p',    // $225 (plink_1Up6a3Bz5w4gBnPUKY0uV7b9)
  'course-advanced-deposit': 'https://buy.stripe.com/dRmfZg1OD5MJaCc7wWdby0q',     // $262.50 (plink_1Up6b4Bz5w4gBnPUXE1Wh4Pk)
  'course-master-deposit': 'https://buy.stripe.com/aFa8wOcth8YVaCc9F4dby0r',       // $325 (plink_1Up6c2Bz5w4gBnPU0I2eMh7R)
  'course-instructor-deposit': 'https://buy.stripe.com/aFaeVcbpd6QN9y88B0dby0s',   // $750 (plink_1Up6cxBz5w4gBnPUvH3kFgJV)
};
(function () {
  var MAIL = 'blueelementfreediving@gmail.com';
  var links = window.STRIPE_LINKS || {};
  document.querySelectorAll('[data-buy]').forEach(function (el) {
    var id = el.getAttribute('data-buy');
    var url = links[id];
    var dep = el.closest('[data-deposit]');   // a "pay a 50% deposit" line: shown only once its link exists
    if (dep) dep.hidden = !url;
    if (dep && !url) return;
    if (url) {
      // Tells the be-new-diver Worker which product was bought, so course, training, camp and
      // coaching buyers are emailed the new diver forms (27 Nov 2026). Keep ids [a-z0-9-].
      el.setAttribute('href', url + (url.indexOf('?') < 0 ? '?' : '&') + 'client_reference_id=' + encodeURIComponent(id));
      el.setAttribute('rel', 'noopener');
      el.classList.remove('is-enquire');
    } else if (el.getAttribute('data-fallback')) {
      el.setAttribute('href', el.getAttribute('data-fallback'));
      el.classList.add('is-enquire');
      var fl = el.querySelector('.buy-label');
      if (fl) fl.textContent = 'Enquire';
    } else {
      el.setAttribute('href', 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Booking enquiry — ' + id));
      el.classList.add('is-enquire');
      var lbl = el.querySelector('.buy-label');
      if (lbl) lbl.textContent = 'Enquire';
    }
  });
})();
