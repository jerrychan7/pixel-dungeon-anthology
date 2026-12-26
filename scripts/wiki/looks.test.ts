// 在浏览器里查三种外观：默认是哪一种，读者选了以后各页、各语言、别的标签页和后退回来的页面都跟着变，
// 第一次画页面以前就换好；没有脚本、不许存数据时是默认的那种。没有可用的浏览器时跳过。新写的。

import { type Browser, type BrowserContext, chromium, type Page } from 'playwright';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { LANGUAGE_CODES } from '../../src/shared/languages.ts';
import { LOOKS } from '../../src/wiki/layout/looks.tsx';
import { browserUnavailable, wantsBundled } from '../lib/test-browser.ts';
import { openPage, type PageOptions, send, serveWiki, type WikiServer } from './test-server.ts';

const KEY = 'pixel-dungeon-anthology:wiki-look';
const WEAPONS = 'wiki/original/zh-Hans/weapons/';
const BOSSES = 'wiki/original/zh-Hans/bosses/';

const unavailable = await browserUnavailable();

describe.skipIf(unavailable !== null)('三种外观', { timeout: 120_000 }, () => {
  let server: WikiServer | undefined;
  let browser: Browser | undefined;
  let base = '';
  /** 不为空时，页面发到正文开头就停住，调用它才发完。 */
  let hold: ((finish: () => void) => void) | null = null;
  const contexts: BrowserContext[] = [];
  /** 为 true 时 wiki-head.js 取不到。 */
  let missing = false;
  /** 为 true 时页首和页面列表的共用文件取不到。 */
  let noShell = false;
  /** 共用文件晚这么多毫秒才给。 */
  let lateShell = 0;

  beforeAll(async () => {
    server = await serveWiki({
      categories: ['layout', 'equipment', 'monsters', 'bosses-characters', 'interface'],
      languages: ['en', 'zh-Hans', 'ar'],
      special(path, html, response) {
        if (
          (missing && path === 'assets/wiki-head.js') ||
          (noShell && path.startsWith('assets/wiki-shell-'))
        ) {
          response.writeHead(404).end();
          return true;
        }
        if (lateShell > 0 && path.startsWith('assets/wiki-shell-')) {
          const script = server?.site.files.get(path) ?? '';
          setTimeout(() => {
            send(response, 'text/javascript', script);
          }, lateShell);
          return true;
        }
        if (html === undefined || hold === null) {
          return false;
        }
        const cut = html.indexOf('<main');
        response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        response.write(html.slice(0, cut));
        hold(() => response.end(html.slice(cut)));
        return true;
      },
    });
    ({ base } = server);
    browser = await chromium.launch({ channel: wantsBundled() ? 'chromium' : 'chrome' });
  }, 300_000);

  afterEach(async () => {
    hold = null;
    missing = false;
    noShell = false;
    lateShell = 0;
    await Promise.all(contexts.splice(0).map((context) => context.close()));
  });

  afterAll(async () => {
    await browser?.close();
    server?.close();
  });

  const open = (options?: PageOptions): Promise<Page> => openPage(browser, contexts, options);

  const lookOf = (page: Page) => page.evaluate(() => document.documentElement.dataset['look']);

  const button = (page: Page) => page.getByRole('button', { name: '外观' });
  const choice = (page: Page, name: string) => page.getByRole('radio', { name });

  async function choose(page: Page, name: string): Promise<void> {
    await button(page).click();
    await choice(page, name).click();
    await page.keyboard.press('Escape');
  }

  /** 外观、浏览器工具栏的颜色、选中的一项和页面的底色都是这一种。 */
  async function expectLook(page: Page, name: string): Promise<void> {
    const look = LOOKS.find((one) => one.name === name);
    expect(await lookOf(page)).toBe(name);
    const seen = await page.evaluate(() => ({
      color: document.querySelector('meta[name="theme-color"]')?.getAttribute('content'),
      checked: [...document.querySelectorAll<HTMLInputElement>('input[name="look"]')]
        .filter((one) => one.checked)
        .map((one) => one.value),
      bar: getComputedStyle(document.documentElement).getPropertyValue('--bar'),
    }));
    expect(seen).toEqual({ color: look?.color, checked: [name], bar: look?.color });
  }

  it('没有选过时是走进地牢，存着不认识的名字时也是', async () => {
    const page = await open();
    await page.goto(`${base}${WEAPONS}`);
    await expectLook(page, 'dungeon');
    await page.evaluate((key) => {
      localStorage.setItem(key, 'nothing');
    }, KEY);
    await page.reload();
    await expectLook(page, 'dungeon');
  });

  it('用键盘换：打开时焦点在选中的一项上，方向键立刻换，按 Esc 收起后焦点回到按钮', async () => {
    const page = await open();
    await page.goto(`${base}${WEAPONS}`);
    await button(page).press('Enter');
    const focused = () => page.evaluate(() => document.activeElement?.getAttribute('value'));
    expect(await focused()).toBe('dungeon');
    await page.keyboard.press('ArrowDown');
    expect(await focused()).toBe('night');
    await expectLook(page, 'night');
    await page.keyboard.press('Escape');
    expect(await choice(page, '夜读').isVisible()).toBe(false);
    expect(await button(page).evaluate((one) => one === document.activeElement)).toBe(true);
  });

  it('选过以后刷新、换页、换语言、到目录页都是它', async () => {
    const page = await open();
    await page.goto(`${base}${WEAPONS}`);
    await choose(page, '羊皮纸');
    await expectLook(page, 'parchment');
    await page.reload();
    await expectLook(page, 'parchment');
    for (const path of [BOSSES, 'wiki/original/weapons/', 'wiki/original/ar/']) {
      await page.goto(`${base}${path}`);
      await expectLook(page, 'parchment');
    }
    await page.goto(`${base}wiki/`);
    expect(await lookOf(page)).toBe('parchment');
  });

  it('正文还没传来时就已经换好，不会先画一遍默认的外观', async () => {
    const page = await open();
    await page.goto(`${base}${WEAPONS}`);
    await choose(page, '羊皮纸');
    let finish: (() => void) | undefined;
    const held = new Promise<void>((resolve) => {
      hold = (end) => {
        finish = end;
        resolve();
      };
    });
    await page.goto(`${base}${BOSSES}`, { waitUntil: 'commit' });
    await held;
    await page.locator('#page-list').waitFor({ state: 'attached' });
    expect(await page.locator('main').count()).toBe(0);
    expect(await lookOf(page)).toBe('parchment');
    finish?.();
    await page.waitForLoadState('load');
    await expectLook(page, 'parchment');
  });

  it('别的标签页跟着换，清掉存的数据以后回到默认', async () => {
    const page = await open();
    await page.goto(`${base}${WEAPONS}`);
    const other = await page.context().newPage();
    await other.goto(`${base}${BOSSES}`);
    await choose(page, '夜读');
    await expect.poll(() => lookOf(other)).toBe('night');
    await expectLook(other, 'night');
    await page.evaluate(() => {
      localStorage.clear();
    });
    await expect.poll(() => lookOf(other)).toBe('dungeon');
  });

  it('后退、前进回来的页面是后来选的那种，浏览器原样恢复的也是', async () => {
    const page = await open();
    await page.goto(`${base}${WEAPONS}`);
    await page.goto(`${base}${BOSSES}`);
    await choose(page, '羊皮纸');
    await page.goBack();
    await expect.poll(() => lookOf(page)).toBe('parchment');
    await choose(page, '夜读');
    await page.goForward();
    await expect.poll(() => lookOf(page)).toBe('night');
    // 无头浏览器不一定原样恢复页面，这里直接发那个事件。
    await page.evaluate((key) => {
      localStorage.setItem(key, 'parchment');
      dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
    }, KEY);
    await expectLook(page, 'parchment');
  });

  it('不许存数据时是默认的外观，换了只管这一页', async () => {
    const page = await open({ blocked: true });
    await page.goto(`${base}${WEAPONS}`);
    await expectLook(page, 'dungeon');
    await choose(page, '夜读');
    await expectLook(page, 'night');
    await page.evaluate(() =>
      dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })),
    );
    await expectLook(page, 'night');
    await page.reload();
    await expectLook(page, 'dungeon');
  });

  /** 页首没插上时：只有两个链接；wiki 首页上有全部页面和语言链接。 */
  async function expectBare(page: Page): Promise<void> {
    await page.goto(`${base}${WEAPONS}`);
    expect(await page.locator('header, .side').count()).toBe(0);
    expect(await page.locator('.crumbs a').count()).toBe(2);
    expect(await page.locator('#longsword').count()).toBe(1);
    await page.locator('.crumbs .brand').click();
    await page.waitForURL(`${base}wiki/original/zh-Hans/`);
    expect(await page.locator('main a[href="bosses/"]').isVisible()).toBe(true);
    expect(await page.locator('footer a[data-language][lang="ar"]').isVisible()).toBe(true);
  }

  it('没有脚本时是默认的外观，页首没有按钮和页面列表，两个链接走得到全部页面和语言', async () => {
    const page = await open({ javaScript: false });
    await page.goto(`${base}${WEAPONS}`);
    expect(await page.locator('html').getAttribute('data-look')).toBe('dungeon');
    await expectBare(page);
  });

  it('共用文件取不到时和没有脚本一样，别的脚本照常运行，页面不抛错', async () => {
    noShell = true;
    const page = await open();
    await expectBare(page);
    // wiki-head.js 照常运行。
    expect(await page.locator('html[data-switchable]').count()).toBe(1);
  });

  it('宽屏时页首没插上，两个链接占满一行、带底色', async () => {
    noShell = true;
    const page = await open({ width: 1280 });
    await page.goto(`${base}${WEAPONS}`);
    const seen = await page.locator('.crumbs').evaluate((one) => ({
      width: one.getBoundingClientRect().width,
      background: getComputedStyle(one).backgroundColor,
    }));
    expect(seen.width).toBe(1280);
    expect(seen.background).not.toBe('rgba(0, 0, 0, 0)');
  });

  it('页首插上时 wiki 首页页脚的语言列表不显示', async () => {
    const page = await open();
    await page.goto(`${base}wiki/original/zh-Hans/`);
    expect(await page.locator('footer nav').isVisible()).toBe(false);
  });

  it('共用文件晚到时，第一次画面里就有页首', async () => {
    lateShell = 700;
    const page = await open();
    await page.context().addInitScript(() => {
      new MutationObserver((_, observer) => {
        if (document.querySelector('header') !== null) {
          document.documentElement.dataset['headerAt'] = String(performance.now());
          observer.disconnect();
        }
      }).observe(document, { childList: true, subtree: true });
    });
    await page.goto(`${base}${WEAPONS}`, { waitUntil: 'networkidle' });
    const seen = await page.evaluate(() => ({
      header: Number(document.documentElement.dataset['headerAt']),
      paint: performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? 0,
    }));
    expect(seen.header).toBeGreaterThan(600);
    expect(seen.paint).toBeGreaterThan(seen.header);
  });

  it('换外观的脚本取不到时是默认的外观，没有选外观的按钮', async () => {
    missing = true;
    const page = await open();
    await page.goto(`${base}${WEAPONS}`);
    expect(await page.locator('html').getAttribute('data-look')).toBe('dungeon');
    expect(await button(page).isVisible()).toBe(false);
  });

  it('wiki-client.js 取不到时语言那一栏里仍是全部语言的链接', async () => {
    const all = await serveWiki({
      categories: ['equipment'],
      languages: LANGUAGE_CODES,
      special(path, _html, response) {
        if (path !== 'assets/wiki-client.js') return false;
        response.writeHead(404).end();
        return true;
      },
    });
    try {
      const page = await open();
      await page.goto(`${all.base}${WEAPONS}`);
      await page.getByRole('button', { name: '语言' }).click();
      const items = page.locator('#language-list a[data-language]');
      expect(
        await items.evaluateAll((links) => links.map((a) => a.getAttribute('hreflang'))),
      ).toEqual([...LANGUAGE_CODES]);
      expect(await items.last().isVisible()).toBe(true);
      await page.locator('#language-list a[lang="ar"]').click();
      await page.waitForURL(`${all.base}wiki/original/ar/weapons/`);
    } finally {
      all.close();
    }
  });

  it('分类页的语言列表用键盘按 Tab 走到第一项', async () => {
    const page = await open();
    await page.goto(`${base}${WEAPONS}#longsword`);
    const languages = page.getByRole('button', { name: '语言' });
    await languages.press('Enter');
    const items = page.locator('#language-list a');
    expect(
      await items.evaluateAll((links) => links.map((a) => a.getAttribute('hreflang'))),
    ).toEqual(['en', 'zh-Hans', 'ar']);
    expect(await items.allTextContents()).toEqual(['English', '简体中文', 'العربية']);
    expect(await page.locator('#language-list a[aria-current="page"]').textContent()).toBe(
      '简体中文',
    );
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => document.activeElement?.textContent)).toBe('English');
    await page.locator('#language-list a[lang="ar"]').click();
    await page.waitForURL(`${base}wiki/original/ar/weapons/#longsword`);
  });

  it('换了以后正在看的那一段留在原处', async () => {
    const page = await open();
    await page.goto(`${base}${WEAPONS}`);
    await page.evaluate(() => {
      document.querySelector('#longsword')?.scrollIntoView();
    });
    const top = async () => (await page.locator('#longsword h2').boundingBox())?.y ?? -1;
    const before = await top();
    expect(before).toBeLessThan(200);
    // 焦点移到停在顶上的那一行时页面也不动。
    await button(page).focus();
    expect(await top()).toBe(before);
    await choose(page, '羊皮纸');
    expect(Math.abs((await top()) - before)).toBeLessThan(40);
  });

  it('宽屏时也留在原处：夜读的目录停在旁边，不能拿它当参照', async () => {
    const page = await open({ width: 1400 });
    for (const [path, id] of [
      ['armor/', 'mail-armor'],
      ['weapons/', 'longsword'],
    ] as const) {
      await page.goto(`${base}wiki/original/zh-Hans/${path}`);
      const top = async () => (await page.locator(`#${id} h2`).boundingBox())?.y ?? -1;
      for (const [from, to] of [
        ['夜读', '走进地牢'],
        ['夜读', '羊皮纸'],
        ['走进地牢', '夜读'],
      ] as const) {
        await choose(page, from);
        await page.evaluate((target) => {
          document.querySelector(`#${target}`)?.scrollIntoView();
        }, id);
        const before = await top();
        await choose(page, to);
        expect(Math.abs((await top()) - before), `${path} ${from}换成${to}`).toBeLessThan(40);
      }
    }
  });

  it('别的标签页里换了外观，这一页也留在原处', async () => {
    const page = await open();
    await page.goto(`${base}${WEAPONS}#longsword`);
    const top = async () => (await page.locator('#longsword h2').boundingBox())?.y ?? -1;
    const before = await top();
    const other = await page.context().newPage();
    await other.goto(`${base}${BOSSES}`);
    await choose(other, '夜读');
    await expect.poll(() => lookOf(page)).toBe('night');
    expect(Math.abs((await top()) - before)).toBeLessThan(40);
  });

  it('滚下去以后用键盘走到页首第一行的链接时看得见它', async () => {
    const page = await open();
    await page.goto(`${base}${WEAPONS}`);
    await page.evaluate(() => {
      document.querySelector('#longsword')?.scrollIntoView();
    });
    await page.getByRole('button', { name: '全部页面' }).focus();
    await page.keyboard.press('Shift+Tab');
    const link = page.locator('.crumbs .brand');
    expect(await link.evaluate((one) => one === document.activeElement)).toBe(true);
    expect((await link.boundingBox())?.y).toBeGreaterThanOrEqual(0);
  });

  it('宽屏时页面列表停在旁边，不用打开', async () => {
    const page = await open({ width: 1280 });
    await page.goto(`${base}${WEAPONS}`);
    for (const { name } of LOOKS) {
      await page.evaluate((look) => {
        document.documentElement.dataset['look'] = look;
      }, name);
      expect(await page.locator('.side a[href$="/zh-Hans/bosses/"]').isVisible(), name).toBe(true);
      expect(await page.getByRole('button', { name: '全部页面' }).isVisible(), name).toBe(false);
      const list = await page.locator('.side').boundingBox();
      const title = await page.locator('.overview').boundingBox();
      expect((list?.x ?? 0) + (list?.width ?? 0), name).toBeLessThan(title?.x ?? 0);
    }
  });

  it('打开页面列表以后窗口变宽（平板转成横屏）：仍在窗口里，收起后停在旁边', async () => {
    const page = await open({ width: 800 });
    await page.goto(`${base}${WEAPONS}`);
    await page.getByRole('button', { name: '全部页面' }).click();
    await page.setViewportSize({ width: 1280, height: 800 });
    expect(await page.locator('.side').boundingBox()).toMatchObject({ y: 0, height: 800 });
    await page.keyboard.press('Escape');
    expect((await page.locator('.side').boundingBox())?.y).toBeGreaterThan(100);
  });

  it('总表格子里的标签各占一行，390 像素宽时整张表不用横向滚动', async () => {
    const page = await open();
    await page.goto(`${base}wiki/original/zh-Hans/monsters/`);
    // 萨满的伤害：近战一行，远程和它的数另起一行。
    const damage = page.locator('.overview tr:has(a[href="#shaman"]) td').nth(2);
    for (const { name } of LOOKS) {
      const seen = await page.evaluate((look) => {
        document.documentElement.dataset['look'] = look;
        const scroll = document.querySelector('.overview .scroll');
        return {
          labels: [...document.querySelectorAll('.overview small')].map(
            (one) => getComputedStyle(one).display,
          ),
          extra: (scroll?.scrollWidth ?? 0) - (scroll?.clientWidth ?? 0),
        };
      }, name);
      expect(new Set(seen.labels), name).toEqual(new Set(['block']));
      expect(seen.extra, name).toBeLessThanOrEqual(0);
      expect((await damage.innerText()).split('\n').length, name).toBeGreaterThan(1);
    }
  });

  it('条目的数值：名称里链接前面的空格还在，值太长时排到名称下面，不把名称挤成几行', async () => {
    const rows = [
      '<tr><th scope="row">Attacker: <a href="#a">Charmed</a></th><td>3–7 turns</td></tr>',
      '<tr><th scope="row">发光颜色</th><td>白色（闪得更快）</td></tr>',
      '<tr><th scope="row">每层捡到的概率</th><td>每个普通楼层约 80%</td></tr>',
      '<tr class="long"><th scope="row">每层捡到的概率</th><td>第 10 层一定有；第 2、7、12、17、22 层约 92%；其余各层约 65%；开启挑战以后只在有商店的楼层出现，别的楼层都没有</td></tr>',
    ].join('');
    for (const width of [390, 1280]) {
      const page = await open({ width });
      for (const path of ['zh-Hans/weapons/', 'ar/weapons/']) {
        await page.goto(`${base}wiki/original/${path}`);
        for (const { name } of LOOKS) {
          const seen = await page.evaluate(
            ({ look, html }) => {
              const root = document.documentElement;
              root.dataset['look'] = look;
              const body = document.querySelector('#longsword .facts tbody');
              if (body === null) {
                throw new Error('没有数值表');
              }
              body.innerHTML = html;
              // 按文字本身占的高度数行，不算格子的内边距。
              const lines = (cell: Element) => {
                const text = document.createRange();
                text.selectNodeContents(cell);
                const line = Number.parseFloat(getComputedStyle(cell).lineHeight);
                return Math.max(1, Math.round(text.getBoundingClientRect().height / line));
              };
              const cells = [...body.querySelectorAll('tr')].map((row) => [...row.children]);
              const text = body.querySelector('th')?.firstChild;
              if (!(text instanceof Text)) {
                throw new Error('名称里没有文字');
              }
              const space = document.createRange();
              space.setStart(text, text.length - 1);
              space.setEnd(text, text.length);
              const [label, value] = cells.at(-1) ?? [];
              return {
                space: space.getBoundingClientRect().width,
                labels: cells.map(([one]) => (one === undefined ? 0 : lines(one))),
                values: cells.slice(0, 2).map(([, one]) => (one === undefined ? 0 : lines(one))),
                below:
                  (value?.getBoundingClientRect().top ?? 0) -
                  (label?.getBoundingClientRect().bottom ?? 0),
                extra: root.scrollWidth - root.clientWidth,
              };
            },
            { look: name, html: rows },
          );
          const where = `${width} ${path} ${name}`;
          expect(seen.space, where).toBeGreaterThan(1);
          expect(seen.labels, where).toEqual([1, 1, 1, 1]);
          expect(seen.values, where).toEqual([1, 1]);
          expect(seen.below, where).toBeGreaterThan(-4);
          expect(seen.extra, where).toBeLessThanOrEqual(0);
        }
      }
    }
  });

  it('夜读的宽屏上目录总是展开，用 Tab 走不到收起它的那一行', async () => {
    const page = await open({ width: 1400 });
    await page.goto(`${base}wiki/original/zh-Hans/monsters/`);
    await choose(page, '夜读');
    const contents = page.locator('.contents');
    expect(await contents.locator('details').getAttribute('open')).toBeNull();
    expect(await contents.getByRole('link', { name: '豺狼萨满' }).isVisible()).toBe(true);
    expect(await contents.locator('summary').isVisible()).toBe(false);
  });

  it('点编号或截图上的一个部分，说明和图上的部分一起亮起来；点别处取消，页面不滚动', async () => {
    for (const width of [390, 1280]) {
      const page = await open({ width });
      await page.goto(`${base}wiki/original/zh-Hans/interface/screen/`);
      const seen = () =>
        page.evaluate(() => ({
          lit: document.querySelector('li:target')?.id ?? null,
          parts: [...document.querySelectorAll<HTMLElement>('[data-lit]')].map(
            (one) => one.dataset['part'],
          ),
          hash: location.hash,
          top: window.scrollY,
        }));
      const inView = (selector: string) =>
        page.locator(selector).evaluate((one) => {
          const { top, bottom } = one.getBoundingClientRect();
          return top >= 0 && bottom <= innerHeight;
        });

      await page.locator('.shot .number', { hasText: /^18$/ }).click();
      // 图上的编号、图上的框和列表里的编号。
      const lit = await seen();
      expect(lit).toMatchObject({ lit: 'backpack', hash: '#backpack' });
      expect(lit.parts).toEqual(['backpack', 'backpack', 'backpack']);
      expect(await inView('li:target')).toBe(true);
      await page.locator('li:target strong').click();
      expect(await seen()).toEqual(lit);

      // 带着锚点打开时也亮。
      await page.reload();
      await expect.poll(async () => (await seen()).parts).toEqual(lit.parts);

      // 等级在头像的角上，两个都点得到。
      for (const part of ['hero', 'level']) {
        await page.locator(`.area[data-part="${part}"]`).click({ position: { x: 5, y: 5 } });
        expect((await seen()).parts).toEqual([part, part, part]);
      }

      await page.locator('li#search .number').click();
      expect((await seen()).parts).toEqual(['search', 'search', 'search']);
      expect(await inView('.area[data-lit]')).toBe(true);
      const { top } = await seen();
      // 直接发事件：click() 会先把图滚到屏幕里，看不出页面自己动没动。
      await page.locator('.shot img').dispatchEvent('click');
      await expect.poll(seen).toEqual({ lit: null, parts: [], hash: '', top });
    }
  });

  /** 假装浏览器不认识一样东西：把页面和样式表里写到它的地方换掉。 */
  async function pretend(page: Page, change: (text: string) => string): Promise<void> {
    await page.route(/\/$|\.css$|wiki-shell-[\w-]+\.js$/, async (route) => {
      const response = await route.fetch();
      await route.fulfill({ response, body: change(await response.text()) });
    });
  }

  it('不认识 ::details-content 的浏览器里，夜读宽屏的目录点得开', async () => {
    const page = await open({ width: 1400 });
    await pretend(page, (text) => text.replaceAll('::details-content', '::unknown-part'));
    await page.goto(`${base}wiki/original/zh-Hans/monsters/`);
    await choose(page, '夜读');
    const link = page.locator('.contents').getByRole('link', { name: '豺狼萨满' });
    expect(await link.isVisible()).toBe(false);
    await page.locator('.contents summary').click();
    expect(await link.isVisible()).toBe(true);
  });

  it('不认识 popover 的浏览器里，摊开的几栏不盖住正文，页首不停在顶上', async () => {
    for (const width of [390, 1280]) {
      const page = await open({ width });
      await pretend(page, (text) =>
        text
          // 共用文件里的引号写在 JSON 里，前面有反斜杠。
          .replaceAll(/ popover=\\?"auto\\?"/g, '')
          .replaceAll('not selector(:popover-open)', 'selector(:hover)')
          .replaceAll(':popover-open', ':unknown-state'),
      );
      await page.goto(`${base}${WEAPONS}`);
      for (const { name } of LOOKS) {
        const seen = await page.evaluate((look) => {
          document.documentElement.dataset['look'] = look;
          scrollTo(0, 0);
          const box = (selector: string) =>
            document.querySelector(selector)?.getBoundingClientRect() ?? new DOMRect();
          const result = {
            covered: box('main').top - box('header').bottom,
            languages: box('#language-list').width,
            extra: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          };
          scrollTo(0, 3000);
          return { ...result, stuck: box('header').bottom };
        }, name);
        const where = `${width} ${name}`;
        expect(seen.covered, where).toBeGreaterThanOrEqual(0);
        expect(seen.languages, where).toBeGreaterThan(300);
        expect(seen.extra, where).toBeLessThanOrEqual(0);
        expect(seen.stuck, where).toBeLessThan(0);
      }
      expect(await page.locator('.side a[href$="/zh-Hans/bosses/"]').isVisible()).toBe(true);
    }
  });

  it('读者把字号调大一倍：标题跟着变大，仍是整数倍，窄屏不用横向滚动', async () => {
    const page = await open();
    for (const path of ['weapons/', 'zh-Hans/bosses/', 'ar/']) {
      await page.goto(`${base}wiki/original/${path}`);
      for (const { name } of LOOKS) {
        const seen = await page.evaluate((look) => {
          const root = document.documentElement;
          root.dataset['look'] = look;
          root.style.fontSize = '200%';
          document.querySelector('.spoiler')?.setAttribute('data-shown', '');
          const size = (selector: string) =>
            Number.parseFloat(getComputedStyle(document.querySelector(selector) ?? root).fontSize);
          return {
            extra: root.scrollWidth - root.clientWidth,
            heading: size('main h2'),
            unit: Number.parseFloat(getComputedStyle(root).getPropertyValue('--title-size')),
          };
        }, name);
        const where = `${path} ${name}`;
        expect(seen.extra, where).toBeLessThanOrEqual(0);
        expect(seen.heading, where).toBeGreaterThan(32);
        expect(seen.heading % seen.unit, where).toBe(0);
      }
    }
  });

  it('320 像素宽时三种都不用横向滚动，从右往左的页面也是', async () => {
    const page = await open({ width: 320 });
    const wide: string[] = [];
    for (const path of ['', 'weapons/', 'bosses/', 'ar/weapons/', 'zh-Hans/bosses/']) {
      await page.goto(`${base}wiki/original/${path}`);
      for (const { name } of LOOKS) {
        const extra = await page.evaluate((look) => {
          document.documentElement.dataset['look'] = look;
          document.querySelector<HTMLElement>('.spoiler')?.setAttribute('data-shown', '');
          return document.documentElement.scrollWidth - document.documentElement.clientWidth;
        }, name);
        if (extra > 0) {
          wide.push(`${path} ${name} 多出 ${extra} 像素`);
        }
      }
    }
    expect(wide).toEqual([]);
  });
});
