// 在浏览器里查含剧透的页面（首领页）：读者选“显示内容”以前，从哪里进来都看不到内容；选了以后看得到。
// 页面用存下的取数结果生成，由本文件起的服务器发出，不需要打包。没有可用的浏览器时跳过。新写的。

import { readFileSync } from 'node:fs';
import { createServer, type ServerResponse } from 'node:http';
import { stripTypeScriptTypes } from 'node:module';
import { fileURLToPath } from 'node:url';
import { type Browser, type BrowserContext, chromium, type Page } from 'playwright';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { generateSite, type Site } from '../../src/wiki/core/site.ts';
import { storedCollect, TEST_ATLAS } from '../../src/wiki/core/testing.ts';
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

describe.skipIf(unavailable !== null)('含剧透的页面', { timeout: 120_000 }, () => {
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
      atlas: TEST_ATLAS,
      // 只生成用得到的页面，慢的机器上也快。
      categories: ['layout', 'potions-scrolls', 'bosses-characters', 'badges'],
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

  async function open(
    options: { javaScript?: boolean; blocked?: boolean; noNavigation?: boolean } = {},
  ): Promise<Page> {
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
    if (options.noNavigation === true) {
      // 没有 Navigation API 的浏览器。
      await context.addInitScript(() => {
        Object.defineProperty(window, 'navigation', { value: undefined });
      });
    }
    const page = await context.newPage();
    page.setDefaultTimeout(30_000);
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

  it('带徽章锚点进徽章页，显示内容以后到那个徽章', async () => {
    const page = await open();
    for (const anchor of ['level-reached-4', 'piranhas']) {
      await page.goto(`${base}wiki/original/zh-Hans/badges/#${anchor}`);
      expect(await page.locator(`#${anchor}`).isVisible()).toBe(false);
      await showButton(page).click();
      expect(await page.evaluate(() => document.activeElement?.id)).toBe(anchor);
      const top = (await page.locator(`#${anchor}`).boundingBox())?.y ?? -1;
      expect(top).toBeGreaterThanOrEqual(0);
      expect(top).toBeLessThan(100);
      await page.getByRole('button', { name: '收起内容，下次先提示我' }).click();
    }
  });

  it('没有锚点时焦点移到内容上，页面停在开头', async () => {
    const page = await open();
    await page.goto(`${base}${BOSSES}`);
    await showButton(page).click();
    expect(await page.evaluate(() => document.activeElement?.className)).toBe('spoiler-content');
    expect(await page.evaluate(() => scrollY)).toBe(0);
  });

  it('选过以后直接显示，换语言也是；点“收起内容”以后又提示', async () => {
    const page = await open();
    await page.goto(`${base}${BOSSES}`);
    await showButton(page).click();
    await page.reload();
    expect(await shown(page)).toBe(true);
    await page.goto(`${base}wiki/original/bosses/`);
    expect(await shown(page)).toBe(true);

    await page.goto(`${base}${BOSSES}`);
    await page.getByRole('button', { name: '收起内容，下次先提示我' }).click();
    expect(await shown(page)).toBe(false);
    expect(await page.evaluate(() => document.activeElement?.className)).toBe('spoiler-show');
    await page.reload();
    await expectNotice(page);
  });

  /** 打开一页，内容传到第一个条目的标题就停住。返回让它传完的函数。 */
  async function openHalf(page: Page, url: string): Promise<() => Promise<void>> {
    let finish: (() => void) | undefined;
    const held = new Promise<void>((resolve) => {
      hold = (end) => {
        finish = end;
        resolve();
      };
    });
    await page.goto(url, { waitUntil: 'commit' });
    await held;
    await page.locator('#goo').waitFor({ state: 'attached' });
    hold = null;
    return async () => {
      finish?.();
      await page.waitForLoadState('load');
    };
  }

  it('页面还没传完时：没选过的看不到已经传到的内容，选过的直接看到', async () => {
    const page = await open();
    let finish = await openHalf(page, `${base}${BOSSES}`);
    expect(await page.locator('#goo h2').isVisible()).toBe(false);
    await finish();
    await page.evaluate((key) => {
      localStorage.setItem(key, '1');
    }, KEY);
    await page.goto(`${base}wiki/original/zh-Hans/potions/`);
    finish = await openHalf(page, `${base}${BOSSES}`);
    expect(await page.locator('#goo h2').isVisible()).toBe(true);
    await finish();
  });

  it('页面还没传完时点“显示内容”：传完以后到锚点那一节', async () => {
    const page = await open();
    const finish = await openHalf(page, `${base}${BOSSES}#tengu`);
    await showButton(page).click();
    expect(await page.evaluate(() => document.activeElement?.className)).toBe('spoiler-content');
    await finish();
    expect(await page.evaluate(() => document.activeElement?.id)).toBe('tengu');
  });

  it('页面还没传完时点“显示内容”又滚动过：传完以后不再滚到锚点', async () => {
    const page = await open();
    await page.setViewportSize({ width: 390, height: 300 });
    const finish = await openHalf(page, `${base}${BOSSES}#goo`);
    await showButton(page).click();
    // 数本页脚本以后还滚不滚。不查最后停在哪里：浏览器自己在载入完时也会跳一次锚点。
    await page.evaluate(() => {
      scrollTo(0, 0);
      Element.prototype.scrollIntoView = () => {
        document.body.dataset['pulled'] = '';
      };
    });
    await finish();
    expect(await page.locator('body').getAttribute('data-pulled')).toBeNull();
  });

  it('停在提示上时点本页的搜索结果：滚到提示，焦点在“显示内容”上', async () => {
    const page = await open();
    await page.setViewportSize({ width: 390, height: 300 });
    await page.goto(`${base}${BOSSES}`);
    await page.locator('search input').fill('天狗');
    await page.locator('search .results a').first().click();
    await expect
      .poll(() => page.evaluate(() => document.activeElement?.className))
      .toBe('spoiler-show');
    const top = (await page.locator('.spoiler-notice').boundingBox())?.y ?? -1;
    expect(Math.abs(top)).toBeLessThan(10);
  });

  /** 在新标签页里打开首领页：没有上一页。直接用 newPage 开的页面前面还有一条空白页的记录。 */
  async function newTab(options: { noNavigation?: boolean } = {}): Promise<Page> {
    const first = await open(options);
    await first.goto(`${base}wiki/original/zh-Hans/potions/`);
    const opened = first.context().waitForEvent('page');
    await first.evaluate((url) => window.open(url, '_blank', 'noopener'), `${base}${BOSSES}`);
    const tab = await opened;
    tab.setDefaultTimeout(30_000);
    await tab.waitForLoadState('load');
    return tab;
  }

  const wikiHome = (page: Page) => page.getByRole('link', { name: '回 Wiki 首页' });

  async function searchTengu(page: Page): Promise<void> {
    await page.locator('search input').fill('天狗');
    await page.locator('search .results a').first().click();
    await page.waitForURL(`${base}${BOSSES}#tengu`);
  }

  it('没有上一页、地址换过锚点时，“回 Wiki 首页”照样去首页', async () => {
    for (const noNavigation of [false, true]) {
      const tab = await newTab({ noNavigation });
      await searchTengu(tab);
      // 没有 Navigation API 时分不清历史记录是不是只差锚点，按钮写“返回上一页”。
      await tab.locator('.spoiler-back').click();
      await tab.waitForURL(`${base}wiki/original/zh-Hans/`);
    }
  });

  it('去过别的页面又后退到第一条记录时，“返回”不是点了没反应', async () => {
    const tab = await newTab();
    await tab.goto(`${base}wiki/original/zh-Hans/potions/`);
    await tab.goBack();
    await wikiHome(tab).click();
    await tab.waitForURL(`${base}wiki/original/zh-Hans/`);
  });

  it('点过“返回”以后目录链接照常', async () => {
    const tab = await newTab({ noNavigation: true });
    await searchTengu(tab);
    await tab.locator('.spoiler-back').click();
    await tab.waitForURL(`${base}wiki/original/zh-Hans/`);
    await tab.goBack();
    await showButton(tab).click();
    await tab.locator('.contents a', { hasText: '天狗' }).click();
    await tab.waitForTimeout(1500);
    expect(tab.url()).toBe(`${base}${BOSSES}#tengu`);
  });

  it('从别的网站过来的，“返回”回到那个网站，本页换过锚点也一样', async () => {
    const page = await open();
    await page.goto(elsewhere);
    await page.locator('a').click();
    await page.waitForURL(`${base}${BOSSES}#tengu`);
    await page.evaluate(() => {
      location.hash = 'yog';
    });
    await page.getByRole('link', { name: '返回上一页' }).click();
    await page.waitForURL(elsewhere);
  });

  it('“返回”回到上一页；没有上一页时去 wiki 首页', async () => {
    const tab = await newTab();
    await wikiHome(tab).click();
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
    const box = page.getByRole('checkbox', { name: '显示内容' });
    await box.focus();
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    expect(await box.evaluate((one) => getComputedStyle(one).opacity)).toBe('1');
    await box.press('Space');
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
