# Riyers Films premium refinement audit

28 November 2026. Review of the existing Next.js project on a local production build. PASS applies to the stated check, FAIL indicates a reproduced defect or missed threshold, and NOT VERIFIED identifies a gap in the evidence. No live release was made. Creative judgments below are subjective.

| Category | Previous issue or review focus | Refinement and evidence | Remaining limitation and assessment | Status |
|---|---|---|---|---|
| Cinematic concept | Motion could compete with reading and interaction, and Home kept a frame callback subscribed when inactive. | Retained the six existing page identities and the closing credits. Added keyboard restraint to the carousel and respected reduced motion for page scrolling. The Home frame callback now detaches offscreen or when motion is paused. | The established imagery and grading are the strongest differentiators. | PASS |
| Brand identity | Text behind the sticky header distracted from navigation. | Increased the scrolled header opacity using the existing midnight color. Retained logo, serif and sans-serif families, and the active underline. | Subjectively cohesive across the six pages. | PASS |
| Creativity | The moving film archive needed a readable keyboard interaction. | Carousel pauses while keyboard focus is within it. Existing 800 ms interval, 250 ms transition and eight artworks remain. | The carousel is the signature interaction. | PASS |
| Typography | Editorial headings and the footer CTA could wrap unevenly. | Balanced those headings with CSS. Visible authored TSX strings contained no em or en dash in the source scan. Original names and copied source data remain intact. | Comprehensive editorial proofreading, including every archive quotation, was not completed. | NOT VERIFIED |
| Visual uniqueness | Preserve the studio-specific visual narrative. | Retained film imagery, camera, theatre, trophy and approved team portraits. The awards hero image is decorative in markup and verified award photographs remain separate. | Subjective review, without a comparative design benchmark. | PASS |
| Layout consistency | Watch/footer gap, footer CTA visibility, and crowded display headings. | Preserved the shared spacing and fail-visible footer behavior. Added balanced heading wrapping. Measured 40–50 px down to tablet and 28 px at three mobile widths. | Assessment is limited to tested widths and routes. | PASS |
| Mobile responsiveness | Menu focus skipped the Close button and resize could strand a scroll lock. | Added the Close button to focus cycling, Escape dismissal, focus return, and breakpoint cleanup. | Browser viewport emulation provides no physical-device certification. WebKit loaded the pages but emitted prefetch errors. | PASS |
| Technical functionality | Prior navigation raised an insertion-effect warning. Third-party playback and contact depend on outside services. | Existing Next.js history behavior and original destinations are preserved. Production tests and source parity results are below. | YouTube playback advanced in Chromium. WhatsApp handoff and mail delivery were not exercised. WebKit prefetched routes with console errors. | FAIL |
| Accessibility | Moving carousel and menu focus made keyboard interaction harder. | Added keyboard carousel pause, menu focus handling, reduced-motion scrolling, and a semantic heading for the Films archive. Axe found zero violations across 30 route/viewport checks. | Keyboard focus was exercised directly. Complete WCAG 2.2 AA conformance remains unverified. | PASS |
| Performance | No current desktop/mobile Lighthouse baseline. | Added high fetch priority to responsive hero artwork and removed the idle Home frame subscription. Retained lazy content images and deferred player iframes. | Several lab runs missed 95. There is no field performance data. See measurements below. | FAIL |
| SEO | Verify core discovery and sharing data. | Reviewed route titles, descriptions, canonical paths, sitemap, robots, and Organization/Movie metadata in source. | Search indexing, social previews and rich results need live verification. | PASS |
| Security | Check dependency advisories, asset rights and outbound links. | npm production audit returned zero known advisories. Original link parity passed. The documented Pexels camera photograph is covered by the [Pexels license](https://www.pexels.com/license/). | Commercial usage rights for the supplied theatre and decorative trophy images could not be independently established from a file or approval alone. A targeted tracked-source scan found no common private key or production token signatures. Hosting configuration and a complete secret audit remain unverified. | NOT VERIFIED |
| Production readiness | Confirm the production build without a deployment. | Webpack production build, lint, unit tests, and source asset/link checks passed. Local production server started. | Release readiness depends on the outstanding checks in this report. | NOT VERIFIED |

## Creative review

- **International producer.** Film artwork and festival documentation establish the studio's identity and credibility. The brighter header separation keeps the archive links readable over image-led heroes.
- **Creative collaborator.** Contact remains available in the header and closing credits. The Contact page retains its shorter footer treatment to avoid repeating the collaboration pitch.
- **First-time viewer.** The film carousel and Watch page give distinct ways into the catalogue. The channel link is clearly marked as an external destination.
- **Mobile visitor.** The compact menu and stacked Watch channel let narrow screens keep the same content order. Keyboard focus, scroll lock cleanup and reduced-motion behavior are part of the refinement.

## Evidence

- `npm run build -- --webpack` compiled and generated 19 pages, including TypeScript validation. The prior Turbopack build was blocked on a local worker port in this environment.
- `npm run lint`, `npm test` (3/3), and `npm run verify` passed. The parity check found zero failures in 69 source media references, and exact matches for 16 film/trailer URLs and four social destinations.
- The original public URL could not be loaded by the browsing tool. The checkout's audited original HTML and source manifests supplied the parity baseline.

- Chromium production regression passed all 15 routes across 16 widths (320–3440 px) and two landscape sizes. It checked visible images, repeated client navigation, six collaboration CTAs, document width and application errors. The insertion-effect warning did not recur in this sweep.
- The 667 × 300 menu check passed the visible bounds, Close button focus cycle, Escape, focus return and scroll unlock when resized. Mobile views were emulated.
- The Watch/footer suite checked the original new-tab URL, Contact navigation and CTA hover, all 14 main and film routes, iOS and Android profiles, and missing/stalled observer, disabled JavaScript and reduced-motion fallbacks. The footer suite passed social URLs, contact links, keyboard focus and Back to top.
- The carousel completed the eight-film wrap and measured a mean cadence of 806 ms. Its 250 ms animation setting was verified in source. The browser test reported approximately 318 ms to settle, which includes rendering/sampling overhead. About services and biographies passed crossfade, keyboard, pointer, touch and Escape checks.
- The global-motion suite checked 15 routes, five moving heroes, Films background rotation, offscreen and tab visibility, reduced motion, screening modal and Contact links.
- [Axe output](accessibility-audit.json) recorded zero violations across 15 routes at desktop and mobile widths. [Cross-browser output](cross-browser-audit.json) records Chromium and Firefox passes and WebKit failures at all three sizes due to Next.js prefetch access-control errors. WebKit route render and screening checks still completed. The same error class was in the earlier checked-in audit. A separate paced WebKit pass on the final build waited for network idle on all six main routes and logged zero errors. The rapid-navigation failure remains reproducible in the earlier sweep and its cause was not established.

## Visual review

Reviewed full-page and hero views at 1440 × 900, 820 × 1180 and 390 × 844. The Watch-to-footer transition is compact, the complete decorative trophy is in the frame, and the mobile portraits and headlines retain readable framing. Menu-open behavior was reviewed separately in the short landscape test.

| Page | Desktop | Tablet | Mobile |
|---|---|---|---|
| Home | [desktop](final-screenshots/home-desktop.jpg) | [tablet](final-screenshots/home-tablet.jpg) | [mobile](final-screenshots/home-mobile.jpg) |
| Films | [desktop](final-screenshots/films-desktop.jpg) | [tablet](final-screenshots/films-tablet.jpg) | [mobile](final-screenshots/films-mobile.jpg) |
| About | [desktop](final-screenshots/about-desktop.jpg) | [tablet](final-screenshots/about-tablet.jpg) | [mobile](final-screenshots/about-mobile.jpg) |
| Awards | [desktop](final-screenshots/awards-desktop.jpg) | [tablet](final-screenshots/awards-tablet.jpg) | [mobile](final-screenshots/awards-mobile.jpg) |
| Watch | [desktop](final-screenshots/watch-desktop.jpg) | [tablet](final-screenshots/watch-tablet.jpg) | [mobile](final-screenshots/watch-mobile.jpg) |
| Contact | [desktop](final-screenshots/contact-desktop.jpg) | [tablet](final-screenshots/contact-tablet.jpg) | [mobile](final-screenshots/contact-mobile.jpg) |

- The dedicated Watch player test opened both entry controls, verified the original embed ID and fallback URL, entered and exited fullscreen, dismissed with Escape, restored focus and removed the iframe on close. The actual YouTube video played to 5.31 seconds in the test.
- Dedicated Awards and Contact tests passed their responsive and reduced-motion checks and exact destinations. Back navigation passed direct landings, internal history, scroll restoration, external-arrival fallback and video/biography focus handling.

## Lighthouse desktop and mobile lab measurements

Lighthouse 12.8.2, Chrome, localhost, default mobile throttling and desktop preset. Scores below are from one run per route and preset on the production build immediately before the final Home frame scheduling, artwork priority and Films heading changes. Some runs overlapped with test or screenshot activity, so treat performance as a diagnostic baseline. LCP and blocking time bounced between pages. They are not field Core Web Vitals.

| Page | Mode | Performance | Accessibility | Best Practices | SEO | LCP | Blocking time |
|---|---|---:|---:|---:|---:|---|---|
| Home | desktop | 67 | 100 | 100 | 92 | 3.0 s | 10 ms |
| Home | mobile | 82 | 100 | 100 | 100 | 3.0 s | 280 ms |
| Films | desktop | 64 | 98 | 100 | 100 | 1.1 s | 1,190 ms |
| Films | mobile | 88 | 98 | 100 | 100 | 3.7 s | 70 ms |
| About | desktop | 61 | 100 | 100 | 100 | 1.0 s | 2,400 ms |
| About | mobile | 77 | 100 | 100 | 100 | 3.8 s | 440 ms |
| Awards | desktop | 99 | 100 | 100 | 100 | 1.0 s | 0 ms |
| Awards | mobile | 87 | 100 | 100 | 100 | 3.9 s | 80 ms |
| Watch | desktop | 70 | 100 | 100 | 100 | 0.8 s | 1,180 ms |
| Watch | mobile | 55 | 100 | 100 | 100 | 3.4 s | 7,340 ms |
| Contact | desktop | 100 | 100 | 89 | 100 | 0.5 s | 0 ms |
| Contact | mobile | 100 | 100 | 89 | 100 | 1.6 s | 0 ms |

The Films accessibility deduction identified a skipped heading level. The final build adds an accessible archive heading before the film cards. Home's desktop robots audit did not pass in the baseline run, though the production robots route and sitemap exist. Contact's baseline Best Practices deductions included responsive-image and aspect checks and localhost resource errors. These diagnostics do not prove asset distortion in the captured layout. The decorative hero crop uses `object-fit: cover`.


### Final Home and Films recheck

Sequential runs on the final production build. Both desktop runs scored 100 in all four categories. Mobile performance remained below 95. The Films heading-order deduction cleared in both presets.

| Page | Mode | Performance | Accessibility | Best Practices | SEO | LCP | Blocking time |
|---|---|---:|---:|---:|---:|---|---|
| Home | desktop | 100 | 100 | 100 | 100 | 0.6 s | 0 ms |
| Home | mobile | 91 | 100 | 100 | 100 | 3.5 s | 40 ms |
| Films | desktop | 100 | 100 | 100 | 100 | 0.7 s | 0 ms |
| Films | mobile | 90 | 100 | 100 | 100 | 3.5 s | 80 ms |

The throttled mobile Home and Films runs both measured 3.5 s LCP. Home's LCP element was the approved artwork, with the high-priority hint present and initial HTML discovery confirmed. The remaining mobile issues include render delay and oversized carousel poster deliveries. The differences between the baseline and final scores cannot be attributed solely to code changes because the measurement conditions differed.

After the final code changes, the production build, motion suite and Films search, format, reset, genre and gallery mode checks passed. The screenshot set was captured after the layout and menu changes, before the final loading-priority and motion scheduling changes.
