import {readFile,writeFile} from 'node:fs/promises';
import {chromium} from 'playwright-core';
const axe=await readFile('node_modules/axe-core/axe.min.js','utf8');
const films=JSON.parse(await readFile('data/films.json','utf8'));
const routes=['/','/films','/about','/awards','/watch','/contact','/archive',...films.map(f=>`/films/${f.slug}`)];
const base=process.env.TEST_BASE_URL||'http://localhost:3100';
const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
const results=[];
try{for(const width of [1440,390]){const page=await browser.newPage({viewport:{width,height:900}});for(const route of routes){await page.goto(base+route);await page.addScriptTag({content:axe});const report=await page.evaluate(()=>window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}}));const violations=report.violations.map(v=>({id:v.id,impact:v.impact,description:v.help,nodes:v.nodes.map(n=>n.target)}));results.push({width,route,violations});if(violations.length)console.log(width,route,JSON.stringify(violations));}await page.close()}}finally{await browser.close()}
await writeFile('docs/accessibility-audit.json',JSON.stringify(results,null,2));
console.log(`Axe: ${results.length} route/viewport checks; ${results.filter(r=>r.violations.length).length} with violations.`);
