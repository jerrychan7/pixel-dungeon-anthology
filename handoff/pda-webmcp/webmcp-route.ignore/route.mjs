import {writeFileSync,appendFileSync} from 'node:fs';
for(const k of Object.keys(process.env)) if(/^(DEBUG|PWDEBUG|PLAYWRIGHT_DEBUG|NODE_DEBUG)/i.test(k)) delete process.env[k];
const start=Date.now(), deadline=Math.min(start+144000, Date.parse('2026-12-27T05:22:40+08:00'));
const trial=process.argv[2];
if(!/^[1-4]$/.test(trial)||deadline-start<40000) throw Error('outside trial budget');
const file=new URL(`./trial-${trial}.log`,import.meta.url);
writeFileSync(file,'',{flag:'wx'});
function log(...s){const msg=[Math.floor((Date.now()-start)/1000)+'s',...s].join(' ');appendFileSync(file,msg+'\n');console.log(msg)}
const url='http://127.0.0.1:5378/original/?webmcp=trial';
const {chromium}=await import('playwright');
let browser,stop=false,stage='launch',steps=0,confirmed=0,attacks=0,doors=0,blocked=0;
const kill=setTimeout(()=>{stop=true;void browser?.close()},deadline-Date.now());
const must=(ok,reason)=>{if(!ok) throw {reason}};
const key=(x,y)=>`${x},${y}`;
const open=new Set(['floor','water','grass','open_door','open door','door','plant','item','pedestal']);
const known=new Map([['0,0','stairs']]),visited=new Set();let x=0,y=0;
const adjacent=(x,y)=>{const a=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if(i||j)a.push({x:x+i,y:y+j,k:key(x+i,y+j)});return a};
function next(cells){
 const here=key(x,y);visited.add(here);
 const now=cells.map(n=>({...n,x:x+n.dx,y:y+n.dy,k:key(x+n.dx,y+n.dy)}));
 for(const n of now)known.set(n.k,n.shown);
 const stair=now.find(n=>n.shown==='stairs'&&n.k!=='0,0'); if(stair)return stair;
 const enemy=now.find(n=>n.shown==='figure'); if(enemy)return enemy;
 // 只把此前看过的相邻格用于排序。第一步必须在本次工具返回的列表中。
 const queue=now.filter(n=>open.has(n.shown)).map(n=>({...n,first:n,dist:1}));
 const done=new Set([here]);let best,score=-Infinity;
 for(const n of queue){
   if(done.has(n.k))continue;done.add(n.k);
   const ns=adjacent(n.x,n.y),gain=ns.filter(c=>!known.has(c.k)).length;
   const door=known.get(n.k)==='door'&&!visited.has(n.k);
   if(door||gain&&!visited.has(n.k)){
     const rank=(door?15:0)+gain-1.6*n.dist;
     if(rank>score){score=rank;best=n.first;}
   }
   for(const c of ns)if(!done.has(c.k)&&open.has(known.get(c.k))) queue.push({...c,first:n.first,dist:n.dist+1});
 }
 return best;
}
try{
 browser=await chromium.launch({channel:'chrome',headless:true,timeout:15000,args:['--enable-features=WebMCP','--webmcp-route-isolated','--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']});log('Chrome',browser.version());
 const ctx=await browser.newContext({serviceWorkers:'block',viewport:{width:390,height:844},locale:'en-US'});
 await ctx.route('**/*',route=>{const r=route.request();if(new URL(r.url()).origin===new URL(url).origin&&(!r.isNavigationRequest()||r.url()===url))return route.continue();blocked++;return route.abort()});
 await ctx.routeWebSocket('**/*',ws=>{if(new URL(ws.url()).origin==='ws://127.0.0.1:5378')ws.connectToServer();else ws.close()});
 const p=await ctx.newPage();p.setDefaultTimeout(9500);
 const click=s=>{stage='click '+s;return p.locator(s).first().click()},hide=s=>p.locator(s).first().waitFor({state:'detached'});
 const tools=()=>p.evaluate(async()=> (await document.modelContext.getTools()).filter(t=>(t.source??t.window)===window&&t.origin===location.origin).map(t=>t.name).sort());
 const ready=async()=>{await p.waitForFunction(async()=> (await document.modelContext.getTools()).length===9);must((await tools()).length===9,'unexpected tools')};
 const exec=(name,input={})=>p.evaluate(async({name,input})=>{const mc=document.modelContext;const t=(await mc.getTools()).find(t=>t.name===name&&(t.source??t.window)===window&&t.origin===location.origin);if(!t||!document.hasFocus()||document.visibilityState!=='visible')throw Error();const raw=await mc.executeTool(t,input);return typeof raw==='string'?JSON.parse(raw):raw},{name,input});
 const field=r=>r?.state==='ready'&&!r.screen&&!!r.revision;
 const depth=d=>p.locator('.pd-depth:visible').filter({hasText:new RegExp(`^\\s*${d}\\s*$`)}).first().waitFor();
 stage='entry';await p.goto(url,{timeout:40000});await p.locator('.pd-dashboard-item').first().waitFor({timeout:25000});must(p.url()===url&&(await tools()).length===0,'not isolated');
 await click('.pd-dashboard-item');await click('.pd-start-actions button');await click('dialog[open] .pd-story');await hide('.pd-story');await p.locator('.pd-hud').waitFor();await hide('.pd-interlevel');if(await p.locator('dialog[open] .pd-story').count())await click('dialog[open] .pd-story');await hide('dialog[open]');
 stage='trial marker';await p.getByText(/Temporary test game/i).first().waitFor();await depth(1);
 stage='grant';await click('.pd-menu');await click('dialog.pd-window[open] button.pd-button');await p.locator('.pd-settings').waitFor();await click('.pd-webmcp-setting');await click('.pd-webmcp-read');await p.keyboard.press('Escape');
 stage='read-only';await p.waitForFunction(async()=> (await document.modelContext.getTools()).length===1);await click('.pd-webmcp-mode');await click('.pd-webmcp-operate');await click('.pd-webmcp-allow');stage='registration';await ready();log('trial marked; depth 1; granted once; 0 -> 1 -> 9');
 const old=await p.evaluateHandle(async()=> (await document.modelContext.getTools()).find(t=>t.name==='observe'));
 const events=await p.evaluateHandle(()=>{const e={gone:false,back:false};document.modelContext.addEventListener('toolchange',async()=>{const n=(await document.modelContext.getTools()).length;if(!n)e.gone=true;if(e.gone&&n===9)e.back=true});return e});
 const seen=new Set();let reached=false;
 while(steps<349){
   stage='read';await p.waitForTimeout(330);let r=await exec('observe');
   for(let i=0;i<14&&field(r)&&!r.nearby?.length;i++){await p.waitForTimeout(330);r=await exec('observe')}
   must(field(r)&&r.nearby?.length&&!seen.has(r.revision),'no fresh field');
   const n=next(r.nearby);must(n,'no route');must(!stop&&Date.now()<deadline-13000,'budget');
   const input={revision:r.revision,requestId:crypto.randomUUID(),dx:n.dx,dy:n.dy};
   seen.add(r.revision);steps++;if(n.shown==='door')doors++;if(n.shown==='figure')attacks++;
   stage='tap';const res=await exec('tap_neighbor',input).catch(()=>null);
   if(n.shown==='stairs'){
     log('visible stairs at tap',steps,'receipt',res?.status??'unknown');stage='depth change';await depth(2);log('visible depth 2');await hide('.pd-interlevel');await p.waitForTimeout(1600);await depth(2);await ready();
     const change=await events.jsonValue();log('visible depth 2; 9 tools; observed removal and return',change.gone&&change.back);must(change.gone&&change.back,'no re-registration');
     stage='independent check';const fresh=await exec('observe');must(field(fresh)&&fresh.revision!==r.revision,'no fresh read');
     const expired=await p.evaluate(async ref=>{try{return await document.modelContext.executeTool(ref,{})===null?'null':'returned'}catch(e){return e.name}},old);
     log('fresh ready; version changed; old observe',expired);must(expired!=='returned','old tool still usable');
     const stale=await exec('wait_once',{requestId:crypto.randomUUID(),revision:r.revision});log('old revision + new request',stale?.status??'unknown');must(stale?.status==='stale','stale probe failed');reached=true;break;
   }
   must(res?.status==='settled',`unconfirmed ${res?.status??'unknown'}`);must(res.requestId===input.requestId&&!!res.revision&&!seen.has(res.revision),'receipt mismatch');
   stage='verify';const after=await exec('observe');must(field(after)&&after.revision===res.revision,'readback mismatch');confirmed++;
   if(n.shown!=='figure'){x+=n.dx;y+=n.dy;}
   if(confirmed%40===0)log('settled and read back',confirmed);
 }
 if(reached)log('PASS recovery and expiry');else log('STOP step limit');
}catch(e){log('STOP',stage,e?.reason??(stop?'timeout':'unresolved'))}
finally{clearTimeout(kill);log('end; taps',steps,'confirmed',confirmed,'doors',doors,'figures',attacks,'blocked',blocked);await browser?.close();log('closed')}
