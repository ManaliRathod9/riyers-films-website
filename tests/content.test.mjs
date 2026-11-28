import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const films=JSON.parse(readFileSync('data/films.json','utf8'));
function decode(t){return t.replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim()}
test('all source film routes and synopses retained verbatim',()=>{assert.equal(films.length,8);for(const f of films){const source=decode(readFileSync(`docs/source/${f.slug}.html`,'utf8').replace(/<[^>]+>/g,' '));for(const p of f.synopsis)assert.ok(source.includes(decode(p)),`${f.title}: changed synopsis`);assert.ok(source.includes(f.title));}});
test('series episode numbering is unique and complete',()=>{const episodes=films.filter(f=>f.episode).map(f=>f.episode).sort();assert.deepEqual(episodes,[1,2,3,4])});
test('catalog descriptions are source quotations',()=>{const raw=decode(readFileSync('docs/source/films.html','utf8').replace(/<[^>]+>/g,' '));for(const f of films)assert.ok(raw.includes(decode(f.description)),f.title)});
