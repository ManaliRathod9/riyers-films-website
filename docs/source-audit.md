# Source website audit

Audit performed 27 November 2026. Primary source: https://riyersfilms.com/index.html. The workspace was empty at the start. All requests were read-only.

## Discovery and scope

The current site exposes 14 HTML pages: six navigation destinations (`index.html`, `films.html`, `about.html`, `awards.html`, `streams.html`, `contact.html`) and eight film details (`diplopiia.html`, `after-the-sunset.html`, `sunderkand.html`, `vaasta.html`, `loop.html`, `anita-i.html`, `the-tin-of-biscuits.html`, `main-tum-aur-hum.html`). All were retrieved successfully. The shared stylesheet, script, inline styles and scripts, footer destinations, video sources and social-preview metadata were inspected.

The bare domain also returned a different, older Hostinger homepage. It is retained as `source/legacy-home.html`. Its artwork, copy and links are preserved in the new `/archive` route. No identities, film titles or credits were inferred from unidentified archive images. The sitemap references seven legacy extensionless paths; all seven returned HTTP 404. The explicit `/index.html` version is the authoritative source for current navigation and homepage presentation.

## Media and links

`asset-manifest.json` records 69 successful original media references, their exact original URL, local location and SHA-256. This consists of 25 current-site files and 44 legacy references, including responsive CDN variants. These are reference counts, not claims of 69 distinct artworks. There are 68 image references and one original MP4 teaser. Original filenames are retained for same-origin files; CDN variants have a hash prefix to avoid filename collisions.

`link-manifest.json` records original literal and resolved URLs, referring pages and attributes. It includes external destinations without changing YouTube IDs or query strings. The current catalogue contains 16 YouTube film/trailer destinations. The homepage uses `videos/diplopiia-teaser.mp4`. External social URLs include the studio's Instagram, YouTube, Facebook and IMDb profile. Older generic social destinations are retained explicitly in the archive instead of being presented as verified studio profiles.

## Verified productions

| Production | Year in film archive | Verified episode |
|---|---|---|
| Diplopiia | 2026 | — |
| After the Sunset | 2025 | Relatable Conversations 04 |
| Sunderkand | 2021 | — |
| Vaasta | 2022 | — |
| Loop | 2024 | — |
| Anita & I | 2024 | Relatable Conversations 01 |
| The Tin of Biscuits | 2024 | Relatable Conversations 02 |
| Main Tum Aur Hum | 2025 | Relatable Conversations 03 |

Full detail synopses and shorter catalogue descriptions differ in the source; both versions are preserved separately. Only Diplopiia explicitly identifies a genre (psychological horror). Runtime, full cast and release dates are absent; none were invented. After the Sunset explicitly credits Avtar Gill, Falak Khan and director Shreya Rastogi. Team biographies are retained for Satish Ramamoorthy, Shreya Rastogi and Dipak Shinde.

## Awards

After the Sunset: Best Short Film and Best Actor — Mr. Avtar Gill, 8th Haryana International Film Festival (HIFF), 2026. The source identifies director Ms. Shreya Rastogi, organizer Sanskriti Society for Art and Cultural Development, venue Kurukshetra University, Haryana, India, and conclusion date March 28, 2026. Original award artwork and photos are retained. No fabricated laurels or additional awards were created.

## Contact

No source forms or form endpoints exist. Preserved contact methods:

- `mailto:satish@riyersfilms.com`
- `tel:+917208102083`, displayed as `+91 72081 02083`
- `https://wa.me/917208102083`

## Unavailable original resources

The following returned 404 during the audit:

- `https://riyersfilms.com/robots.txt`
- `https://riyersfilms.com/blog-cinematic-realism`
- `https://riyersfilms.com/films`
- `https://riyersfilms.com/awards`
- `https://riyersfilms.com/love-stories-that-breathe-between-relationships-the-riyers-films-way`
- `https://riyersfilms.com/about-copy-Njdh76CQTEi7NTG3G59zT`
- `https://riyersfilms.com/home-copy-uhlagozovjylabduy79l3-collaborations`
- `https://riyersfilms.com/about-us-film-making`
- `https://riyersfilms.com/_astro-1787902290266/_..BOCT7kyX.css`
- `https://riyersfilms.com/_astro-1787902290266/cookieconsent.p7tfYeZO.css`

All valid discovered image/video references were retrieved. Malformed strings introduced while initially parsing HTML-escaped attributes were corrected and excluded from the asset inventory; they were not real source URLs. The seven missing legacy pages could not supply content to reproduce. Existing current equivalents for films, awards, about and contact are available in the new application; unknown missing editorial pages are not fabricated.

## Scope limits

Public link traversal and the sitemap cannot prove that unlinked or undisclosed server files do not exist. No private directories, authenticated pages or unpublished assets were accessed. External video URLs are preserved; live YouTube availability and playback are not verified. See the retained raw snapshots and manifests for reproducible evidence.
