import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';

const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try{
 const context=await browser.newContext({viewport:{width:1440,height:900}});
 const page=await context.newPage();
 const errors=[];
 page.on('pageerror',error=>errors.push(error.message));
 page.on('console',message=>{if(message.type()==='error')errors.push(message.text())});
 await page.goto('http://localhost:3000/contact');
 await page.locator('#contact-title').waitFor();
 assert.equal(await page.getByRole('button',{name:/pause motion|resume motion/i}).count(),0);
 assert.equal(await page.locator('[data-contact-zoom] img').count(),1);
 assert.equal(await page.getByRole('link',{name:/email us/i}).getAttribute('href'),'mailto:satish@riyersfilms.com');
 assert.equal(await page.getByRole('link',{name:/whatsapp/i}).getAttribute('href'),'https://wa.me/917208102083');
 assert.ok(await page.getByRole('button',{name:'Back',exact:true}).count()>0);
 const zoom=()=>page.locator('[data-contact-zoom]').evaluate(element=>getComputedStyle(element).transform);
 let before=await zoom();
 await page.waitForTimeout(750);
 assert.notEqual(await zoom(),before,'zoom runs automatically');
 await page.mouse.move(1100,400);
 before=await zoom();
 await page.waitForTimeout(750);
 assert.notEqual(await zoom(),before,'zoom continues when pointer is stationary');
 await page.locator('[data-contact-parallax]').hover({force:true});
 before=await zoom();
 await page.waitForTimeout(750);
 assert.notEqual(await zoom(),before,'hover does not pause motion');
 for(const width of [1024,768,430,390,320]){
  await page.setViewportSize({width,height:850});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`no overflow at ${width}px`);
  assert.equal(await page.getByRole('button',{name:/pause motion|resume motion/i}).count(),0);
 }
 await page.getByRole('button',{name:'Reduce motion (disable decorative animation)'}).click();
 await page.locator('[data-contact-paused="true"]').waitFor();
 await page.getByRole('button',{name:'Enable motion (resume decorative animation)'}).click();
 await page.locator('h1').scrollIntoViewIfNeeded();
 await page.locator('[data-contact-paused="false"]').waitFor();
 await page.evaluate(()=>{Object.defineProperty(document,'visibilityState',{configurable:true,value:'hidden'});document.dispatchEvent(new Event('visibilitychange'))});
 await page.locator('[data-contact-paused="true"]').waitFor();
 await page.evaluate(()=>{Object.defineProperty(document,'visibilityState',{configurable:true,value:'visible'});document.dispatchEvent(new Event('visibilitychange'))});
 await page.locator('[data-contact-paused="false"]').waitFor();
 for(const route of ['/','/films','/about','/awards','/watch']){
  await page.goto(`http://localhost:3000${route}`);
  assert.equal(await page.getByRole('button',{name:/pause motion|resume motion|pause archive background/i}).count(),0,`no decorative hero control on ${route}`);
  if(route==='/')assert.ok(await page.locator('.gallery-controls button').count()>0,'film carousel controls retained');
 }
 assert.ok(await page.getByRole('button',{name:'Enter the screening'}).count()>0,'screening control retained');
 await page.getByRole('button',{name:'Enter the screening'}).click();
 assert.ok(await page.getByRole('button',{name:'Close screening'}).count()>0,'video close control retained');
 await page.getByRole('button',{name:'Close screening'}).click();
 await page.goto('http://localhost:3000/contact');
 await page.getByRole('button',{name:'Back',exact:true}).click();
 await page.waitForURL('http://localhost:3000/');
 assert.deepEqual(errors,[]);
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('http://localhost:3000/contact');
 await page.locator('[data-contact-paused="true"]').waitFor();
 console.log('Contact and six main pages pass: controls removed, motion automatic, links intact, responsive widths, visibility and preference pauses, reduced motion, no standard-mode console errors.');
}finally{await browser.close()}
