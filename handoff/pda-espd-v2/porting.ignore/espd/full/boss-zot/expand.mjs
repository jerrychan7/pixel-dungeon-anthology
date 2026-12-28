import fs from 'node:fs';
const path = new URL('./',import.meta.url);
const base='/pd.ignore/espd/app/src/main/java/com/';
const source=['body.txt','boss.txt','end.txt'].map(f=>fs.readFileSync(new URL(f,path),'utf8')).join('');
const links=source.replace(/@([\w/]+)#([\w,:-]+)/g,(_,name,fragment)=>{
 const file=name.split('/').at(-1);
 const java=name==='Random'?'watabou/utils/Random':'github/epd/sprout/'+(name.includes('/')||name==='Dungeon'?name:'actors/mobs/'+name);
 return `[${file}.java](${base}${java}.java#${fragment})`;
});
fs.writeFileSync(new URL('work.md',path),links);
