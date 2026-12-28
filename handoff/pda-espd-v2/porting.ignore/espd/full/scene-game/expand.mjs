import {readFileSync,writeFileSync} from 'node:fs';
const input=readFileSync('work.md','utf8');
const output=input.replace(/\{@(\w+)#([^}]+)\}/g,(_,name,fragment)=>{
  const log=(name==='Honeypot'?'Honeypot-actual':name)+'.log';
  const path=readFileSync(log,'utf8').match(/^\*\*(app\/src\/main\/java\/com\/[\w/]+\.java)\*\*/)?.[1];
  if(!path?.endsWith('/'+name+'.java')) throw new Error(name);
  return `[${name}.java](/pd.ignore/espd/${path}#${fragment})`;
});
writeFileSync('work.md',output);
