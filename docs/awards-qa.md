# The Golden Spotlight — Awards redesign

Implemented November 27, 2026. Scope: `/awards` only, using the existing shared navigation, typefaces and footer. Route changes select a dedicated component with locally scoped CSS.

Source evidence: `docs/source/awards.html`, `docs/source/after-the-sunset.html`, `docs/source-audit.md`, and existing content/asset manifests. Only the two documented HIFF 2026 awards are presented. Best Short Film is attributed to the film; Ms. Shreya Rastogi is identified as director, not an invented individual award recipient. Best Actor retains Mr. Avtar Gill. Original award copy, film artwork, festival artwork and film-detail destination are retained. No original assets were edited.

Validation:
- `npm run typecheck` and `npm run build` pass.
- `npm run verify`: 69 original media references, zero integrity failures; 16 film/trailer URLs and four social destinations match original HTML.
- `node scripts/test-awards.mjs`: local Chrome checks actual changing transforms/opacity for spotlight, particles, zoom, sweep, headline reveal and scroll indicator; mouse parallax; pause/resume; viewport reveals; hover scale; original image loading; film-detail navigation; desktop/tablet/mobile overflow and headline bounds; reduced-motion behavior; navigation toggle and Escape; image alternative text; browser errors; award content remains visible with JavaScript disabled. Pause verification waits for the committed paused state and a rendering frame before comparing animation samples.
- Desktop hero: 612px at 1440 × 900 (68vh). Responsive checks at widths 768, 390 and 320px.
- Visual screenshots: `awards-desktop.png`, `awards-mobile.png`, and the full editorial gallery in `awards-gallery.png`.

The connected browser plugin had no available browser. Browser verification used the project's existing Playwright/installed Chrome setup with sandbox approval. This is a local implementation; no deployment was requested or performed. External video playback was not retested; original URLs are unchanged.

Refinement pass: moved the original hero portrait inward, added a champagne ambient pool, strengthened the slow spotlight, reduced mobile hero whitespace, improved featured-copy readability, and made scroll reveals progressively enhanced so original award content is visible without JavaScript. Original photographs and shared pages were not modified. Production build, typecheck, source-integrity checks and browser checks were rerun.

## Supplied decorative star hero update

The user-supplied `/Users/manali/Downloads/awards-hero.webp` is now copied byte-for-byte to `public/assets/images/awards-hero.webp` and served without image optimization. Only the hero visual and its film-specific caption changed; the authentic gallery and award information remain unchanged. The star image is decorative (`alt=""`, presentation hidden from accessibility tree), not a Riyers award claim. The old After the Sunset / HIFF hero caption was removed.

The image uses contain framing with clearance for the 1–1.04 zoom, a horizontal fade, parallax, entrance, spotlight, particles and light sweep. Desktop and mobile screenshots were reviewed for the complete star and base, text readability and responsive positioning. Updated browser tests verify the exact asset bytes/path, decorative semantics, absent film caption, original award gallery and links, live animations, pause/resume, reduced motion and overflow at tablet/mobile sizes. Type checking, original-asset/link verification and production build pass.
