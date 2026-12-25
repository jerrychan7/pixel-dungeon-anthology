// 在浏览器里查含剧透的页面（首领页）：读者选“显示内容”以前，从哪里进来都看不到内容；选了以后看得到。
// 页面用存下的取数结果生成，由本文件起的服务器发出，不需要打包。没有可用的浏览器时跳过。新写的。

import { readFileSync } from 'node:fs';
import { createServer, type ServerResponse } from 'node:http';
import { stripTypeScriptTypes } from 'node:module';
import { fileURLToPath } from 'node:url';
import { type Browser, type BrowserContext, chromium, type Page } from 'playwright';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { generateSite, type Site } from '../../src/wiki/core/site.ts';
import { storedCollect } from '../../src/wiki/core/testing.ts';
import { browserUnavailable, wantsBundled } from '../lib/test-browser.ts';
import { wikiLanguages } from './load.ts';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const BOSSES = 'wiki/original/zh-Hans/bosses/';
const KEY = 'pixel-dungeon-anthology:original:wiki-spoiler:bosses';

const unavailable = await browserUnavailable();

function send(response: ServerResponse, type: string, body: string): void {
  response.writeHead(200, {
    'Content-Type': `${type}; charset=utf-8`,
    'Cache-Control': 'no-store',
  });
  response.end(body);
}

// 浏览器脚本只去掉类型就能运行。
function script(name: string): string {
  return stripTypeScriptTypes(readFileSync(`${ROOT}src/wiki/layout/${name}.ts`, 'utf8'));
}

describe.skipIf(unavailable !== null)('含剧透的页面', { timeout: 60_000 }, () => {
  let site: Site;
  let browser: Browser | undefined;
  let base = '';
  let elsewhere = '';
  /** 不为空时，页面发到第一个条目标题后面就停住，调用它才发完。 */
  let hold: ((finish: () => void) => void) | null = null;
  const contexts: BrowserContext[] = [];

  const server = createServer((request, response) => {
    const path = decodeURIComponent(new URL(request.url ?? '/', 'http://x').pathname).slice(1);
    const page = site.pages.find((one) => one.path === `${path}index.html`);
    if (path === 'results') {
      // 代替搜索引擎的结果页。
      send(response, 'text/html', `<a href="${base}${BOSSES}#tengu">result</a>`);
    } else if (page !== undefined && hold !== null) {
      const cut = page.html.indexOf('</h2>', page.html.indexOf('<section id="goo">'));
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      response.write(page.html.slice(0, cut));
      hold(() => response.end(page.html.slice(cut)));
    } else if (page !== undefined) {
      send(response, 'text/html', page.html);
    } else if (path === 'assets/wiki-client.js') {
      send(response, 'text/javascript', script('client').replace("'./search'", "'./search.js'"));
    } else if (path === 'assets/search.js') {
      send(response, 'text/javascript', script('search'));
    } else if (site.files.has(path)) {
      const type = path.endsWith('.css') ? 'text/css' : 'application/json';
      send(response, type, site.files.get(path) ?? '');
    } else {
      response.writeHead(204).end();
    }
  });

  beforeAll(async () => {
    site = generateSite({
      languages: await wikiLanguages(ROOT.slice(0, -1), ['en', 'zh-Hans']),
      siteUrl: 'https://example.test/',
      collect: storedCollect,
    });
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
    const address = server.address();
    if (address === null || typeof address === 'string') throw new Error('服务器没有端口。');
    base = `http://127.0.0.1:${address.port}/`;
    // 换一个主机名就是另一个网站。
    elsewhere = `http://localhost:${address.port}/results`;
    browser = await chromium.launch({ channel: wantsBundled() ? 'chromium' : 'chrome' });
  }, 300_000);

  afterEach(async () => {
    hold = null;
    await Promise.all(contexts.splice(0).map((context) => context.close()));
  });

  afterAll(async () => {
    await browser?.close();
    server.closeAllConnections();
    server.close();
  });

  async function open(options: { javaScript?: boolean; blocked?: boolean } = {}): Promise<Page> {
    if (browser === undefined) throw new Error('浏览器没有启动。');
    const context = await browser.newContext({
      javaScriptEnabled: options.javaScript !== false,
      viewport: { width: 390, height: 844 },
    });
    contexts.push(context);
    if (options.blocked === true) {
      await context.addInitScript(() => {
        Object.defineProperty(window, 'localStorage', {
          get() {
            throw new DOMException('blocked', 'SecurityError');
          },
        });
      });
    }
    const page = await context.newPage();
    page.setDefaultTimeout(10_000);
    page.on('pageerror', (error) => {
      throw error;
    });
    return page;
  }

  /** 目录和每个条目是不是都看得到。一部分看得到、一部分看不到时抛错。 */
  async function shown(page: Page): Promise<boolean> {
    const seen = await Promise.all(
      (await page.locator('main section, main .contents').all()).map((one) => one.isVisible()),
    );
    expect(seen.length).toBeGreaterThan(0);
    expect(new Set(seen).size).toBe(1);
    return seen[0] === true;
  }

  const showButton = (page: Page) => page.getByRole('button', { name: '显示内容' });

  async function expectNotice(page: Page): Promise<void> {
    await page.waitForLoadState('load');
    expect(await shown(page)).toBe(false);
    expect(await page.locator('h1').isVisible()).toBe(true);
    expect(await showButton(page).isVisible()).toBe(true);
    // 读屏软件读到的树里也没有条目。
    expect(await page.locator('main').ariaSnapshot()).not.toContain('heading "天狗"');
  }

  it('直接打开、点导航、点首页的格子、点搜索结果、别处带锚点的链接、别的网站过来', async () => {
    const page = await open();
    await page.goto(`${base}${BOSSES}`);
    await expectNotice(page);

    await page.goto(`${base}wiki/original/zh-Hans/potions/`);
    await page.locator('.pages-menu summary').click();
    await page.locator('.pages-menu a', { hasText: '首领' }).click();
    await page.waitForURL(`${base}${BOSSES}`);
    await expectNotice(page);

    await page.goto(`${base}wiki/original/zh-Hans/`);
    await page.locator('.tiles a', { hasText: '首领' }).click();
    await page.waitForURL(`${base}${BOSSES}`);
    await expectNotice(page);

    await page.goto(`${base}wiki/original/zh-Hans/potions/`);
    await page.locator('search input').fill('天狗');
    await page.locator('search .results a').first().click();
    await page.waitForURL(`${base}${BOSSES}#tengu`);
    await expectNotice(page);

    await page.goto(`${base}wiki/original/zh-Hans/potions/`);
    await page.setContent(`<a href="${base}${BOSSES}#yog">x</a>`);
    await page.locator('a').click();
    await page.waitForURL(`${base}${BOSSES}#yog`);
    await expectNotice(page);

    await page.goto(elsewhere);
    await page.locator('a').click();
    await page.waitForURL(`${base}${BOSSES}#tengu`);
    await expectNotice(page);
  });

  it('按回车显示内容，焦点移到锚点指的那一节，并滚到它', async () => {
    const page = await open();
    await page.goto(`${base}${BOSSES}#tengu`);
    await showButton(page).press('Enter');
    expect(await shown(page)).toBe(true);
    expect(await showButton(page).isVisible()).toBe(false);
    expect(await page.evaluate(() => document.activeElement?.id)).toBe('tengu');
    const top = (await page.locator('#tengu').boundingBox())?.y ?? -1;
    expect(top).toBeGreaterThanOrEqual(0);
    expect(top).toBeLessThan(100);
  });

  it('没有锚点时焦点移到内容上，页面停在开头', async () => {
    const page = await open();
    await page.goto(`${base}${BOSSES}`);
    await showButton(page).click();
    expect(await page.evaluate(() => document.activeElement?.className)).toBe('spoiler-content');
    expect(await page.evaluate(() => scrollY)).toBe(0);
  });

  it('选过以后直接显示，换语言也是；点“下次先提示”以后又提示', async () => {
    const page = await open();
    await page.goto(`${base}${BOSSES}`);
    await showButton(page).click();
    await page.reload();
    expect(await shown(page)).toBe(true);
    await page.goto(`${base}wiki/original/bosses/`);
    expect(await shown(page)).toBe(true);

    await page.goto(`${base}${BOSSES}`);
    await page.getByRole('button', { name: '下次进这一页时先提示我' }).click();
    expect(await shown(page)).toBe(false);
    expect(await page.evaluate(() => document.activeElement?.className)).toBe('spoiler-show');
    await page.reload();
    await expectNotice(page);
  });

  it('页面还没传完时：没选过的看不到已经传到的内容，选过的直接看到', async () => {
    const page = await open();
    for (const chosen of [false, true]) {
      let finish: (() => void) | undefined;
      hold = null;
      if (chosen) {
        await page.goto(`${base}wiki/original/zh-Hans/potions/`);
        await page.evaluate((key) => {
          localStorage.setItem(key, '1');
        }, KEY);
      }
      const held = new Promise<void>((resolve) => {
        hold = (end) => {
          finish = end;
          resolve();
        };
      });
      await page.goto(`${base}${BOSSES}`, { waitUntil: 'commit' });
      await held;
      await page.locator('#goo').waitFor({ state: 'attached' });
      expect(await page.locator('#goo h2').isVisible()).toBe(chosen);
      finish?.();
      await page.waitForLoadState('load');
    }
  });

  it('“返回”回到上一页；没有上一页时去 wiki 首页', async () => {
    const first = await open();
    // 在新标签页里打开，没有上一页。直接用 newPage 开的页面前面还有一条空白页的历史记录。
    await first.goto(`${base}wiki/original/zh-Hans/potions/`);
    const opened = first.context().waitForEvent('page');
    await first.evaluate((url) => window.open(url, '_blank', 'noopener'), `${base}${BOSSES}`);
    const tab = await opened;
    await tab.getByRole('link', { name: '回 Wiki 首页' }).click();
    await tab.waitForURL(`${base}wiki/original/zh-Hans/`);

    const page = await open();

    await page.goto(`${base}wiki/original/zh-Hans/potions/`);
    await page.goto(`${base}${BOSSES}`);
    // 在提示上点了同一页的搜索结果，历史记录里多一条只差锚点的。
    await page.locator('search input').fill('天狗');
    await page.locator('search .results a').first().click();
    await page.waitForURL(`${base}${BOSSES}#tengu`);
    await page.getByRole('link', { name: '返回上一页' }).click();
    await page.waitForURL(`${base}wiki/original/zh-Hans/potions/`);
  });

  it('浏览器原样恢复页面时，别处已经选过的直接显示', async () => {
    const page = await open();
    await page.goto(`${base}${BOSSES}`);
    await expectNotice(page);
    await page.evaluate((key) => {
      localStorage.setItem(key, '1');
      dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
    }, KEY);
    expect(await shown(page)).toBe(true);
  });

  it('不许网站存数据时照样能看，只是不记', async () => {
    const page = await open({ blocked: true });
    await page.goto(`${base}${BOSSES}#tengu`);
    await expectNotice(page);
    expect(await page.locator('.spoiler-remember').isVisible()).toBe(false);
    await showButton(page).click();
    expect(await shown(page)).toBe(true);
    expect(await page.locator('.spoiler-again').isVisible()).toBe(false);
    await page.reload();
    await expectNotice(page);
  });

  it('没有脚本时先提示，勾上“显示内容”后看得到，键盘用空格', async () => {
    const page = await open({ javaScript: false });
    await page.goto(`${base}${BOSSES}#tengu`);
    expect(await shown(page)).toBe(false);
    await page.locator('label', { hasText: '显示内容' }).click();
    expect(await shown(page)).toBe(true);
    await page.getByRole('checkbox', { name: '显示内容' }).press('Space');
    expect(await shown(page)).toBe(false);
  });

  it('打印：没选显示时只印提示，选了以后印内容', async () => {
    const page = await open();
    await page.goto(`${base}${BOSSES}`);
    await page.emulateMedia({ media: 'print' });
    expect(await page.locator('#goo').isVisible()).toBe(false);
    expect(await page.locator('.spoiler-notice').isVisible()).toBe(true);
    expect(await showButton(page).isVisible()).toBe(false);
    await page.emulateMedia({ media: 'screen' });
    await showButton(page).click();
    await page.emulateMedia({ media: 'print' });
    expect(await page.locator('#goo').isVisible()).toBe(true);
    expect(await page.locator('.spoiler-again').isVisible()).toBe(false);
  });
});
