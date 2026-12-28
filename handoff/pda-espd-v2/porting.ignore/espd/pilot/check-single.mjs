// 在独立目录中只纳入一份待审稿，另查其他稿件是否替本稿补足主文件覆盖。不能代替正式检查。
import { runQuery } from '../../../scripts/lib/refs/query-cli.ts';
import { mkdirSync, symlinkSync, copyFileSync, constants, readFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { createHash } from 'node:crypto';
const [unit, snapshot] = process.argv.slice(2);
const path = { map:'levels/Level', turns:'actors/Actor', hunger:'actors/buffs/Hunger', 'pet-experience':'actors/mobs/pets/PET' }[unit];
if (!path) throw Error('unknown unit');
const hash = createHash('sha256').update(readFileSync(snapshot)).digest('hex');
const root = resolve('porting.ignore/espd/pilot/single',unit,hash);
mkdirSync(join(root,'docs/research/espd'),{recursive:true});
mkdirSync(join(root,'docs/porting/espd'),{recursive:true});
mkdirSync(join(root,'pd.ignore'));
symlinkSync(resolve('pd.ignore/espd'),join(root,'pd.ignore/espd'),'junction');
for(const f of ['upstream.lock.json','docs/porting/espd/exclude.json']) copyFileSync(f,join(root,f),constants.COPYFILE_EXCL);
copyFileSync(snapshot,join(root,'docs/research/espd',unit+'.md'),constants.COPYFILE_EXCL);
console.log(unit,hash);
process.exitCode = await runQuery(root,'coverage',['--variant','espd','--scope','app/src/main/java/com/github/epd/sprout/'+path+'.java']);
