// 在子目录下用浏览器打开打包产物里的 wiki：直接打开一页能用、只取 wiki 的文件、不注册 service worker、
// 搜索和换语言和回首页能用。check-subpath.ts 调用。缓存里没有 wiki 的文件由 check-offline.ts 查。新写的。

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Browser, Page } from 'playwright';
import { ATLAS_IMAGE } from '../../src/shared/atlas.ts';
import { ASSET_PATH } from '../../src/ui/asset-path.ts';
import { check, TIMEOUT } from '../lib/subpath-server.ts';
import { WIKI_FILE } from './built.ts';
import { normalize } from './normalize.ts';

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

/** 大图从部署根起的路径。 */
const ATLAS = new RegExp(`^${ASSET_PATH}${ATLAS_IMAGE.source.slice(1)}`);

// 页面里第一个图块的背景取得到、是图片。收起的内容里的图浏览器不会自己取。
async function spritesShown(page: Page): Promise<void> {
  const size = await page.evaluate(async () => {
    const sprite = document.querySelector('.sprite');
    const url = /url\("([^"]*)"\)/.exec(
      sprite === null ? '' : getComputedStyle(sprite).backgroundImage,
    )?.[1];
    if (url === undefined) return 0;
    const image = new Image();
    image.src = url;
    await image.decode();
    return image.naturalWidth;
  });
  check(size > 0, `${page.url()} 的图块没有背景图`);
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
  await page.locator('button[popovertarget="language-list"]').click();
  await page.locator('header a[data-language][lang="ar"]').click();
  await page.waitForURL(`${base}wiki/original/ar/potions/#potion-of-strength`);
  check(
    (await page.evaluate(() => document.documentElement.dir)) === 'rtl',
    '阿拉伯语的页面不是从右往左。',
  );
  await page.waitForLoadState('networkidle');
  await headingFontLoaded(page);

  // 打开页面只取页面自己和 wiki 的文件，加上网站的图标和游戏的那张大图。
  // 这一页的图都在收起的内容里，浏览器可能还没有取大图，这里取一次。
  await spritesShown(page);
  const others = requested.filter((path) => !WIKI_FILE.test(path) && !path.startsWith('icons/'));
  const images = new Set(others.filter((path) => ATLAS.test(path)));
  check(images.size === 1, `wiki 页面应当只取一张大图，取的是：${others.join('、') || '（没有）'}`);
  check(
    others.every((path) => ATLAS.test(path)),
    `wiki 页面请求了别的文件：${others.join('、')}`,
  );
  const registered = await page.evaluate(
    async () => (await navigator.serviceWorker.getRegistrations()).length,
  );
  check(registered === 0, 'wiki 页面注册了 service worker。');
  check(problems.length === 0, `wiki 页面有问题：\n${problems.join('\n')}`);

  await page.locator('.crumbs a').first().click();
  await page.waitForURL(base);

  await page.goto(`${base}wiki/original/potions?keep=1`);
  check(
    page.url() === `${base}wiki/original/potions/?keep=1`,
    `不带斜杠的地址打开后是 ${page.url()}`,
  );
  await context.close();
}

/** 页面列表和语言列表里写的每个地址都取得到。 */
async function shellLinks(browser: Browser, base: string): Promise<void> {
  const context = await browser.newContext();
  const page = await context.newPage();
  page.setDefaultTimeout(TIMEOUT);
  const { problems } = watch(page, base);
  await page.goto(`${base}wiki/original/zh-Hans/potions/`);
  await page.locator('button[popovertarget="language-list"]').click();
  const addresses = await page.$$eval('.side a, #language-list a', (links) =>
    links.map((link) => (link instanceof HTMLAnchorElement ? link.href : '')),
  );
  check(addresses.length > 40, `页面列表和语言列表一共只有 ${addresses.length} 个链接`);
  for (const address of addresses) {
    const response = await page.request.get(address);
    check(response.ok(), `${address} 取不到：${response.status()}`);
  }
  check(problems.length === 0, `wiki 页面有问题：\n${problems.join('\n')}`);
  await context.close();
}

/** 共用文件取不到时正文仍在，有回 wiki 首页的链接，页面不抛错。 */
async function withoutShell(browser: Browser, base: string): Promise<void> {
  const context = await browser.newContext();
  await context.route(/\/assets\/wiki-shell-/, (route) => route.abort());
  const page = await context.newPage();
  page.setDefaultTimeout(TIMEOUT);
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(`${base}wiki/original/zh-Hans/potions/`);
  await page.locator('#potion-of-healing').waitFor();
  check((await page.locator('header').count()) === 0, '拦掉共用文件以后页首还在。');
  await page.locator('.crumbs .brand').click();
  await page.waitForURL(`${base}wiki/original/zh-Hans/`);
  check(await page.locator('footer a[lang="ar"]').isVisible(), 'wiki 首页页脚没有语言链接。');
  check(errors.length === 0, `页面抛错：${errors.join('\n')}`);
  await context.close();
}

/**
 * 每一页发布的文件和补齐结束标签、引号以后的文字，浏览器解析出的树相同。打包时已经断言补齐的结果和省掉
 * 以前一字不差，所以这里比的就是省掉前后。normalize 用的解析器和浏览器不完全一致，所以要让浏览器来比。
 */
async function sameTrees(browser: Browser, dist: string): Promise<void> {
  const page = await browser.newPage();
  const root = join(dist, 'wiki');
  const files = readdirSync(root, { recursive: true, encoding: 'utf8' }).filter((name) =>
    name.endsWith('.html'),
  );
  check(files.length > 0, '产物里没有 wiki 页面。');
  const different: string[] = [];
  for (const name of files) {
    const written = readFileSync(join(root, name), 'utf8');
    const same = await page.evaluate(
      ([one, other]) => {
        const parse = (text: string) =>
          new DOMParser().parseFromString(text, 'text/html').documentElement;
        return parse(one).isEqualNode(parse(other));
      },
      [written, normalize(written)] as const,
    );
    if (!same) different.push(name);
  }
  check(
    different.length === 0,
    `${different.length} 页省掉结束标签和引号以后浏览器读出的树变了，第一页是 wiki/${different[0]}`,
  );
  await page.close();
}

/** base 是部署根的网址，dist 是打包产物的目录。没有问题时返回，否则抛错。 */
export async function checkWiki(browser: Browser, base: string, dist: string): Promise<void> {
  await sameTrees(browser, dist);
  await directPage(browser, base);
  await shellLinks(browser, base);
  await withoutShell(browser, base);
}
