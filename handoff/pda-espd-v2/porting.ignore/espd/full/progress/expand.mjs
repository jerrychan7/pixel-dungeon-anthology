import fs from 'node:fs';
const doc=['draft','slots','bones'].map(f=>fs.readFileSync(f+'.txt','utf8')).join('');
function link(p){const [n,a]=p.split('#');return '/pd.ignore/espd/app/src/main/java/com/'+(n.startsWith('~')?'watabou/utils/'+n.slice(1):'github/epd/sprout/'+n)+'.java#'+a;}
fs.writeFileSync('work.md',doc.replace(/\]\(([\w/~]+#[\w:,\-]+)\)/g,(_,p)=>']('+link(p)+')').replace(/\{([\w/~]+#[\w:,\-]+)\}/g,(_,p)=>'['+p.split('#')[0].split('/').pop().replace('~','')+'.java]('+link(p)+')'),{flag:'wx'});
