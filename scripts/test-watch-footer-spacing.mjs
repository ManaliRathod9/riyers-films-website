import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {chromium,devices} from 'playwright-core';
const base=process.env.TEST_BASE_URL||'http://localhost:3000';
const films=JSON.parse(await readFile('data/films.json','utf8'));
const routes=['/','/films','/about','/awards','/watch','/contact',...films.map(f=>`/films/${f.slug}`)];
const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try{
 const page=await browser.newPage({viewport:{width:1440,height:900}}),errors=[],gaps=[];
 page.on('pageerror',error=>errors.push(error.message));
 page.on('console',message=>{if(message.type()==='error')errors.push(message.text()+' '+message.location().url)});
 for(const width of [1440,1280,1024,768,430,390,320]){
  await page.setViewportSize({width,height:900});
  await page.goto(base+'/watch');
  await page.locator('footer').scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  const channel=page.locator('.watch-channel a');
  assert.equal(await channel.getAttribute('href'),'https://www.youtube.com/riyersfilms');
  assert.equal(await channel.locator('svg').count(),2);
  const gap=await page.evaluate(()=>Math.round(document.querySelector('.footer-kicker').getBoundingClientRect().top-document.querySelector('.watch-channel a').getBoundingClientRect().bottom));
  gaps.push([width,gap]);
  assert.ok(width<=700?gap>=24&&gap<=32:gap>=40&&gap<=60,`${width}px Watch/footer gap: ${gap}px`);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${width}px overflow`);
  const cta=page.getByRole('link',{name:"Let's create something meaningful."});
  assert.equal(await cta.getAttribute('href'),'/contact');
  assert.equal(await cta.locator('.footer-cta-button svg').count(),1);
  await page.locator('footer').scrollIntoViewIfNeeded();
  await page.waitForTimeout(150);
  assert.ok(await cta.evaluate(element=>getComputedStyle(element.parentElement).opacity==='1'),`${width}px CTA visible`);
  if(width===1440){
   const youtube='https://www.youtube.com/riyersfilms';
   await page.context().route(youtube,route=>route.fulfill({body:'YouTube destination test'}));
   const popupPromise=page.waitForEvent('popup');
   await channel.click();
   const popup=await popupPromise;
   await popup.waitForURL(youtube);
   await popup.close();
   const arrow=cta.locator('.footer-cta-button svg');
   const before=await arrow.evaluate(element=>getComputedStyle(element).transform);
   await cta.hover();await page.waitForTimeout(400);
   assert.notEqual(await arrow.evaluate(element=>getComputedStyle(element).transform),before,'CTA hover animates');
   await cta.click();await page.waitForURL(base+'/contact');
  }
 }
 for(const route of routes){
  await page.goto(base+route);
  const cta=page.getByRole('link',{name:"Let's create something meaningful."});
  if(route!=='/contact')assert.ok(await cta.evaluate(element=>getComputedStyle(element.parentElement).opacity==='1'),`${route} CTA never hidden`);
 }
 for(const failure of ['no-js','no-observer','stalled-observer','reduced-motion']){
  const context=await browser.newContext({javaScriptEnabled:failure!=='no-js',reducedMotion:failure==='reduced-motion'?'reduce':'no-preference'});
  if(failure==='no-observer')await context.addInitScript(()=>{delete window.IntersectionObserver});
  if(failure==='stalled-observer')await context.addInitScript(()=>{window.IntersectionObserver=class{observe(){} unobserve(){} disconnect(){} takeRecords(){return []}}});
  const fallback=await context.newPage(),fallbackErrors=[];
  fallback.on('pageerror',error=>fallbackErrors.push(error.message));
  await fallback.goto(base+'/watch');
  const cta=fallback.locator('.footer-cta-link');
  await cta.evaluate(element=>element.scrollIntoView({behavior:'instant'}),undefined,{timeout:5000});
  assert.ok(await cta.evaluate(element=>{for(let node=element;node;node=node.parentElement){const style=getComputedStyle(node);if(style.opacity==='0'||style.visibility==='hidden'||style.display==='none')return false}return true}),failure+' CTA visible');
  assert.deepEqual(fallbackErrors,[],failure+' page errors');
  await context.close();
 }
 assert.deepEqual(errors,[]);
 for(const [name,device] of [['iOS',devices['iPhone 13']],['Android',devices['Pixel 7']]]){
  const context=await browser.newContext({...device}),mobile=await context.newPage();
  await mobile.goto(base+'/watch');
  assert.ok(await mobile.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${name} no overflow`);
  assert.ok(await mobile.getByRole('link',{name:"Let's create something meaningful."}).count(),`${name} footer CTA`);
  await context.close();
 }
 console.log('Measured gaps (viewport → gap):',gaps);
 console.log('Watch/footer passes: gap 40–60px desktop/tablet and 24–32px mobile, YouTube URL/icon, CTA visibility/link/hover, 14 routes, iOS/Android layouts, no console errors.');
}finally{await browser.close()}
