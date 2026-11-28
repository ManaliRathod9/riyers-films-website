# Riyers Films - Final Production Readiness Audit

Audit date: 2026-11-28  
Local production build: `http://localhost:3120` (generated from the current workspace)  
Deployed site checked: `https://riyers-films-website.vercel.app/`  
Original-reference preservation check: source media/link manifests and original HTML fixtures in this repository

## Executive result

| Category | Result | Evidence |
| --- | --- | --- |
| Current local production build | PASS | Lint, TypeScript, unit tests, asset/link verification and webpack production build all exited 0. |
| Latest requested image and content changes | PASS locally / FAIL deployed | Local About page contains Satish, Shreya and Manali with approved images and copy and no Dipak. The deployed About page still serves the old Satish image and Dipak profile. |
| Typography and visual layout | PASS locally | Full-page visual review at desktop, tablet and mobile sizes; Awards `celebrating.` and Contact `meaningful.` descenders are visible. |
| Interactions and navigation | PASS locally | Production regression, footer, back-navigation, carousel, Watch, Contact, Awards and About browser suites passed. |
| Accessibility | PASS locally | Axe: 30 route/viewport checks, 0 violations; Lighthouse accessibility: 100 on all six main pages. |
| Cross-browser | PASS with documented WebKit test caveat | Chromium and Firefox: 15 routes at 1440, 820 and 390 px with no errors. WebKit: all pages and interactions render; a paced 15-route run had 0 errors. The intentionally rapid navigation audit produces transient Next.js RSC prefetch access-control messages in WebKit only. |
| Responsive layout | PASS (emulated) | 15 routes, 16 widths from 320 to 3440 px plus two landscape sizes; no horizontal overflow or application errors. |
| SEO and metadata | PASS locally | Per-route titles/descriptions/canonicals, Open Graph data, sitemap and robots output are present; Lighthouse SEO: 100 on all six main pages. |
| Dependency/security checks | PASS / limited | `npm audit --omit=dev`: 0 known vulnerabilities. Tracked-source scan found no common private-key or provider-token patterns. This is not a penetration test. |
| Commercial image permissions | NOT VERIFIED | Technical provenance and exact supplied files were verified, but ownership/licensing documents were not available in the repository. |
| Physical iOS/Android/tablet hardware | NOT VERIFIED | Responsive mobile and touch behavior was tested through browser emulation; no physical device lab was available. |
| Deployment parity | FAIL | The current workspace is ahead of the supplied Vercel deployment. No deployment was performed, per instruction. |

The current workspace is ready for a controlled deployment, but the supplied live URL cannot be accepted as the final version until it is deployed from this workspace and the post-deploy parity checks pass.

## Latest-change verification

| Requirement | Result | Evidence |
| --- | --- | --- |
| Awards `celebrating.` descender | PASS | Desktop/mobile screenshots and Awards browser suite show the complete `g`; the reveal wrapper remains visible throughout the animation. |
| Other heading descenders, including Contact `meaningful.` | PASS | Visual review across all main pages and representative film detail pages found no clipping. |
| Satish Ramamoorthy portrait | PASS locally / FAIL deployed | Local uses `/assets/images/satish-ramamoorthy.webp`; deployed DOM still uses `/assets/team-satish.webp`. Biography and professional role remain unchanged locally. |
| Shreya Rastogi portrait | PASS | Local and deployed DOM use `/assets/images/shreya-rastogi.webp`; no profile content was changed. |
| Manali Rathod profile | PASS locally / FAIL deployed | Local image, `Creative Lead - VFX & AI` role and complete two-paragraph biography pass exact-copy browser assertions. Deployed site still displays Dipak instead. |
| Dipak Shinde removal | PASS locally / FAIL deployed | No current local team data/component output references Dipak. Deployed About page still displays him. |
| Contact hero replacement | PASS | Exact `/assets/images/contact-hero.webp` is used; desktop/mobile renders retain the face, phone and laptop with a soft left-side blend. The deployed Contact suite also passed. |
| Footer collaboration CTA | PASS locally / FAIL deployed | Local CTA headline, circular arrow and `/contact` link pass at all tested routes/viewports. The deployed Watch spacing suite could not find `.footer-cta-link`. |
| Watch/footer spacing | PASS locally | Measured gap: 50 px at 1440, 45 px at 1280, 40 px at 1024/768, and 28 px at 430/390/320. |

## Functional evidence

- Production regression: 15 routes, repeated navigation, collaboration CTA on six pages, image loading, 16 widths plus two landscape sizes, no React/page errors.
- About: five service previews, hover/click/keyboard/touch selection, all three full biographies, Escape/close behavior, responsive layouts and reduced motion.
- Awards: entrance animation, parallax, image loading, hover behavior, film navigation, desktop/tablet/mobile and reduced motion.
- Contact: Email, WhatsApp, inquiry link, keyboard focus, exact destinations, responsive layout, motion and console checks.
- Footer: navigation, social destinations, contact links, icons, keyboard focus, overflow and Back to top.
- Watch: exact hero asset, real YouTube iframe playback (advanced to 5.17 seconds), modal open/close/fullscreen/Escape/focus restoration, external destination and reduced motion.
- Carousel: seamless sequence `3 -> 4 -> 5 -> 6 -> 7 -> 0 -> 1 -> 2 -> 3 -> 4`; mean cadence 805.6 ms; full eight-slide rotation 6459.6 ms; transition settle 299.5 ms.
- Back navigation: internal history, direct-entry fallback, contextual labels, scroll restoration, mobile navigation and modal/biography focus restoration.
- Original-link preservation: 16 film/trailer URLs and 4 social destinations match the original HTML fixtures exactly.
- Asset integrity: 69 source media references checked; 0 local integrity failures.

## Automated command results

| Command / suite | Result |
| --- | --- |
| `npm run lint` | PASS |
| `npm run typecheck` | PASS |
| `npm test` | PASS - 3/3 |
| `npm run verify` | PASS |
| `npm run build -- --webpack` | PASS - 19 static/SSG pages generated |
| `npm audit --omit=dev` | PASS - 0 production vulnerabilities |
| Axe route/viewport audit | PASS - 30/30, 0 violations |
| Chromium route matrix | PASS - 45/45 route/viewport combinations |
| Firefox route matrix | PASS - 45/45 route/viewport combinations |
| WebKit paced route audit | PASS - 15/15 routes, 0 console/page errors |
| Rapid WebKit navigation stress run | FAIL - transient RSC prefetch access-control console messages at desktop/tablet; content and navigation still loaded |

## Lighthouse evidence

Lighthouse was run against the current local production build in mobile mode. Scores can vary slightly between runs.

| Page | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | 92 | 100 | 100 | 100 | 3.3 s | 0.031 | 40 ms |
| Films | 92 | 100 | 100 | 100 | 3.3 s | 0 | 50 ms |
| About | 90 | 100 | 100 | 100 | 3.5 s | 0.008 | 70 ms |
| Awards | 91 | 100 | 100 | 100 | 3.4 s | 0.001 | 40 ms |
| Watch | 91 | 100 | 100 | 100 | 3.5 s | 0.001 | 40 ms |
| Contact | 91 | 100 | 100 | 100 | 3.4 s | 0 | 40 ms |

## Files containing the final fixes

Source and content:

- `app/[section]/page.tsx`
- `app/films/page.tsx`
- `app/globals.css`
- `components/about-editorial.module.css`
- `components/about-editorial.tsx`
- `components/about-hero.tsx`
- `components/awards-experience.module.css`
- `components/awards-experience.tsx`
- `components/contact-experience.module.css`
- `components/contact-experience.tsx`
- `components/films-hero.tsx`
- `components/footer.tsx`
- `components/gallery.tsx`
- `components/hero.tsx`
- `components/motion-environment.ts`
- `components/navigation.tsx`
- `components/ui.tsx`
- `components/watch-hero.tsx`
- `data/site.json`

Approved replacement assets:

- `public/assets/images/contact-hero.webp`
- `public/assets/images/manali-rathod.webp`
- `public/assets/images/satish-ramamoorthy.webp`

QA coverage and generated evidence:

- Updated browser suites in `scripts/test-*.mjs`
- `docs/accessibility-audit.json`
- `docs/cross-browser-audit.json`
- `docs/final-screenshots/`
- `docs/final-production-readiness-audit.md`

## Remaining limitations and release gate

1. **FAIL - deployment parity:** deploy the current reviewed workspace through the normal controlled release process, then rerun the deployed About, footer/Watch-spacing and cross-browser suites. This audit intentionally did not deploy or push.
2. **NOT VERIFIED - physical devices:** complete a short smoke test on at least one current iPhone/Safari device, one Android/Chrome device and one tablet before a major campaign launch.
3. **NOT VERIFIED - image licensing:** retain written releases or license records for supplied portraits, Contact hero and other commercial imagery.
4. **WebKit stress-test note:** normal paced WebKit navigation is clean. The rapid sequential stress harness can surface canceled Next.js RSC prefetches as access-control console messages. No missing page content, failed user navigation or hydration error was reproduced.

No deployment, Git commit or push was performed.
