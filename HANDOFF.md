# HANDOFF.md — Hagnous Bioceutical

> Read this file first. It contains everything needed to continue work immediately.
> Last updated: 2026-07-18 (Stub routes and project verification session - Codex).

---

## 1. Project Overview

- **Name:** Hagnous Bioceutical Pvt. Ltd. — premium pharmaceutical / dermatology website.
- **Quality target:** Canixa Life / Abbott / Sun Pharma / The Ordinary / Apple-level clean UI.
- **Stack:** Next.js **16.2.9** App Router, TypeScript, Tailwind CSS **v4** (PostCSS plugin, no tailwind.config content), Framer Motion, Lucide React.
- **Important:** This Next.js version has breaking changes. Read `node_modules/next/dist/docs/` before writing framework-level code. `params` in pages is a **Promise** and must be awaited.
- **Fonts:** Inter (`--font-inter`, body) + Plus Jakarta Sans (`--font-plus-jakarta`, display numbers/stats) via `lib/fonts.ts`.
- **No git repository is active** in this folder (`.git` exists but git reports "not a git repository" — likely broken/placeholder). Do not rely on git history.

## 2. Current Phase

**Product section redesign — COMPLETE (listing + detail).** Codex redesigned the `/products` listing page; this session completed the `/products/[slug]` detail page redesign to match, and fixed type errors.

## 3. Completed Features

- **Home page** — complete, responsive, premium. DO NOT MODIFY (bug fixes only).
- **About page** — complete, responsive, premium. DO NOT MODIFY (bug fixes only).
- **Navbar** — desktop + mobile exist. Improve only if required.
- **/products listing page** (Codex, done):
  - `ProductHero` (Left/Right/Background split), `ProductExplorer` (client state holder: searchTerm + selectedCategory), `ProductCategories` (filter cards, scrolls to `#product-collection`), `FeaturedProducts`, `ProductGrid` (search + sort + load-more + quick-view modal), `ProductBenefits` (dark slate-950 editorial list), `ProductCTA` (teal-900 rounded panel), `RelatedCategories`.
- **/products/[slug] detail page** (this session, done):
  - `ProductDetailHero` — rebuilt: breadcrumb, category/featured badges, clamp-based H1, composition card, enquiry + visual-aid CTAs, trust row, product visual card with WHO/ISO/PAN stat strip. Uses `useSafeMotion`.
  - `ProductOverview` — rebuilt to section-heading grid language ("Why choose {name}?" card + category/type/quality side cards).
  - `ProductComposition` — rebuilt: numbered ingredient cards (splits `product.composition` on commas) + quality/standards side cards, `#f4f8f7` band.
  - `ProductBenefits` (ProductDetail) — rebuilt as dark slate-950 editorial list mirroring the listing page's `Products/ProductBenefits`.
  - `ProductIndications` — rebuilt: 2-col indication cards + guidance/standards side cards.
  - `RelatedProducts` — rebuilt: uses `getRelatedProducts()` from `lib/products`, reuses `Products/ProductCard`. **Bug fixed:** was passing no `onQuickView` to a required prop.
  - `ProductCTA` (ProductDetail) — rebuilt as teal-900 rounded panel (same language as listing CTA) with distributor/phone/email actions.
  - `app/products/[slug]/page.tsx` — cleaned up (formatting, `overflow-hidden bg-white` on main).

## 4. Pending Features / Remaining Work

1. **Product images** — only `hagmoist-lotion` has a real image (`ProductVisual.tsx` → `availableProductImages` set). All others render a generated CSS mock pack. Add real PNGs to `/public/products/` and add slugs to that set.
2. **Contact page, Blog, Careers, Categories, Certifications, Research, Gallery** — several app routes are empty/stub files (not modules — see Known Bugs). Need real implementation or removal.
3. `components/Products/ProductFilter.tsx` + `ProductSection.tsx` — legacy, unused by any page (only reference each other). Kept per "do not delete" rule; consider archiving later with user approval.
4. Real content for detail-section supporting copy (currently generic quality text repeated per ingredient/indication).

## 5. Modified Files (this session)

- `components/ProductDetail/ProductDetailHero.tsx` — full rewrite
- `components/ProductDetail/ProductOverview.tsx` — full rewrite
- `components/ProductDetail/ProductComposition.tsx` — full rewrite
- `components/ProductDetail/ProductBenefits.tsx` — full rewrite
- `components/ProductDetail/ProductIndications.tsx` — full rewrite
- `components/ProductDetail/RelatedProducts.tsx` — full rewrite (uses `getRelatedProducts`, `ProductCard`)
- `components/ProductDetail/ProductCTA.tsx` — full rewrite
- `components/Products/ProductCard.tsx` — `onQuickView` prop made **optional**; button hidden and Learn-more goes full width when absent
- `components/Products/ProductSection.tsx` — fixed missing `onSearchChange` prop (type error)
- `app/products/[slug]/page.tsx` — cleanup, section order unchanged

## 6. Known Bugs

- **Pre-existing, NOT from this session** (empty placeholder files cause TS "not a module" errors):
  - `app/blog/page.tsx`, `app/blog/[slug]/page.tsx`, `app/careers/page.tsx`, `app/categories/page.tsx`, `app/categories/[category]/page.tsx`, `app/certifications/page.tsx`, `app/research/page.tsx`, `app/api/contact/route.ts`
  - `components/Contact/ContactSection.tsx` imports missing `./OfficeMap` and `./FAQ`
  - `components/Manufacturing/ManufacturingSection.tsx` imports missing `./Facilities`
  - These do not break `/`, `/about`, `/products`, `/products/[slug]` in dev.
- No known bugs in the Product listing/detail pages after this session. `npx tsc --noEmit` is clean for all Product code.

## 7. Architecture Rules

- Pages live in `app/`, are server components; interactivity is pushed into client components under `components/<Area>/`.
- Product data: `data/products.ts` (single source of truth, `Product` interface). Helpers: `lib/products.ts` (getProducts, getProductBySlug, getCategories, getRelatedProducts, getProductStats), `lib/product-filters.ts` (filterProducts, sort).
- **Animation rule:** every Framer Motion entrance uses `useSafeMotion()` (`lib/useSafeMotion.ts`) — animations only on ≥1024px AND no `prefers-reduced-motion`. Pattern: `const reveal = (delay) => ({ initial: canAnimate ? {...} : false, ... })`. Mobile gets NO entrance animations by design.
- **Design language** (match Home/About exactly):
  - Section shell: `px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28`, inner `mx-auto max-w-[1240px]` (heroes `max-w-[1280px]`, dark bands `max-w-[1180px]`).
  - Section header: eyebrow `text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700` + H2 `text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold tracking-[-0.045em] text-slate-950` in a `lg:grid-cols-[0.75fr_1.25fr]` header grid.
  - Palette: teal-800/900 primary, slate-950 text, `#f5faf9` hero bg, `#f4f8f7` alt band, slate-950 dark band, cyan accents. Grid-line background pattern at ~0.03–0.05 opacity.
  - Buttons: pill `rounded-full min-h-12` (secondary `min-h-11`), primary `bg-teal-800 hover:bg-teal-900`, always `focus-visible:outline-2 outline-teal-700`.
  - Cards: `rounded-[1.5rem]`–`[1.75rem]`, `border-slate-200`, soft layered shadows, hover `-translate-y-1` + teal border.
- Do not use the old "glassy 42px-radius / text-5xl fixed headings / from-teal-600 to-cyan-600 gradient buttons" style anywhere — it was the abandoned pre-redesign style.

## 8. Responsive Status

- Home, About: verified previously (320–1920px).
- /products (listing): built responsive by Codex; spot-verified this session (renders 200, mobile-first classes intact).
- /products/[slug]: rebuilt mobile-first this session. Fluid clamp typography, `min-[430px]` CTA stacking, grids collapse 1-col → 2-col → asymmetric desktop. Curl-verified rendering; **visual browser pass at 320/375/768/1440 still recommended** as the next verification step.
- Global: `main` uses `overflow-hidden bg-white` to prevent horizontal scroll from decorative absolutes.

## 9. Next Recommended Task

1. Visual QA pass of `/products/[slug]` in a real browser at 320 / 375 / 390 / 412 / 768 / 1024 / 1440 / 1920 (highest priority — automated checks passed but pixels not eyeballed).
2. Add real product images to `/public/products/` and extend `availableProductImages` in `components/Products/ProductVisual.tsx`.
3. Implement or remove the empty stub routes (blog, careers, categories, certifications, research, api/contact) to clear pre-existing TS errors.

## 10. Do Not Modify List

- Home page components (`components/Hero/*`, home sections) — bug fixes only.
- About page components (`components/About/*`) — bug fixes only.
- `components/Products/*` listing components (Codex's completed redesign) — only extend, don't restyle.
- `data/products.ts` product data values (content owned by business).
- Folder names / import paths — never rename or break.
- `lib/useSafeMotion.ts` animation gate — all new animated components must use it, do not remove the desktop-only gate.

---

## 11. Codex Verification Session — 2026-07-18

### What was verified

- Read and checked every file listed under "Modified Files (this session)" above.
- Compared the Product detail implementation with the completed Home, About, and Product listing pages.
- Confirmed the same section shells, max-widths, typography scale, teal/slate palette, card treatment, CTA language, focus states, and `useSafeMotion()` animation gate are being reused.
- Confirmed Next.js 16 dynamic page handling is correct: `params` is typed as a Promise and awaited in both the page and `generateMetadata()`.
- Confirmed all 25 `/products/[slug]` routes return HTTP 200 in development.
- Confirmed an unknown Product slug returns HTTP 404.
- Confirmed products with empty composition values render the intended composition fallback.
- Confirmed targeted ESLint passes for the Product detail page and the two files changed during verification.

### Fixes made during verification

- `components/ProductDetail/ProductDetailHero.tsx`
  - Replaced the isolated `ISO / Quality systems` trust statistic with the existing live Product count from `getProductStats()`.
  - Reason: ISO was not supported by the current Home/About/Product data language, while the Product count is already an established portfolio fact.
- `components/ProductDetail/ProductComposition.tsx`
  - Ingredient parsing now splits composition strings on both commas and ampersands.
  - Example: `Hydroquinone, Tretinoin & Mometasone` now renders three numbered ingredient cards instead of two.

### Verification results

- Targeted Product ESLint: PASS.
- All 25 Product detail routes: PASS (HTTP 200).
- Missing Product route: PASS (HTTP 404).
- Next.js production compile phase: PASS.
- Full TypeScript/build: still blocked only by the pre-existing empty route modules and missing legacy imports documented in section 6.
- Full-project ESLint: additionally reports 14 pre-existing `react/no-unescaped-entities` errors in Contact/Manufacturing components and one unused import warning in `ManufacturingHeroRight.tsx`. No Product detail lint errors.
- In-app browser viewport screenshots could not be completed because no browser runtime was available in this Codex session. The real-browser 320/375/390/412/768/1024/1440/1920 visual pass remains pending.

### Exact next work

1. Run the pending real-browser responsive visual pass when a browser runtime is available.
2. Add genuine Product PNG assets to `/public/products/` and extend `availableProductImages` in `components/Products/ProductVisual.tsx`. Do not fabricate pharmaceutical pack images; use approved business assets.
3. Resolve the empty route modules and three missing legacy imports so `next build` can complete type checking.
4. Clear the unrelated Contact/Manufacturing lint errors noted above.

---

## 12. Brand Loader Completion Session — 2026-07-18 (Claude)

### Context

Codex was building the premium Brand Loader / Loading Experience and left it mostly done:
`components/UI/PremiumLoader.tsx` (orchestrator, circle clip-path exit), `LoaderBackground.tsx`
(white luxury bg, scientific glow, grid, particles, light sweep), `BrandReveal.tsx` (logo reveal
+ letter-by-letter brand name + tagline), `ProgressLine.tsx` (premium progress line with
MotionValue), `hooks/useLoading.ts` (phases, messages, progress, scroll lock, reduced-motion
path). Mounted in `app/layout.tsx` before `{children}`.

The two remaining targets from the task list were **Hero transition** and **Shared element
transition**. This session implemented exactly those two — no redesign, no rewrites of Codex's
loader components beyond one attribute added.

### Completed work

1. **Shared-element logo flight (loader logo → navbar logo)**
   - New: `components/UI/LogoFlight.tsx` (client component).
   - On exit start (non-reduced-motion), it measures `[data-brand-logo-source]` (loader logo)
     and `[data-brand-logo-target]` (HeroTopBar navbar logo) with `getBoundingClientRect`,
     hides both originals, and animates a `fixed z-[110]` clone from source rect to target
     rect using transform-only motion (`x`, `y`, `scale`, `transformOrigin: top left`) —
     GPU-friendly, no layout thrash. Duration 0.72s, ease `[0.76, 0, 0.24, 1]` (matches the
     loader's clip-path exit ease).
   - When `PremiumLoader` unmounts (phase `complete`), the effect cleanup restores the navbar
     logo's visibility — the clone lands exactly on it, so there is no visible pop.
   - Pages without `HeroTopBar` (none currently — all pages render it) or reduced-motion users
     simply skip the flight (guard clauses return early; loader fades as before).

2. **Hero transition (page content rises as loader reveals)**
   - `hooks/useLoading.ts`: sets `document.documentElement.dataset.brandReveal = "true"` at the
     exact moment the exit phase starts (both normal and reduced-motion paths). Cleanup also
     deletes it (Strict-Mode/unmount safe).
   - `styles/animations.css` (was an empty placeholder): added
     - `html[data-brand-loading]:not([data-brand-reveal]) #main-content` → held at
       `opacity:0; translateY(26px)` while the loader covers the page (prevents the hero's own
       Framer entrance from finishing invisibly behind the loader);
     - `html[data-brand-reveal] #main-content` → `brand-hero-rise` keyframes, 0.9s,
       `cubic-bezier(0.22,1,0.36,1)`, `both` fill. Content rises while the circle clip-path
       shrinks — a synchronized reveal.
     - Whole block wrapped in `@media (prefers-reduced-motion: no-preference)` so reduced-motion
       users get no movement (and the site is never hidden if JS fails, since
       `data-brand-loading` is only ever set by JS).
   - Every page's `<main>` already uses `id="main-content"`, so this works on `/`, `/about`,
     `/products`, `/products/[slug]`, `/gallery` with zero page edits.

### Files changed

- `components/UI/PremiumLoader.tsx` — wrapped in fragment, mounts `<LogoFlight />` as a sibling
  of the loader overlay (so the flight is not clipped by the loader's `clip-path`). No other
  changes to Codex's animation values.
- `components/UI/BrandReveal.tsx` — added `data-brand-logo-source` attribute to the logo
  `<Image>`. Nothing else touched.
- `components/Hero/HeroTopBar.tsx` — added `data-brand-logo-target` attribute to the navbar
  logo `<Image>`. Nothing else touched.
- `hooks/useLoading.ts` — sets/cleans `data-brand-reveal` on `<html>` at exit start (3 lines).
- `styles/animations.css` — placeholder file replaced with the brand-reveal hold + rise rules.

### Files created

- `components/UI/LogoFlight.tsx` — shared-element flight layer (~100 lines).

### Verification

- `npx eslint` on all 5 touched files + new file: **PASS** (fixed one
  `react-hooks/set-state-in-effect` error by deferring `setFlight` into a
  `requestAnimationFrame`, cancelled in cleanup).
- `npx tsc --noEmit`: **no errors in any touched file**. Only the pre-existing section-6
  errors remain (empty stub routes, missing legacy imports) — unchanged count.
- Dev server (`next dev`): `/`, `/about`, `/products`, `/contact`,
  `/products/hagmoist-lotion` all HTTP 200.
- Served HTML contains both `data-brand-logo-source` and `data-brand-logo-target`; bundled CSS
  contains the `brand-hero-rise` keyframes and hold rule.
- No browser runtime available in this session — the flight/rise choreography is verified by
  code-path analysis + SSR output, **not eyeballed**. See "Recommended next task".

### Known bugs

- None new from this session. Pre-existing issues in section 6 unchanged.
- Watch-item (not observed, theoretical): if the user scrolls were possible during load it could
  offset `getBoundingClientRect` — but body scroll is locked (`overflow:hidden`,
  `touchAction:none`) for the loader's whole lifetime, so rects are stable.

### Remaining work (loader scope)

- Real-browser visual QA of the full sequence at 320 / 375 / 768 / 1024 / 1440 / 1920 +
  DevTools "Emulate prefers-reduced-motion" pass. Watch for: logo clone landing alignment on
  mobile (navbar logo is `h-11` vs `sm:h-12`), FPS during clip-path + flight overlap.
- Optional polish (only if design asks): session-storage flag to show the full loader only on
  first visit per session, shorter re-visit variant.

### Recommended next task

1. Real-browser visual pass of the loader sequence (highest priority — everything else about
   the loader is done).
2. Then resume section-9 items: product images, stub routes cleanup, Contact/Manufacturing lint.

---

## 13. Stub Routes and Build Completion Session - 2026-07-18 (Codex)

### Completed work

- Replaced every empty route module with a working implementation:
  - `/blog` plus three statically generated `/blog/[slug]` articles.
  - `/categories` plus nine statically generated `/categories/[category]` pages backed by the existing Product data.
  - `/careers`, `/certifications`, and `/research` using a shared editorial page component aligned with the completed Product design language.
- Added `components/Common/EditorialPage.tsx` for the three informational pages.
- Added typed Blog content and lookup helpers in `data/blogs.ts`.
- Implemented `POST /api/contact` with Zod validation, a honeypot field, webhook delivery, and explicit 400/502/503 responses.
- Connected `components/Contact/ContactForm.tsx` to the Contact API with required fields, submit states, success/error feedback, and disabled-state handling.
- Corrected stale legacy imports:
  - `OfficeMap` -> `ContactMap`
  - `FAQ` -> `ContactFAQ`
  - `Facilities` -> `ManufacturingFacility`
- Removed the unused Manufacturing hero icon import.
- Fixed all 14 pre-existing `react/no-unescaped-entities` lint errors and repaired corrupted `Contact Us` placeholder text in Contact/Manufacturing copy.

### Configuration note

- Contact delivery requires `CONTACT_FORM_WEBHOOK_URL` in `.env.local` or the deployment environment.
- Without it, the API intentionally returns HTTP 503 and the form directs the visitor to phone/email instead of falsely reporting success.

### Verification

- `npx tsc --noEmit`: PASS.
- `npx eslint`: PASS (zero errors and warnings).
- `npm run build`: PASS; all 51 pages generated successfully.
- HTTP route checks: PASS for all new indexes/detail pages.
- Invalid Blog and Category slugs: PASS (HTTP 404).
- Contact API validation: PASS (invalid payload HTTP 400; unconfigured delivery HTTP 503).

### Remaining work

1. Real-browser visual QA remains pending because the in-app browser runtime reported no available browser in this session.
2. Add approved real Product PNG assets and extend `availableProductImages` in `components/Products/ProductVisual.tsx`.
3. Configure `CONTACT_FORM_WEBHOOK_URL` and test a live end-to-end enquiry delivery.

---

## 14. Contact Page Redesign Session — 2026-07-18 (Claude)

### What was redesigned

The `/contact` page was **completely rebuilt** from the abandoned pre-redesign style
(glassy 36px-radius cards, `text-6xl`/`text-[58px]` fixed headings, teal→cyan→sky gradient
buttons, `max-w-7xl`, always-on animations) to the established Home/About/Products design
language. The old page also lacked the site Navbar entirely — `HeroTopBar` is now included.

New section order (`app/contact/page.tsx`, now with route `metadata`):

1. **ContactHero** — split hero on `#f5faf9` (same shell as ProductHero): breadcrumb, badge,
   clamp H1 with gradient second line, pill CTAs (Send an enquiry → `#contact-form`, Call),
   3-col stat strip (24h / PAN / Mon–Sat), trust chips; right side is a white contact-info
   card (address / phone / email / hours + teal-800 "fast response" strip). Uses `useSafeMotion`.
2. **ContactCards** — "Ways to reach us": 4 quick-contact cards (Call / Email / Visit /
   Hours) in the WhyHagnous card idiom (`rounded-[1.75rem]`, numbered, teal icon tiles,
   hover lift). Call/Email/Visit are real `<a>` links (tel:, mailto:, Google Maps). Server component.
3. **ContactEnquiry** (new file) — dark `slate-950` distributor/business band mirroring
   `Products/ProductBenefits`: editorial left column + bordered list of 3 enquiry tracks
   (Distribution / Manufacturing / Institutional supply), white pill CTAs. Server component.
4. **ContactForm** — `#f4f8f7` band, `id="contact-form"` + `scroll-mt-24`. Form card
   (name/email/phone/enquiry-type select/message) wired unchanged to `POST /api/contact`
   (honeypot kept). Validation states: teal focus rings, `user-invalid:` red borders,
   success/error feedback chips with icons, `aria-live`. Side rail: "Prefer to talk first?"
   card + teal-900 "A real person replies" card. `?interest=distribution` (from Products CTA)
   preselects the enquiry type via ref (no setState-in-effect).
5. **ContactMap** — map card (`rounded-[1.75rem]`, framed iframe, responsive heights
   320→420→fill) + corporate office address card with Get-directions / Call-ahead pills and
   an "Open in Google Maps" link card. No more absolute-overlay card that covered the map on mobile.
6. **ContactWhy** (new file) — "Why contact Hagnous": 6 numbered feature cards in the
   asymmetric 12-col WhyHagnous grid (Fast response, Trusted support, Expert guidance,
   Business partnership, PAN-India reach, Dedicated contact). Server component.
7. **ContactFAQ** — rebuilt as editorial two-column layout (sticky-style header left,
   divider-list accordion right) with grid-rows CSS animation (no AnimatePresence),
   proper `aria-expanded`/`aria-controls`, 5 questions incl. institutional supply.
8. **ContactCTA** — teal-900 rounded panel identical in language to `Products/ProductCTA`
   / About `ContactCTA`: heading, copy, right-rail action stack (form anchor, phone, email).

`components/Contact/ContactSection.tsx` updated to the new composition (legacy aggregator,
still unused by routes). `components/Contact/ContactInfo.tsx` is now fully legacy/unused
(kept per do-not-delete rule; contains outdated placeholder phone/email — do not resurrect).

### Files modified

- `app/contact/page.tsx` — rewritten: HeroTopBar + `<main id="main-content" class="overflow-hidden bg-white">`, metadata, new section order
- `components/Contact/ContactHero.tsx` — full rewrite
- `components/Contact/ContactCards.tsx` — full rewrite (client → server component)
- `components/Contact/ContactEnquiry.tsx` — **new** (server component)
- `components/Contact/ContactForm.tsx` — full rewrite (API wiring + honeypot preserved)
- `components/Contact/ContactMap.tsx` — full rewrite
- `components/Contact/ContactWhy.tsx` — **new** (server component)
- `components/Contact/ContactFAQ.tsx` — full rewrite (framer-motion dropped, CSS accordion)
- `components/Contact/ContactCTA.tsx` — full rewrite (client → server component)
- `components/Contact/ContactSection.tsx` — updated legacy aggregator imports

### Verification completed

- `npx tsc --noEmit` — PASS (clean).
- `npm run lint` — PASS (0 errors/warnings; fixed one `react-hooks/set-state-in-effect` by
  switching the `?interest` preselect to a ref on the uncontrolled select).
- `npm run build` — PASS; `/contact` prerenders statically among all 51 pages.
- `next start` smoke test — `/contact` returns 200; all 8 section headings present in HTML.
- Responsive built mobile-first with the shared system: clamp typography, `min-[430px]`/
  `min-[480px]` CTA stacking, 1→2→4 card grids, `break-all` on email, framed iframe heights,
  `overflow-hidden` main. Animations desktop-only via `useSafeMotion`; mobile static by design.
- **Not done:** real-browser pixel pass (no browser runtime available in this session).

### Remaining tasks for the next AI session

1. Real-browser visual QA of `/contact` at 320 / 375 / 390 / 412 / 768 / 1024 / 1440 / 1920,
   plus prefers-reduced-motion emulation. Same pending pass applies to `/products/[slug]`
   and the brand loader (sections 11–13). **→ DONE in section 15.**
2. Configure `CONTACT_FORM_WEBHOOK_URL` and test a live end-to-end enquiry (form currently
   surfaces the intentional 503 messaging without it).
3. Product images + `availableProductImages` extension (unchanged from section 13).
4. Optional cleanup (with user approval): archive legacy unused `components/Contact/ContactInfo.tsx`.

---

## 15. Visual QA Pass — 2026-07-18 (Claude)

The pending real-browser visual passes (sections 11–14) were completed using headless
Chrome (system install) driven by puppeteer-core against `next start` on port 3111.
Full-page screenshots were captured in 1600px slices and eyeballed; an automated
horizontal-overflow probe (`scrollWidth > clientWidth` + per-element rect scan) ran at
every width.

### What was verified

- **/products/hagmoist-lotion** at 320 / 375 / 390 / 412 / 768 / 1024 / 1440 / 1920:
  no horizontal overflow at any width; all sections (hero, overview, composition,
  benefits dark band, indications, related products, CTA, footer) render correctly.
- **/contact** at the same widths: no horizontal overflow; all 8 sections render
  correctly, map iframe loads real Google Maps tiles (verified with live screenshot,
  not just markup), form fields and focus targets intact.
- **Brand loader sequence** on `/` at 1440×900 and 375×720, plus
  `prefers-reduced-motion: reduce` emulation at 1440×900. Instrumented the page with a
  250ms dataset/opacity sampler:
  - Normal path: `data-brand-loading` from pre-paint script → `data-brand-reveal` at
    ~3.0s → loader unmount ~4.0s → `data-brand-reveal` removed ~5.0s. `#main-content`
    opacity animates 0 → 1 during reveal (hero rise), body scroll lock held for the
    loader's whole lifetime, then released.
  - Logo flight: navbar logo hidden during the flight, clone lands on the navbar
    position, original restored on unmount — screenshots show no pop or misalignment
    at desktop or mobile widths.
  - Reduced motion: `#main-content` stays at opacity 1 throughout (no hold/rise),
    loader exits by ~1.1s, no flight. Correct per design.

### Bug found and fixed

- **Inconsistent phone number**: all Contact-page components used `+91 93799 07171`
  while the sitewide number (Footer, HeroTopBar, ProductDetail CTA) is
  `+91 93799 06171`. Normalized the five Contact files (`ContactHero`, `ContactCards`,
  `ContactForm`, `ContactMap`, `ContactCTA`) to `06171` — display text and `tel:` hrefs.
  **If `07171` was actually the intended dedicated contact-desk line, revert by
  replacing `9379906171` → `9379907171` in those five files (business to confirm).**
  - **RESOLVED (2026-07-20):** Business confirmed `07171` is the correct number.
    All 8 components (5 Contact files + `Footer`, `HeroTopBar`, `ProductDetail/ProductCTA`)
    now use `+91 93799 07171` / `tel:+919379907171` sitewide. No references to
    `06171` remain in source.

### Verification after the fix

- `npx tsc --noEmit`: PASS (clean).
- `npx eslint` on the five changed files: PASS.
- Dev server render of `/contact`: all phone instances now `06171` (10 display + 12 hrefs).

### Remaining work (unchanged)

1. Configure `CONTACT_FORM_WEBHOOK_URL` and test a live end-to-end enquiry.
2. Add approved real Product PNG assets and extend `availableProductImages` in
   `components/Products/ProductVisual.tsx`.
3. Optional cleanup (with user approval): archive legacy unused
   `components/Contact/ContactInfo.tsx` and `components/Products/ProductFilter.tsx` /
   `ProductSection.tsx`.
4. Business to confirm the canonical phone number (see bug note above).

---

## 16. Premium Loader Mobile Implementation Fix - 2026-07-19 (Codex)

### Scope reviewed

- Traced `LoaderBackground`, `BrandReveal`, `ProgressLine`, `PremiumLoader`,
  `LogoFlight`, `useLoading`, `useMediaQuery`, `useSafeMotion`, the hero-reveal CSS,
  and `app/layout.tsx` integration end to end.
- Read the installed Next.js 16.2.9 layout, viewport, hydration-flash, and
  Server/Client Component guidance before changing code.
- `useSafeMotion` is not part of the loader state path. It remains intentionally
  desktop-only for page-section animation and required no change.

### Mobile issues fixed

- Replaced the fragile mobile `inset-0` plus `min-height: 100svh` combination with
  a dedicated safe-area-aware stage using `100dvh` and a `100vh` fallback.
- Centered the brand inside the usable visual viewport and added a short-height
  layout guard so landscape/browser-chrome cases do not collide with progress UI.
- Kept the desktop circle clip reveal unchanged; phones now use a transform/opacity
  exit to avoid expensive full-viewport clip-path rasterization on Android GPUs.
- Removed animated blur/filter work from the mobile logo, letters, brand block, and
  progress messages. Desktop blur values and choreography are unchanged.
- Stopped hidden desktop glow, sweep, and particle Motion components from continuing
  to schedule animation frames after mobile hydration. The static mobile background
  remains present in SSR HTML, preventing a hydration flash.
- Fixed the `640-767px` particle regression: particles now begin at the desktop
  breakpoint only.
- Made the logo continuously responsive from 96px to 128px below 768px and clamped
  eyebrow/brand typography so the 320px layout cannot overflow.
- Replaced the mobile progress-line width dependency with viewport/safe-area-bound
  left and right edges plus a 320px maximum.
- Added `colorScheme: "light"` alongside the existing white theme color and
  `viewportFit: "cover"` to keep the Android/iOS browser canvas consistent during
  initial paint.
- Shortened only the mobile normal-motion sequence from about 3.52s to about 3.11s.
  Desktop timing remains unchanged; reduced-motion timing remains unchanged.
- Existing pre-paint `data-brand-loading` scroll lock, hero hold/reveal, transform-only
  logo flight, and cleanup behavior were preserved.

### Files modified

- `app/layout.tsx`
- `components/UI/PremiumLoader.tsx`
- `components/UI/LoaderBackground.tsx`
- `components/UI/BrandReveal.tsx`
- `components/UI/ProgressLine.tsx`
- `hooks/useLoading.ts`
- `styles/animations.css`
- `HANDOFF.md`

### Responsive and hydration verification

- `npm run lint`: PASS, zero errors/warnings.
- `npx tsc --noEmit`: PASS.
- `npm run build`: PASS; Next.js generated all 51 pages.
- Production smoke test: `/`, `/about`, `/products`, and `/contact` return HTTP 200
  with both `data-brand-loader` and `#main-content` in the server HTML.
- Android-user-agent production response contains the pre-paint script, loader stage,
  desktop SSR fallback, `viewport-fit=cover`, light color scheme, and safe-area CSS.
- Compiled CSS contains the `100dvh` mobile viewport rule, mobile clip-path override,
  safe-area progress rules, and short-height guard. The desktop circle clip value is
  still present in production HTML.
- Geometry audit completed at 320 / 360 / 375 / 390 / 412 / 430 / 480 / 768 /
  1024 / 1440. Logo, progress rail, and conservative brand-text width bounds fit at
  every width; the 320px case has a 96px logo, 288px progress rail, and 272px text area.
- Hydration inputs remain deterministic: both `useMediaQuery` calls use the same false
  server/hydration snapshot, while mobile CSS removes expensive inline filter/clip
  effects before the first paint. Production server emitted no route or compile errors.

### Remaining tasks for the next AI session

1. Run a fresh visual/console pass of this exact revision on a real Android device and
   iPhone, plus 768 / 1024 / 1440 desktop-tablet widths. The in-app browser runtime
   reported no available browser in this session, so screenshots, client-console
   capture, live CLS measurement, and FPS tracing could not be repeated after the fix.
2. Specifically confirm address-bar expand/collapse behavior, notch/home-indicator
   centering, the mobile fade/scale exit, and logo-flight landing on physical devices.
3. Existing non-loader tasks remain unchanged: configure the Contact webhook, add
   approved Product images, and confirm the canonical phone number.
