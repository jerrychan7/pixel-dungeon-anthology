import fs from 'node:fs';
const out=new Map();
for (const file of fs.readdirSync('.').filter(f=>f.endsWith('.log'))){
 const match=/^\*\*(app\/src\/main\/java\/.*?\/(\w+)\.java)\*\*/.exec(fs.readFileSync(file,'utf8'));
 if(match)out.set(match[2],match[1]);
}
const text=['draft.txt','piles.txt'].map(f=>fs.readFileSync(f,'utf8')).join('\n');
fs.writeFileSync('work.md',text.replace(/\[(\w+)#([^\]]+)\]/g,(_,k,ref)=>{if(!out.has(k)) throw Error(k);return `[${k}.java](/pd.ignore/espd/${out.get(k)}#${ref})`}),{flag:'wx'});
