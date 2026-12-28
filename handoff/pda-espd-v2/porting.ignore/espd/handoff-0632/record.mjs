// 汇总既有日志，不启动任何引用检查、索引、审核或测试。输出目录必须是新目录。
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
const root=process.cwd(), base='porting.ignore/espd', pinned='a370e2d785e630e8eeab4d96a7c5199d70431b6b';
if(!/^[0-9]{4}(-[a-z0-9]+)?$/.test(process.argv[2]||'')) throw Error('需要新目录后缀，例如 0650');
const dest=`${base}/handoff-${process.argv[2]}`, full=`${base}/full`, read=p=>fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'');
const sums=b=>createHash('sha256').update(fs.readFileSync(b)).digest('hex');
const rows=read(`${full}/assignments.tsv`).trimEnd().split(/\r?\n/).map(x=>x.split('\t'));
const seen=new Set(); let expected=0; const issues=[],out=[];
const audit=/review|audit|verdict|interim|partial|progress|feedback|审稿|初审|复审|意见|审结/i;
for(const [id,writer,assignment,version,dir,fileCount,memberCount] of rows){
 const folder=`${full}/${id}`,list=`${folder}/targets.txt`, targets=read(list).trim().split(/\r?\n/);
 if(targets.length!==+fileCount||targets.some(t=>!t.endsWith('.java')||seen.has(t))) issues.push(`${id}: 目标数量或唯一性不符`);
 targets.forEach(t=>seen.add(t)); expected+=Number(memberCount);
 if(dir==='pilot')continue;
 const status=read(`${folder}/STATUS.md`), rounds=fs.readdirSync(folder).filter(s=>/^round-\d+$/.test(s)).sort();
 const snapshots=rounds.filter(r=>fs.existsSync(`${folder}/${r}/${id}.md`)),round=snapshots.at(-1),snap=round&&`${round}/${id}.md`;
 const proof=rounds.flatMap(r=>fs.readdirSync(`${folder}/${r}`).filter(f=>audit.test(f)&&f!==`${id}.md`).map(f=>`${r}/${f}`));
 const logs=round?fs.readdirSync(`${folder}/${round}`).filter(n=>/check|coverage|refs|自检|检查/i.test(n)):[];
 let checked='',nrefs='',hash=snap?sums(`${folder}/${snap}`):'';
 for(const name of logs){
  const text=read(`${folder}/${round}/${name}`).replaceAll('\\','/');
  const lines=[...text.matchAll(/^PASS (\S+\.java) show=(\d+) coverage=(\d+) 一致=true 已指到=(\d+) 排除=0 未引用文件=0 未指到=0\s*$/gm)];
  const refs=text.match(/共\s*(\d+)\s*条引用[^\n]+0 个错误，0 个警告/);
  if(text.includes(`espd ${pinned}`)&&text.includes(`${folder}/${snap} sha256=${hash}`)&&text.includes(`${list} sha256=${sums(list)}`)&&text.trimEnd().endsWith(`PASS check=0 targets=${fileCount}`)&&refs&&lines.length===targets.length&&lines.every((m,i)=>m[1]===targets[i]&&m[2]===m[3]&&m[3]===m[4])&&lines.reduce((n,m)=>n+Number(m[4]),0)===+memberCount){checked=`${round}/${name}`;nrefs=refs[1];break;}
 }
 if(snap&&!checked)issues.push(`${id}: ${round} 日志须人工核验`);
 const ids=[...new Set(status.match(/task-\d+(?:-r\d+)?/g)||[])].filter(x=>x!=='task-79');
 out.push([id,writer,ids.join(','),fileCount,memberCount,snap?'已有快照':fs.existsSync(`${folder}/work.md`)?'仅有工作稿':'尚无工作稿',snap||'',hash,checked,nrefs,proof.join(';'),`${folder}/STATUS.md`]);
}
if(rows.length!==119||seen.size!==1004||expected!==12850)issues.push(`范围总数异常 ${rows.length}/${seen.size}/${expected}`);
if(fs.existsSync(dest))throw Error(`不覆盖 ${dest}`); fs.mkdirSync(dest);
fs.writeFileSync(`${dest}/units.tsv`,[['单元','原写者','任务','主文件','成员','阶段（非审核结论）','最新完整稿','SHA256','匹配快照和目标/逐文件双零的日志','引用数','历轮审核/中期文件（非结论）','下一步先读'],...out].map(a=>a.join('\t')).join('\n')+'\n');
const stats={at:new Date().toISOString(),commit:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),units:rows.length,files:seen.size,members:expected,newUnits:out.length,withSnapshot:out.filter(r=>r[6]).length,verifiedCheck:out.filter(r=>r[8]).length,withOpinionFile:out.filter(r=>r[10]).length,issues};
fs.writeFileSync(`${dest}/summary.json`,JSON.stringify(stats,null,2)+'\n');console.log(stats);
