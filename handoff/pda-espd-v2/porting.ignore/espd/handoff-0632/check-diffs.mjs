// 仅读保存的快照与差异，不启动单稿/全量门禁，不自动判审核通过。
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const ids=process.argv.slice(2), full='porting.ignore/espd/full';
if(!ids.length||ids.some(id=>!/^[-a-z0-9]+$/.test(id)))throw Error('参数为一个或多个单元号');
function txt(buf){return buf.toString(buf[0]===255&&buf[1]===254?'utf16le':'utf8').replace(/^\uFEFF/,'').replaceAll('\r\n','\n');}
function body(s){const at=s.search(/^@@ /m);return at<0?'':s.slice(at).replace(/\n+$/,'\n');}
for(const id of ids){
 const dir=`${full}/${id}`; const rounds=fs.readdirSync(dir).filter(f=>/^round-\d{2}$/.test(f)&&fs.existsSync(`${dir}/${f}/${id}.md`)).sort();
 if(!rounds.length)throw Error(`无完整快照 ${id}`);
 const shas=rounds.map(f=>createHash('sha256').update(fs.readFileSync(`${dir}/${f}/${id}.md`)).digest('hex'));
 for(let i=1;i<rounds.length;i++){
  const [prev,now]=[rounds[i-1],rounds[i]], a=`${dir}/${prev}/${id}.md`,b=`${dir}/${now}/${id}.md`;
  const r=spawnSync('git',['diff','--no-index','--no-ext-diff','--text','--',a,b],{maxBuffer:16*1024*1024});
  if(r.status!==1)throw Error(`git diff ${id} ${now}: status ${r.status}`);
  const want=body(txt(r.stdout)),here=`${dir}/${now}`;
  const files=fs.readdirSync(here).filter(f=>/diff|\.patch$|差异/i.test(f));
  const file=files.find(f=>body(txt(fs.readFileSync(`${here}/${f}`)))===want&&want);
  const count=(s,pat)=>s.split('\n').filter(l=>l.startsWith(pat)).length;
  console.log([id,prev,shas[i-1],now,shas[i],file||'需人工核对',`+${count(want,'+')}/-${count(want,'-')}`].join('\t'));
  if(!file||Number(prev.slice(6))+1!==Number(now.slice(6)))process.exitCode=1;
 }
}
