import {fileURLToPath} from 'node:url';
import {appendFileSync,existsSync} from 'node:fs';
for(const k of Object.keys(process.env))if(/^(DEBUG|PWDEBUG|PLAYWRIGHT_DEBUG)/i.test(k))delete process.env[k];
const dir=fileURLToPath(new URL('./',import.meta.url));
process.env.TMP=process.env.TEMP=dir;
const {chromium}=await import('playwright');
const url='http://127.0.0.1:5378/original/?webmcp=trial';
const cases=[['el-GR',448,320,2],['ar-EG',320,480,1],['de-DE',320,568,2],['en-US',390,844,3],['es-ES',448,320,2],['zh-CN',320,480,1],['de-DE',448,320,2],['ar-EG',448,320,2],['el-GR',320,480,1],['es-ES',320,568,2],['zh-CN',390,844,3],['en-US',320,568,2]];
cases.push(['en-US',448,320,2],['el-GR',320,568,2],['de-DE',390,844,3],['zh-CN',320,568,2],['ar-EG',390,844,3],['es-ES',320,480,1],['el-GR',390,844,3],['ar-EG',320,568,2],['de-DE',320,480,1],['en-US',320,480,1],['es-ES',390,844,3],['zh-CN',448,320,2]);
const until=Date.parse('2026-12-27T05:22:30+08:00');
const check=(ok,issue)=>{if(!ok)throw Object.assign(new Error(),{issue})};
const food=/food|口粮|μερίδα|حصة|Essensration|comida/iu;
const toss=/^(THROW|扔出|ΠΕΤΑΞΕ|رمي|WERFEN|LANZAR)$/iu;
async function run(browser,i){
 const [locale,width,height,deviceScaleFactor]=cases[i];
 const key=`${locale}-${width}x${height}-${deviceScaleFactor}`;
 const file=dir+key+'.txt';check(!existsSync(file),'already run');
 const log=(...msg)=>appendFileSync(file,new Date().toISOString()+' '+msg.join(' ')+'\n');
 log(new Date().toISOString(),browser.version(),key);
 const ctx=await browser.newContext({locale,viewport:{width,height},deviceScaleFactor,serviceWorkers:'block'});
 const timer=setTimeout(()=>void ctx.close().catch(()=>{}),Math.min(120000,until-Date.now()));
 let stage='load',trial=false;let page;
 try{
 await ctx.route('**/*',route=>new URL(route.request().url()).origin===new URL(url).origin?route.continue():route.abort());
 await ctx.routeWebSocket('**/*',()=>{});
 page=await ctx.newPage();page.setDefaultTimeout(12000);
 const one=s=>page.locator(s).first();
 const shot=async name=>{if(trial&&page.url()===url)await page.screenshot({path:dir+key+'-'+name+'.png',scale:'css'})};
 const ready=async()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
 const see=async(s,click=false)=>{
 stage=s; const x=one(s);await x.waitFor();await ready();
 const box=()=>x.evaluate(b=>{const r=b.getBoundingClientRect();let hits=0;for(const a of [r.left+2,r.x+r.width/2,r.right-2])for(const y of [r.top+2,r.y+r.height/2,r.bottom-2])hits+=Number(b.contains(document.elementFromPoint(a,y)));return [hits,...[r.x,r.y,r.width,r.height].map(Math.round),b.scrollWidth-b.clientWidth,b.scrollHeight-b.clientHeight]});
 let m=await box();if(m[0]!==9){log('before-scroll',s,m);await shot('scroll-'+s.replace(/[^a-z-]/gi,''));await x.scrollIntoViewIfNeeded();await ready();m=await box()}
 log(click?'click':'check',s,m);check(m[0]===9,'hit-test');if(click)await x.click();
 };
 const press=s=>see(s,true);
 const tools=async n=>{stage='tools-'+n;await page.waitForFunction(async n=>{const tools=(await document.modelContext.getTools()).filter(t=>(t.source??t.window)===window&&t.origin===location.origin);return tools.length===n&&(!n||tools.some(t=>t.name==='observe'))},n,{polling:90});log('tools',n)};
 const execute=async(name,input={})=>{stage=name;return page.evaluate(async({name,input})=>{const mc=document.modelContext;const tool=(await mc.getTools()).find(t=>(t.source??t.window)===window&&t.origin===location.origin&&t.name===name);const r=await mc.executeTool(tool,input);return typeof r==='string'?JSON.parse(r):r},{name,input})};
 const read=async screen=>{const x=await execute('observe');log('read',x.state,x.screen??'field');check(x.state==='ready'&&(x.screen??'field')===screen,'unexpected-screen');return x};
 const act=async(name,prev,next,pick)=>{stage=name;const choice=pick?prev.choices.find(c=>pick.test(c.label.trim())):null;check(!pick||choice,'choice-unavailable');const requestId=crypto.randomUUID();const r=await execute(name,{requestId,revision:prev.revision,...(choice?{id:choice.id}:{})});log(name,r.status);if(r.status==='interrupted'&&name==='use_item'){await one('.pd-toast').waitFor();await ready();return read('target')}
 check(r.status==='settled'&&r.requestId===requestId&&r.revision!==prev.revision,'not-settled');const after=await read(next);check(after.revision===r.revision,'changed');return after};
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:20000});await one('.pd-dashboard-item').waitFor({timeout:30000});await one('.pd-trial-notice').waitFor();check(page.url()===url,'not-trial');trial=true;
 await tools(0);for(const s of ['.pd-dashboard-item','.pd-start-actions button','dialog[open] .pd-story']){stage=s;await one(s).click({timeout:40000});log(s)}
 stage='hud';await one('.pd-hud').waitFor({timeout:30000});await one('.pd-interlevel').waitFor({state:'detached'});stage='dungeon-story';await one('dialog[open] .pd-story').waitFor();await page.keyboard.press('Escape');await one('dialog[open]').waitFor({state:'detached'});await one('button.pd-webmcp').waitFor();
 const marker=await one('.pd-trial-marker').innerText();check(/Προσωρινή|جولة|Temporäres|Temporary|Prueba|临时/.test(marker),'marker');log('locale',await page.evaluate(()=>[navigator.language,document.documentElement.lang,innerWidth,innerHeight,devicePixelRatio]));
 await press('.pd-menu');await press('dialog.pd-window[open] button.pd-button');await one('.pd-settings').waitFor();await shot('settings');await press('.pd-webmcp-setting');await one('dialog.pd-webmcp[open]').waitFor();await shot('modes');await see('.pd-webmcp-off[aria-pressed=true]');await see('.pd-webmcp-operate');await press('.pd-webmcp-read');await page.keyboard.press('Escape');await tools(1);await read('field');await shot('readonly');
 await press('.pd-inventory .pd-tool');await one('.pd-bag').waitFor();await ready();await tools(1);await shot('readbag');await read('bag');await press('dialog[open] .pd-webmcp-stop');await tools(0);check(await one('.pd-bag').isVisible(),'bag-closed');await page.keyboard.press('Escape');await one('dialog[open]').waitFor({state:'detached'});
 await press('button.pd-webmcp');await press('.pd-webmcp-operate');await one('.pd-webmcp-risk').waitFor();await tools(0);await shot('risk');await press('.pd-webmcp-allow');await tools(9);await shot('active');await see('.pd-webmcp-mode');await see('.pd-webmcp-stop');await see('.pd-webmcp-down');await see('.pd-menu');await see('.pd-inventory .pd-tool');
 const bag=await act('open_bag',await read('field'),'bag');await shot('bag');await see('dialog[open] .pd-webmcp-mode');await see('dialog[open] .pd-webmcp-stop');
 const item=await act('choose_item',bag,'item',food);await shot('item');await see('dialog[open]:has(.pd-actions) .pd-webmcp-stop');
 const target=await act('use_item',item,'target',toss);await shot('target');await see('.pd-webmcp-stop');await see('.pd-toast button');
 await act('choose_target',target,'field',target.choices.some(c=>c.label.includes('floor'))?/floor/:/./);await one('.pd-toast').waitFor({state:'detached'});await shot('thrown');
 await press('.pd-webmcp-down');await tools(1);await read('field');await press('.pd-webmcp-stop');await tools(0);await see('button.pd-webmcp');log('OK');console.log(key,'OK');
 }catch(e){log('FAIL',stage,e.issue??e.name);console.log(key,'FAIL',stage,e.issue??e.name);if(trial&&page?.url()===url)await page.screenshot({path:dir+key+'-failure.png',scale:'css'}).catch(()=>{});process.exitCode=1}
 finally{clearTimeout(timer);await ctx.close();log('context closed')}
}
if(Date.now()<until-30000){const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-features=WebMCP','--disable-background-networking','--disable-component-update','--no-proxy-server','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']});try{for(const arg of process.argv.slice(2)){if(Date.now()>until-30000)break;await run(browser,Number(arg))}}finally{await browser.close();console.log('browser closed')}}
