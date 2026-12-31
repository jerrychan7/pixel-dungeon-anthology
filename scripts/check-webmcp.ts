// 在装好的 Chrome 里查四个 WebMCP 工具能列出、能调用，失去焦点和开着开发者工具时仍在。全新编写。
// 用法：先开开发服务器或打包产物的预览，再
//   node scripts/check-webmcp.ts http://127.0.0.1:5173/original/?webmcp=trial
// 会开一个独立的临时 Chrome 窗口（不用你正开着的那个），查完关掉。

import assert from 'node:assert/strict';
import { type CDPSession, chromium, type Page } from 'playwright';

const NAMES = ['act', 'look', 'run', 'wiki'];

const [url] = process.argv.slice(2);
assert(url !== undefined, '用法：node scripts/check-webmcp.ts <测试局地址>');

/** 新开一个调试连接列出工具；连接建立时浏览器把现有的工具报一遍。 */
async function connect(page: Page) {
  const cdp = await page.context().newCDPSession(page);
  const tools = new Set<string>();
  cdp.on('WebMCP.toolsAdded', (event) => {
    for (const tool of event.tools) tools.add(tool.name);
  });
  cdp.on('WebMCP.toolsRemoved', (event) => {
    for (const tool of event.tools) tools.delete(tool.name);
  });
  await cdp.send('WebMCP.enable');
  const list = async (): Promise<string[]> => {
    await page.waitForTimeout(500);
    return [...tools].toSorted((a, b) => a.localeCompare(b));
  };
  return { cdp, list };
}

async function call(cdp: CDPSession, name: string, input: object): Promise<string> {
  const { frameTree } = await cdp.send('Page.getFrameTree');
  const done = new Map<string, unknown>();
  let wake = (): void => {};
  cdp.on('WebMCP.toolResponded', (event) => {
    done.set(event.invocationId, event.status === 'Completed' ? event.output : event);
    wake();
  });
  const { invocationId } = await cdp.send('WebMCP.invokeTool', {
    frameId: frameTree.frame.id,
    toolName: name,
    // Playwright 的类型把参数写成只有字符串，协议本身收任何 JSON 对象。
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    input: input as Record<string, string>,
  });
  while (!done.has(invocationId)) {
    await new Promise<void>((resolve) => {
      wake = resolve;
    });
  }
  const output = done.get(invocationId);
  const text = typeof output === 'string' ? output : JSON.stringify(output);
  console.log(`--- ${name} ${JSON.stringify(input)} (${text.length})\n${text.slice(0, 500)}`);
  return text;
}

const browser = await chromium.launch({
  channel: 'chrome',
  headless: false,
  args: ['--enable-features=WebMCP', '--auto-open-devtools-for-tabs', '--no-proxy-server'],
});
try {
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  console.log(`Chrome ${browser.version()}`);
  await page.goto(url, { timeout: 120_000 });
  await page.locator('.pd-dashboard-item').first().waitFor({ timeout: 120_000 });
  const { cdp, list } = await connect(page);
  assert.deepEqual(await list(), NAMES, '标题页上就应当有四个工具');
  // 标题页上没有英雄，看到的是页面和各职业的存档；用返回的 rev 开一局。
  const menu = await call(cdp, 'look', {});
  const first = /rev (\d+)/.exec(menu)?.[1];
  assert(first !== undefined, '标题页的 look 没有返回 rev');
  await call(cdp, 'act', { rev: Number(first), do: ['new warrior'] });
  await page.locator('.pd-hud').waitFor();
  const looked = await call(cdp, 'look', {});
  const rev = /rev (\d+)/.exec(looked)?.[1];
  assert(rev !== undefined, 'look 没有返回状态行');
  assert.match(await call(cdp, 'act', { rev: Number(rev), do: ['wait'] }), /turns 1/);
  // 开发服务器第一次生成 wiki 要十几秒，工具先回「还在生成」。
  let found = await call(cdp, 'wiki', { q: 'potions' });
  while (found.includes('still being generated')) {
    found = await call(cdp, 'wiki', { q: 'potions' });
  }
  assert.match(found, /potion|药/i);
  const code = 'await act(["wait"]); return (await look()).status.depth;';
  assert.match(await call(cdp, 'run', { code }), /value: 1[\s\S]*commands 1/);

  // 另开一页拿走焦点。
  const other = await context.newPage();
  await other.bringToFront();
  await page.evaluate('window.dispatchEvent(new Event("blur"))');
  await page.keyboard.press('a');
  assert.deepEqual(await list(), NAMES, '失去焦点以后工具应当还在');
  await other.close();
  await page.bringToFront();
  const again = await connect(page);
  assert.deepEqual(await again.list(), NAMES, '重新连接后应当仍列出四个工具');
  assert.match(await call(again.cdp, 'look', {}), /rev \d+/);
  // 脚本里开新局要换掉地牢画面，脚本自己接着跑。
  const swap = 'await act(["new mage"]); return (await look()).status.depth;';
  assert.match(await call(again.cdp, 'run', { code: swap }), /value: 1[\s\S]*commands 1/);
  assert.deepEqual(errors, []);
  console.log('通过');
} finally {
  await browser.close();
}
