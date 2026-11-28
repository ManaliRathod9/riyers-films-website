# About and Awards hero imagery

Updated 27 November 2026.

## About

Original asset inventory and available studio/legacy images were inspected. The available studio photographs show portraits and a script discussion, rather than a suitable cinema-camera close-up.

- Local asset: `public/assets/about-cinema-camera-uday-veeru.jpg`
- Photographer: Uday Veeru
- Title: Close-up of Professional Video Camera Setup
- Source: https://www.pexels.com/photo/close-up-of-professional-video-camera-setup-38117093/
- Download: https://images.pexels.com/photos/38117093/pexels-photo-38117093.jpeg?auto=compress&cs=tinysrgb&w=1800
- License: https://www.pexels.com/license/
- License checked on the update date: free website use and modification permitted; attribution optional. No endorsement is implied. This is illustrative licensed photography, not represented as Riyers-owned equipment or a Riyers production photograph.
- Source lists Sony ILCE-7SM3 capture metadata, 35mm, f/1.4. No AI image was generated or used.

## Awards

Uses the existing original `public/assets/awards-shreya.webp`. CSS frames the genuine trophy closely with a feathered mask; no original image file is changed. The full original photographs, verified festival details, and existing links below the hero remain intact. No stock or fabricated award is used.

Existing headlines, typography, page navigation and destinations are unchanged.

Validation: `npm run typecheck`, `npm run verify`, and production build pass. Chrome checks (`scripts/test-hero-visuals.mjs`) cover both routes at 1440, 768, 390 and 320px: image loading, headline bounds, horizontal overflow, changing zoom transforms, and browser errors. Desktop/mobile screenshots saved as `docs/about-hero-1440.png`, `docs/about-hero-390.png`, `docs/awards-hero-1440.png`, and `docs/awards-hero-390.png` and visually inspected.
