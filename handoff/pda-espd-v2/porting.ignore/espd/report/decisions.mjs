// 读每单元状态与审稿文字。分类由人工摘录，未登记的记录不会自动获评。
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {join} from 'node:path';
const here=import.meta.dirname;
const base=join(here,'../full');
const read=p=>fs.readFileSync(p,'utf8');
const sha=p=>createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const entries=p=>fs.readdirSync(p,{withFileTypes:true});
const files=p=>entries(p).filter(e=>e.isFile()).map(e=>e.name);
const rows=read(join(here,'../handoff-0640/units.tsv')).trim().split(/\r?\n/).slice(1);
const data=[];
const [mode,tag]=process.argv.slice(2);
const old=['changes','delta','correct','prior','publish','confirm'].includes(mode)?JSON.parse(read(join(here,`sources-${tag}.json`))):[];
if(['correct','publish','confirm'].includes(mode))data.push(...old);
else
for(const row of rows){
 const [id]=row.split('\t');
 const dir=join(base,id);
 const rounds=entries(dir).filter(e=>e.isDirectory()&&/^round-\d+$/.test(e.name)).map(e=>e.name).sort((a,b)=>+a.slice(6)-b.slice(6));
 const names=['',...rounds].flatMap(r=>files(join(dir,r)).map(f=>r?r+'/'+f:f));
 const snapshot=names.findLast(f=>f.startsWith('round-')&&f.endsWith('/'+id+'.md')&&fs.statSync(join(dir,f)).size);
 const docs=names.filter(f=>f!=='Languages-reviewers.txt'&&!f.endsWith(`/${id}.md`)&&/(review|interim|supplement|preliminary|verdict|审稿|复审|初审|意见|审查|审结|feedback|audit|^STATUS\.md$|\/(progress|closing|partial\d*|recovery)\.)/i.test(f)&&/\.(md|txt|log)$/i.test(f));
 const lines=docs.map(f=>[f,read(join(dir,f)).trim().split(/\r?\n/)]);
 if(mode==='other')for(const f of names)if(f.startsWith('round-')&&!docs.includes(f)&&!f.endsWith('/'+id+'.md')&&!/sha|check|diff|hash|\.patch|refs|coverage|targets|show/i.test(f))console.log(id,f);
 const digest=createHash('sha256').update(JSON.stringify(lines)).digest('hex');
 const hashes=Object.fromEntries(lines.map(([f,items])=>[f,createHash('sha256').update(items.join('\n')).digest('hex')]));
 const record={id,snapshot,sha256:snapshot?sha(join(dir,snapshot)):'',docs,digest,first:names.includes(`round-01/${id}.md`)?sha(join(dir,`round-01/${id}.md`)):'',hashes};
 record.versions=Object.fromEntries(names.filter(f=>f.startsWith('round-')&&f.endsWith('/'+id+'.md')).map(f=>[Number(f.slice(6,8)),sha(join(dir,f))]));
 data.push(record);
 if(mode==='brief')for(const [f,items] of lines){
   if(f==='STATUS.md'||!f.startsWith('round-01/'))continue;
   const s=items.join(' ');
   const m=s.match(/已完成|完整意见|完整初审|退修|不通过|结论|尚未|中期|审结|初步|已核|必改|通过/);
   const ms=[...s.matchAll(/未完成|尚需|尚待|仍需核|未核|未查|待核|余查|待查|未展开|仍在|稍后|未逐|未审完|未穷尽|尚未|继续核|待补|未全|只核|仅核|补查|未能/g)];
   console.log(id,f.slice(9),m?s.slice(m.index,m.index+29):s.slice(-25),ms.slice(-2).map(x=>s.slice(x.index,x.index+35)).join('/'));
 }
 if(mode==='verdicts')for(const [f,items] of lines){
   const note=items.join(' ');
   const m=note.match(/复审通过|初审通过|同意通过|结论[：:]\s*通过|无(?:新增)?必改|无阻断|无需修订|没有必改|可以通过|建议通过|无需再改|可登记|审核通过|审结通过|通过[，。；、]/);
   const current=record.versions[Number(f.slice(6,8))];
   if((f.startsWith('round-0')&&!f.startsWith('round-01/')||m)&&f!=='STATUS.md')console.log(id,f,current,current&&lines.find(([a])=>a==='STATUS.md')[1].join('').toLowerCase().includes(current)?'状态摘要匹配':'待对版本',m?note.slice(Math.max(0,m.index-20),m.index+55):note.slice(0,80));
 }
 if(mode==='prior'){
   const statuses=lines.find(([f])=>f==='STATUS.md')[1];
   const prior=old.find(x=>x.id===id);
   while(statuses.length&&createHash('sha256').update(statuses.join('\n').trim()).digest('hex')!==prior.hashes['STATUS.md'])statuses.pop();
   if(!statuses.length)console.log(id,'无法复原旧记录');
   for(const [i,s] of statuses.entries())for(const m of s.matchAll(/实派|实际派出|已派|started subagent|已启动|在审|已联系原审|已向原审|已向实派|已请原审|送达|返回 started|领审|接审|原审已|实已派|实际启动|开始差异复审|范围派出|已通过 subagent 启动|PI_AI_ERROR/g))console.log(id,i+1,s.slice(Math.max(0,m.index-6),m.index+18));
 }
 if(mode==='dispatch'){
  const statuses=lines.find(([f])=>f==='STATUS.md')[1];
  for(const [i,s] of statuses.entries()){
   const match=s.match(snapshot?.startsWith('round-01')?/实派|实际派出|已派|started subagent|已启动|原审.*?在审|在审|启动原审|已联系原审|已向原审|已向实派|已请原审|送达|返还原审|返回 started|领审|接审|原审已|实已派|实际启动|正在审|收回进度/:/拟派|派出|派[给新]|复审人|审核人|开始差异|实派|已派|委托|已发|只读复审|交给|已交|已委|实审|登记.*?复审/);
   if(match&&(!snapshot||snapshot.startsWith('round-01')||/r0[23]|复审|差异|二审/.test(s)))console.log(id,i+1,s.slice(Math.max(0,match.index-10),match.index+45));
  }
 }
 if(mode==='sent'){
   const t=lines.find(([f])=>f==='STATUS.md')[1];
   const chosen=t.map((s,i)=>[s,i+1]).filter(([s])=>/已派|送达|实派|派出|已领审|已领取|领审|原审|接审|审稿人|审阅人|审者|复审人|差异审|明确派|已发|在审|待审|in_progress|只读复审|已交|收到|请求取回|待回|已通知|初审人/.test(s));
   for(const [s,i] of chosen.slice(-2)){
    const m=s.match(/已派|送达|实派|派出|已领审|领审|原审|接审|审稿人|审阅人|审者|复审人|差异审|明确派|已发|在审|待审|in_progress|只读复审|已交|收到|请求取回|待回|已通知|初审人/);
    if(m)console.log(id,i,s.slice(Math.max(0,m.index-13),m.index+40));
   }
 }
 if(mode==='delta'){
   const prior=old.find(x=>x.id===id);
   if(prior.digest!==digest||prior.snapshot!==snapshot||prior.sha256!==record.sha256){
     console.log(id,snapshot,docs.filter(f=>!prior.docs.includes(f)||prior.hashes&&prior.hashes[f]!==hashes[f]).join(','),lines.find(([f])=>f==='STATUS.md')?.[1].at(-1)?.slice(-65));
   }
 }
 if(mode==='tails'&&tag.split(',').includes(id))for(const [f,items] of lines)console.log(id,f,items[0].slice(95,245),items.join(' ').slice(-190));
 if(mode==='limits')for(const [f,items] of lines)if(f!=='STATUS.md')for(const s of items)for(const m of s.matchAll(/未完成|未审完|未核|未查|未展开|未穷尽|未逐|未补|未独立|未覆盖|未完整|未全|尚未|待核|未确认|不完整|未能|未审结/g))console.log(id,f,s.slice(Math.max(0,m.index-6),m.index+58));
 if(mode==='changes'&&old.find(x=>x.id===id).digest!==digest){
   console.log(id,snapshot,docs.slice(1).join(','));
   for(const [f,items] of lines){
     if(old.find(x=>x.id===id).hashes?.[f]===hashes[f])continue;
     const recent=f==='STATUS.md'?[items.at(-1)]:items.filter(s=>s&&/结论|完毕|已完成|退修|通过|待核|尚未|未完成|未审|待补|未查|中途|阶段|完整|需修/.test(s)).slice(0,2);
     for(const s of recent)console.log(f,s?.slice(0,120));
   }
 }
 if(process.argv[2]==='clues'){
   for(const [f,items] of lines)for(const [i,s] of items.entries()){
     const hit=s.match(/退修|完整回报|未审完|初审(完|通过|未通过|不通过|部分)|中途意见|中间反馈|已审|复审(完|通过|未通过|不通过)|审结|必改|未核|暂不通过|结论[：:]/);
     if(hit)console.log(id,f,i+1,s.slice(Math.max(0,hit.index-10),hit.index+36));
   }
 }
 if(process.argv[2]==='notes'){
   if(process.argv[3]&&!process.argv[3].split(',').includes(id))continue;
   const status=lines.find(([f])=>f==='STATUS.md')?.[1]??[];
   console.log(id,docs.filter(f=>f!=='STATUS.md').map(f=>f.slice(6)).join(','),status.at(-1)?.slice(0,85));
   if(process.argv[3])for(const [f,items] of lines)for(const [i,s] of items.entries())if(s&&(/审|退修|通过|必改|中断|complete/.test(s)||f!=='STATUS.md'))console.log(f,i+1,s.slice(0,100));
 }
}
if(mode==='confirm'){
 const signed=read(join(here,'../handoff-0632/signed.tsv')).trim().split(/\r?\n/).slice(1).map(s=>s.split('\t'));
 for(const id of process.argv.slice(4)){
   const x=data.find(x=>x.id===id);
   const match=signed.find(r=>r[0]===id&&r[4]===x.sha256&&Number(r[1])===Number(x.snapshot.slice(6,8)));
   if(!match)throw Error('签核轮次、摘要不匹配：'+id);
   x.signed=match;
   x.confirmed=new Date().toLocaleString('zh-CN',{timeZone:'Asia/Shanghai'});
   console.log(id,x.confirmed);
 }
 fs.writeFileSync(join(here,`sources-${tag}b.json`),JSON.stringify(data,null,2)+'\n',{flag:'wx'});
}
if(mode==='sample'){
 const sampled=new Date().toLocaleString('zh-CN',{timeZone:'Asia/Shanghai'});
 const signed=read(join(here,'../handoff-0632/signed.tsv')).trim().split(/\r?\n/).slice(1).map(s=>s.split('\t'));
 for(const x of data){x.sampled=sampled;x.signed=signed.find(r=>r[0]===x.id);}
 fs.writeFileSync(join(here,`sources-${tag}.json`),JSON.stringify(data,null,2)+'\n',{flag:'wx'});
 console.log(sampled,data.length,signed.length);
}
if(mode==='save'||mode==='correct'||mode==='publish'){
 if(!/^\d{4}[a-z]?$/.test(tag)||data.length!==115)throw Error('须提供未使用的时间编号和 115 个单元');
 let decisions=read(join(here,'findings.tsv')).trim().split(/\r?\n/).map(s=>s.split('\t'));
 if(mode==='publish'){
   for(const s of read(join(here,'updates.tsv')).trim().split(/\r?\n/)){
     const [id,first,review,note,limits,expected]=s.split('\t');
     const prior=decisions.find(r=>r[0]===id)??[];
     decisions=decisions.filter(r=>r[0]!==id);
     decisions.push([id,first||prior[1],review||prior[2],note||prior[3],limits||prior[4],expected==='signed'?data.find(x=>x.id===id)?.signed?.[4]:expected||prior[5]]);
   }
 }
 if(new Set(decisions.map(r=>r[0])).size!==decisions.length||decisions.some(r=>!data.some(x=>x.id===r[0])))throw Error('登记重复或编号错误');
 const pending=data.filter(x=>x.docs.length>1&&!decisions.some(r=>r[0]===x.id));
 if(pending.length)throw Error('请先阅读新增原文：'+pending.map(x=>x.id));
 const unbound=decisions.filter(([id,,diff='',,,expected])=>diff.includes('通过')&&(!expected||expected!==data.find(x=>x.id===id).versions?.[diff.match(/(\d+)通过/)[1]]));
 if(unbound.length)throw Error('复审通过须在第六栏填入核对过的最新快照 SHA256：'+unbound.map(r=>r[0]));
 const grouped={};
 const tsv=['单元\t初审完整性与结论\t差异复审（按轮次）\t依据与范围限制\t原审显式未核的关键行为/接口范围\t需行动（须另有授权）\t单元目录\t最新快照\t最新快照SHA256\t首稿SHA256\t证据（相对单元目录）'];
 tsv[0]+='\t历轮快照SHA256\t主管签核（不表示已提交）';
 for(const x of data){
   const [_,first='暂缺',review='—',reason='未见可确认的初审结语',limits=first==='暂缺'?'未知':'未见具体列明，不等于全核']=decisions.find(r=>r[0]===x.id)??[];
   const n=Number(x.snapshot?.slice(6,8)??0);
   const diff=n<2?'—':review==='—'?'待收完整结论':review.includes(String(n))?review:`${review}；${n}待收完整结论`;
   let next=!n?'先完成并冻结稿件':first==='暂缺'?'找回原审或确认派审情况':first==='部分'?'续核原审未完范围':n===1?'按必改修订后交差异复审':'收齐相邻稿差异复审原文';
   if(first==='退修但核查受限')next='先由主管确认原审缺口及补核范围';
   if(first==='完整通过'&&n===1)next='主管核对版本、签核和登记条件，勿改稿';
   if(diff.endsWith(`${n}退修`))next='原写者按必改修订，再交新人差异复审';
   if(diff.endsWith(`${n}通过`))next='主管核对版本、签核和登记条件，勿改稿';
   const signed=x.signed?(x.signed[4].toLowerCase()===x.sha256&&Number(x.signed[1])===n?'同稿签核 '+x.signed[5]:'旧版或不符'):'未见同稿签核';
   if(signed.startsWith('同稿签核'))next='主管已签核；另查提交记录，勿重复登记';
   if(first==='中止未核')next='保留隔离，另获授权后补完整初审';
   if(x.id==='wand'&&!signed.startsWith('同稿签核'))next='二稿 L94 架构冲突，主管暂缓；待三稿定点修订及差异复审';
   const key=[first,diff].join(' / ');
   (grouped[key]??=[]).push(x.id);
   tsv.push([x.id,first,diff,reason,limits,next,`porting.ignore/espd/full/${x.id}`,x.snapshot??'—',x.sha256||'—',x.first||'—',x.docs.join(';'),JSON.stringify(x.versions),signed].join('\t'));
 }
 const summary=[`# 新增单元审核记录 ${new Date().toLocaleString('zh-CN',{timeZone:'Asia/Shanghai'})} 北京时间`, '',
 `tree-d786b6d5fe7665da / drafts,baseline,handoff / task-79→208。详见 decisions-${tag}.tsv。仅登记原审文字，不独立审核、验收或重跑检查。首稿结论不延用到修订稿。暂缺表示未找到明确审结原文，不能推断没有派审。部分表示已有实质意见但未完整审结。SHA256 取自盘点时最新非空轮次正文，不含 work 草稿。`, '',
 ...Object.entries(grouped).map(([k,v])=>`- ${k}（${v.length}）：${v.join('、')}`)];
 const out=mode==='correct'?tag+'b':tag;
 if(mode==='correct')summary[0]+=`（更正 ${tag} 版，原始取样时间不变，清单 decisions-${out}.tsv 取代下列旧版）`;
 if(mode==='publish')summary[0]=`# 新增单元审核记录 ${data[0].sampled} 北京时间。仅同轮同 SHA 签核，不代表正式登记。`;
 if(data.some(x=>x.confirmed))summary.splice(1,0,'','主管补签回执（仅追加签核，不重采样）：'+data.filter(x=>x.confirmed).map(x=>x.id+' '+x.confirmed).join('、')+'。截至补签，样本内最新稿有通过终报的均已对应签核；不能由此判断此前是否私信回报。');
 for(const [name,content] of [[`sources-${out}.json`,JSON.stringify(data,null,2)],[`decisions-${out}.tsv`,tsv.join('\n')],[`summary-${out}.md`,summary.join('\n')]])if(mode!=='publish'||!name.endsWith('.json'))fs.writeFileSync(join(here,name),content+'\n',{flag:'wx'});
 console.log(summary.join('\n'));
}
