// 主管核完独立审结后，显式指定单元、轮次与快照摘要。不根据关键词推定通过。
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const d=__dirname;
const [group,...specs]=process.argv.slice(2);
if(!/^[a-z0-9-]+$/.test(group)||!specs.length)throw Error('用法 node porting.ignore/espd/approve.cjs <机制组> 单元号:轮次:摘要前缀:中文机制名[:说明]');
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const read=f=>fs.readFileSync(f,'utf8');
const rows=specs.map(spec=>{
 const [id,n,short,label,detail]=spec.split(':');
 if(!/^[a-z0-9-]+$/.test(id)||!/^\d+$/.test(n)||!/^[a-f0-9]{8,64}$/i.test(short)||!label||spec.includes('|'))throw Error('单元参数无效：'+spec);
 const folder=`full/${id}/round-${n.padStart(2,'0')}`,dir=path.join(d,folder),snap=path.join(dir,id+'.md'),sha=hash(snap);
 if(!sha.startsWith(short.toLowerCase())||fs.existsSync(path.resolve(`docs/research/espd/${id}.md`)))throw Error('稿件已登记或版本不符：'+id);
 let hdr=read(snap).replace(/^\uFEFF/,'').split(/\r?\n/).find(s=>s.startsWith('# ')); if(!hdr)throw Error('无一级标题：'+id);
 hdr=hdr.slice(2).trim().replace(/^简单发芽[：:的 ]*/,'');
 const desc=detail||('简单发芽：'+hdr);if(/[|\r\n]/.test(desc))throw Error('索引说明含表格分隔符');
 console.log(id,sha,hdr);return [id,folder,sha,'说明'+label,desc].join('|');
});
fs.writeFileSync(path.join(d,group+'.txt'),rows.join('\n')+'\n',{flag:'wx'});
