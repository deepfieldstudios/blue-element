# 2026-BlueElement — website

Built by Deep Field. Live: https://blueelementdominica.com (blueelementstore.com redirects here since 6 Dec 2026)

- **Host:** GitHub Pages (`main` branch, root) under the Deep Field org
- **Domain:** blueelementdominica.com (Namecheap; apex A-records + `www` CNAME → Pages). Was blueelementstore.com until 6 Dec 2026 (Harry: "better than store"); that domain now serves a redirect repo, `deepfieldstudios/blueelementstore-redirect`, which sends every path to the same path here. Keep it renewed (expires 25 Jun 2027).

## Deploy
Push to `main` → Pages auto-deploys. `CNAME` pins the domain; `.nojekyll` keeps folders intact.

## Local preview
```
python3 -m http.server 8000   # http://localhost:8000
```

See ../../../_CLIENT_TEMPLATE/04_Build/DEPLOY.md for the full go-live checklist.

---

## Build knowledge, decisions and gotchas (consolidated 23 Sep 2026)

Durable build knowledge for this repo, consolidated out of Deep Field's working notes so it
lives with the code. Dates are when the decision/change was made, not when it was written here.

### Repo, host and accounts

- **Repo:** `github.com/deepfieldstudios/blue-element` — **PUBLIC**, in the `deepfieldstudios`
  GitHub org.
- **GitHub account used:** `harryomccahill` (user id **84209257**).
- **Commit email:** the GitHub noreply address
  `84209257+harryomccahill@users.noreply.github.com`, set at repo init. This was set deliberately
  because of the Sambacam deploy gotcha (a personal email on commits leaking into a public repo).
- **Local repo root:** `~/Desktop/Deep Field/03_Clients/2026-BlueElement/04_Build/site/` — that
  folder **is** the git root. This is the Deep Field client convention: the deployable site is the
  repo root, and everything non-deployable sits one level up in `04_Build/`.
- **Host:** GitHub Pages, `main` branch / root, with `.nojekyll` and `CNAME`. Pages builds clean.
- This is Blue Element site **2.0**. The old WordPress site at `blueelementfreediving.com` is a
  separate, untouched property.

### Domain, DNS and HTTPS

- **Domain:** `blueelementdominica.com` (registered 4 Dec 2026) at **Namecheap**. Old `blueelementstore.com` redirects (see top).
- **DNS (done):** apex **A** records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`,
  `185.199.111.153`; **`www` CNAME** → `deepfieldstudios.github.io.` No CAA record, no AAAA
  records.
- **LIVE with HTTPS enforced since 2026-08-04** — valid cert; https apex, https www and the
  http→https redirect were all verified (200 / ssl-ok).
- **Why this domain and not `blueelementfreediving.com`:** a deliberate **soft launch**. The old
  WordPress site stays live until the Blue Element partners green-light the new one;
  `blueelementstore.com` is the URL shared with them for review. The name reads like a shop but
  hosts the whole school/competition site.

#### Cert gotcha (reusable across any GitHub Pages client site)

The GitHub Pages TLS cert stalled for about **2 hours at `state:None`** even though DNS was
already correct. The fix that worked was to **toggle the custom domain off, then on**:

1. Delete the `CNAME` file, commit, push, wait for the Pages build.
2. Re-add `CNAME`, commit, push.

The cert then went `None` → `issued` → `approved` inside one rebuild. Then enforce HTTPS:

```
gh api -X PUT repos/OWNER/REPO/pages -F https_enforced=true
```

Two throwaway commits from this dance are in history: `a3027af` (remove CNAME) and `909369e`
(restore CNAME). Leave them.

### Source design project and stack

- **Source:** the Claude Design project **"Blue Element Design System"**, projectId
  `2a1be26d-bf78-44e7-9910-c6b557a5cb0a`.
- Unlike the DWA and Freeflow Dynamics sites, this is **NOT a React preview build**. The pages are
  **plain static HTML/CSS/JS**. No prerender step, no hydration hardening, no build pipeline —
  edit the HTML directly.
- Runtime pieces: `site.css` (styles), `chrome.js` (injects the shared header and footer),
  `image-slot.js`, `pages.js`, `shop-links.js`.
- Because it is production-shaped already, iteration happens **directly in the repo** (via cmux /
  Claude Code) rather than back in the design suite.

### Staging / flattening recipe (2026-08-01)

How the design export became this repo — repeat this if the design project is ever re-exported:

- Export the design project as a **ZIP** (`Blue_Element_site_V2.0.zip`). The ZIP is **required**:
  DesignSync's `get_file` truncates any image over **256 KiB** (`truncated:true`) — the same cap
  that bit the DWA build.
- Flatten `site/*` to the repo root. Home page `Blue Element Home.html` → `index.html`.
- Rewrite references across HTML/JS/CSS: `../assets/` → `assets/`, and
  `Blue Element Home.html` → `index.html`.
- Move the design-system CSS to `assets/ds/styles.css` (plus `assets/ds/tokens/*`) and repoint
  `site.css`'s `@import`.
- Drop from the export: the `uploads/` folder, the `_ds` bundle + manifest, and the boot
  `index.html`.
- Result at the time: **53 optimised photos** in `assets/media/clean/` and **8 brand logos** in
  `assets/logo/`.
- Smoke test after flattening: every page and every referenced asset returns 200, zero broken
  links (15 pages passed at staging).

### Pages

Original page set: `index` (home), `about`, `athletes` plus `athlete-harry`, `athlete-arron`,
`athlete-kathleen`, `athlete-natalie`, `courses`, `training`, `camps`, `competition`, `calendar`,
`dominica`, `gallery`, `sponsorship`. Later additions: `book.html` (shop),
`november-2026.html` (gated event pack), `onboarding.html` (+ `onboarding.js`). The repo has since
grown further pages (event pages, `plan-your-trip`, `host-with-us`, `enquire`, `privacy`, `404`).

- **Contact** was originally a `mailto:` to `blueelementfreediving@gmail.com`. The header and
  mobile **"Book Now"** buttons were repointed from that mailto to `book.html` when the shop
  shipped (2026-08-16).
- The home page competition countdown targets **2026-11-10T09:00-04:00** (the "first official top"
  day — left at Nov 10, which is inside the event window; see open items).

### Design, layout and content rules

- **Governing principle (from Harry, 2026-08-16): "less verbiage, more image/video."** The new
  site should match the OLD WordPress site's cleaner, more-visual / less-text layout. Keep
  applying this to subpages.
- Homepage hero = the **Sofia baitball shot** (`sofia-baitball.jpg`), which was the old site's
  hero. The over-under split shot (`hero-split.jpg`) was moved to the **courses** hero.
- A **video section** ("See it for yourself") sits after the pillars, YouTube id **`bFW1rPO8Hxg`**.
- The beat-strip under the hero is a **solid teal block**, no image.
- Text was trimmed hard: pillars intro, conditions paragraph (stats kept), team bios reduced to a
  role-line credential + one line + link, and the competition / Dominica / gallery leads.
- Hero contrast and crop tuned via `object-position`, a scrim, and a sky-blue eyebrow.
- **Nav is left as-is** — Harry's explicit call, do not restructure it.
- **Freedive quick-nav band**: a strip linking Courses / Training / Camps / Calendar, one blue-teal
  shade each, the current page ringed. Classes `.freedive-nav` / `.fdn` in `site.css`. Repeated at
  the top of all four "Freedive With Us" pages.
- Course cards and camp rows are **fully clickable** via `data-buy`.
- Fixed a real bug: invisible white text in the courses "Find your level" table.
- **Visibility figure is 20–30 m** site-wide (corrected from an earlier number). Deepest-dive stat
  is **130 m** (was 100 m).
- **Image de-duplication policy (2026-08-18b):** each photo is used **once** as a functional card
  or section element. Exceptions allowed to reshow: **heroes, athlete portraits, and the gallery +
  homepage "media mosaic"**. 12 swaps were made to bring in fresh imagery.
- **Competition card athletes are deliberately mixed** (they were too Katerina-heavy): team
  flagship + Sebastián Lira (Invitational, `lira-deep`) + William Trubridge (March Mini,
  `wtrubridge`) + one Katerina (May).
- **Home page "Discover Dominica" scenery section** (`dominica-aerial`, `scotts-head-village`,
  `emerald-pool`, `soufriere-boats`) and an **"Island partners" logo strip** (Discover Dominica /
  DWA / Dominica Tourism / Jungle Bay / Coulibri). These were flagged to Harry as keep-or-trim.
  Some partner logos were originally hotlinked and Tourism + Jungle Bay were empty slots — **all 5
  island-partner logos are now self-hosted** under `assets/logo/partners/`.
- **Agency logos**: AIDA and Molchanovs, self-hosted in `assets/logo/agencies/`, in an
  "Internationally certified through" strip on `courses.html`. The AIDA SVG was **recoloured navy**
  to work on a light background.

### Images and photo sources

- **Photo optimisation recipe:** `sips -Z 2400` then `sips -s formatOptions 72`, output into
  `assets/media/clean/`.
- **Local originals** (for future swaps — not needed to deploy, since the ZIP carried the optimised
  set): `~/Desktop/Blue Element HQ/90_MEDIA & MARKETING/Website/`
  - `Completed/` — 135 full-res freediving originals; filenames match the design's
    `assets/media/*.JPG`, and this is where the **named-athlete photos** live (Trubridge, Lira,
    Pedro Tapia, Matt Malina, etc.). No confirmed solo Alexey Molchanov shot was found.
  - `website ready VB 2025/` — 68 Daan Verhoeven "harry-" portraits.
  - Dominica scenery and partner-logo files do **not** exist locally; they came only from the
    design export.
- **Old WordPress site media:** all **87 photos** were ripped from the old site into
  `02_Content-From-Client/old-site-media/` (web-sized). Includes `comp-legacy.jpg`, used for the
  "A decade in the deep" photo on the competition page.
- **Katerina Sadurska Nov-2025 WR photos:** 57-shot source folder at
  `~/Desktop/Blue Element HQ/40_COMPETITIONS/Events by Year/2025/NOV 25/Allie Reilly KATE SADURSKA WR/`
  — huge 6720 px originals. `40_COMPETITIONS` also holds 177 competition photos including
  `Events by Year/2024`.

### Season, events and prices

**Season is 2026/27** site-wide (Nov 2026, March + May 2027). Four competitions, used as the
`data-buy` catalog ids:

| Event | id | Status | Price | Cap |
|---|---|---|---|---|
| Nov AIDA | `comp-nov-aida` | WR | $850 | 44 |
| Nov CMAS Invitational | `comp-nov-cmas` | NR | $600 | 12 |
| March Mini AIDA | `comp-mar-aida` | NR | $600 | none (uncapped, Harry 2 Dec 2026; was 20) |
| May Open | `comp-may-open` | TBD | TBD | TBD |

- **8 Dec 2026:** the May Open becomes an 8-day event, 6–18 May 2027 (registration 6 May; competition days 8, 9, 11, 12, 14, 15, 17, 18 May), co-run with a partner (not named on the site yet). Entry fee, field size and record status are TBD, so the $850 `comp-may-open` Stripe link was **deactivated** and its buttons now say "Register interest" (email). The **December Depth Camp is full**: the `camp-week` link ("Blue Element Camp") was **deactivated** too and its buttons point to the March camp (`camps.html#march-camp`, up to nine divers a week). Both ids were taken out of `shop-links.js`. A footer enquiry form (chrome.js, same formsubmit.co endpoint as enquire.html) was added on every public page except enquire.html and the internal form pages.
- **8 Dec 2026 (night), branch `harry-8dec-june`:** May 2027 is now a **DARS** event on our platform (`may-open-2027.html`, same URL and dates). Its sign-up buttons carry `data-dars` and stay inert until `DARS_URL` is set in the one script at the end of that page (marked `TODO DARS landing URL`). Blue Element's own event is the new **`june-2027.html`**: Blue Element × DARS, CMAS, 5–14 June 2027, WR status applied for, entry fee not shown. Its register-interest form posts via `june-interest.js` to the same formsubmit.co endpoint as `inquiry.js`. There is no Stripe link. The homepage hero carries a `.hero-ann` pill linking to it (site.css). `march-mini-2027.html` gained three entry + training package cards at list-price sums, marked `PRICE:` and awaiting Harry's OK, booked by WhatsApp.

- Nov CMAS and March Mini were raised **$500 → $600 on 2026-08-22**.
- The **competition page lists these four season events as clickable registration cards** (it used
  to list the four disciplines). `book.html#competitions` lists all four too.
- Competition dates moved **Nov 7–15 → Nov 8–17** across all pages and the footer.
- Course prices: Try **$150 → $175**; Freediver **$395 → $450**. Specialist cards added: Vertical
  Blue Safety **$450**, No Limits Session **$150**, AIDA Instructor **$1500**, Advanced EQ Clinic
  **$150**.
- Camps: BE Camp `camp-week` **$725, cap 12**; March Depth Camp with Arron Walker, slot `retreat-matt-hill` **$750** (the slot id is historical; every visible name says March Depth Camp).
- Training passes: autonomous day/week/month **$35 / $125 / $375**; elite day/month **$75 / $675**.
  Private coaching **from $95**. Courses are **unlimited** (no cap).
- Pricing reconciliation rule used when merging the old WordPress `courses-training` page into the
  new catalog: **higher price wins**.
- `book.html` shows 3 sections (Courses & Coaching, Competitions, Training) with all 14 products
  and their prices; the comps show remaining spots (AIDA 44 / CMAS 12).

### Commerce architecture (decisions)

- **Stripe-direct, NO Shopify.** Shopify Payments is not available in Dominica and is the wrong fit
  for services.
- **Phased approach:** Payment-Links MVP first (redemption caps are the hard oversell guard), then
  a full **Cloudflare Worker + Stripe Checkout** build in a separate **PRIVATE** repo
  `deepfieldstudios/blue-element-commerce` (KV inventory cache; Stripe is the source of truth for
  paid counts; webhook → Resend). Full fulfilment = receipt + what-to-bring + waiver PDF +
  Calendly. The site stays static; the Worker is called cross-origin, CORS-locked, with no DNS
  change.
- **Design rule:** the **Stripe redemption limit is the hard cap**; the site's "X spots left" is a
  soft display only.
- Plan, build prompt and the final catalog live in `04_Build/COMMERCE_PLAN.md`.
- **Stripe account (confirmed 2026-08-09/10):** legal entity is **UK** (Stripe is unsupported in
  Dominica), trading name "Blue Element Freediving", statement descriptor `BLUE ELEMENT`, pricing
  in **USD**. A Stripe **Organisation "Blue Element"** (`org_6VCJRbG9E9qCuubBtRaoIoy`) exists under
  the login `harry.mccahill@gmail.com` (which also carries personal "Buy Me a Coffee" and "Synergy
  Diving" accounts; test mode is reached via "Switch to sandbox").
- **ONE Blue Element account** takes competitions, courses, camps, coaching, training and guest
  fees. Separate product lines are handled by product catalogue / metadata, **not** separate
  accounts.
- **Streamlined 2026-08-10:** the proposed separate "Special Projects" account was dropped, and so
  was **Stripe Connect**. **Guest-instructor camps = Model A** — the guest instructor collects from
  their own clients and pays Blue Element a facility fee **through** the Blue Element Stripe
  (fixed fee → Payment Link; variable → Stripe Invoice). No connected accounts, no splits. This
  means the Phase-1 Worker needs no Connect, making it a lighter build. The Org is kept but is
  optional.
- **Checkout field decisions (2026-08-22):** competition checkout collects **name + email only**
  (Stripe default fields, no custom fields). **Private coaching stays an email enquiry** — variable
  price, no Stripe link. Capped items use Stripe's **redemption limit = cap**.
- **March Depth Camp = ONE shared Payment Link** across both March weeks (Harry's call), with a
  Stripe "which week?" dropdown and a cap equal to the combined total (18: nine a week).
- Checklist for creating the links: `04_Build/PAYMENT_LINKS_CHECKLIST.md`.

### `shop-links.js` — the single source of checkout wiring

All checkout wiring lives in **one file**, `shop-links.js`, loaded on `book.html`,
`courses.html`, `camps.html` and `competition.html`. It exposes a `window.STRIPE_LINKS` map keyed
by catalog id, and wires **any** element carrying `[data-buy="<id>"]`:

1. the real Stripe URL if set, else
2. the element's `data-fallback` URL, else
3. an "Enquire" `mailto:`.

Catalog keys: `course-try`, `course-freediver`, `course-advanced`, `course-master`,
`course-vb-safety`, `course-nolimits`, `course-instructor`, `eq-clinic`, `coaching-private`,
`comp-nov-aida`, `comp-nov-cmas`, `comp-mar-aida`, `comp-may-open`, `train-auto-day`,
`train-auto-week`, `train-auto-month`, `train-elite-day`, `train-elite-month`, plus `camp-week`
and `retreat-matt-hill`.

**PAYMENTS WENT LIVE 2026-08-22.** All **14** live Stripe Payment Links are wired in (4 comps +
8 courses + 2 camps) and were verified in-browser routing to Stripe from `book.html`,
`competition.html` and `camps.html`. URLs are `book.stripe.com` or `buy.stripe.com` (no `test_`),
with a redemption limit on each capped item. **Deliberately unwired:** `coaching-private`
(enquire only) and the five `train-*` passes. *Later:* the `train-*` passes and
`coaching-private` got live links and are sold on `book.html`; since 8 Dec 2026 also on
`training.html`. November 2026 (`comp-nov-aida`, `comp-nov-aida-training`) is no longer
rendered anywhere; its keys stay in `shop-links.js` until the Stripe links are deactivated.

A multi-item cart is explicitly deferred to the Phase-1 Worker.

### `november-2026.html` — gated event pack (live since 2026-08-25)

A web version of the client's Canva prospectus PDF ("Blue Element November 2026", 7 slides, sent
via WhatsApp).

- Source PDF was **34 MB**; compressed with `gs -dPDFSETTINGS=/ebook` to **1.9 MB** and stored at
  `assets/docs/blue-element-november-2026.pdf`.
- **8 Oct 2026:** that Canva PDF is replaced by the HTML rebuild (`Blue Element HQ/40_COMPETITIONS/Events by Year/2026/NOV 26/Info Pack/index.html`, reprint command at its foot) with the broadcast-partner and live-stream lines removed. Nothing on the site links to it; it is reachable by URL only.
- Page structure: hero + always-visible teaser highlights, then an **email-capture gate**. On
  submit it unlocks the full pack inline (packages / itinerary / safety / records / travel),
  reveals the live `comp-nov-aida` **$850** Stripe button, and offers the PDF download.
- The unlock **persists via `localStorage`** and honours a **`#unlocked` hash**, so an emailed link
  can bypass the gate.
- Featured via a banner at the top of `book.html`.
- **Email backend = MailerLite** (Harry's pick over Mailchimp: MailerLite's free plan includes the
  welcome automation, Mailchimp's does not). The form does a `mode:'no-cors'` POST. Config
  constants `LEAD.endpoint` / `LEAD.emailField` / `LEAD.extra` with step-by-step notes are at the
  **bottom of `november-2026.html`**.
- **Pricing note:** only the **$850 regular entry** has a Stripe link. Early-bird ($750) is closed,
  and the +1-month-training tiers ($1000 / $1100) are enquire-only.
- Event details taken from the PDF: **Nov 8–17**, **145 m limit**, **6 dive days**, photopacks
  **$250** (event) / **$60/day**, contact WhatsApp **+44 7554 739347**.

### `onboarding.html` — arrival / onboarding form (built 17 Sep 2026, live 19 Sep)

- Purpose: one arrival questionnaire for camp guests, course students and training athletes.
- **Exactly seven fields, by Harry's explicit instruction** (a longer brainstorm was rejected):
  **name, email, arrival date, what they signed up for (dropdown), insured, highest certificate,
  recent PBs (last 3 months)**. Keep it at seven answers unless Harry asks for more.
- Files: `onboarding.html` + `onboarding.js`. Same delivery pattern as `comp-interest.js`:
  `ENDPOINT` empty → `mailto:` fallback; set it to
  `https://formsubmit.co/ajax/blueelementfreediving@gmail.com` (needs one confirmation click) or a
  Formspree URL to post silently.
- Supports **`?for=<value>` prefill** so Stripe Payment Link success URLs can preselect the
  product. Dropdown values: `comp-nov-2026`, `comp-march-mini-2027`, `comp-may-open-2027`, `comp-june-2027`,
  `camp-depth-dec-2026`, `camp-other`, `course-try`, `course-freediver`, `course-advanced`,
  `course-master`, `course-safety`, `course-instructor`, `train-autonomous`, `train-elite`,
  `train-coaching`.
- Marked **`noindex`**.
- **How to use it:** when someone books, send them
  `blueelementdominica.com/onboarding.html?for=<product>`.
- Status: committed and pushed (`bd885bc` + a follow-up endpoint commit); `ENDPOINT` is set to
  FormSubmit, but **the one-time FormSubmit confirmation email to
  `blueelementfreediving@gmail.com` still needs clicking after the first real submission**.
- Longer-term home is a Cloudflare Worker → MailerLite tag + Smartwaiver link, per the Blue Element
  funnel-automation plan (`04_Build/AUTOMATION_PLAN.md`).

### SEO, shareability and meta (2026-08-18c)

- **Favicon set + apple-touch-icon + manifest** generated from the whale brand mark
  (`assets/logo/be_mark_color.png`) into `assets/favicon/`, plus a root `favicon.ico` and
  `site.webmanifest`.
- **Per-page Open Graph + Twitter Card** meta (title / description / canonical / url) injected into
  all 16 pages by a reusable, **idempotent** Python script at `scratchpad/inject_meta.py` — it
  skips any page that already has `og:title`.
- **1200×630 share image** at `assets/media/og-default.jpg` (cropped from the `kate-surface` shot).
- `theme-color` = **`#021b2e`**.

### Traps and gotchas

- **DesignSync `get_file` truncates images over 256 KiB** (`truncated:true`). Always export the
  design project as a ZIP instead of pulling files one by one. This bit the DWA build first.
- **GitHub Pages TLS cert can stall at `state:None`** for hours with correct DNS — fix by toggling
  the `CNAME` file off and on (see above), then enforce HTTPS via `gh api`.
- **GitHub Pages edge-caches `shop-links.js` for roughly 10 minutes**, so Stripe link changes take
  a few minutes to reach all visitors. Do not assume a wiring change is broken because it did not
  appear immediately.
- `camp-week` and `retreat-matt-hill` were used as `data-buy` ids on `camps.html` **before** they
  existed in the `STRIPE_LINKS` map, which silently downgraded both to a mailto. If you add a
  `data-buy` id anywhere, add the key to `shop-links.js` in the same change.
- Sizing photos: `sips -Z 2400` only shrinks; it will not upscale — safe to run over a mixed set.

### Open items

- **Capacities:** the December Depth Camp was capped at 9 (full, closed 8 Dec 2026); the March Depth
  Camp link is capped at 18, nine a week across both weeks (8 Dec 2026).
- Coaching **full-day price** not set.
- The **May 2026 event** was never resolved.
- Countdown "first official top" day is left at **Nov 10**, which is within the window but was
  never confirmed as the real date.
- **FormSubmit** confirmation click for `onboarding.html` still outstanding.
- Decide what to do with the partner-logo slots and the "Discover Dominica" section (keep or trim).

### Growth phase 1 (branch `growth-phase1`, 8 Dec 2026)

- **November 2026 is a past-event page.** No buy buttons; "November 2027, dates to be
  announced" wherever the next edition is mentioned. Never invent the 2027 dates.
- **Confirmed facts (Harry, 7 Dec 2026):** about 150 m of water under the platform, and the
  mainline is 145 m (every line/mainline mention stays 145 m; only water depth says 150 m); about 90
  minutes from the airport; the depth camp week is 6 days on the line; whales: "Blue Element
  offers whale encounters only through trusted licensed providers, not directly." Say exactly
  that wherever whales come up, no more.
- **Confirmed facts (Harry, 11 Dec 2026), applied site-wide on `growth/faq-hub`:** course prices
  include certification; Jonathan Sunnex is the founder (one founder) and Harry McCahill is Managing
  Director (also in the Organization JSON-LD); multiple world records have been set here (no
  all-time national-record count is sourced, so none is shown: no "100+", no "hundreds"); under-18s
  are welcome with a parent or guardian's consent and signature; a depth camp is 6 days on the line
  and the March camps are Arron Walker's; dive insurance is required for competitions and autonomous
  training, while course students are covered by the instructor insurance; whale watching and
  permitted whale swims only through licensed operators who hold the permits, never run by Blue
  Element; bookings under $1,000 are paid in full, $1,000 or more may pay a 50% deposit with the
  balance 6 weeks before the start.
- **Images:** every `.jpg` in `assets/media` is real baseline JPEG now (PNG and MPO data were
  re-encoded at quality 82). Long side max 2400 px, and the three portrait originals are 2000.
  Every raster `<img>` carries `width`/`height`; below-the-fold ones `loading="lazy"
  decoding="async"`; the hero `fetchpriority="high"` (never lazy). Keep it that way on new
  images. `site.css` has `img { height:auto }`, so the attributes are safe.
- **JSON-LD** sits in `<head>` as `<script type="application/ld+json" data-be-ld>`, built from
  the visible page text by `../site-tools/jsonld.py` (Organization + SportsActivityLocation on
  the home page, Course/Offer on courses, Service/Offer on training, SportsEvent for the USA
  Nationals and the December camp, FAQPage on courses/training/plan-your-trip/faq, BreadcrumbList
  everywhere with a visible breadcrumb). **If you edit an FAQ, a course card, a price or a
  breadcrumb, re-run it** (`python3 ../site-tools/jsonld.py .`) and then
  `python3 ../site-tools/validate_ld.py .`. No Review or AggregateRating, ever. No Event
  schema for may-open-2027 (a DARS event) or june-2027 (CMAS sanction applied for; add a SportsEvent only
  once CMAS confirms and the entry fee is set), and nothing on november-2026.
- **Static fallback links:** every sitemap page has a `<nav id="staticNav">` block between
  `static-nav:start/end` comments so crawlers that don't run JS see every public page;
  `chrome.js` removes it on load. When you add or remove a public page, update `LINKS` in
  `../site-tools/staticnav.py` and run `python3 ../site-tools/staticnav.py .`.
- **Mobile:** below 1140 px the header keeps a compact Book Now. `chrome.js` adds the
  WhatsApp button (`.wa-float`) on public pages; `WA_SKIP` lists the form/staff pages without it.
- **facts.html** ("At a glance") and **llms.txt** repeat facts from other pages. Change them
  together with their source page. facts.html is in the sitemap but not in the nav.
- **faq.html** (FAQ hub, 9 Dec 2026, branch `growth/faq-hub`) gathers every customer question in six
  groups, each answer 1–3 sentences with a link to the page that holds the detail. It repeats facts
  too: change it with facts.html and llms.txt, then re-run `jsonld.py` (its FAQPage is built from the
  visible `.acc` answers). Keep answers to plain text plus `<a>` links, with a space (never
  punctuation) right before `<a` and right after `</a>`, or `validate_ld.py` reports the answer as
  not visible. Courses, training, camps, competition, plan-your-trip and facts carry a
  "More questions? See all FAQs" link to it. It is in the static nav (`staticnav.py` LINKS, which
  now skips any page missing from the tree); the chrome.js menu and footer don't list it yet.
- **Sitemap `lastmod`** = the file's last commit date (`git log -1 --format=%cs -- <file>`).


### Bot check on the forms (Cloudflare Turnstile, 11 Dec 2026)

Harry, 11 Dec 2026: "we need captcha as well to buff security". `guard.js` gets a Turnstile token for every form that
posts to a server; the Workers check it with Cloudflare before storing or sending anything.

| Form | Page / script | Goes to | Check |
|---|---|---|---|
| Enquiry | `enquire.html` / `inquiry.js` | be-new-diver `/api/enquiry` → team inbox (was FormSubmit) | token required |
| Footer "Ask us anything" | every public page / `chrome.js` (loads `guard.js` on first focus) | same | token required |
| June 2027 register interest | `june-2027.html` / `june-interest.js` | same, plus the auto-reply to the visitor | token required |
| Arrival form | `onboarding.html` / `onboarding.js` | same (was a FormSubmit alias) | token required |
| New diver forms | `new-diver.html` / `new-diver.js` | be-new-diver `/api/submit` | token required after the grace time |
| Athlete info + "Save and finish later" | `athlete-info.html` / `athlete-info.js` | be-athlete-info `/api/submit`, `/api/draft` | same |
| Headshot | `headshot.html` / `headshot.js` | be-athlete-info `/api/headshot` | same |

Not covered, on purpose: `comp-interest.js`, `host.js` and the `projects.js` brief only open the visitor's own email or
WhatsApp (no server, so nothing for a bot to hit); `lead.js` is loaded by no page; `staff.html` writes only with a
per-person signed link (`#k=<id>.<HMAC>`), so a bot without one gets 401 and a CAPTCHA adds nothing.

- **Invisible for nearly everyone:** Managed widget, `appearance: interaction-only`. Cloudflare's script loads only when
  someone starts on a form (plain page views carry nothing extra). If Cloudflare wants a tick, the box appears above
  the form's error line with a one-line note. A refused send says "The quick spam check didn't go through" plus the
  form's usual fallback (email link, WhatsApp line); pressing send again fetches a fresh token.
- **Site key:** `SITE_KEY` at the top of `guard.js` (public). Empty = no token sent (the Workers then refuse once their
  secret is set, so set both). The secret is only in the Workers (`TURNSTILE_SECRET`).
- **Local testing:** on localhost `guard.js` uses Cloudflare's test keys: `?ts=pass` (default), `?ts=fail`,
  `?ts=ask` (forces the tick box); `?api=http://127.0.0.1:8788` points the enquiry forms and new-diver at a local
  Worker (8787 for athlete-info/headshot). Details: `../workers/new-diver/README.md` "Bot check".
- **Cache-busting:** the form scripts are loaded as `?v=20261211`. Bump it when you change one.
- Bots that already know the old FormSubmit addresses can still post to FormSubmit directly; once this is live,
  nothing legitimate arrives that way.
