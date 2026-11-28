# Watch hero — private screening room

Scope: only the Watch hero was replaced with `WatchHero` and locally scoped CSS. Navigation, footer, film collection, film posters, shared Teaser component and other pages remain unchanged.

Image: `/Users/manali/Downloads/Watch.webp` copied byte-for-byte to `public/assets/images/watch-theatre.webp`. It is served unoptimized to preserve the provided file. Its 1200 × 630 aspect ratio is retained, with 12px corners and a restrained glow. No generated or substitute imagery.

Video source: the existing shared Teaser used a local MP4; the original catalogue's Diplopiia YouTube trailer URL is `https://youtu.be/dqrfEEFyruw`. Both Watch hero buttons use that same video ID in a YouTube embed. The exact original URL is retained in the modal's Watch on YouTube link. Original catalogue URLs are unchanged.

Native modal dialog dims the page, traps focus, supports Escape, restores the actual triggering button, unloads the iframe on close, and provides fullscreen on its inner screening container. No video iframe loads until a visitor opens the screening.

Validation: TypeScript, production build and source integrity checks pass. `scripts/test-watch-hero.mjs` checks exact image bytes and rendered ratio; changing zoom, projector, screen-light and play-button properties; pointer parallax; pause/resume; both modal triggers; fullscreen enter/exit; Escape and close; iframe removal; focus restoration; 1440/768/390/320px layouts; reduced motion; and browser exceptions. Desktop and mobile screenshots were visually inspected. Screenshots are saved in `watch-desktop.png`, `watch-mobile.png`, and `watch-player.png`.

YouTube playback can require its play gesture depending on browser autoplay policy; the test accommodates that and buffering. The original YouTube link remains available.

Live playback was verified in Chrome: the YouTube video currentTime advanced, paused was false, readyState was 4, and no media error was reported. The test uses YouTube's own Play control if autoplay is paused. Fullscreen, close/unload and restored focus were tested independently of playback.
