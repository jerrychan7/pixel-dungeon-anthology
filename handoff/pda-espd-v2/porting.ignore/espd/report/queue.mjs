// 只合并人工判断和冻结清单，不查询实时会话。
import fs from 'node:fs';
import {join} from 'node:path';
const tag=process.argv[2];
if(!/^\d{4}[a-z]?$/.test(tag))throw Error('须指定已保存编号');
const path=f=>join(import.meta.dirname,f);
const lines=f=>fs.readFileSync(path(f),'utf8').trim().split(/\r?\n/).map(s=>s.split('\t'));
const decisions=lines(`decisions-${tag}.tsv`).slice(1);
const exceptions=new Map(lines(`dispatch-${process.argv[3]??tag}.tsv`).map(([id,group,note])=>[id,[group,note]]));
const groups={};
if(decisions.length!==115||[...exceptions.keys()].some(k=>!decisions.some(r=>r[0]===k)))throw Error('核对单元名单');
for(const [id,first,diff,,,,,snapshot,,,,,signed] of decisions){
 let group='有快照，派审或收件未经证实';
 if(snapshot==='—')group='未见快照';
 else if(signed?.startsWith('同稿签核'))group='主管已签核（非已提交）';
 else if(first==='中止未核')group='中止未核，需独立初审';
 else if(first==='部分')group='初审在途';
 else if(first==='完整通过'||diff.endsWith('通过'))group='有明确通过结语，待主管核验';
 else if(diff.endsWith('退修')||first==='完整退修'&&diff==='—')group='等原写者修订或自检';
 else if(diff.endsWith('中期必改'))group='差异审在途';
 const [label,reason]=exceptions.get(id)??[group,''];
 (groups[label]??=[]).push(reason?`${id}（${reason}）`:id);
}
const output=[`# 落盘在途（样本 ${tag}，115 单元）`,'',`见 decisions-${tag}.tsv 的同名单元与证据路径。仅按截止样本中实派、已收中报或原审在审的文字证据计，不代表会话在线；仅拟派、给定审号和待审不计。中断或报错但未正式审结的已派任务仍包含在途；原审明确结束而缺核查的另列暂停。只计最新轮，不累加历史派审。未见快照不排除已有工作稿。`, '',...Object.entries(groups).map(([k,v])=>`- ${k} ${v.length}：${v.join('、')}`)].join('\n');
fs.writeFileSync(path(`queue-${tag}.md`),output+'\n',{flag:'wx'});
for(const [k,v] of Object.entries(groups))console.log(k,v.length);
