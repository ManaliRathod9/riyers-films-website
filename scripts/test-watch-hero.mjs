import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {chromium} from 'playwright-core';
const base=process.env.TEST_BASE_URL||'http://localhost:3100';
assert.deepEqual(await readFile('/Users/manali/Downloads/Watch.webp'),await readFile('public/assets/images/watch-theatre.webp'),'supplied image preserved byte-for-byte');
const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try{
const page=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto((base+'/watch'));await page.waitForTimeout(1500);
const image=page.locator('img[src="/assets/images/watch-theatre.webp"]');assert.ok(await image.evaluate(e=>e.complete&&e.naturalWidth===1200&&e.naturalHeight===630));
const r=await image.boundingBox();assert.ok(Math.abs(r.width/r.height-1200/630)<.01);
const selectors=['[data-watch-zoom]','[class*="projector"]','[class*="screenLight"]','[class*="playCircle"]'];
const sample=()=>Promise.all(selectors.map(s=>page.locator(s).evaluate(e=>{const c=getComputedStyle(e);return [c.transform,c.opacity,c.boxShadow]})));
const a=await sample();await page.waitForTimeout(800);const b=await sample();a.forEach((v,i)=>assert.notDeepEqual(v,b[i],selectors[i]+' moves'));
await page.mouse.move(1200,360);await page.waitForTimeout(900);assert.notEqual(await page.locator('[data-watch-parallax]').evaluate(e=>getComputedStyle(e).transform),'matrix(1, 0, 0, 1, 0, 0)');
assert.equal(await page.getByRole('button',{name:/pause motion|resume motion/i}).count(),0);await page.screenshot({path:'docs/watch-desktop.png'});
for(const name of ['Watch Diplopiia teaser','Enter the screening']){
const button=page.getByRole('button',{name,exact:true});await button.click();assert.equal(await page.locator('#watch-screening').evaluate(e=>e.open),true);
assert.match(await page.locator('#watch-screening iframe').getAttribute('src'),/youtube.com\/embed\/dqrfEEFyruw\?autoplay=1/);
assert.equal(await page.getByRole('link',{name:'Watch on YouTube'}).getAttribute('href'),'https://youtu.be/dqrfEEFyruw');
await page.getByRole('button',{name:'Enter fullscreen',exact:true}).click();await page.waitForFunction(()=>document.fullscreenElement?.id==='watch-screen');
await page.getByRole('button',{name:'Exit fullscreen',exact:true}).click();await page.waitForFunction(()=>!document.fullscreenElement);
if(name==='Enter the screening'){await page.waitForTimeout(5000);const media=page.frameLocator('#watch-screening iframe').locator('video').first();if(await media.evaluate(e=>e.paused)){const controls=page.frameLocator('#watch-screening iframe');console.log('YouTube controls:',await controls.locator('button').evaluateAll(es=>es.map(e=>e.getAttribute('aria-label')).filter(Boolean)));await controls.getByRole('button',{name:/^Play(?:\s|$)/}).first().click();}const t=await media.evaluate(e=>e.currentTime);let advanced=false;for(let i=0;i<15;i++){await page.waitForTimeout(1000);if(await media.evaluate(e=>e.currentTime)>t){advanced=true;break}}console.log('YouTube player:',await media.evaluate(e=>({paused:e.paused,time:e.currentTime,ready:e.readyState,error:e.error?.message})));assert.ok(advanced,'YouTube playback time advances after buffering / play gesture');await page.screenshot({path:'docs/watch-player.png'});await page.getByRole('button',{name:'Close screening'}).click()}else await page.keyboard.press('Escape');
await page.waitForTimeout(100);assert.equal(await page.locator('#watch-screening iframe').count(),0,'player unloaded on close');assert.equal(await button.evaluate(e=>e===document.activeElement),true,'focus restored');
}
for(const width of [768,390,320]){await page.setViewportSize({width,height:900});await page.reload();await page.waitForTimeout(1500);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`no overflow ${width}`);assert.ok(await page.locator('h1').evaluate(e=>e.getBoundingClientRect().right<=innerWidth));if(width===390)await page.screenshot({path:'docs/watch-mobile.png'});}
await page.emulateMedia({reducedMotion:'reduce'});await page.reload();await page.waitForTimeout(300);assert.equal(await page.locator('[data-watch-paused]').getAttribute('data-watch-paused'),'true');assert.equal(await page.locator('[data-watch-paused]').evaluate(e=>e.getAnimations({subtree:true}).filter(a=>a.playState==='running').length),0);
assert.deepEqual(errors,[]);console.log('Watch hero passes: exact image, aspect ratio, actual animation changes, automatic motion, parallax, shared original destination, modal open/close, fullscreen, Escape, focus restoration, iframe unload, responsive sizes, reduced motion, no JS errors.');
}finally{await browser.close()}
