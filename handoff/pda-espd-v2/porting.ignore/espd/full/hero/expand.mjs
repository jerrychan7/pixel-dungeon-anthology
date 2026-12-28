import fs from 'node:fs';
const base = '/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/';
const paths = new Map();
for (const name of fs.readdirSync('.').filter(x=>x.endsWith('.cg'))) {
 const hit=fs.readFileSync(name,'utf8').match(/^\*\*(app\/[^*]+\/([^/*]+)\.java)\*\*/);
 if(hit) paths.set(hit[2],'/pd.ignore/espd/'+hit[1]);
}
const doc=fs.readFileSync('draft.txt','utf8').replace(/\{([A-Za-z0-9]+)#([^}]+)\}/g,(_,name,fragment)=>{
 const file=paths.get(name); if(!file || !file.startsWith(base)) throw new Error(name);
 return `[${name}.java](${file}#${fragment})`;
});
fs.writeFileSync('work.md',doc,{flag:'wx'});
