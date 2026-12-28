import fs from 'node:fs';
const paths={}; for(const f of fs.readdirSync('.').filter(x=>/\.(log|more|ext)$/.test(x))){const m=fs.readFileSync(f,'utf8').match(/^\*\*(app\/.*?\.java)\*\*/); if(m) paths[f.split('.')[0]]=m[1];}
const text=fs.readFileSync('source.txt','utf8').replace(/@(\w+)#([^@\n]+)@/g,(_,n,s)=>{if(!paths[n])throw Error(n);return `[${n}.java](/pd.ignore/espd/${paths[n]}#${s})`});fs.writeFileSync('work.md',text);
