# Riyers Films — The Cinematic Universe

A separate Next.js App Router application built from the public Riyers Films source site. The live website has not been modified or deployed to.

## Run locally

Requires Node.js 20.9+ (developed with Node 22.14) and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Production:

```sh
npm run build
npm start
```

## Verify

```sh
npm run lint
npm run typecheck
npm run verify
npm test
# With the production server running:
node scripts/check-routes.mjs
```

`verify` checks original media SHA-256 hashes and exact video/social URL parity. Tests independently compare film copy with retained source HTML. HTTP tests check pages, original route redirects, watch destinations and the 404 response.

## Deploy to a separate Vercel project

1. Push this directory to a new repository and import it into a **new** Vercel project.
2. Select Next.js. Use `npm ci` and `npm run build`; leave the output directory at the framework default.
3. Set `NEXT_PUBLIC_SITE_URL` to the new application's absolute public origin before building. This controls canonicals, sitemap and structured-data URLs. Without it, metadata defaults to the source studio domain; configure it before deploying a separate public site.
4. Deploy and run browser QA against the preview before public launch. Do not change the existing site's domain or hosting.

There is no database, contact backend, API key or invented form endpoint. The source contact page only exposes email, telephone and WhatsApp links; these are retained.

## Architecture

- `app/`: homepage, film archive, eight statically generated film pages, shared editorial routes, metadata, sitemap and robots.
- `components/`: navigation, accessible native teaser dialog, CSS-perspective/Motion gallery, filtering and reusable editorial sections.
- `data/films.json`, `data/site.json`: source-derived text, film metadata and unchanged destinations.
- `data/content.ts`: presentation themes and optional editorial emotion mappings. Moods are clearly labeled as navigation, not official metadata.
- `data/legacy.json`, `data/media-index.json`: original root-homepage archive and all downloadable source media references.
- `public/`: byte-preserved source artwork and teaser. Self-hosted fonts are bundled from Fontsource packages.
- `next.config.ts`: original `.html` compatibility redirects.
- `docs/`: source snapshots, inventories, preservation report and actual verification results.

Motion handles the gallery transition. CSS handles entrance and hover transitions. GSAP is deliberately unnecessary here: there is no scroll hijacking or advanced timeline that justifies another runtime. Next Image creates responsive delivery variants; original downloaded files remain unchanged and directly available.

## Repeat the source audit

The audit writes snapshots and manifests, so review source changes before accepting a refreshed inventory.

```sh
python3 -m pip install -r scripts/requirements.txt
node scripts/audit-source.mjs
python3 scripts/extract-content.py
python3 scripts/prepare-legacy.py
```

The crawler requires network access and `curl`. It follows public same-domain links and sitemap entries, inspects HTML/CSS/script media references and embedded legacy CDN artwork, records failed responses, and never submits a form or modifies the remote site. No AI-generated, stock or competitor images are used.

To add a future film, add its verified content to `data/films.json` and original media under `public/assets/`, update provenance/manifests and the legacy redirect if appropriate. Episode ordering follows verified episode numbers. Unknown metadata should remain absent.

## Verification limits

Build, lint, TypeScript, content tests, file integrity and HTTP checks pass. The living hero and carousel are also covered by a Playwright Core suite using installed Chrome; run it against a local server with `TEST_BASE_URL=http://localhost:3000 npm run test:motion`. Automated accessibility checks and Lighthouse remain unrun, so no compliance certification or performance scores are claimed. See `docs/qa-results.md` for the exact browser results and remaining release checklist.
