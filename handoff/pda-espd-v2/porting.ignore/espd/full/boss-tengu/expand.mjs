import fs from 'node:fs';
const base = '/pd.ignore/espd/app/src/main/java/com/';
const text = ['source.md','source2.md'].map(f=>fs.readFileSync(new URL(f,import.meta.url),'utf8')).join('\n');
const out = text.replace(/\]\(([\w/]+)#/g,(_,name)=>{
  if (name==='utils/Random') return `](${base}watabou/utils/Random.java#`;
  if (!name.includes('/') || /^(pets|npcs)\//.test(name)) name='actors/mobs/'+name;
  if (name.startsWith('buffs/')) name='actors/'+name;
  return `](${base}github/epd/sprout/${name.replace(/^root\//,'')}.java#`;
});
fs.writeFileSync(new URL('work.md',import.meta.url),out,{flag:'wx'});
