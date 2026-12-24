// 在子目录下用浏览器打开打包产物里的 wiki：直接打开一页能用、只取 wiki 的文件、不注册 service worker、
// 搜索和换语言和回首页能用，玩过游戏以后缓存里也没有 wiki 的文件。新写的。

import type { Browser, Page } from 'playwright';
import { check, TIMEOUT } from '../lib/subpath-server.ts';
import { WIKI_FILE } from './built.ts';

interface Watch {
  readonly requested: string[];
  readonly problems: string[];
}

/** 记下页面取了哪些文件（从部署根起）、抛了什么错、哪些没取到。 */
function watch(page: Page, base: string): Watch {
  const requested: string[] = [];
  const problems: string[] = [];
  page.on('request', (request) => {
    if (request.url().startsWith(base)) requested.push(request.url().slice(base.length));
  });
  page.on('pageerror', (error) => problems.push(`页面抛错：${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') {
      problems.push(`控制台报错：${message.text()} ${message.location().url}`);
    }
  });
  page.on('response', (response) => {
    if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
  });
  return { requested, problems };
}

/** 页面用到标题字体的地方都载入好了。 */
async function headingFontLoaded(page: Page): Promise<void> {
  const status = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts]
      .filter((font) => font.family.includes('wiki-title'))
      .map((font) => font.status)
      .filter((one) => one !== 'unloaded');
  });
  check(status.join() === 'loaded', `${page.url()} 的标题字体是 ${status.join() || '没有用上'}`);
}

/** 装成应用以后 iOS 上没有后退按钮，wiki 要能自己走回首页。 */
async function directPage(browser: Browser, base: string): Promise<void> {
  const context = await browser.newContext({ locale: 'en-US' });
  const page = await context.newPage();
  page.setDefaultTimeout(TIMEOUT);
  const { requested, problems } = watch(page, base);

  // 直接打开子目录深处的一页。
  await page.goto(`${base}wiki/original/zh-Hans/potions/#potion-of-healing`);
  await page.waitForLoadState('networkidle');
  await headingFontLoaded(page);
  await page.locator('#potion-of-healing').waitFor();

  // 搜索：第一次聚焦才取数据。
  const name = (await page.locator('#potion-of-strength h2').textContent()) ?? '';
  await page.locator('search input').fill(name.trim());
  await page.locator('search .results a').first().click();
  await page.waitForURL(`${base}wiki/original/zh-Hans/potions/#potion-of-strength`);

  // 换语言停在同一个条目上。
  await page.locator('header details.menu:not(.pages-menu) summary').click();
  await page.locator('header a[data-language][lang="ar"]').click();
  await page.waitForURL(`${base}wiki/original/ar/potions/#potion-of-strength`);
  check(
    (await page.evaluate(() => document.documentElement.dir)) === 'rtl',
    '阿拉伯语的页面不是从右往左。',
  );
  await page.waitForLoadState('networkidle');
  await headingFontLoaded(page);

  // 打开页面只取页面自己和 wiki 的文件，加上网站的图标。
  const others = requested.filter((path) => !WIKI_FILE.test(path) && !path.startsWith('icons/'));
  check(others.length === 0, `wiki 页面请求了别的文件：${others.join('、')}`);
  const registered = await page.evaluate(
    async () => (await navigator.serviceWorker.getRegistrations()).length,
  );
  check(registered === 0, 'wiki 页面注册了 service worker。');
  check(problems.length === 0, `wiki 页面有问题：\n${problems.join('\n')}`);

  await page.locator('header > a').first().click();
  await page.waitForURL(base);

  await page.goto(`${base}wiki/original/potions?keep=1`);
  check(
    page.url() === `${base}wiki/original/potions/?keep=1`,
    `不带斜杠的地址打开后是 ${page.url()}`,
  );
  await context.close();
}

/** 装上 service worker 以后看过 wiki，缓存里不能有它的文件。 */
async function notCached(browser: Browser, base: string): Promise<void> {
  const context = await browser.newContext({ locale: 'en-US' });
  const page = await context.newPage();
  page.setDefaultTimeout(TIMEOUT);
  await page.goto(`${base}original/`);
  await page.locator('.pd-title-page').waitFor();
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await page.reload();
  await page.locator('.pd-title-page').waitFor();
  await page.goto(`${base}wiki/original/ja/monsters/`);
  await page.waitForLoadState('networkidle');
  await headingFontLoaded(page);
  await page.goto(`${base}wiki/`);
  await page.waitForLoadState('networkidle');
  const cached = await page.evaluate(async () => {
    const urls: string[] = [];
    for (const name of await caches.keys()) {
      urls.push(...(await (await caches.open(name)).keys()).map((request) => request.url));
    }
    return urls;
  });
  check(cached.length > 0, '缓存是空的，没有查到什么。');
  const wiki = cached.filter((url) => WIKI_FILE.test(url.slice(base.length)));
  check(wiki.length === 0, `缓存里有 wiki 的文件：${wiki.join('、')}`);
  await context.close();
}

/** base 是部署根的网址。没有问题时返回，否则抛错。 */
export async function checkWiki(browser: Browser, base: string): Promise<void> {
  await directPage(browser, base);
  await notCached(browser, base);
}
