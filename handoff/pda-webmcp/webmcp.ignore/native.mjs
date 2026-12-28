import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const plain = process.argv.includes('--default');
const language = process.argv.find(a=>a.startsWith('--lang='))?.slice(7)??(process.argv.includes('--zh')?'zh-CN':'en-US');
const browser = await chromium.launch({channel:'chrome',args:plain?[]:['--enable-features=WebMCP']});
try {
 const context = await browser.newContext({viewport:process.argv.includes('--small')?{width:320,height:480}:{width:390,height:844}, locale:language});
 const page = await context.newPage();
 page.setDefaultTimeout(25000);
 const shot=phase=>page.screenshot({path:`webmcp.ignore/${language}-${phase}.png`});
 const errors=[];
 page.on('pageerror',e=>{errors.push(e.message);console.log('error',e.message)});
 page.on('console',m=>{if(m.type()==='error')console.log('console.error',m.text().slice(0,180))});
 await page.goto(process.argv.includes('--built')?'http://127.0.0.1:5379/original/':'http://127.0.0.1:5378/original/',{timeout:120000});
 console.log('Version',browser.version(),'flag',!plain,'API',await page.evaluate(()=>['registerTool','getTools','executeTool'].map(k=>typeof document.modelContext?.[k])));
 const click=sel=>page.locator(sel).first().click();
 const tools=()=>page.evaluate(async()=> (await document.modelContext.getTools()).filter(t=>(t.source??t.window)===window&&t.origin===location.origin).map(t=>t.name).sort());
 const waitForTools=n=>page.waitForFunction(async n=>(await document.modelContext.getTools()).length===n,n);
 const call=(name,args)=>page.evaluate(async ({name,args})=>{const mc=document.modelContext; const t=(await mc.getTools()).find(t=>t.name===name);const raw=await mc.executeTool(t,args);if(typeof raw!=='string')throw new Error('unexpected result type');return JSON.parse(raw)},{name,args});
 const id = revision=>({revision,requestId:crypto.randomUUID()});
 const snapshot=async()=>{const r=await call('observe',{}); console.log('observe',r.state??r.status,JSON.stringify(r).length); assert.equal(r.state,'ready');assert.deepEqual(Object.keys(r).sort(),['hp','revision','state']);assert.equal(r.hp,await page.locator('.pd-hp').evaluate(m=>m.ariaValueNow+'/'+m.ariaValueMax));return r};
 const grant=async write=>{await click('button.pd-webmcp');await page.locator('dialog.pd-webmcp[open]').waitFor(); await shot('grant'); await click(write?'.pd-webmcp-once':'.pd-webmcp-read');await waitForTools(write?2:1);console.log('tools',await tools());};
 await page.locator('.pd-dashboard-item').first().waitFor({timeout:120000});
 if(!plain)assert.deepEqual(await tools(),[]);
 await click('.pd-dashboard-item');await click('.pd-start-actions button');
 await click('dialog[open] .pd-story');await page.locator('.pd-story').waitFor({state:'detached'});
 await page.locator('.pd-toolbar .pd-tool:not([aria-disabled])').first().waitFor();
 await page.locator('.pd-interlevel').waitFor({state:'detached'});
 console.log('after HUD',await page.locator('dialog[open]').count());
 if(await page.locator('dialog[open] .pd-story').count()) await click('dialog[open] .pd-story');
 await page.locator('dialog[open]').waitFor({state:'detached'});
 await shot('before');
 if(plain){assert.equal(await page.locator('.pd-webmcp').count(),0);await click('.pd-toolbar .pd-tool');await click('.pd-menu');await page.locator('dialog[open]').waitFor();console.log('default mode: wait button + game menu OK');}
 else {
  await page.locator('button.pd-webmcp').waitFor();assert.deepEqual(await tools(),[]);await shot('closed');
  await click('button.pd-webmcp');await page.locator('dialog.pd-webmcp[open]').waitFor();await page.keyboard.press('Escape');await page.locator('button.pd-webmcp').waitFor();
  await page.evaluate(()=>{window.testEvents=0;document.modelContext.addEventListener('toolchange',()=>window.testEvents++)});
  await grant(false);const first=await snapshot();const old=await page.evaluateHandle(async()=> (await document.modelContext.getTools())[0]);
  await click('aside.pd-webmcp button');await waitForTools(0);
  console.log('old reference',await page.evaluate(async t=>{try{return await document.modelContext.executeTool(t,{})===null?'null':'unexpected'}catch(e){return e.name}},old));
  await grant(true);let b=await snapshot();assert.notEqual(first.revision,b.revision);
  console.log('old reference after regrant',await page.evaluate(async t=>{try{const r=await document.modelContext.executeTool(t,{});return r===null?'null':JSON.parse(r).state}catch(e){return e.name}},old));
  await shot('once');
  assert.equal((await call('wait_once',id(first.revision))).status,'stale');
  const req=id(b.revision);const start=Date.now(); const pending=call('wait_once',req);
  await page.locator('.pd-webmcp-confirm').waitFor();await shot('confirm');
  assert.deepEqual(await call('observe',{}),{state:'busy'});
  await click('.pd-webmcp-confirm');const result=await pending;console.log('wait_once',result.status,Date.now()-start,JSON.stringify(result).length);
  assert.equal(result.status,'settled');assert.equal(result.requestId,req.requestId);assert.notEqual(result.revision,b.revision);
  assert.equal((await snapshot()).revision,result.revision);await shot('active');
  assert.equal((await call('wait_once',req)).status,'duplicate');assert.equal((await call('wait_once',id(result.revision))).status,'denied');
  await click('.pd-toolbar .pd-tool');await waitForTools(0); console.log('manual takeover OK');
  await grant(true);b=await snapshot();
  const ac=await page.evaluateHandle(()=>new AbortController());
  const aborted=page.evaluate(async({ac,req})=>{const mc=document.modelContext;const t=(await mc.getTools()).find(t=>t.name==='wait_once');try{return await mc.executeTool(t,req,{signal:ac.signal})}catch(e){return e.name}},{ac,req:id(b.revision)});
  await page.locator('.pd-webmcp-confirm').waitFor();await ac.evaluate(a=>a.abort());console.log('cancel before confirm',await aborted);await page.locator('.pd-webmcp-confirm').waitFor({state:'detached'});assert.equal((await snapshot()).revision,b.revision);
  await page.keyboard.press('Escape');await waitForTools(0);await page.locator('dialog[open]').waitFor();console.log('keyboard takeover OK');
  await page.keyboard.press('Escape'); await page.locator('dialog[open]').waitFor({state:'detached'});
  if(process.argv.includes('--loss')){
    await grant(true);b=await snapshot();
    const callResult=call('wait_once',id(b.revision)).catch(e=>({error:e.message}));
    await page.locator('.pd-webmcp-confirm').waitFor();
    await page.evaluate(()=>{const gl=document.querySelector('canvas.game-canvas').getContext('webgl2');window.loss=gl.getExtension('WEBGL_lose_context');if(!loss) throw new Error('no extension'); window.addEventListener('click',()=>loss.loseContext(),{once:true})});
    await click('.pd-webmcp-confirm'); const lost=await callResult; console.log('lost after submit',lost);assert.equal(lost.status,'unknown');await waitForTools(0);
    await page.evaluate(()=>loss.restoreContext());await grant(false);await snapshot();await click('aside.pd-webmcp button');console.log('restore OK');
  }
  if(process.argv.includes('--visibility')){
    await grant(true);const original=await snapshot();
    const other=await page.context().newPage();await other.bringToFront();
    const visible=await page.evaluate(()=>document.visibilityState);console.log('after switch to a second tab',visible);
    if(visible==='hidden'){assert.equal((await tools()).length,0);await page.bringToFront();await other.close();await grant(true);assert.equal((await call('wait_once',id(original.revision))).status,'stale');console.log('tab revoke OK');}
    else {
      await other.close();console.log('headless Chrome kept first page visible; skipping tab revoke check');
      const dev=await context.newCDPSession(page);
      await page.evaluate(()=>{window.checkVisibility=[];document.addEventListener('visibilitychange',()=>window.checkVisibility.push(document.visibilityState))});
      await dev.send('Page.setWebLifecycleState',{state:'frozen'});await dev.send('Page.setWebLifecycleState',{state:'active'});
      const sequence=await page.evaluate(()=>window.checkVisibility); console.log('CDP freeze/activate',sequence);
      if(sequence.includes('hidden')) {assert.equal((await tools()).length,0);await grant(true);assert.equal((await call('wait_once',id(original.revision))).status,'stale');console.log('native freeze revoke and stale rejected');}
    }
    await click('aside.pd-webmcp button');await waitForTools(0);
  }
  console.log('toolchange events',await page.evaluate(()=>window.testEvents));
  await page.reload();await page.locator('.pd-dashboard-item').first().waitFor();assert.deepEqual(await tools(),[]);console.log('reload OK');
 }
 assert.deepEqual(errors.filter(m=>m!=='__ENTRY_FAILURE_TEXT__ is not defined'),[]);
} finally {await browser.close()}
