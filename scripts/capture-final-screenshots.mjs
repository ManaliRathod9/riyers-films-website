import {mkdir} from 'node:fs/promises';
import {chromium} from 'playwright-core';
const base=process.env.TEST_BASE_URL||'http://localhost:3100';
const routes=['/','/films','/about','/awards','/watch','/contact','/films/after-the-sunset','/missing-production'];
const sizes=[['desktop',1440,900],['tablet',820,1180],['mobile',390,844]];
await mkdir('docs/final-screenshots',{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try{for(const [label,width,height] of sizes){const page=await browser.newPage({viewport:{width,height}});for(const route of routes){await page.goto(base+route,{waitUntil:'domcontentloaded'});await page.evaluate(async()=>{await document.fonts.ready});const fullHeight=await page.evaluate(()=>document.documentElement.scrollHeight);for(let y=0;y<fullHeight;y+=Math.max(500,height*.8)){await page.evaluate(top=>scrollTo({top,behavior:'instant'}),y);await page.waitForTimeout(85)}await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await page.waitForTimeout(1700);const name=route==='/'?'home':route.slice(1).replaceAll('/','-');await page.screenshot({path:`docs/final-screenshots/${name}-${label}.jpg`,type:'jpeg',quality:75,fullPage:true});}await page.close()}}finally{await browser.close()}
console.log(`Captured ${routes.length*sizes.length} full-page production screenshots.`);
