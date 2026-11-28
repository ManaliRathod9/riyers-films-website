import assert from 'node:assert/strict';
import {chromium,devices} from 'playwright-core';
import {readFile} from 'node:fs/promises';

const base=process.env.TEST_BASE_URL||'http://localhost:3000';
const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
const films=JSON.parse(await readFile('data/films.json','utf8'));
const routes=['/','/films','/about','/awards','/watch','/contact','/archive',...films.map(f=>`/films/${f.slug}`)];
const heroes=[
 {route:'/',selector:'.hero-parallax',pause:'.cinematic-hero[data-motion="paused"]',resume:'.cinematic-hero[data-motion="running"]'},
 {route:'/about',selector:'.about-hero-image img',pause:'.about-hero[data-motion-paused="true"]',resume:'.about-hero[data-motion-paused="false"]'},
 {route:'/awards',selector:'[data-award-zoom]',pause:'[data-paused="true"]',resume:'[data-paused="false"]'},
 {route:'/watch',selector:'[data-watch-zoom]',pause:'[data-watch-paused="true"]',resume:'[data-watch-paused="false"]'},
 {route:'/contact',selector:'[data-contact-zoom]',pause:'[data-contact-paused="true"]',resume:'[data-contact-paused="false"]'},
];
try{
 const context=await browser.newContext({viewport:{width:1440,height:900}});
 const page=await context.newPage(),errors=[];
 page.on('pageerror',error=>errors.push(error.message));
 page.on('console',message=>{if(message.type()==='error')errors.push(message.text())});
 for(const route of routes){
  await page.goto(base+route);
  assert.equal(await page.getByRole('button',{name:/pause motion|play motion|resume motion|pause archive background/i}).count(),0,route);
  assert.ok(await page.getByRole('button',{name:/reduce motion|enable motion/i}).count()===1,`global footer preference ${route}`);
 }
 for(const {route,selector,pause,resume} of heroes){
  await page.goto(base+route);
  await page.locator(resume).waitFor();
  const sample=()=>page.locator(selector).evaluate(element=>getComputedStyle(element).transform);
  let before=await sample();
  await page.waitForTimeout(650);
  assert.notEqual(await sample(),before,`${route} moves automatically`);
  await page.locator(selector).hover({force:true});
  before=await sample();
  await page.waitForTimeout(650);
  assert.notEqual(await sample(),before,`${route} continues while hovered`);
  await page.locator('footer').scrollIntoViewIfNeeded();
  await page.locator(pause).waitFor();
  await page.locator('h1').scrollIntoViewIfNeeded();
  await page.locator(resume).waitFor();
 }
 await page.goto(base+'/films');
 await page.locator('.films-hero[data-autoplay="running"]').waitFor();
 const scene=await page.locator('.films-hero').getAttribute('data-scene');
 await page.waitForTimeout(4300);
 assert.notEqual(await page.locator('.films-hero').getAttribute('data-scene'),scene,'Films background rotates automatically');
 await page.locator('footer').scrollIntoViewIfNeeded();
 await page.locator('.films-hero[data-autoplay="paused"]').waitFor();
 await page.goto(base+'/contact');
 await page.evaluate(()=>{Object.defineProperty(document,'visibilityState',{configurable:true,value:'hidden'});document.dispatchEvent(new Event('visibilitychange'))});
 await page.locator('[data-contact-paused="true"]').waitFor();
 await page.evaluate(()=>{Object.defineProperty(document,'visibilityState',{configurable:true,value:'visible'});document.dispatchEvent(new Event('visibilitychange'))});
 await page.locator('[data-contact-paused="false"]').waitFor();
 await page.getByRole('button',{name:'Reduce motion (disable decorative animation)'}).click();
 await page.locator('[data-contact-paused="true"]').waitFor();
 await page.goto(base+'/awards');
 await page.locator('[data-paused="true"]').waitFor();
 await page.getByRole('button',{name:'Enable motion (resume decorative animation)'}).click();
 await page.locator('h1').scrollIntoViewIfNeeded();
 await page.locator('[data-paused="false"]').waitFor();
 await page.goto(base+'/watch');
 await page.getByRole('button',{name:'Enter the screening'}).click();
 assert.ok(await page.locator('dialog[open] iframe').count()>0,'video player opens');
 await page.keyboard.press('Escape');
 assert.equal(await page.locator('dialog[open]').count(),0,'video player closes with Escape');
 await page.goto(base+'/contact');
 assert.equal(await page.getByRole('link',{name:/email us/i}).getAttribute('href'),'mailto:satish@riyersfilms.com');
 assert.equal(await page.getByRole('link',{name:/whatsapp/i}).getAttribute('href'),'https://wa.me/917208102083');
 assert.deepEqual(errors,[]);
 await context.close();
 for(const [name,device] of [['iOS',devices['iPhone 13']],['Android',devices['Pixel 7']]]){
  const mobile=await browser.newContext({...device});
  const view=await mobile.newPage();
  for(const route of routes){
   await view.goto(base+route);
   assert.ok(await view.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${name} ${route} overflow`);
   assert.equal(await view.getByRole('button',{name:/pause motion|play motion|resume motion|pause archive background/i}).count(),0,`${name} ${route}`);
  }
  await mobile.close();
 }
 console.log(`Global hero motion passes: ${routes.length} routes, 5 moving heroes, Films rotation, hover/offscreen/tab visibility, global preference, Watch modal, Contact links, iOS and Android layouts, no console errors.`);
}finally{await browser.close()}
