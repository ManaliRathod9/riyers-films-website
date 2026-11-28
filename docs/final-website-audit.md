# Riyers Films final website audit

Date: 27 November 2026. Scope: existing Next.js site; no deployment or live-site changes. Status terms: **Pass** means tested here, **Fail** means a confirmed defect remains, and **Not Verified** means the requested evidence was unavailable or not collected.

| Category | Status | Evidence and limits |
|---|---|---|
| Header and collaboration CTA | Pass | Refined shared header height, spacing, translucent scroll state, blur, active/hover underline and animated arrow. The CTA remains a full Next.js link to `/contact`. Browser-wide click retest remains listed below. |
| Original assets and links | Pass | `npm run verify`: 69 source media references with zero integrity failures; 16 film/trailer URLs and four social destinations match original HTML. Approved camera, theatre, trophy and Shreya images remain. |
| Source content | Pass | Three source-parity tests pass for eight film routes/synopses, catalogue descriptions and four series episode numbers. Source snapshots, asset and link manifests remain in `docs/`. |
| Visible punctuation and copy | Pass with limits | User-facing authored React strings were scanned for U+2013/U+2014 and normalized. Source data retains the original spelling and punctuation; `displayCopy` normalizes biography, synopsis, history, vision and award copy at render time. Meaningful fixes: doubled sentence spaces, `why .` to `why.`, and `2026 :` to `2026:`. Legacy archive quotations remain verbatim. Full editorial proofread is Not Verified. |
| Existing page interaction tests | Pass with limits | Earlier browser suites cover carousel, films, About services and biographies, Awards, Watch modal, Contact, footer, back navigation, responsive hero layouts and live animation samples. These were built in earlier refinement passes. Complete rerun across all pages and requested widths is Not Verified in this audit. |
| Mobile navigation | Not Verified | Added body scroll lock and focus cycling while open, and preserved Escape dismissal and link-close behavior. Visual test across iOS/Android engines not completed in this audit. |
| Back navigation and video modals | Pass with limits | Existing `scripts/test-back-navigation.mjs` covered direct fallbacks, internal history, scroll return and modal Escape/focus in earlier work. No new route or video URL was added. |
| Accessibility | Not Verified | Focus-visible rules and 44px menu/back targets exist. No axe-core scan or complete WCAG 2.2 AA manual audit was run. |
| Responsive compatibility | Not Verified | Existing browser tests cover selected desktop/tablet/mobile widths. Requested full 320–2560px matrix, landscape, WebKit and Firefox were not run. No physical devices tested. |
| Animation and performance | Not Verified | Existing motion tests sample real property changes and carousel timing; no Lighthouse score, Core Web Vitals result or complete offscreen-motion audit was collected. |
| SEO | Pass with limits | Shared metadata, page titles, film metadata, sitemap, robots, Organization/Movie JSON-LD and 404 route exist. Metadata and structured data were inspected; no external rich-results validation was run. |
| Security/dependencies | Not Verified | No contact backend was added; email inquiry stays mailto. No dependency vulnerability audit or complete secret scan was run. |
| Lint | Pass | `npm run lint` completed with zero warnings after removal of an unused import. |
| TypeScript | Pass | `npm run typecheck`. |
| Unit tests | Pass | `npm test`, 3/3 tests. |
| Production build | Pass | `npm run build` completed for the static pages. |

## Issues fixed

- The header had a persistent dark state on every non-home route and a star glyph in the collaboration control. It now uses the transparent state until scrolling or menu opening and has a directional arrow. The existing `/contact` href was valid; a confirmed click failure was not reproduced, so no false root cause is claimed.
- Mobile menu previously lacked scroll locking and focus cycling. These are now implemented.
- Visible dash styling and several punctuation defects were corrected while retaining verbatim source data for parity tests.
- Removed an unused page import reported by ESLint.

## Remaining verification

- End-to-end crawl of all interactive controls and external destinations, including third-party embed availability. External server failures and bot blocks should be reported separately when tested.
- Playwright cross-browser and all requested viewport widths, plus physical device checks.
- Axe or equivalent automated accessibility results, manual keyboard/contrast audit, Lighthouse results and dependency/security scan.
- Full spelling and grammar review of every visible archive quotation and metadata field.

Modified in this pass: `components/navigation.tsx`, `app/globals.css`, `app/page.tsx`, `app/layout.tsx`, `app/films/[slug]/page.tsx`, `app/[section]/page.tsx`, `components/about-editorial.tsx`, `components/awards-experience.tsx`, `components/contact-experience.tsx`, `data/site.json`, `data/legacy.json`, `data/display-copy.ts`, and this report. Source media, external destinations and deployed site were not changed.

## Critical BackButton regression fix - 27 November 2026

**Root cause (PASS, fixed):** `components/back-button.tsx` overrode `history.pushState` and `history.replaceState`, then called React `setPrevious` from a synchronous history override. Next.js invokes those methods while updating App Router state, which caused `useInsertionEffect must not schedule updates`. The replacement removes both overrides and leaves Next.js history management untouched. It records only same-origin link departures in session storage, reads the prior route after pathname changes, uses `router.back()` for confirmed internal navigation and `router.replace()` for direct/external arrivals. A small scroll value is retained for return navigation. Browser and React console tests now pass without filtering the reported error.

**Navigation and interactions (PASS):** `scripts/test-back-navigation.mjs` verified existing internal routes, all eight film details, parent fallbacks, browser history, scroll return, mobile back, and video/biography Escape and focus. `scripts/test-production-regression.mjs` verified repeated navigation through Home, Films, About, Awards, Watch and Contact, plus the entire Let's collaborate link from each of those pages. The CTA's route, href and click behavior were correct during production testing; no confirmed CTA defect was reproduced. The original report of a nonworking CTA may have been caused by the React navigation error, but that causal link is unverified.

**Production route and responsive sweep (PASS):** production Next.js server at localhost:3100 tested 15 existing routes at 320, 360, 375, 390, 412, 430, 768, 820, 1024, 1280, 1440, 1920 and 2560px. All route responses were 200, visible images loaded, and no horizontal document overflow was found. No uncaught page exceptions or unexpected application console errors occurred. Lazy images outside the viewport were intentionally excluded from immediate-load checks. No physical devices tested.

**Build gates (PASS):** `npm run lint`, `npm run typecheck`, `npm test` (3/3), `npm run verify` (69 original assets, 16 film/trailer and four social destinations unchanged), and `npm run build` passed.

**Remaining limitations (NOT VERIFIED):** Firefox/WebKit and physical-device testing, full external destination availability, a complete per-control click sweep, all cinematic animation samples in this pass, axe accessibility scan, performance scores, and a full manual spelling review. Prior dedicated test scripts exist for several of these areas, but they were not all rerun in this critical bug pass. No live deployment was performed.

Files changed in this pass: `components/back-button.tsx`, `scripts/test-production-regression.mjs`, and this report.
