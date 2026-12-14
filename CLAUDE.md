# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project

Rental booking site for **one** luxury fifth wheel (2026 Keystone Montana 3795FK, ~40 ft, sleeps 6) in the Southeastern US. The code still supports several campers; with one, `/fleet` redirects straight to it.
Full long-term requirements live in `docs/PRD.md`. **Current priority is the MVP below** — PRD features outside it come later.

## MVP scope (build this first)

The core of the business: a customer books online, their data is saved, they get a confirmation, and the owner gets notified.

1. **Trailer page** — photo gallery, specs, floor plan and an availability calendar (`/fleet/[slug]`).
2. **Booking** — pick dates, enter customer details, upload driver's license.
3. **Payment** — Stripe Checkout for the deposit. A booking is confirmed **only** after Stripe's webhook confirms payment.
4. **Database** — campers, customers, bookings saved in PostgreSQL; PII encrypted; double bookings blocked.
5. **Emails (via Gmail)** — confirmation to the customer + new-booking notification to the owner, sent after payment is confirmed.
6. **Admin page** — owner logs in to view/manage bookings and customer details.

**Later (not MVP):** 3D camper showcase, destination map, blog, add-ons, Services/About/FAQ content pages.

## Tech stack (current decision — may change)

Chosen for near-zero cost (~$1/month + domain) while staying production-grade. The user may change parts of this later; if a change is requested, update this section and `README.md`.

| Layer | Tech | Hosting |
|---|---|---|
| Frontend | Next.js (React, TypeScript) + Tailwind CSS | Cloudflare Workers/Pages (free) |
| Backend API | Flask (Python) + Gunicorn, Dockerized | Google Cloud Run (free tier) |
| Database | PostgreSQL via Flask-SQLAlchemy + Flask-Migrate | Neon (free tier) |
| File uploads | Driver's licenses in a private bucket | Cloudflare R2 (free tier) |
| Payments | Stripe Checkout + webhooks | Stripe (per-transaction fees) |
| Email | Gmail SMTP with an app password (~500/day limit) | Gmail (free) |
| Scheduled jobs | 30-day license purge | GitHub Actions cron (free) |
| Later | Three.js (3D), Mapbox GL JS (map) | — |

Known trade-offs: Cloud Run and Neon scale to zero, so the first request after idle has a 1–3s cold start. Vercel's free plan is not used because it prohibits commercial use.

## Architecture

```
backend/                Flask API (port 5001 locally)
  app/__init__.py       app factory
  app/config.py         all settings from env vars; validate() fails fast
  app/models.py         Camper, Customer (PII), Booking (incl. park, addons snapshot, addons_total), User
  app/catalog.py        PARKS (23 campgrounds, 5 of them off-road riding parks with terrain `offroad` and their own pin colour: coordinates, website, mountains/lake, delivery miles) and ADDONS (4-wheeler with helmet, available anywhere; jet ski with life jacket, e-bike up to 3; `max_qty`, `gear`, terrain "any"); FREE_CHANGE_HOURS (24); BASE, TRUCK, DELIVERY_PER_MILE (getting there)
  app/crypto.py         Fernet encryption for PII and license files
  app/api/              public.py (fleet, quote, bookings), webhooks.py (Stripe), admin.py
  app/services/         pricing, availability, bookings, payments, email, storage, reports (owner dashboard numbers)
  app/cli.py            flask seed | create-admin | purge-licenses | expire-pending | demo-data [--clear]
  app/seed_data.py      the Montana (real specs, $299/night, 2-night minimum; other fees are placeholders)
  migrations/           Flask-Migrate (Alembic)
  tests/                pytest, runs against real Postgres (database camper_test)
frontend/               Next.js 16 App Router + Tailwind v4 (port 3210 locally)
  app/                  / , /fleet , /fleet/[slug] , /book-now , /gallery , /how-it-works , /destinations , /faq , /book , /booking/confirmation , /admin
  components/           TransportPicker (own truck / rent our truck / delivery), Header, Footer, PageHero, BookCta, CamperCard, Gallery (grid | masonry | carousel), BookingWidget, CardLogos, Reveal, CountUp, ParksMap (Leaflet + OpenStreetMap tiles)
  app/admin/            AdminApp (login + shell), types.tsx, views/ (Overview, Calendar, Bookings, Customers, BookingDrawer)
  lib/trailer.ts        getTrailer() for server components (first active camper)
  lib/                  api.ts (API client + types), format.ts (money, dates)
  public/images/        self-hosted stock photos (see docs/stock-photos.md)
docs/                   PRD.md, stock-photos.md
docker-compose.yml      local Postgres 16 on 127.0.0.1:5442
```

Decoupled: the frontend talks to the backend only through the REST API — no shared code, no direct DB access from Next.js.

## Commands

```bash
docker compose up -d                          # local database
cd backend && .venv/bin/flask run             # API on :5001
cd backend && .venv/bin/python -m pytest -q   # tests (need the database running)
cd backend && .venv/bin/flask db migrate -m "..." && .venv/bin/flask db upgrade
cd frontend && npm run dev                    # site on :3210
cd frontend && npm run lint && npx tsc --noEmit && npm run build
```

Ports 3000 and 3100 are used by the owner's other projects on this machine; this site uses 3210.

## How the booking flow works

1. `/fleet/[slug]` (and `/fleet`): `BookingWidget` loads booked ranges and shows a two-month calendar with month/year dropdowns, plus a campground select and extras checkboxes beside it; the estimate re-prices on every change and "Book now · pay $X" goes to `/book?…&step=details`. The visitor clicks a pickup day, then a return day (a return may land on another booking's pickup day). `POST /api/quote` returns the server-computed price.
2. Booking card (`components/BookNowForm.tsx`): on the home page right under the parks map (picking a park in the map list fills it in), and on its own at `/book-now` (header "Book Now" button and the closing "Book now" buttons): one card with campground, dates (`DateRangeField`: a pop-up two-month calendar, a bottom sheet on phones) and extras as checkboxes, plus the live quote. "Book now" goes to `/book?…&addons=a,b&step=details`. Calendar rules (minimum stay, booked nights, can't run into the next booking) live in `lib/stay.ts`, shared with the trailer page calendar.
2b. `/book`: a stepped page (Dates → Your trip → Your details → Payment). "Your trip" picks the campground (`?park=` from the map preselects it) and switches extras on or off: a jet ski at lake parks and a 4-wheeler on any trip (terrain `any`; hidden from the map, pop-ups and park pages on purpose: Georgia state parks ban ATVs and other parks are unchecked), charged per day. `POST /api/quote` and `POST /api/bookings` take `park` and `addons`; `catalog.resolve()` rejects an extra the park doesn't offer, and the server sets every price. "Getting there" (`transport`: `self` | `truck` | `delivery`, shown in all three booking places via `TransportPicker`): tow with your own truck (free), rent the owner's 2026 RAM 2500 Turbo Diesel (`TRUCK.daily_rate` per day; `towing_experience` must be confirmed or the server refuses), or delivery and setup at $4.50/mile × the park's `delivery_miles` × 1 (one way, drop-off only; pick-up is free). Extras ride on the trailer whoever tows it. Delivery miles are road miles from Canton/Woodstock, GA (OSRM, Nov 2026); delivery needs a campground from the list. Saved on the booking as `transport`, `transport_total`, `towing_experience`; shown in the emails and the admin drawer. **Typed places**: the campground select also has "Somewhere else: type the place" (`park=custom`). `PlacePicker` searches Photon (OpenStreetMap, search-as-you-type allowed) limited to the Southeast; the picked name + coordinates go to the server, which measures road miles from the base itself (`services/distance.py`, OSRM, `OSRM_URL`; `GET /api/distance` shows the price before dates are chosen). Refused outside the region box or beyond 400 miles. A typed place may be a private address, so it's stored encrypted (`bookings.encrypted_place`, plus `delivery_miles`); public booking responses only say "A place of your choice"; the owner sees it (with a map link) in the admin drawer and emails. In preview mode the browser measures the miles from the same OSRM server.
- **Extras with a quantity**: picked extras are strings, `"jetski"` or `"ebike:2"`, in the URL (`?addons=`), the quote and the booking form; `catalog.resolve()` checks each quantity against `max_qty`; quote/booking lines carry `qty` and are priced rate × days × qty (`lib/addons.ts`, `components/ExtraOption.tsx`, `GearIcon`).
- **Cancellation and changes** (`/policies#cancellation`, guest-friendly version of Outdoorsy/RVshare terms): date changes are free up to 24 hours before pickup (`catalog.FREE_CHANGE_HOURS`, `Booking.free_change_until()`); cancelling is free for 24 hours after payment (`FREE_CANCEL_HOURS`, `Booking.free_cancel_until()`), then the paid deposit is refunded by days left (`CANCEL_REFUNDS`: 14+ days 100%, 7–13 days 50%, under 7 none); no fees; if we cancel, the park closes or weather makes it unsafe, full refund or new dates. Guests do it at `/booking/manage` (booking number + email; `services/manage.py` `cancel_terms()`, `POST /api/manage/find|cancel|change`, 20 tries per visitor per hour): online cancel until the day before pickup, partial refunds through Stripe (`payments.refund_deposit(b, amount)`, simulated without keys), `bookings.refunded_amount` saved and shown in the admin drawer; guest and owner are emailed. `components/CancelNote.tsx` ("See details" link) is shown before paying: booking card, trailer page estimate, checkout.
- **Policies page** `/policies`: cancellation table, security deposit, trailer rules (towing experience if towing yourself, no smoking inside, pets welcome with no fee, follow campground rules). The checkout checkbox links to it; footer link "Policies".
- **Security deposit** on every booking, the trailer alone included (a refundable hold at pickup, not part of the total). Amount is the camper's `security_deposit` ($2,000 placeholder).
- **Towing experience** must be confirmed for `self` as well as `truck` (checked when booking, `resolve_transport(..., booking=True)`); `TransportPicker` shows the checkbox for both.
- **Boat ramps**: every lake park has a jet ski launch in `catalog.RAMPS` (`Ramp`: name, position from OpenStreetMap slipways, in the park or the nearest public ramp, miles, fee); `tests/test_ramps.py` fails if a lake park has none, and only parks with a ramp offer the jet ski. The map popups show it with "Show ramp" (flies to an anchor marker, visible from zoom 10.5) and Directions; the booking page's campground box shows it too. Carolina Landing (Glenn Ferry, 2 mi) and Mountain Lakes (Town Creek, 3.9 mi) use a nearby public ramp.
- `/book-now` shows the parks map above the booking card (`MapAndBooking heading={false}`); `MapAndBooking` starts from `?park=`. Trailer amenities show `AmenityIcon` line icons picked by keywords (washer, dryer, hair dryer and Starlink included). The trailer description may end with `\n- ` bullet lines (shown as a list by `CamperDetail`); keep `seed_data.py` and `lib/preview.ts` in sync. Towing it yourself needs a one-ton truck weighing at least 6,000 lb with a fifth-wheel hitch. Delivery is limited to 400 road miles (`catalog.MAX_DELIVERY_MILES`, mirrored in `lib/preview.ts`). Hero photos change every 5 s (`.lux-slide`, 15 s loop for three): each new photo fades in (1.2 s) with a slow zoom on top of the old one, which stays fully visible underneath (z-index inside an `isolate` box), so the ivory page never shows through. The owner wants this fade, not a wipe and not a still photo (Dec 2026). Along the hero's bottom is the price strip: "From $299 a night" (rate from the API, in the sans font, not the serif) and a line on the minimum stay, what's included and delivery at $4.50 a road mile. No example total there, by the owner's choice.
- **Contact**: `/contact` (`app/contact/ContactForm.tsx`) posts to `POST /api/contact`, which emails the owner with Reply-To set to the guest. Nothing is stored or logged; a hidden `website` field catches bots; 5 messages per visitor per hour (in memory). In preview mode it says the form isn't online yet. The payment step reviews the details, shows the accepted cards and the deposit, then the form posts multipart to `POST /api/bookings`. Backend validates, encrypts PII, saves the encrypted license file, creates a **pending** booking (holds dates 35 min), returns `checkout_url`.
3. Stripe Checkout (30 min session; US bank debits are excluded because they settle days after the 35-min date hold). `POST /api/webhooks/stripe` verifies the signature and calls `confirm_booking`, which marks it **confirmed** and sends the customer + owner emails. Idempotent; a re-delivered event never revives a booking cancelled after payment.
4. `/booking/confirmation?ref=...` polls `GET /api/bookings/<ref>` (no contact details in that response).
5. Owner dashboard at `/admin` (full-screen, covers the site footer): Overview (revenue, occupancy, who has the trailer, open dates), Calendar (year view by status), Bookings, Customers. Data comes from `GET /api/admin/overview` and `/api/admin/customers`. Revenue definitions are at the top of `services/reports.py`. Owner marks a booking **completed** there; `flask purge-licenses` deletes license data 30 days later.
6. **Owner tools** (dashboard header buttons, `views/OwnerForms.tsx`): **Block dates** (`POST /api/admin/blocks`) and **+ Phone booking** (`POST /api/admin/bookings`). Both are rows in `bookings` with `kind` = `block` | `phone` (online ones are `guest`), so the exclusion constraint covers them. A block has no customer (`bookings_customer_unless_block`), zero money, no minimum stay, status `confirmed`; removing it = cancelling it; it is never public (`GET /api/bookings/<ref>` 404s) and never revenue (`reports.py`: `nights_blocked`, grey in the calendar). A phone booking is priced by `quote_for_camper` like online ones (owner may set `total_override`, which needs a `note`), confirmed at once, and its `deposit_due` means "paid so far" (editable via `PATCH {amount_paid}`), so balance/revenue maths stay the same. Email is optional (`customers.encrypted_email` is nullable); the confirmation email for phone bookings says to call instead of linking `/booking/manage`, and `/api/manage/find` refuses phone bookings (409 "by phone", only after the email matches). Owner notes are encrypted (`bookings.encrypted_note`).

**Development fallbacks** (refused when `APP_ENV=production`): with no `STRIPE_SECRET_KEY`, checkout is mocked and bookings confirm instantly; with no SMTP credentials, emails are skipped and only the subject is logged.

Dates are half-open `[start_date, end_date)`: a return day can be the next customer's pickup day.

## Frontend notes

- Next.js 16 with `cacheComponents: true`. Read `frontend/AGENTS.md` and the docs in `frontend/node_modules/next/dist/docs/` before changing data fetching. Rules that already bit us: server components that fetch must sit inside `<Suspense>`; `new Date()` during prerender is an error (see `DateSearch.tsx`); `params`/`searchParams` are Promises.
- The `react-hooks/set-state-in-effect` lint rule is on: derive state or set it in async callbacks, not synchronously in effects.
- **Design: option E, "luxury hotel"** (chosen by the owner, Nov 2026): option A's quiet look (warm ivory `cream`, black `ink`, brass accent, still named `clay`; `pine` is a deep olive for selected states) with option C's motion. Serif headings in normal case with italic accents (no all-caps, no handwritten font: `.script` is now Cormorant italic), slim square buttons (`.btn-primary` is ink), `.lux-label` small spaced caps. Wording sells the experience: a residence delivered and prepared, "All you do is arrive." Tokens and classes are in `app/globals.css`.
- Motion lives in `components/lux/`: `InView` (adds `.in` on scroll → `.lux-rise`, `.lux-clip` unveil, `.lux-settle`, `.lux-grow`), `useScrollProgress`, `ScrollEffects` (`LitStatement` words light up, `ParallaxPhoto`, `SettlingPhotoSection`). Hero uses `.lux-slide` (3 fading photos), `.lux-line` (headline rises), `.lux-fade`, `.lux-shine`. All off for reduced motion.
- Home page order: hero → lit sentence → "Everything is already waiting" → numbers → `StepInside` (living-room photo grows to full screen) → residence → `Moments` ("Moments worth remembering" collage, after avenelle) → three steps (the "Everything, in balance" circle was removed Dec 2026) → map + booking card → `BookCta`. Faint film grain over the whole site (`.film-grain` on `<body>`).
- Mock-ups of options A–E live in `app/design-ideas/` on the owner's machine only (not committed); `components/Treeline.tsx` is only used there now.
- Inner pages use `PageHero` (photo banner, title and italic accent rise in) and end with `BookCta` (the campfire photo: "Your stay in nature, prepared for you."). Header: four links on desktop, two each side of the centred name (The Residence, Experience | Places, FAQ), "Reserve" on the right; Gallery, Policies and Contact are in the phone menu and the footer. The numbers row under the hero is plain text (the rolling-digit counter was removed: it was caught half-rolled). Footer: dark, centred.
- Card brand marks (`CardLogos`) are inline SVG. Cards are entered only on Stripe's page, never in our own form.
- If a new rule in `globals.css` doesn't show up in dev, touch the file again or restart `npm run dev` (the Turbopack CSS output was seen going stale once).
- **Phones**: form fields are 16px below 640px (iPhones zoom on smaller text); `.tap` gives small text links an invisible ~44px tap area; the phone/tablet menu is a full-screen ivory overlay (`#site-menu`, outside `<header>` because the header's backdrop blur would trap a fixed child; locks page scroll, Escape closes); film grain is still on touch screens; `themeColor` colours the browser bar. Check new pages at 360 and 390 px wide.
- `Header` is a fixed client component (transparent over a hero with `overlay`, solid after scrolling). Anything that calls `usePathname()` must sit inside `<Suspense>` or `/fleet/[slug]` fails to prerender; that is why the nav links have their own boundary.
- `Treeline` (pine silhouettes) is no longer used on the site; the luxury design dropped it.
- Older motion helpers still used on inner pages: `Reveal`, `.hero-zoom`, `.rise`, `CountUp`. All respect `prefers-reduced-motion`.
- The parks map (`ParksMap`) is on the home page (`compact`: map only, no list; a pin's "Book the trailer here" fills the booking card below via `onPick`; the map and the card's campground stay in sync: opening a pin's popup picks that park (`onSelect`), and the park picked in the card gets a bigger pin (`selected`, `.pm-on`) and the map flies to it; on phones popups taller than the map scroll inside (`maxHeight`)) and on `/destinations` (also map only, followed by a two-line summary: 4-wheeler in the mountains, jet ski by the lake). Park details live in the pin popups. A popup shows the park's one-line `summary` (`catalog.SUMMARIES`, mirrored in `lib/preview.ts`; the full `description` is on the park page and the list), then "Reserve your campsite on the park's site" (`.pm-reserve`) and "Book the trailer here", then extras, ramp and the details link, so the campsite link shows without scrolling on desktop and phones (checked for all 23 parks at 1440, 390 and 360 px). Keep new summaries to one short line. Each park can have a `booking_url` (`catalog.BOOKING_URLS`: the park's own campsite booking page, checked Nov 2026; parks that book by phone have none) shown as "Reserve your campsite ↗" in the popup, the park list, the park page and the booking step; keep `lib/preview.ts` in sync. `/destinations` is the parks map page: pins coloured by terrain, two drop-downs (`components/FilterSelect.tsx`): "All states" and "All parks" (kind of park, with pin colours, so it is the colour key too; Mountains and Lake include "Mountains and lake" parks; Boat ramps shows parks with a launch and their ramps at any zoom; click again for all), a list where each park name links to the park's website, and "Book here" links to `/fleet?park=<slug>#book`. Data comes from `GET /api/parks`. The preview build uses the copy in `lib/preview.ts` (`PREVIEW_PARKS`), which must be kept in sync with `catalog.py`.
- `ParksMap` wraps the map in `isolate`: Leaflet's layers use z-index up to 1000 and would otherwise cover the sticky header and pop-ups. Pop-ups that must escape cards (the date picker) render into `document.body` with `createPortal`.
- The wordmark is `components/Wordmark.tsx` (header, phone menu, footer, owner dashboard): the first word of the site name in Pinyon Script (`font-script`) and the rest in spaced Bodoni Moda capitals (`font-caps`), chosen by the owner (Dec 2026). Size it with the parent's font size (the capitals' size; the script is 2.9×). Nothing else uses these two fonts.
- Site name comes from `NEXT_PUBLIC_SITE_NAME` (frontend) and `SITE_NAME` (backend emails). Currently `Luxe Travel RV` (the owner's chosen name, Nov 2026).
- No fake reviews, stats or testimonials. Add real ones when the owner supplies them.

## Rate limits

`backend/app/ratelimit.py` `RateLimit(limit, window, message)` per visitor address (first `X-Forwarded-For` entry): bookings 12/hour (`public.BOOKING_LIMIT`), contact 5/hour, manage 20/hour, admin login 10 per 15 min (`admin.LOGIN_LIMIT`). In memory, per process. `tests/conftest.py` resets them all before every test.

## Legal pages

`/privacy`, `/terms`, `/accessibility` (`components/LegalPage.tsx`), linked on the footer's bottom line and in the sitemap. They describe what the site really does (encrypted PII, license deleted after 30 days, Stripe handles cards, no tracking cookies) and carry `[Business legal name]` / `[Mailing address]` placeholders; a lawyer should review before launch.

## Search engines and security headers

- `lib/seo.ts`: `SITE_URL` (from `NEXT_PUBLIC_SITE_URL`; the GitHub preview URL when a base path is set; else localhost), `INDEXABLE` (true only with `NEXT_PUBLIC_SITE_URL`: the preview is `noindex`), `pageMeta({title, description, path, image})` gives every page its title, description, canonical, Open Graph/Twitter tags. Titles stay under 60 characters with the site name, descriptions under 155; `npm run check:seo` verifies the built pages (`out/`) and fails otherwise. `/fleet` is canonical to `/fleet/montana` (same content).
- `scripts/seo-files.mjs` writes `public/robots.txt` and `public/sitemap.xml` (git-ignored) before dev and both builds; `app/robots.ts`/`sitemap.ts` can't be used (static export needs `force-static`, which `cacheComponents` forbids). Keep its page list in sync with the pages that call `pageMeta()`.
- Open Graph images: `public/images/og/*.jpg` (1200×630, committed), made by `scripts/og-images.mjs`. Favicon: `app/icon.svg`.
- Target search words: "RV rental near Atlanta", fifth wheel / camper rental, delivered to your campsite (home title, the hero's small h1 line, layout `keywords`). Structured data (`components/JsonLd.tsx`): AutoRental (a LocalBusiness type) on the home page (no phone/email/street yet), Product with the nightly price on the trailer page, FAQPage on `/faq` (JSX answers need a `plain` string).
- Photo alt text: `lib/photos.ts` maps the Montana's file names to descriptions, used by `Gallery`.
- **Park pages** `/destinations/[slug]` (one per campground, `generateStaticParams` from the API or `PREVIEW_PARKS`): description, road miles and delivery price, the three ways to get the trailer there, extras offered, jet ski launch, campsite needs, breadcrumbs (JSON-LD too) and a booking card linking to `/book-now?park=`. `/destinations` lists all parks by state with links; map pop-ups link to them. Hero/eyebrow come from `PREVIEW_PARKS` (static), live details from the API inside Suspense. Anything reading `params` must be inside the Suspense boundary (`cacheComponents`).
- Metadata for the trailer and park pages is built from the built-in copies (`PREVIEW_TRAILER`, `PREVIEW_PARKS`) on purpose: metadata that needs a request is streamed into `<body>` by Next, which Lighthouse and some crawlers miss; built-in data puts it in `<head>`.
- Lighthouse (mobile, Nov 2026): home 91/97/96, trailer 87/94/96, park pages 93–98. `fetchPriority="high"` on each page's biggest image; a 320 px image bin for small tiles; small brass labels use `clay-dark` on light backgrounds (5:1 contrast). SEO score shows 69 locally only because the preview is `noindex`.
- Security headers: `public/_headers` for Cloudflare Pages (CSP allows self + inline, OSM tiles, `connect-src https:`), `backend/app/security.py` on every API response (HSTS only when `APP_ENV=production`).

## Data model (MVP)

- `campers`: id, name, class_type, sleeps, towing_weight_lbs, daily_rate, image_url, is_active (+ specs for detail page: dry weight, hitch, length, hookup compatibility, amenities)
- `customers` (PII): id, first_name, last_name, encrypted_email, encrypted_phone, encrypted_license_data
- `bookings`: id, camper_id, customer_id, start_date, end_date, total_price, security_deposit, status (pending/confirmed/completed/cancelled), stripe_session_id
- `users`: admin accounts (owner) with role

## Non-negotiable rules

- **Never store PII in plaintext.** Email, phone, address, and license data are encrypted at rest. Never log PII or return decrypted PII from non-admin endpoints.
- **Admin-only access to PII.** Deny by default.
- **Prevent double bookings at the database level** (PostgreSQL exclusion constraint on `camper_id` + date range), not only in application code.
- **Pricing is computed server-side.** `daily_rate * days` + fees, enforcing minimum rental periods. Never trust a price from the client. Use `Decimal`/`NUMERIC` for money, never floats.
- **Payments:** never store card data — Stripe only. Verify Stripe webhook signatures.
- **Emails are sent only after payment is confirmed** (from the Stripe webhook handler), so abandoned checkouts don't notify anyone.
- **Uploaded licenses** go to a private bucket (never public URLs) and are purged N days (default 30) after the rental is returned.
- **Secrets** (DB URL, Stripe keys, Gmail app password, encryption key) come from environment variables; never commit `.env` files.

## Conventions

- Python: type hints, app-factory pattern, blueprints per domain (campers, bookings, customers, admin, webhooks). Tests with pytest.
- Frontend: TypeScript, Tailwind, small reusable components, mobile-first responsive.
- Write tests for availability and pricing logic before implementing it.
- Keep `README.md` setup instructions current when adding commands or env vars.

## Design direction (confirmed)

Driveza-style page structure and booking flow, Hemlock House look and feel (earthy palette, serif headlines, mountain and lake photography), Aspravos ideas (3D hero, seasonal price chart) saved for later. The templates are Framer sites and paid, so they are references only; nothing is copied 1:1.

References: [Driveza](https://driveza.framer.website), [Hemlock House](https://rentalproperty.framer.website), [Aspravos](https://large-independence-620217.framer.app), [Nordwood](https://nordwood.framer.website), [Travelio](https://travelio-wbs.framer.website).

## Images

- Shortlist of ~45 free stock photos (Unsplash/Pexels — free commercial use, no attribution required) is in `docs/stock-photos.md`: trailers outdoors, Great Smoky & Blue Ridge Mountains, mountain lakes, lakeside camping, interiors.
- **Gap:** no free stock of a modern US 2-bedroom + loft bunkhouse trailer interior. Stock interiors are for lifestyle/mood sections only. Camper detail pages need the owner's **own photos** of each unit (or manufacturer photos with written permission, or paid stock).
- Before launch, download chosen images and self-host them (Next.js `<Image>`, WebP) — don't hotlink.

## Tooling

- 21st.dev skills are installed (`21st-cli-use`, `21st-ui-build`, `21st-ui-explore`, `21st-ui-review`, `21st-ai`) — use them to find/install React + Tailwind components and to review UI. Some AI features may need a 21st.dev login.
- Playwright MCP is available for browsing/screenshots. It saves files under `.playwright-mcp/` in the repo — delete that folder after use (or keep it git-ignored).

## Status

MVP built and working locally end to end (browse, pick dates, book, confirmation, admin). 131 backend tests pass; frontend lints, type-checks and builds.

**Live site:** https://luxetravelrv.com (domain at GoDaddy, Dec 2026; DNS points at GitHub Pages, repo `averodion-lab/travel-website`, public because Pages on a free account needs it). Booking and payments are switched off (preview mode) until about Feb 2027; the site is indexed. Every push to `main` runs `.github/workflows/deploy.yml`: `npm run build:preview` with `NEXT_PUBLIC_SITE_URL=https://luxetravelrv.com`, published from `frontend/out/`. No backend or database is online. `main` is protected by a ruleset (no force-push, no deletion); only `main` can deploy. GitHub Pages ignores `public/_headers`, so the security headers there only apply once hosting moves (GitHub's terms don't suit a business site long-term).

**Preview mode** (`NEXT_PUBLIC_BOOKING_MODE=preview`, `lib/preview.ts`): `api()` answers from a built-in copy of the trailer (keep it in sync with `seed_data.py`), the calendar shows every date open, prices are computed in the browser with the same rules as `pricing.py`, and the final Pay button shows an "online booking opens soon" screen. Nothing a visitor types leaves the browser. The owner dashboard says it isn't online yet. Static export (`NEXT_OUTPUT=export`) turns off `cacheComponents`/partial prerendering, which can't be used with `output: "export"`.

**Images:** `scripts/optimize-images.mjs` (runs before dev and every build) writes 640/1080/1920 px WebP copies to `public/_img/` (git-ignored); `lib/image-loader.ts` points `<Image>` at them, so no image server is needed. `BASE_PATH` is applied there too.

Not done yet:
1. **Accounts and deployment:** the live preview runs on GitHub Pages, but GitHub's terms don't allow Pages to be used mainly for a commercial business, so the real launch should move to Cloudflare as planned. Also needed: Stripe live keys + a dashboard webhook endpoint (test keys work locally since Nov 2026: `stripe listen` forwards webhooks, see README), Gmail app password + `OWNER_EMAIL`, Neon, Cloud Run, Cloudflare (frontend needs the OpenNext Cloudflare adapter), R2 for license files (`services/storage.py` is local-disk only), GitHub Actions cron for `flask purge-licenses`.
2. **Real content:** company name, the owner's own photos (`public/images/montana/` holds the Camping World listing photos as local placeholders: they are the dealer's copyright and must be replaced or licensed in writing before launch), confirm the placeholder fees in `seed_data.py` (2-night minimum, $2,000 security deposit; the $120 cleaning fee is the owner's) and the delivery/self-tow policy the copy assumes, contact details, the legal name and address on `/terms` and `/privacy`.
3. **Hardening before launch:** rate limits are in memory per process (move to Postgres), two-factor for admin, refunds from the admin drawer (guests can already cancel with a refund at `/booking/manage`), balance collection at pickup is manual.
4. **Later PRD features:** 3D showcase, blog, About page. (Destination map, add-ons, contact form and terms/policies pages are done.)
5. The local database holds made-up bookings (references `DEMO-…`) so the dashboard has data; remove with `flask demo-data --clear`. 
6. Unconfirmed by the owner: truck rental $175/day (placeholder, based on what heavy-duty diesel pickups rent for), add-on prices ($150/day 4-wheeler, $250/day jet ski; e-bikes are $33/day each, 3 bikes, confirmed) and which parks count as mountain or lake (see `catalog.py`; Quail Creek offers neither; small park lakes like Vogel's are not treated as jet-ski lakes). The map uses OpenStreetMap's free tiles, which are meant for light use; switch to a tile provider (Mapbox is in the plan) before heavy traffic.
7. The FAQ, How It Works and Destinations copy assumes delivery and setup by the owner and a 45 ft / 50 amp site requirement; the owner has not confirmed these.
