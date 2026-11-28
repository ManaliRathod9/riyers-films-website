import {readFileSync,writeFileSync} from 'node:fs';
const base=process.env.TEST_BASE_URL||'http://localhost:3000';
const films=JSON.parse(readFileSync('data/films.json','utf8'));const routes=['/','/films','/about','/awards','/watch','/contact','/archive',...films.map(f=>'/films/'+f.slug),'/sitemap.xml','/robots.txt'];
const aliases=['/index.html','/films.html','/about.html','/awards.html','/streams.html','/contact.html',...films.map(f=>'/'+f.slug+'.html')];let failures=0;const results=[];
for(const path of routes){const r=await fetch(base+path);const text=await r.text();const ok=r.status===200;results.push({path,status:r.status,ok});if(!ok)failures++;if(path.startsWith('/films/')){const film=films.find(f=>path.endsWith(f.slug));for(const video of film.videos)if(!text.includes(video.url)){failures++;results.push({path,error:'Video destination missing',url:video.url})}}}
for(const path of aliases){const r=await fetch(base+path,{redirect:'manual'});const ok=[307,308].includes(r.status);results.push({path,status:r.status,destination:r.headers.get('location'),ok});if(!ok)failures++}
const missing=await fetch(base+'/not-a-film');results.push({path:'/not-a-film',status:missing.status,ok:missing.status===404});if(missing.status!==404)failures++;
writeFileSync('docs/route-test-results.json',JSON.stringify(results,null,2));console.log(`${results.length} route/content checks; ${failures} failures.`);process.exitCode=failures?1:0;
