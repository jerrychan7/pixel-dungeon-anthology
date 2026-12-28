import fs from 'node:fs';
const names={D:'Dungeon',I:'scenes/InterlevelScene',H:'actors/hero/Hero',M:'actors/mobs/Mob',L:'levels/Level',A:'actors/Actor',G:'scenes/GameScene',B:'~Bundle',P:'~PathFinder',S:'Statistics',R:'Rankings',C:'GamesInProgress'};
const text=fs.readFileSync('outline.md','utf8').replace(/\{([^{}\s]+)#([^{}\s]+)\}/g,(_,key,part)=>{let file=names[key]??key; const base=file.startsWith('~')?'watabou/utils/':'github/epd/sprout/'; file=file.replace(/^~/,'');return `[${file.split('/').pop()}.java](/pd.ignore/espd/app/src/main/java/com/${base}${file}.java#${part})`});
fs.writeFileSync('work.md',text,{flag:'wx'});
