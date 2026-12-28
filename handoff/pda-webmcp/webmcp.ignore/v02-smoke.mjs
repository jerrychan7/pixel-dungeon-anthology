// 仅限独立的构建产物验证。服务器和临时 Chrome 使用同一条命令，结束即关。
import {resolve} from 'node:path';
import {createServer} from 'node:http';
import {serve,PREFIX} from '../scripts/lib/subpath-server.ts';
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {runTrial} from '../scripts/webmcp/client.ts';
const deadline = Date.parse('2026-12-27T07:10:00+08:00');
if (Date.now() >= deadline) throw new Error('此次验收时段已过');
const files=serve({directory:resolve('dist'),stale:0,down:false});
const server=createServer((req,res)=>{ req.url=PREFIX.slice(0,-1)+req.url;files.emit('request',req,res); });
await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve)});
const url=`http://127.0.0.1:${server.address().port}/original/?webmcp=trial`;
const origin=new URL(url).origin;
const browser=await chromium.launch({channel:'chrome',args:['--enable-features=WebMCP','--no-proxy-server']}).catch(e=>{server.close();throw e;});
try{
  const ctx=await browser.newContext({serviceWorkers:'block',locale:'en-US',viewport:{width:390,height:844},acceptDownloads:false});
  await ctx.route('**/*',route=>new URL(route.request().url()).origin===origin?route.continue():route.abort());
  await ctx.routeWebSocket('**/*',socket=>socket.close());
  const page=await ctx.newPage(); page.setDefaultTimeout(25000);
  const errors=[];page.on('pageerror',err=>{if(err.message==='__ENTRY_FAILURE_TEXT__ is not defined'){console.log('prior Windows placeholder');return}errors.push(err.name)});
  const click=selector=>page.locator(selector).first().click();
  const tools=n=>page.evaluate(async n=>{
    const end=performance.now()+18000;let consecutive=0;
    while(performance.now()<end){
      await new Promise(requestAnimationFrame);
      const items=(await document.modelContext.getTools()).filter(x=>x.origin===location.origin&&(x.source??x.window)===window);
      if(document.hasFocus()&&document.visibilityState==='visible'&&!document.querySelector('aside.pd-webmcp[aria-busy="true"]')&&items.length===n) consecutive++;else consecutive=0;
      if(consecutive>=2)return;
    }
    throw new Error('tool discovery failed');
  },n);
  const trial=async (goal,count)=>{const result=await runTrial(page,{url,goal,timeoutMs:18000}); console.log('trial',goal,result.status,result.writes);assert.equal(result.status,'done');assert.equal(result.writes,count)};
  try{
    const response=await page.goto(url,{timeout:18000});assert.equal(response?.status(),200);
    console.log('Chrome',browser.version(),'readOnly then inspect');
    await page.locator('.pd-trial-notice').waitFor();await tools(0);
    await click('.pd-dashboard-item');await click('.pd-start-actions button');await click('dialog[open] .pd-story');
    await page.locator('.pd-hud').waitFor();await page.locator('.pd-interlevel').waitFor({state:'detached'});
    await page.locator('dialog[open] .pd-story').waitFor();await page.keyboard.press('Escape');
    await page.locator('dialog[open]').waitFor({state:'detached'});
    await page.locator('.pd-trial-marker').waitFor();await click('button.pd-webmcp');await click('.pd-webmcp-read');await tools(1);await trial('health',0);
    await click('.pd-webmcp-mode');await click('.pd-webmcp-operate');await page.locator('.pd-webmcp-risk').waitFor();await tools(0);
    await click('.pd-webmcp-allow');await tools(9);await trial('inspect',2);
    await page.locator('.pd-actions').waitFor();const stop=page.locator('dialog.pd-window[open] .pd-webmcp-stop:visible').last();await stop.click();await tools(0);
    await page.reload();await page.locator('.pd-trial-notice').waitFor();await tools(0);assert.deepEqual(errors,[]);
    console.log('trial marker, 0-1-0-9-0, CDP, stop in item window, reload: OK');
  } finally {await ctx.close();}
} finally {server.closeAllConnections();server.close();await browser.close();console.log('smoke server and browser closed');}
