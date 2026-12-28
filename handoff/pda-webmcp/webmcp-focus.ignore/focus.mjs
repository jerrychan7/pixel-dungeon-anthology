import { appendFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { setTimeout as delay } from 'node:timers/promises';

// 只记录浏览器状态、工具计数及比较结果，不记录工具参数、观察或存档。
for (const k of Object.keys(process.env)) {
  if (/^(DEBUG|PWDEBUG|PLAYWRIGHT_DEBUG|NODE_DEBUG|PW_TEST|PLAYWRIGHT_TRACE)/i.test(k)) delete process.env[k];
}
const { chromium } = await import('playwright');
const pw = createRequire(import.meta.url)('playwright/package.json').version;
const until = Date.parse('2026-12-27T05:22:30+08:00');
const budget = Math.min(155000, until - Date.now());
if (budget < 150000) throw new Error('Outside this trial window');
const url = 'http://127.0.0.1:5378/original/?webmcp=trial';
const origin = new URL(url).origin;
const log = (step, details = {}) => {
  const line = JSON.stringify({ at: new Date().toISOString(), step, ...details });
  appendFileSync(new URL('./checks.jsonl', import.meta.url), line + '\n');
  console.log(line);
};
let browser, stage = 'launch', closing, errors = 0, blocked = 0;
const ensure = (ok, label) => { if (!ok) {stage = label; throw new Error('check');} };
const close = async () => {
  if (browser && !closing) closing = browser.close().then(() => log('browser closed', { disconnected: !browser.isConnected() }));
  await closing;
};
const guard = setTimeout(async () => {
  process.exitCode = 1;
  log('deadline', { stage });
  await close();
}, budget);
try {
  browser = await chromium.launch({ channel: 'chrome', headless: true, timeout: 18000,
    args: ['--enable-features=WebMCP', '--disable-background-networking', '--disable-sync',
      '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'] });
  log('versions', { node: process.version, playwright: pw, chrome: browser.version() });
  const ctx = await browser.newContext({ serviceWorkers: 'block', locale: 'en-US', viewport: {width:390, height:844} });
  await ctx.route('**/*', route => {
    const r = route.request();
    if (new URL(r.url()).origin === origin && (!r.isNavigationRequest() || r.url() === url)) return route.continue();
    blocked++;
    return route.abort();
  });
  await ctx.routeWebSocket('**/*', ws => {
    if (new URL(ws.url()).origin === 'ws://127.0.0.1:5378') ws.connectToServer();
    else {blocked++; void ws.close();}
  });
  const page = await ctx.newPage();
  page.setDefaultTimeout(10000);
  page.on('pageerror', e => { if (e.message !== '__ENTRY_FAILURE_TEXT__ is not defined') errors++; });
  stage = 'trial';
  await page.goto(url, {timeout:35000, waitUntil:'domcontentloaded'});
  await page.locator('.pd-dashboard-item').first().waitFor({timeout:25000});
  ensure(page.url() === url, 'wrong URL');
  await page.locator('.pd-trial-notice').first().waitFor();
  const click = selector => page.locator(selector).first().click();
  const state = () => page.evaluate(() => ({ focused: document.hasFocus(), visibility: document.visibilityState }));
  const tools = () => page.evaluate(async () => (await document.modelContext.getTools())
    .filter(t => (t.source ?? t.window) === window && t.origin === location.origin).map(t => t.name).sort());
  const waitTools = async count => {
    const end = Date.now()+6000;
    do {
      const names = await tools();
      if (names.length === count) return names;
      await delay(100);
    } while (Date.now() < end);
    ensure(false, 'tool count ' + count);
  };
  ensure((await tools()).length === 0,'not off');
  stage = 'enter dungeon';
  await click('.pd-dashboard-item');
  await click('.pd-start-actions button');
  await click('dialog[open] .pd-story');
  await page.locator('.pd-story').waitFor({state:'detached'});
  await page.locator('.pd-hud').waitFor();
  await page.locator('.pd-interlevel').waitFor({state:'detached'});
  if (await page.locator('dialog[open] .pd-story').count()) await click('dialog[open] .pd-story');
  await page.locator('dialog[open]').waitFor({state:'detached'});
  await page.locator('.pd-trial-marker').first().waitFor();
  stage = 'consent';
  await click('.pd-menu');
  await click('dialog.pd-window[open] button.pd-button');
  await page.locator('.pd-settings').waitFor();
  await click('.pd-webmcp-setting');
  await page.locator('dialog.pd-webmcp[open]').waitFor();
  await click('.pd-webmcp-read');
  await page.keyboard.press('Escape');
  ensure((await waitTools(1))[0] === 'observe','only read');
  await click('.pd-webmcp-mode');
  await click('.pd-webmcp-operate');
  await waitTools(0);
  await click('.pd-webmcp-allow');
  const names = await waitTools(9);
  ensure(names.includes('observe') && names.includes('wait_once'),'required tools');
  log('trial confirmed; consent via settings', {tools:names.length, ...await state()});

  stage = 'prepare';
  const dev = await ctx.newCDPSession(page);
  const {frameTree} = await dev.send('Page.getFrameTree');
  const counts = {added:0,removed:0};
  for (const event of ['Added','Removed']) {
    dev.on('WebMCP.tools'+event, ({tools}) => {
      counts[event.toLowerCase()] += tools.filter(t => t.frameId === frameTree.frame.id).length;
    });
  }
  await dev.send('WebMCP.enable');
  const trace = await page.evaluateHandle(() => {
    const events = [];
    const collect = e => events.push({ event:e.type, trusted:e.isTrusted, focused:document.hasFocus(), visibility:document.visibilityState });
    window.addEventListener('focus',collect);
    window.addEventListener('blur',collect);
    document.addEventListener('visibilitychange',collect);
    return events;
  });
  const snapshot = async step => {
    const s = await state();
    const events = await trace.evaluate(events => events.splice(0));
    log(step, { ...s, ...counts, events });
    return { ...s, events };
  };
  const hold = async () => page.evaluateHandle(async () => {
    const api = document.modelContext;
    const list = (await api.getTools()).filter(t => (t.source ?? t.window) === window && t.origin === location.origin);
    const tool = list.find(t=>t.name==='observe');
    const raw = await api.executeTool(tool,{});
    const r = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (r?.state !== 'ready' || !r.revision || r.screen) throw new Error('before not ready');
    return { tool, revision:r.revision };
  });
  const oldHandle = h => h.evaluate(async ({tool}) => {
    try {
      const raw = await document.modelContext.executeTool(tool,{});
      if (raw === null) return 'null';
      const r = typeof raw === 'string' ? JSON.parse(raw) : raw;
      return ['denied','stale','busy','ready'].includes(r?.status ?? r?.state) ? r.status ?? r.state : 'other';
    } catch(e) {return e instanceof DOMException ? e.name : 'exception';}
  });
  const before = await hold();
  const start = await snapshot('before switch; observe ready');
  ensure(start.focused && start.visibility === 'visible','no initial focus');
  const baseline = {...counts};
  stage = 'disable focus emulation';
  await dev.send('Emulation.setFocusEmulationEnabled',{enabled:false});
  await snapshot('emulation disabled');
  stage = 'switch to blank';
  const blank = await ctx.newPage();
  ensure(blank.url() === 'about:blank','not blank');
  const blankDev = await ctx.newCDPSession(blank);
  await blankDev.send('Emulation.setFocusEmulationEnabled',{enabled:false});
  await blank.bringToFront();
  await delay(350);
  const away = await snapshot('blank in front');
  log('blank state',await blank.evaluate(() => ({ focused:document.hasFocus(), visibility:document.visibilityState })));
  const changed = !away.focused || away.visibility !== 'visible';
  let awayCount, awayOld;
  if (changed) {
    stage = 'while away';
    try { awayCount = (await tools()).length; } catch { awayCount = 'unavailable'; }
    awayOld = await oldHandle(before);
    log('while away', { tools:awayCount, previousObserve:awayOld });
  }
  stage = 'return';
  await page.bringToFront();
  await delay(350);
  let back = await snapshot('game in front');
  if (!back.focused || back.visibility !== 'visible') {
    await dev.send('Emulation.setFocusEmulationEnabled',{enabled:true});
    await delay(300);
    back = await snapshot('Playwright emulation restored');
  }
  ensure(changed,'no observable focus or visibility loss');
  ensure(back.focused && back.visibility === 'visible','no return');
  const fresh = await waitTools(9);
  ensure(fresh.join() === names.join(), 'different tools');
  const previousObserve = await oldHandle(before);
  log('rediscovered without UI input', { tools:fresh.length, previousObserve, added:counts.added-baseline.added, removed:counts.removed-baseline.removed });
  stage = 'new observation and stale revision';
  const result = await before.evaluate(async ({revision}) => {
    const api = document.modelContext;
    const run = async (name, args) => {
      const t = (await api.getTools()).find(t => (t.source ?? t.window) === window && t.origin === location.origin && t.name === name);
      const raw = await api.executeTool(t,args);
      return typeof raw === 'string' ? JSON.parse(raw) : raw;
    };
    const first = await run('observe',{});
    const changed = first?.state === 'ready' && !!first.revision && first.revision !== revision;
    if (!changed) return {newReady:first?.state === 'ready',changed};
    const old = await run('wait_once',{requestId:crypto.randomUUID(),revision});
    const reread = await run('observe',{});
    return { newReady:true, changed, oldVersion:['stale','denied','busy','settled'].includes(old?.status) ? old.status : 'other',
      repeatedReady:reread?.state === 'ready', stable:reread?.revision === first.revision };
  });
  log('checks', { ...result, blocked, errors });
  ensure(away.events.some(e => e.event === 'blur' && e.trusted && !e.focused) && back.events.some(e => e.event === 'focus' && e.trusted && e.focused), 'missing browser focus event');
  ensure(awayCount === 0 && awayOld === 'NotFoundError' && previousObserve === 'NotFoundError' && result.oldVersion === 'stale' && result.stable && result.repeatedReady && !errors, 'unexpected results');
  log('focus checks passed');
  stage = 'release protocol sessions';
  await dev.send('WebMCP.disable');
  await Promise.all([dev.detach(),blankDev.detach(),before.dispose(),trace.dispose()]);
  stage = 'close context';
  await ctx.close();
  log('context closed');
  stage = 'close browser';
} catch (e) {
  log('failed', {stage,kind:e?.name, line:e.stack?.match(/focus\.mjs:\d+/)?.[0], blocked, errors});
  process.exitCode = 1;
} finally {
  await close();
  clearTimeout(guard);
}
