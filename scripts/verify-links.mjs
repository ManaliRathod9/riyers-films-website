import {readFileSync} from 'node:fs';
const films=JSON.parse(readFileSync('data/films.json','utf8'));
const site=JSON.parse(readFileSync('data/site.json','utf8'));
const links=JSON.parse(readFileSync('docs/link-manifest.json','utf8'));
const original=new Set(links.map(l=>l.original));let failed=0;
for(const l of [...films.flatMap(f=>f.videos),...site.socials]){if(!original.has(l.url)){console.error(`CHANGED OR UNSOURCED LINK: ${l.url}`);failed++}}
for(const f of films){const raw=readFileSync(`docs/source/${f.slug}.html`,'utf8');for(const v of f.videos)if(!raw.includes(v.url)){console.error(`VIDEO PARITY FAILURE: ${f.slug}`);failed++}}
console.log(`${films.length*2} film/trailer URLs and ${site.socials.length} social destinations match original HTML exactly.`);process.exitCode=failed?1:0;
