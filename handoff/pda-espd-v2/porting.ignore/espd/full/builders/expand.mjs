import fs from 'node:fs';
const base='/pd.ignore/espd/app/src/main/java/com/',s=base+'github/epd/sprout/',l=s+'levels/';
const dirs={B:l+'builders/',P:l+'painters/',R:l+'rooms/',L:l,S:s,U:base+'watabou/utils/'};
const md=['draft.txt','terrain.txt'].map(f=>fs.readFileSync(f,'utf8')).join('\n').replace(/\]\(([BPRLSU])\/([^#]+)#/g,(_,k,p)=>`](${dirs[k]}${p}.java#`);
fs.writeFileSync('work.md',md,{flag:'wx'});
