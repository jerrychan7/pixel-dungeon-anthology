import { readFileSync, writeFileSync } from 'node:fs';
const base='/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/';
const draft=readFileSync(new URL('draft.in', import.meta.url),'utf8');
const result=draft.replace(/\{([\w/]+)#([^}]+)\}/g,(_,path,fragment)=>{
 const label=path.split('/').at(-1);
 const src=path.includes('/')||path==='Dungeon'?path:`actors/buffs/${path}`;
 return `[${label}.java](${base}${src}.java#${fragment})`;
});
writeFileSync(new URL('work.md',import.meta.url), result, {flag:'wx'});
