const fs=require('node:fs'); process.chdir(__dirname);
const root='/pd.ignore/espd/app/src/main/java/com/';
const source=['work.md','part2.md'].map(p=>fs.readFileSync(p,'utf8')).join('');
const text=source.replace(/\]\(([\w~/]+)#\s*([^)]*)\)/g,(_,type,fragment)=>{
 let path=type.startsWith('~')?'watabou/utils/'+type.slice(1):'github/epd/sprout/'+((type.includes('/')&&!type.startsWith('npcs/'))||['Dungeon','QuickSlot'].includes(type)?'':'actors/mobs/')+type;
 return `](${root}${path}.java#${fragment})`;
});
fs.copyFileSync('work.md','part1.md',fs.constants.COPYFILE_EXCL); fs.writeFileSync('work.md',text);
