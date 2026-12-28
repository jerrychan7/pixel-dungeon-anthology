// 收件/交接表，不启动测试、Git、CodeGraph 或子进程；不根据正文关键字批准稿件。
import fs from 'node:fs';
import {createHash} from 'node:crypto';
const base='porting.ignore/espd',read=p=>fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''), lines=p=>read(p).trimEnd().split(/\r?\n/), tsv=p=>{const [h,...r]=lines(p).map(s=>s.split('\t'));return r.map(v=>Object.fromEntries(h.map((k,i)=>[k,v[i]||''])));};
const num=process.argv[2]; if(!/^07[12][0-9]$/.test(num))throw Error('需要北京时间0710至0729的新收件目录');
const dest=`${base}/close-${num}`;if(fs.existsSync(dest))throw Error('保留旧目录');
const s=new Map(tsv(`${base}/handoff-0632/signed.tsv`).map(x=>[x.单元,x]));
const docs=tsv(`${base}/report/decisions-0708b.tsv`),proven=new Map(tsv(`${base}/handoff-0709/units.tsv`).map(x=>[x.单元,x]));
const committed=new Set(lines(`${base}/committed.log`).map(s=>s.split(' ')[1]));
const missing=new Set('dew consumables scrolls missile plants ui-actions window-settings sprite-set-4 eggs'.split(' '));
const aborted=new Set('sprite-set-1 window-story mob-other'.split(' '));
const overrides=new Map(fs.existsSync(`${base}/handoff-0632/close-notes.tsv`)?tsv(`${base}/handoff-0632/close-notes.tsv`).map(x=>[x.单元,x]):[]);
const folders=id=>fs.readdirSync(`${base}/full/${id}`).filter(r=>/^round-\d+$/.test(r)&&fs.existsSync(`${base}/full/${id}/${r}/${id}.md`)).sort();
const table=[],totals={};
for(const u of docs){ const id=u.单元,roots=folders(id),rr=roots.at(-1),dir=`${base}/full/${id}`,snap=rr?`${dir}/${rr}/${id}.md`:'',hash=snap?createHash('sha256').update(fs.readFileSync(snap)).digest('hex'):'';
 const e=s.get(id),p=proven.get(id),note=overrides.get(id);let kind,action;
 if(e&&e.快照SHA256===hash){kind=committed.has(id)?'已签核且正式提交':'已签核未登记';action=committed.has(id)?'勿重放队列':`另获授权后按 ${e['登记队列（是否已提交须查committed.log）']} 单机制正式门禁`;}
 else if(!rr){kind='无完整快照';action='保留已有取证或工作稿，另授权后从 STATUS 所述步骤续做';}
 else if(missing.has(id)){kind='已确认首审未派';action='另授权后从本快照正式派独立全文审';}
 else if(aborted.has(id)){kind='初审中断无有效核验';action='保留无可核结论的原审回复；另授权后从完整全文初审开始';}
 else if(note){kind=note.状态;action=note.下一步;}
 else if(u.最新快照SHA256===hash&&/2退修$/.test(u['差异复审（按轮次）'])){kind='完整退修未有后续通过';action='原写者定点修，另存新快照并仅复审相邻差异';}
 else if(u.最新快照SHA256===hash&&u.初审完整性与结论==='完整退修'&&roots.length===1){kind='完整退修未有后续通过';action='原写者定点修，另存新快照并仅复审相邻差异';}
 else{kind=roots.length>1?'修订轮未获主管签核':'首审未获完整通过';action=roots.length>1?'先取回本轮原差异审已完成的结语；没有可核结果不算通过，不另排全文审':'查原审已核范围和未核项；证据不足不能通过';}
 // 07:10 停派后，仅使用已有现场及原作者直接回报。五单元最新轮只有拟派/授权，未获启动回执；其他下列未审结单元已有原审在办、中报或原写者实派回执。
 if(kind==='修订轮未获主管签核'){
  const uncertain=['npc-trade','pet-others','wand','input','engine-visual'].includes(id);
  kind=uncertain?'待确认：最新差异审实派或收件':'未回完整终报：最新差异审';
  action+=(uncertain?'；先确认原审是否实际启动/已收到，不得自动重派。':'；原人曾确认实派，下一次仅回收原结果。');
 }else if(kind==='首审未获完整通过'){kind='未回完整终报：初审';}
 const recent=rr?fs.readdirSync(`${dir}/${rr}`).filter(f=>/review|audit|interim|verdict|feedback|progress|意见|审结/i.test(f)&&f!==`${id}.md`).map(f=>`${rr}/${f}`).join(';'):'';
 table.push([id,kind,rr||'',hash,action,e?.['登记队列（是否已提交须查committed.log）']||'',u.初审完整性与结论,u['差异复审（按轮次）'],recent,`${dir}/STATUS.md`,(p?.SHA256===hash&&hash)?p['匹配快照和目标/逐文件双零的日志']:'查本轮已存日志（截止盘点后变化）']);totals[kind]=(totals[kind]||0)+1;
}
fs.mkdirSync(dest);fs.writeFileSync(`${dest}/units.tsv`,[['新增单元','主管收件状态','最后完整轮次','最后快照SHA256','恢复第一步','已签核队列','07:08原审状态（历史截面）','07:08差异审状态（历史截面）','最后轮现存审稿记录（包括部分）','原写者交接','07:09已存在的匹配自检'],...table].map(v=>v.join('\t')).join('\n')+'\n');fs.writeFileSync(`${dest}/summary.json`,JSON.stringify({at:new Date(),units:table.length,totals},null,2)+'\n');console.log(dest,totals);
