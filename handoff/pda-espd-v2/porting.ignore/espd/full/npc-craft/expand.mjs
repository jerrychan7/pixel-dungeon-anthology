import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const input=fs.readFileSync('text.in','utf8');
const out=input.replace(/\{([a-zA-Z0-9]+):([^}]+)\}/g,(_,name,anchor)=>{
const path=fs.readFileSync(`evidence/${name}.cg`,'utf8').match(/^\*\*(app\/.+?\.java)\*\*/)[1];
return `[${name}.java](/pd.ignore/espd/${path}#${anchor})`;
});
fs.writeFileSync('work.md',out,{flag:'wx'});
