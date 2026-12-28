#!/usr/bin/env node
// 只读目录和证据，不执行检查；审核记录只列出处，不判定是否通过。
import fs from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { parseArgs } from 'node:util';

const { values: opt } = parseArgs({ options: {
  summary: {type:'boolean'}, json: {type:'boolean'}, help: {type:'boolean'},
  unit: {type:'string'}, stage: {type:'string'}, gap: {type:'string'}, task: {type:'string'},
}});
if (opt.help) {
  console.log(`node porting.ignore/espd/report/inventory.mjs [--summary] [--json]
  --unit hero,world   精确单元号，多项用英文逗号分隔
  --task task-92      STATUS 和审核记录出现的任务号（不含主管 task-79）
  --stage snapshot    按文件阶段筛选：none/status/work/snapshot
  --gap review        按缺项筛选：any/status/targets/task/snapshot/check/reviewer/review/diff/io
默认输出汇总及每单元路径。--json 查看所有轮次、人员与结论原文所在行。缺项针对最新轮次文件，人员和任务按单元汇总。仅作线索，不表示已审或通过。`);
  process.exit(0);
}
const root = join(import.meta.dirname, '../full');
const rows = fs.readFileSync(join(root,'assignments.tsv'),'utf8').trim().split(/\r?\n/)
  .map(line => line.split('\t')).filter(row => row[4] !== 'pilot');
if (rows.length !== 115 || new Set(rows.map(r => r[0])).size !== 115 ||
    rows.some(([id,,,,dir]) => !/^[a-z0-9-]+$/.test(id) || dir !== `full/${id}`))
  throw Error('派单表不符合 115 个唯一新增单元的约定，请复核输入');
const unique = list => [...new Set(list)];
const hash = data => createHash('sha256').update(data).digest('hex');
const reviewName = /review|audit|verdict|feedback|审稿|初审|复审|审核|审查|结论/i;
const checkName = /check|coverage|refs|自检|检查/i;
function inspect([id,writer,assignment,version,dir,count,members]) {
  const base = `porting.ignore/espd/${dir}`;
  const path = name => join(root,id,name);
  const errors = [], files = [], evidence = [];
  function attempt(name,fn,fallback) {
    try { return fn(); } catch (e) { errors.push(`${name}: ${e.message}`); return fallback; }
  }
  function list(prefix='') {
    for (const entry of fs.readdirSync(path(prefix), {withFileTypes:true})) {
      const name = prefix + entry.name;
      if (entry.isDirectory() && !prefix && /^round-\d+$/.test(name)) {
        attempt(name,()=>list(name+'/'));
      } else if (entry.isFile() && fs.statSync(path(name)).size) files.push(name);
    }
  }
  attempt(id,()=>{ if (!fs.lstatSync(path('')).isDirectory()) throw Error('非单元目录'); list(); });
  files.sort();
  const read = name => attempt(name,()=>fs.readFileSync(path(name)),Buffer.alloc(0));
  const text = name => {
    const data = read(name);
    return data.toString(data[0] === 255 && data[1] === 254 ? 'utf16le' : 'utf8');
  };
  const reviews = files.filter(f=>reviewName.test(f) && !f.endsWith(`/${id}.md`));
  const status = files.includes('STATUS.md');
  for (const file of [...(status ? ['STATUS.md'] : []), ...reviews]) {
    text(file).split(/\r?\n/).forEach((line,i)=>{
      if (/task-\d+|espd-v2\/|审|结论|退修|必改|通过|驳回|待改|批准|approve|reject|verdict/i.test(line))
        evidence.push({file,line:i+1,text:line});
    });
  }
  const notes = evidence.map(e=>e.text).join('\n');
  const tasks = unique(notes.match(/task-\d+\b/g) ?? []).filter(t=>t!=='task-79');
  const reviewers = unique(notes.match(/espd-v2\/[a-z0-9_-]+\/[a-z0-9_-]+/gi) ?? [])
    .filter(name=>name.startsWith(writer+'/'));
  const targets = files.includes('targets.txt') ? hash(read('targets.txt')) : null;
  const rounds = unique(files.map(f=>f.match(/^round-\d+(?=\/)/)?.[0]).filter(Boolean))
    .sort((a,b)=>Number(a.slice(6))-Number(b.slice(6))).map(round=>{
      const local = files.filter(f=>f.startsWith(round+'/'));
      const draft = `${round}/${id}.md`;
      const snapshot = local.includes(draft) ? draft : null;
      const sha256 = snapshot && hash(read(snapshot));
      const checks = local.filter(f=>f!==draft && checkName.test(f)).map(file=>{
        const log = text(file).replaceAll('\\','/').trim();
        const matched = !!(sha256 && targets && log.includes(`${base}/${draft} sha256=${sha256}`)
          && log.includes(`${base}/targets.txt sha256=${targets}`) && !/^FAIL /m.test(log)
          && log.split(/\r?\n/).at(-1)===`PASS check=0 targets=${count}`);
        return {file,matched};
      });
      return {round,snapshot,sha256,checks,reviews:local.filter(f=>reviews.includes(f)),
        diffs:local.filter(f=>/diff|差异|\.patch$/i.test(f))};
    });
  const latest = rounds.at(-1);
  const snapshot = rounds.findLast(r=>r.snapshot)?.snapshot;
  const stage = snapshot ? 'snapshot' : files.includes('work.md') ? 'work' : status ? 'status' : 'none';
  const flags = {status,targets:!!targets,task:tasks.length>0,snapshot:!!latest?.snapshot,
    check:!!latest?.checks.some(c=>c.matched),reviewer:reviewers.length>0,review:!!latest?.reviews.length,
    diff:!latest || Number(latest.round.slice(6))===1 || !!latest.diffs.length,io:!errors.length};
  const gaps = Object.keys(flags).filter(k=>!flags[k]);
  return {id,writer,assignment,version,count:+count,members:+members,base,stage,tasks,reviewers,
    flags,gaps,snapshot,rounds,files,evidence,errors};
}
const units = rows.filter(([id])=>!opt.unit || opt.unit.split(',').includes(id)).map(inspect)
  .filter(u=>(!opt.task || u.tasks.includes(opt.task)) && (!opt.stage || u.stage===opt.stage)
    && (!opt.gap || (opt.gap==='any' ? u.gaps.length : u.gaps.includes(opt.gap))));
const totals = {units:units.length,noneStage:0,statusStage:0,workStage:0,snapshotStage:0,
  status:0,targets:0,task:0,snapshot:0,check:0,reviewer:0,review:0};
for (const unit of units) {
  totals[unit.stage+'Stage'] = (totals[unit.stage+'Stage'] ?? 0)+1;
  for (const [key,value] of Object.entries(unit.flags)) {
    if (!['io','diff'].includes(key)) totals[key]=(totals[key]??0)+Number(value);
  }
}
totals.ioErrors = units.filter(u=>u.errors.length).length;
const notice = '仅统计非空文件和文字线索；check 为最新轮日志末行及双哈希匹配，review 为该轮疑似审核文件，不代表通过。';
if (opt.json) console.log(JSON.stringify({at:new Date(),notice,totals,units:opt.summary?undefined:units},null,2));
else {
  console.log(notice, '\n'+JSON.stringify(totals));
  if (!opt.summary) {
    console.log('单元\t阶段\t任务\t疑似审核人\t缺项\t恢复目录\t最近快照\t本轮检查及审核文件');
    for (const u of units) {
      const last = u.rounds.at(-1);
      console.log([u.id,u.stage,u.tasks,u.reviewers,u.gaps,u.base,u.snapshot,
        [...(last?.checks.map(c=>c.file)??[]),...(last?.reviews??[])]].join('\t'));
    }
  }
}
