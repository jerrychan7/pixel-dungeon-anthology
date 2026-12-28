import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const plan=[];
const targetDirs=['badges','bosses-characters','enchantments','equipment','interface','levels','misc-items','potions-scrolls','wands-rings'];
for (const dir of targetDirs) {
  const path=`src/wiki/${dir}/text-rules.ts`;
  const {textRules:groups}=await import(`../${path}`);
  plan.push({path,groups});
}
for(const lang of ['en','zh-Hans']) {
  for (const path of [...['combat','identification','levelling'].map(dir=>`src/wiki/mechanics/${dir}/${lang}.md`),...['start','bosses'].map(dir=>`src/wiki/tactics/${dir}.${lang}.md`)]) {
    const groups=Array.from(readFileSync(path,'utf8').matchAll(/^<!-- rules: (.*?) \| digest: ([a-z0-9]{12}) -->$/gm), ([,files,digest])=>({files:files.trim().split(/[\s,]+/),digest}));
    plan.push({path,groups});
  }
}
const files = new Set(plan.flatMap(p=>p.groups.flatMap(g=>g.files)));
const before = new Map(), now = new Map(), changed = new Set();
const raw=execFileSync('git',['cat-file','--batch'],{input:[...files].map(f=>`85c0e12a^:src/${f}\n`).join(''),maxBuffer:64*1024*1024});
let offset=0;
for (const f of files) {
  const eol=raw.indexOf(10,offset);
  const length=Number(raw.toString('ascii',offset,eol).match(/ blob (\d+)$/)[1]);
  const old=raw.toString('utf8',eol+1,eol+1+length).replaceAll('\r\n','\n');
  offset=eol+length+2;
  const text=readFileSync(`src/${f}`,'utf8').replaceAll('\r\n','\n');
  if(old!==text) {
    assert.equal(old.split('\n').map(line=>/^\s*\/\//.test(line)?line.replaceAll('docs/research/','docs/research/original/'):line).join('\n'),text,`not a pure comment migration: ${f}`);
    changed.add(f);
  }
  before.set(f,old);now.set(f,text);
}
function calc(names,versions) {
  const hash=createHash('sha256');
  for(const name of names.toSorted((a,b)=>a.localeCompare(b,'en'))) hash.update(name+'\0'+versions.get(name)+'\0');
  return hash.digest('hex').slice(0,12);
}
const edits=[]; const audit=[];
for(const {path,groups} of plan) {
  const changes=new Map();
  const original=readFileSync(path,'utf8');
  assert.equal(original.replaceAll('\r\n','\n'),execFileSync('git',['show',`85c0e12a^:${path}`],{encoding:'utf8'}).replaceAll('\r\n','\n'));
  for(const {files,digest} of groups){
    assert.equal(calc(files,before),digest,`${path}: ${digest} not in sync before migration`);
    const fresh=calc(files,now);
    if(fresh===digest)continue;
    const moved=files.filter(f=>changed.has(f));
    assert(moved.length>0);
    audit.push({path,digest,fresh,moved});
    changes.set(digest,fresh);
  }
  let count=0;
  const edited=original.replace(/(digest: '?)([0-9a-f]{12})/g,(all,prefix,digest)=>{
    if(!changes.has(digest)) return all;
    count++;
    return prefix+changes.get(digest);
  });
  assert.equal(count,audit.filter(r=>r.path===path).length);
  if(count)edits.push({path,original,edited,count});
}
console.log('Verified',plan.reduce((a,p)=>a+p.groups.length,0),'groups,',files.size,'rule files, changed only comments:',[...changed]);
console.log('Only metadata:',audit.length,'digest changes in',edits.length,'files');
for(const {path,count} of edits)console.log(count,path);
writeFileSync('winrest.ignore/digest-audit.json',JSON.stringify(audit,null,2)+'\n');
if(process.argv.includes('--apply'))for (const {path,original,edited} of edits) {
  assert.equal(readFileSync(path,'utf8'),original);
  writeFileSync(path,edited);
}
