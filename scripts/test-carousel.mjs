import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
const base=process.env.TEST_BASE_URL||'http://localhost:3100';

const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
const page=await browser.newPage({viewport:{width:1440,height:900}});
const errors=[];page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
await page.goto(base,{waitUntil:'networkidle'});
const carousel=page.locator('.universe'),stage=page.locator('.gallery-stage');await stage.scrollIntoViewIfNeeded();
await page.waitForFunction(()=>document.querySelector('.universe')?.getAttribute('data-autoplay')==='running');
const index=()=>carousel.getAttribute('data-active-index').then(Number);

// Neither section hover nor poster hover may suppress autoplay.
await page.locator('.gallery-copy h3').hover();const beforeFreeHover=await index();await page.waitForFunction(i=>Number(document.querySelector('.universe')?.getAttribute('data-active-index'))!==i,beforeFreeHover,{timeout:1300});
await page.locator('.gallery-poster.selected').hover();const beforePosterHover=await index();await page.waitForFunction(i=>Number(document.querySelector('.universe')?.getAttribute('data-active-index'))!==i,beforePosterHover,{timeout:1300});

// The outgoing center poster must physically travel left while the next enters.
await page.getByRole('button',{name:'Pause automatic slides'}).click();const outgoing=page.locator('.gallery-poster.selected');const outgoingLabel=await outgoing.getAttribute('aria-label');const startBox=await outgoing.boundingBox();const transitionClock=performance.now();await page.getByRole('button',{name:'Next film'}).click();let movingBox,lastX=startBox?.x,stableFrames=0,measuredTransition=0;while(performance.now()-transitionClock<600){movingBox=await page.locator(`.gallery-poster[aria-label="${outgoingLabel}"]`).boundingBox();if(movingBox&&lastX!==undefined&&Math.abs(movingBox.x-lastX)<.35)stableFrames++;else stableFrames=0;if(movingBox)lastX=movingBox.x;if(stableFrames>=4&&movingBox&&startBox&&movingBox.x<startBox.x-100){measuredTransition=performance.now()-transitionClock;break}await page.waitForTimeout(8)}assert.ok(startBox&&movingBox&&movingBox.x<startBox.x-100,'outgoing poster visibly translates left');assert.ok(measuredTransition>=210&&measuredTransition<=360,`measured transform transition ${measuredTransition.toFixed(1)}ms`);await page.getByRole('button',{name:'Resume automatic slides'}).click();

// Observe every film and the wrap while sampling movement during each transition.
const seen=[];const intervals=[];let prior=await index(),lastChange=performance.now();seen.push(prior);
while(seen.length<10){
 const current=await index();
 if(current!==prior){const now=performance.now(),elapsed=now-lastChange;assert.ok(elapsed>=650&&elapsed<=1000,`autoplay cadence ${elapsed.toFixed(1)}ms`);intervals.push(elapsed);seen.push(current);lastChange=now;prior=current}
 await page.waitForTimeout(25);
}
for(let i=1;i<seen.length;i++)assert.equal(seen[i],(seen[i-1]+1)%8,`continuous order at ${i}`);
assert.ok(new Set(seen).size===8,'all eight films were shown');assert.ok(seen.some((v,i)=>i>0&&seen[i-1]===7&&v===0),'8→1 loop observed');
const rotationMs=intervals.slice(0,8).reduce((sum,value)=>sum+value,0);assert.ok(rotationMs>=5600&&rotationMs<=7200,`full rotation ${rotationMs.toFixed(1)}ms`);
assert.equal(await page.locator('.gallery-copy h3').textContent(),await page.locator('.gallery-poster.selected').getAttribute('aria-label').then(v=>v?.replace('Select ','')),'copy synchronized with center poster');

// Controls, keyboard, explicit pause, and automatic resume.
const manualStart=await index();await page.getByRole('button',{name:'Next film'}).click();assert.equal(await index(),(manualStart+1)%8,'next control');const afterControl=await index();await page.waitForFunction(i=>Number(document.querySelector('.universe')?.getAttribute('data-active-index'))!==i,afterControl,{timeout:2300});
await stage.focus();const keyboardStart=await index();await page.keyboard.press('ArrowLeft');assert.equal(await index(),(keyboardStart+7)%8,'keyboard navigation');await page.locator('body').click({position:{x:2,y:2}});
await page.getByRole('button',{name:'Pause automatic slides'}).click();const paused=await index();await page.waitForTimeout(1750);assert.equal(await index(),paused,'explicit pause persists');await page.getByRole('button',{name:'Resume automatic slides'}).click();await page.waitForFunction(i=>Number(document.querySelector('.universe')?.getAttribute('data-active-index'))!==i,paused,{timeout:2100});
assert.deepEqual(errors,[],'no browser console errors');await page.close();

const reduced=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});await reduced.goto(base,{waitUntil:'networkidle'});const reducedStage=reduced.locator('.gallery-stage');await reducedStage.scrollIntoViewIfNeeded();assert.equal(await reduced.locator('.universe').getAttribute('data-autoplay'),'paused','reduced motion disables autoplay');const reducedStart=Number(await reduced.locator('.universe').getAttribute('data-active-index'));await reduced.getByRole('button',{name:'Next film'}).click();assert.equal(Number(await reduced.locator('.universe').getAttribute('data-active-index')),(reducedStart+1)%8,'reduced motion keeps manual controls');const swipeStart=Number(await reduced.locator('.universe').getAttribute('data-active-index'));await reducedStage.dispatchEvent('touchstart',{touches:[{identifier:0,clientX:300,clientY:200}]});await reducedStage.dispatchEvent('touchend',{changedTouches:[{identifier:0,clientX:180,clientY:205}]});assert.equal(Number(await reduced.locator('.universe').getAttribute('data-active-index')),(swipeStart+1)%8,'mobile swipe advances');await reduced.close();
await browser.close();const average=intervals.reduce((sum,value)=>sum+value,0)/intervals.length;console.log(`Carousel checks passed. Sequence: ${seen.join(' → ')}. Mean cadence: ${average.toFixed(1)}ms. Eight-slide rotation: ${rotationMs.toFixed(1)}ms. Measured transform settle: ${measuredTransition.toFixed(1)}ms.`);
