const fs=require('node:fs');
process.chdir(__dirname);
let draft=fs.readFileSync('round-01/item.md','utf8');
for(const filename of ['revisions.json','revisions-extra.json', ...process.argv.slice(2)]){
 for(const [before,after] of JSON.parse(fs.readFileSync(filename,'utf8'))){
  if(draft.split(before).length!==2)throw Error(before);
  draft=draft.replace(before,after.replace(/\]\(([a-zA-Z][\w/]+)#/g,'](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/$1.java#'));
 }
}
fs.writeFileSync('candidate.md',draft,{flag:'wx'});
