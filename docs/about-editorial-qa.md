# About editorial sections

Scope: only content below the About hero. Modified `app/[section]/page.tsx` to render new `components/about-editorial.tsx` with scoped `components/about-editorial.module.css`. The AboutHero component, shared footer, all content data and source images are unchanged. Collaboration remains in the existing footer invitation to avoid duplicating it.

## Content and sources

All history paragraphs, five service names, three team names, professional roles, complete biographies, and philosophy/vision copy render directly from `data/site.json`. Source evidence remains in `docs/source/about.html` and `docs/asset-manifest.json`.

- History: original `team-about2.webp` script discussion.
- Independent Films: original `diplopiia-wide.webp` artwork.
- Shorts & Docu-dramas: original `film-after-sunset.webp`, explicitly captioned as short-film artwork (no documentary claim).
- Vertical Horror Stories: abstract CSS vertical frames. No verified dedicated vertical-horror imagery was identified.
- Corporate Visuals: abstract CSS overlapping composition frames. No invented client project.
- Photography & Creative Media: abstract CSS lens-like circles. No unverified portfolio photograph.
- Team: the exact original `team-satish.webp`, `team-shreya.webp`, `team-dipak.webp`. Satish’s landscape group composition and Dipak’s landscape portrait remain complete; Shreya uses a 3:4 frame with original monochrome pixels. No replacements or artificial colorization.
- Manifesto: original Diplopiia artwork and `avtar-gill.webp` from After the Sunset.

Reference sites were consulted for editorial direction only: https://sikhyaentertainment.com/, https://prettybird.co/eu/info/, https://somesuch.co/about. No images or copy were imported from them.

## Interactions

Five button rows support pointer hover, focus, click, and touch selection; aria-pressed reflects the active preview. The preview has a descriptive accessible label; inactive layers are hidden from accessibility APIs. Crossfades last 350ms with gentle image scaling. Native details/summary controls expose each entire biography and work without JavaScript. Progressive viewport reveals, staggered profiles, a finite warm-light entrance, manifesto masks and mild pointer parallax respect reduced motion. No new animation library.

## Verification

`npm run typecheck`, `npm run verify`, and `npm run build` pass. The source verifier reports 69 original media references with zero integrity failures and unchanged film/trailer/social URLs.

`scripts/test-about-editorial.mjs` covers all five previews and intermediate crossfade opacity, keyboard focus and Enter, exact history/roles/biography/manifesto strings, all three biographies opening and closing, viewport reveals, 768/390/320px overflow checks, mobile clicks, true touch-context taps, reduced motion, and browser exceptions. Screenshots are saved as `about-services.png`, `about-services-mobile.png`, and `about-editorial-desktop.png` and reviewed visually.

Asset limitations are handled in the design: three services use original CSS decoration, and two team photos retain landscape composition rather than forcing a portrait crop. No content or interaction blocker remains.

Portrait update: Shreya’s About-team image now uses the supplied `public/assets/images/shreya-rastogi.webp` (1186 × 1502), copied byte-for-byte and served without optimization. It replaces only her displayed photograph; the source content data and other team images remain unchanged. Her existing 3:4 frame and subtle hover zoom are retained, with a scoped champagne hover/focus glow. Chrome verified loading at 1440/768/390px, native colors (no filter), aspect ratio, no overflow, hover zoom/glow, and exact asset bytes. Typecheck and production build pass. This supersedes the original monochrome-image note above.
