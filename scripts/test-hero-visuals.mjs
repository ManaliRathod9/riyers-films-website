import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try{
const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
for(const route of ['about','awards'])for(const width of [1440,768,390,320]){
await page.setViewportSize({width,height:900});await page.goto(`http://localhost:3100/${route}`);await page.waitForTimeout(1800);
assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${route} ${width} overflow`);
assert.ok(await page.locator('h1').evaluate(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth}),`${route} headline fits`);
assert.ok(await page.locator('main section').first().locator('img').evaluate(e=>e.complete&&e.naturalWidth>0));
if(width===1440||width===390)await page.screenshot({path:`docs/${route}-hero-${width}.png`});
if(width===1440){const target=page.locator(route==='about'?'.about-hero-image img':'[data-award-zoom]');const initial=await target.evaluate(e=>getComputedStyle(e).transform);await page.waitForTimeout(700);assert.notEqual(await target.evaluate(e=>getComputedStyle(e).transform),initial,'zoom moves');}
}
assert.deepEqual(errors,[]);console.log('About and Awards: original headings fit, images load, zoom moves, no overflow at 1440/768/390/320, no browser errors.');
}finally{await browser.close()}
