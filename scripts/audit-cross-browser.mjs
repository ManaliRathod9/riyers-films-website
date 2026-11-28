import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {chromium,firefox,webkit} from 'playwright-core';
const base=process.env.TEST_BASE_URL||'http://localhost:3100';
const films=JSON.parse(await readFile('data/films.json','utf8'));
const routes=['/','/films','/about','/awards','/watch','/contact','/archive',...films.map(f=>`/films/${f.slug}`)];
const engines=[['Chromium',chromium,{executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'}],['Firefox',firefox,{}],['WebKit',webkit,{}]];
const results=[];
for(const [name,type,options] of engines){
 let browser;
 try{browser=await type.launch({headless:true,...options});
  for(const [width,height] of [[1440,900],[820,1180],[390,844]]){
   const page=await browser.newPage({viewport:{width,height}}),errors=[];
   page.on('pageerror',error=>errors.push(error.message));
   page.on('console',message=>{if(message.type()==='error')errors.push(message.text())});
   for(const route of routes){const response=await page.goto(base+route);assert.equal(response.status(),200,`${name} ${width} ${route}`);assert.ok(await page.locator('h1').count()>0,`${name} ${width} ${route} heading`);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${name} ${width} ${route} overflow`)}
   if(width===390){await page.goto(base+'/');await page.getByRole('button',{name:'Open navigation'}).click();await page.getByRole('navigation',{name:'Primary navigation'}).getByRole('link',{name:'Watch',exact:true}).click();await page.waitForURL(base+'/watch')}
   await page.goto(base+'/watch');await page.getByRole('button',{name:'Enter the screening'}).click();assert.ok(await page.locator('dialog[open] iframe').count(),`${name} screening opens`);await page.keyboard.press('Escape');assert.equal(await page.locator('dialog[open]').count(),0,`${name} Escape closes screening`);
   results.push({browser:name,width,height,routes:routes.length,errors});await page.close();
  }
 }catch(error){results.push({browser:name,error:String(error)});console.error(name,String(error))}finally{await browser?.close()}
}
await writeFile('docs/cross-browser-audit.json',JSON.stringify(results,null,2));
const failures=results.filter(r=>r.error||r.errors?.length);
console.log(`Cross-browser: ${results.filter(r=>r.routes).length} engine/viewport checks, ${failures.length} failures.`);
if(failures.length)process.exitCode=1;
