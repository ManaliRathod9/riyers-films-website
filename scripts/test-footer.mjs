import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
const base=process.env.TEST_BASE_URL||'http://localhost:3100';

const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
const sizes=[['desktop',1440,900,4],['tablet',768,1024,2],['mobile',390,844,1]];
const expectedSocials=['https://www.instagram.com/riyersfilms','https://www.youtube.com/riyersfilms','https://www.facebook.com/riyersfilms','https://www.imdb.com/name/nm6645181/?ref_=ext_shr_lnk'];
for(const [name,width,height,columns] of sizes){
 const page=await browser.newPage({viewport:{width,height}});const errors=[];page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await page.goto(base,{waitUntil:'networkidle'});const footer=page.locator('footer');await footer.scrollIntoViewIfNeeded();await page.waitForTimeout(900);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,`${name}: horizontal overflow`);
 const grid=await page.locator('.footer-grid').evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length);assert.equal(grid,columns,`${name}: footer column count`);
 assert.deepEqual(await page.locator('.footer-socials a').evaluateAll(a=>a.map(x=>x.href)),expectedSocials,`${name}: social destinations`);
 assert.equal(await page.locator('.footer-socials svg').count(),8,`${name}: platform and external icons`);
 assert.equal(await page.locator('.footer-contact a').evaluateAll(a=>a.map(x=>x.getAttribute('href')).join('|')),'mailto:satish@riyersfilms.com|tel:+917208102083');
 assert.equal(await page.locator('.footer-cta-link').getAttribute('href'),'/contact');assert.equal(await page.getByRole('link',{name:/back to top/i}).getAttribute('href'),'#top');
 assert.equal(await footer.getByText('Studio archive',{exact:true}).count(),0,`${name}: Studio Archive removed`);
 assert.equal(await footer.getByRole('button',{name:/motion/i}).count(),0,`${name}: manual motion toggle removed`);
 for(const link of await footer.locator('a').all()){await link.focus();assert.equal(await link.evaluate(e=>e===document.activeElement),true,`${name}: footer link focus`)}
 await page.getByRole('link',{name:/back to top/i}).click();await page.waitForFunction(()=>scrollY<30,null,{timeout:4000});assert.ok(await page.evaluate(()=>scrollY)<30,`${name}: back to top`);
 assert.deepEqual(errors,[],`${name}: console errors`);await page.close();
}
await browser.close();console.log('Footer browser checks passed: desktop, tablet, mobile; destinations, icons, contact links, focus, overflow, and back-to-top.');
