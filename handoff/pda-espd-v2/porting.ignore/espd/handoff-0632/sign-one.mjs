// 主管人工读完两轮审结后才调用；只写隔离区候选队列，不运行正式检查或 Git 写操作。
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
const base='porting.ignore/espd', [id,n,h,first,second,title,description]=process.argv.slice(2);
if(!/^[a-z0-9-]+$/.test(id)||!/^\d\d$/.test(n)||!/^\w{8,64}$/.test(h)||!/^task-\d+(-r\d+)?$/.test(first)||!/^task-\d+-r\d+$/.test(second)||!title||!description)throw Error('参数为 ID、轮次、哈希前缀、初审ID、差异审ID、机制、索引说明');
const file=`${base}/full/${id}/round-${n}/${id}.md`, sha=createHash('sha256').update(fs.readFileSync(file)).digest('hex');if(!sha.startsWith(h.toLowerCase()))throw Error('版本不符');
const ledger=`${base}/handoff-0632/signed.tsv`, queue=`approved-${id}-r${n}`;
if(fs.readFileSync(ledger,'utf8').split('\n').some(s=>s.split('\t')[0]===id))throw Error('已经签核');
// 07:10 后仅走既有证据收件，不启动任何新检查。此时如没有截止前对应的相邻稿证据，保留审者结论待主管下次核验。
if(Date.now()<Date.parse('2026-12-27T07:10:00+08:00')) execFileSync(process.execPath,[`${base}/handoff-0632/check-diffs.mjs`,id],{stdio:'inherit'});
else {
 const prior=`${base}/handoff-0709/diffs.tsv`;const records=fs.existsSync(prior)?fs.readFileSync(prior,'utf8').trimEnd().split(/\r?\n/).map(l=>l.split('\t')):[];
 const found=records.some(row=>row[0]===id&&row[3]===`round-${n}`&&row[4]===sha&&row[5]&&row[5]!=='需人工核对');
 if(!found)throw Error('仅有审结，截止前主管差异盘点未覆盖最新稿；本轮不补查');
}
execFileSync(process.execPath,[`${base}/approve.cjs`,queue,`${id}:${Number(n)}:${sha}:${title}:${description}`],{stdio:'inherit'});
fs.appendFileSync(ledger,[id,n,first,second,sha,queue].join('\t')+'\n');
