import {spawnSync} from 'node:child_process';
const result=spawnSync('python3',['scripts/audit-source.py'],{stdio:'inherit'});
process.exit(result.status??1);
