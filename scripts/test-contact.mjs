import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {readFile} from 'node:fs/promises';
const base=process.env.TEST_BASE_URL||'http://localhost:3100';
const {socials}=JSON.parse(await readFile('data/site.json','utf8'));
const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try {
const page=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[];
page.on('pageerror',e=>errors.push(e.message));
await page.goto((base+'/contact'));
const headlineSamples=await page.locator('h1 em').evaluate(element=>{
 const animation=element.getAnimations().find(item=>item.animationName.includes('deskTitle'));
 if(!animation)throw new Error('Expected the headline entrance animation');
 const previousTime=animation.currentTime;
 const {delay,duration}=animation.effect.getTiming();
 animation.currentTime=delay+20;
 const start=getComputedStyle(element).transform;
 animation.currentTime=delay+Number(duration);
 const end=getComputedStyle(element).transform;
 animation.currentTime=previousTime;
 return [start,end];
});
assert.notEqual(...headlineSamples,'headline entrance changes over its timeline');
const hero=await page.locator('main section').first().boundingBox();assert.ok(hero.height>=600&&hero.height<=700);
assert.equal(await page.getByRole('link',{name:'Email us',exact:true}).getAttribute('href'),'mailto:satish@riyersfilms.com');
assert.equal(await page.getByRole('link',{name:'WhatsApp',exact:true}).getAttribute('href'),'https://wa.me/917208102083');
for(const social of socials)assert.ok(await page.locator(`main a[href="${social.url}"]`).count());
assert.equal(await page.locator('.footer-cta-title').count(),0);
assert.equal(await page.getByText('Every great film begins with a conversation.',{exact:true}).count(),1);
const sample=()=>page.locator('[data-contact-zoom], [class*="ambient"]').evaluateAll(es=>es.map(e=>[getComputedStyle(e).transform,getComputedStyle(e).opacity]));
const before=await sample();await page.waitForTimeout(700);const after=await sample();before.forEach((v,i)=>assert.notDeepEqual(v,after[i]));
await page.mouse.move(1200,320);await page.waitForTimeout(1100);assert.notEqual(await page.locator('[data-contact-parallax]').evaluate(e=>getComputedStyle(e).transform),'matrix(1, 0, 0, 1, 0, 0)');
assert.equal(await page.getByRole('button',{name:/pause motion|resume motion/i}).count(),0);
await page.getByLabel('What would you like to discuss?').selectOption('Distribution inquiry');
const draft=await page.getByRole('link',{name:'Start an email inquiry'}).getAttribute('href');assert.match(decodeURIComponent(draft),/subject=Distribution inquiry  -  Riyers Films/);assert.match(decodeURIComponent(draft),/Project \/ idea:/);
await page.locator('#inquiry-type').focus();await page.keyboard.press('Tab');assert.notEqual(await page.getByRole('link',{name:'Start an email inquiry'}).evaluate(e=>getComputedStyle(e).outlineStyle),'none');
await page.keyboard.press('Shift+Tab');assert.equal(await page.locator('#inquiry-type').evaluate(e=>e===document.activeElement),true);
await page.waitForTimeout(1000);assert.equal(await page.locator('[data-contact-reveal]').getAttribute('data-visible'),'true');
assert.ok(await page.locator('img').evaluateAll(es=>es.every(e=>e.complete&&e.naturalWidth>0)));
await page.evaluate(()=>{document.activeElement.blur();window.scrollTo({top:0,behavior:'instant'})});await page.waitForTimeout(200);await page.screenshot({path:'docs/contact-desktop.png'});
for(const width of [768,390,320]){await page.setViewportSize({width,height:900});await page.reload();await page.waitForTimeout(1400);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`overflow at ${width}`);assert.ok(await page.locator('h1').evaluate(e=>e.getBoundingClientRect().right<=innerWidth));if(width===390)await page.screenshot({path:'docs/contact-mobile.png'});}
await page.emulateMedia({reducedMotion:'reduce'});await page.reload();await page.waitForTimeout(200);assert.equal(await page.locator('[data-contact-paused]').getAttribute('data-contact-paused'),'true');assert.equal(await page.locator('main').evaluate(e=>e.getAnimations({subtree:true}).filter(a=>a.playState==='running').length),0);
assert.deepEqual(errors,[],'Contact has no browser errors');await page.emulateMedia({reducedMotion:'no-preference'});await page.goto((base+'/films'));assert.equal(await page.locator('.footer-cta-title').count(),1,'other footer unchanged');
assert.deepEqual(errors,[]);
console.log('Contact checks pass: animation changes, automatic motion, parallax, email outline, exact links, keyboard focus, responsive layouts, reduced motion, footer isolation, images and console.');
} finally {await browser.close();}
