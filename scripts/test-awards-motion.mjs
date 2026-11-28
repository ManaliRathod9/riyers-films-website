import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';

const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try{
 const context=await browser.newContext({viewport:{width:1440,height:900}});
 const page=await context.newPage();
 const errors=[];
 page.on('pageerror',error=>errors.push(error.message));
 page.on('console',message=>{if(message.type()==='error')errors.push(message.text())});
 await page.goto('http://localhost:3000/awards');
 await page.locator('h1#awards-title').waitFor();
 assert.equal(await page.getByRole('button',{name:'Pause motion'}).count(),0);
 assert.equal(await page.getByText('Independent stories. Extraordinary moments.').count(),1);
 assert.equal(await page.locator('[data-award-zoom] img').getAttribute('src')?.then(value=>value.includes('awards-hero.webp')),true);
 const zoom=()=>page.locator('[data-award-zoom]').evaluate(element=>getComputedStyle(element).transform);
 let before=await zoom();
 await page.waitForTimeout(750);
 assert.notEqual(await zoom(),before,'trophy zoom starts automatically');
 await page.mouse.move(1100,390);
 before=await zoom();
 await page.waitForTimeout(750);
 assert.notEqual(await zoom(),before,'trophy zoom continues with a stationary pointer');
 await page.locator('[data-award-parallax]').hover({force:true});
 before=await zoom();
 await page.waitForTimeout(750);
 assert.notEqual(await zoom(),before,'hover does not pause the trophy zoom');
 for(const width of [1024,768,390,320]){
  await page.setViewportSize({width,height:850});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`no overflow at ${width}px`);
  assert.equal(await page.getByRole('button',{name:'Pause motion'}).count(),0);
 }
 await page.getByRole('button',{name:'Reduce motion (disable decorative animation)'}).click();
 await page.locator('[data-paused="true"]').waitFor();
 await page.getByRole('button',{name:'Enable motion (resume decorative animation)'}).click();
 await page.locator('h1').scrollIntoViewIfNeeded();
 await page.locator('[data-paused="false"]').waitFor();
 await page.evaluate(()=>{Object.defineProperty(document,'visibilityState',{configurable:true,value:'hidden'});document.dispatchEvent(new Event('visibilitychange'))});
 await page.locator('[data-paused="true"]').waitFor();
 await page.evaluate(()=>{Object.defineProperty(document,'visibilityState',{configurable:true,value:'visible'});document.dispatchEvent(new Event('visibilitychange'))});
 await page.locator('[data-paused="false"]').waitFor();
 assert.deepEqual(errors,[]);
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.reload();
 await page.locator('[data-paused="true"]').waitFor();
 console.log('Awards motion passes: control removed; automatic zoom continues while stationary and hovering; responsive widths; shared preference; reduced motion; no standard-mode console errors.');
}finally{await browser.close()}
