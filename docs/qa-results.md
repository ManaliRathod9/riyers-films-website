# QA results — 27 November 2026

## Completed

| Check | Actual result |
|---|---|
| Production build | PASS — Next.js 16.4.6, static generation completed |
| TypeScript | PASS — `tsc --noEmit` |
| ESLint | PASS — no errors or warnings after correction |
| Source content tests | PASS — 3 tests |
| Image decode verification | PASS — all 68 images decode successfully |
| Original media SHA-256 | PASS — 69 references, zero integrity failures |
| Video/social parity | PASS — 16 YouTube URLs and 4 current social URLs |
| HTTP routes/content | PASS — 32 checks, including original redirects and 404 response |
| Dependency install audit | 0 vulnerabilities reported by npm during installation |

HTTP results are recorded in `route-test-results.json`. The first sandboxed production build stalled; the approved unsandboxed build passed. Starting the server and making localhost requests also required sandbox network approval.

## Implemented accessibility and performance measures

Semantic landmarks; skip link; labeled navigation with active state; visible focus indicators; named mobile menu and Escape dismissal; native dialog focus management, Escape dismissal and focus return; keyboard arrow gallery controls; explicit selected state and position; swipe handling; search labels; filter pressed state; live result counts; original image alt text; reduced-motion media query and Motion preference handling; normal browser scrolling; no autoplay; deferred video creation; self-hosted fonts; responsive Next Image delivery; static routes and metadata; sitemap and robots.

## Remaining release validation

The supported in-app browser runtime returned “No browser is available,” so the motion work was tested with Playwright Core and the installed Chrome browser. Desktop and 390-pixel mobile motion captures, keyboard carousel navigation, programmatic touch swiping, and reduced-motion behavior have now been checked. These broader checks are **not** claimed as complete:

- Full visual review at every intermediate tablet and phone breakpoint.
- In-browser video playback and Escape/focus return behavior.
- Automated accessibility scan or WCAG 2.2 AA certification.
- Lighthouse performance, accessibility, best-practices and SEO scores.
- Testing on actual iOS/Android devices or third-party YouTube availability.

No Lighthouse scores have been invented. Responsive rules and accessible behavior are implemented, but their presence is not a substitute for browser validation.

## Browser release checklist

At 1440, 1024, 768, 390 and 320 CSS-pixel widths: verify no horizontal overflow, poster art remains contained, text remains readable, menus work, and all sections remain reachable. Use Tab/Shift+Tab, Escape and arrow keys through menu, filters, carousel and teaser. Confirm focus returns after closing the dialog and video pauses. Swipe the gallery without preventing vertical scrolling. Enable reduced motion and confirm transitions stop. Test empty search and filter combinations, gallery/grid switching, each original route and all video destinations. Run Lighthouse against the production build, then remediate measured failures before public launch.

The application is built and its requested hero and carousel behavior is browser-tested. It has not been deployed and should not be represented as fully accessibility-certified until the outstanding release checks pass.

## Motion acceptance — 27 November 2026

The living hero and carousel were tested in installed Google Chrome 158 through Playwright Core. The test observed the hero for 15 seconds, compared live transforms before and after motion, verified that pause held an identical transform for 1.4 seconds, and verified that play resumed it. The carousel completed two continuous eight-film cycles with one 2.5-second timer, then passed hover pause/resume, next-arrow, keyboard, explicit pause/play, offscreen pause, mobile swipe, post-touch resume, and reduced-motion checks. The browser console contained no errors. Exact results are saved in `motion-test-results.json`; desktop and 390-pixel mobile captures are retained as `motion-desktop.png` and `motion-mobile.png`.

The hero uses the unchanged original poster with a synchronized 1.000–1.045 breathing scale, mouse parallax on fine pointers, moving blue light, subtle grain, vignette, staged text reveals, a light sweep, magnetic buttons, and an animated scroll cue. A single active-time animation clock freezes all continuous transforms when paused, offscreen, in a hidden tab, or under reduced motion.

### Eye-animation limitation

The original hero is one flattened 1672×941 still containing four overlapping visible eye regions. In source-image pixels, the inspected approximate eye bounds are x=190–375, x=575–760, x=940–1135, and x=1365–1550, all around y=575–710. These regions overlap different duplicated faces and baked lighting; the file has no closed-eyelid layers, depth map, source plates, or separable pupils. The original 69.92-second teaser was sampled at twelve points; it contains other shots and no matching motion-poster footage from which authentic eyelid states can be recovered. Creating eyelids or moving pupils from this still would require synthesizing facial detail and would produce the artificial overlays explicitly prohibited by the brief. The eyes therefore remain unaltered. No blink or pupil-tracking claim is made.

### Carousel root cause

The previous carousel set one persistent `paused` state during focus, swipe, arrow, dot, or poster selection. Hover exit and touch end only cleared their temporary flags, so autoplay often remained stopped indefinitely. It also used a five-second interval and observed the full tall gallery rather than the poster stage. The corrected implementation separates explicit pause from transient hover, touch, focus, document-visibility, reduced-motion, and viewport states; cleans up one timeout on every dependency change; uses functional state updates; and restarts a matching progress indicator without accumulating timers.


## Homepage refinement

The hero now uses restrained zoom, pointer parallax, blue-light movement, grain and staggered reveals, with an atmospheric-motion pause control. Reduced-motion preferences disable these effects. The homepage gallery advances every 2.5 seconds while visible, pauses temporarily for hover, focus and touch, and has a separate persistent play/pause control. Hidden tabs and offscreen galleries do not advance. Auto-rotation is disabled for reduced motion and is not enabled on the Films archive.

The homepage mood section is removed; discovery filters remain on Films. The compact horizontal series showcase retains all four episode titles, artwork and watch destinations. Full descriptions remain on Watch and detail pages, with the showcase CTA targeting `/watch#relatable-conversations`. The shared footer has been rebuilt with original branding, navigation, social links and contact information.

Lint, TypeScript, the production build, source-copy tests and media/link integrity checks pass after these refinements. The final Playwright suite verifies actual hero transforms, carousel timing, pause/resume, arrows, keyboard, swipe, viewport behavior and reduced motion in Chrome.
