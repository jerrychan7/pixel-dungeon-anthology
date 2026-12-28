import {readFileSync,writeFileSync} from 'node:fs';
const text=['draft','extra'].map(n=>readFileSync(new URL(n+'.src',import.meta.url),'utf8')).join('');
const md=text.replace(/@([~!\w/]+)#([\w,:-]+)/g,(_,k,a)=>{
 const path=k.startsWith('~')?'watabou/utils/'+k.slice(1):'github/epd/sprout/'+(k.startsWith('!')?k.slice(1):k.includes('/')?k:'plants/'+k);
 return `[${path.split('/').at(-1)}.java](/pd.ignore/espd/app/src/main/java/com/${path}.java#${a})`;
});
writeFileSync(new URL('work.md',import.meta.url),md,{flag:'wx'});
