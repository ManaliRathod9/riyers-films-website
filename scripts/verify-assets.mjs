import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
const manifest=JSON.parse(readFileSync('docs/asset-manifest.json','utf8'));
let failed=0;
for(const a of manifest){if(a.status!=='200'){console.log(`SOURCE UNAVAILABLE: ${a.url}`);continue}if(!existsSync(a.local)){console.error(`MISSING: ${a.local}`);failed++;continue}const hash=createHash('sha256').update(readFileSync(a.local)).digest('hex');if(hash!==a.sha256){console.error(`ALTERED: ${a.local}`);failed++}}
console.log(`${manifest.length} source media references checked; ${failed} local integrity failures.`);process.exitCode=failed?1:0;
