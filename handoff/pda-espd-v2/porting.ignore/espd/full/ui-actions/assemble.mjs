import fs from 'node:fs';
const text=['source','slots','indicators','design'].map(n=>fs.readFileSync(n+'.md','utf8')).join('\n');
fs.writeFileSync('work.md',text.replace(/\]\((~?[^()#\s]+)#/g,(_,name)=>'](/pd.ignore/espd/app/src/main/java/com/'+(name.startsWith('~')?'watabou/'+name.slice(1):'github/epd/sprout/'+name)+'.java#').replace('中传入上次背景是否显示的同步状态或由界面','中直接选目标，由界面'),{flag:'wx'});
