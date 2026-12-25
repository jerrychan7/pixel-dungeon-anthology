// 用无头 Chrome 查 service worker：打开过一次后断网能不能玩，发布新版本以后开着的页面和下次打开各是哪一版，
// 两个标签页时旧的那个怎样，存档是新版本写的时刷新按钮能不能换到新版，
// 撤掉 service worker 以后是不是清理干净。由 check-subpath.ts 调用。新写的。
// 玩过以后看 wiki，缓存里不能有 wiki 的文件。
// OFFLINE_ENABLED 关掉时只查撤掉版。
// 「发布新版本」是把 dist/ 复制一份，改入口脚本和中文译文的内容和文件名，再生成一次 sw.js，不重新打包。

import { createHash } from 'node:crypto';
import {
  cpSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Browser, BrowserContext, Page } from 'playwright';
import { PAGE_TIMEOUT_MS } from '../src/platform/service-worker.ts';
import { OFFLINE_ENABLED } from '../src/shared/offline.ts';
import { checkHubShown, checkNoProblems, watchPage } from './lib/hub-check.ts';
import { check, type Deployment, TIMEOUT } from './lib/subpath-server.ts';
import { writeWorker } from './offline.plugin.ts';
import { WIKI_FILE } from './wiki/built.ts';

/** 打包产物里游戏页的入口脚本。 */
function entryOf(directory: string): string {
  const found = /assets\/original-[\w-]+\.js/.exec(
    readFileSync(join(directory, 'original/index.html'), 'utf8'),
  );
  check(found !== null, 'original/index.html 里找不到入口脚本。');
  return found[0];
}

/** 复制出下一版：入口脚本和中文译文换了内容和名字，旧的不在了。 */
async function nextVersion(from: string, to: string): Promise<void> {
  cpSync(from, to, { recursive: true });
  const chinese = readdirSync(join(to, 'assets')).find((name) => name.startsWith('lang-zh-Hans-'));
  check(chinese !== undefined, '产物里没有简体中文。');
  const renamed = `lang-zh-Hans-${'0'.repeat(10)}.json`;
  writeFileSync(
    join(to, 'assets', chinese),
    `${readFileSync(join(to, 'assets', chinese), 'utf8')}\n`,
  );
  renameSync(join(to, 'assets', chinese), join(to, 'assets', renamed));

  const entry = entryOf(to);
  const code = `${readFileSync(join(to, entry), 'utf8').replaceAll(chinese, renamed)}\n`;
  const next = `assets/original-${createHash('sha256').update(code).digest('hex').slice(0, 8)}.js`;
  writeFileSync(join(to, entry), code);
  renameSync(join(to, entry), join(to, next));
  for (const file of ['original/index.html', 'languages.json']) {
    const text = readFileSync(join(to, file), 'utf8');
    writeFileSync(join(to, file), text.replaceAll(entry, next).replaceAll(chinese, renamed));
  }
  await writeWorker(to);
}

/** 游戏页的网址。 */
const gameOf = (base: string): string => `${base}original/`;

async function open(context: BrowserContext, url: string): Promise<Page> {
  const page = await context.newPage();
  page.setDefaultTimeout(TIMEOUT);
  await page.goto(url);
  await page.locator('.pd-title-page').waitFor();
  return page;
}

/** 页面现在用的入口脚本，相对部署根。 */
function running(page: Page): Promise<string> {
  return page.evaluate(() => {
    const script = document.querySelector<HTMLScriptElement>('script[type="module"]');
    return new URL(script?.src ?? '', location.href).pathname.replace(/^.*(?=assets\/)/, '');
  });
}

/** 缓存里的全部网址，和缓存的个数。 */
function cachedFiles(page: Page): Promise<{ caches: number; urls: string[] }> {
  return page.evaluate(async () => {
    // 记语言的那个缓存不算一版。
    const names = (await caches.keys()).filter((name) => !name.endsWith('|language'));
    const all = await Promise.all(names.map(async (name) => (await caches.open(name)).keys()));
    return { caches: names.length, urls: all.flat().map((request) => request.url) };
  });
}

/** 等缓存里出现这些文件。 */
async function waitCached(page: Page, parts: readonly string[]): Promise<void> {
  const until = Date.now() + TIMEOUT;
  for (;;) {
    const { urls } = await cachedFiles(page);
    const missing = parts.filter((part) => !urls.some((url) => url.includes(part)));
    if (missing.length === 0) {
      return;
    }
    check(Date.now() < until, `缓存里一直没有：${missing.join('、')}`);
    await page.waitForTimeout(200);
  }
}

const FIRST_VISIT = [
  '/index.html',
  'original/index.html',
  'assets/original-',
  'assets/lang-zh-Hans-',
  'fonts/zh-Hans-10.',
  'original-assets/sounds.',
  'original-assets/theme.',
];

async function startGame(page: Page): Promise<void> {
  await page.locator('.pd-dashboard-item').first().click();
  await page.locator('.pd-start-actions button').first().click();
  // 第一次玩先看一段故事，关掉它才进去。
  await page.locator('dialog[open] .pd-story').waitFor();
  await page.keyboard.press('Escape');
  await page.locator('.pd-hud').waitFor();
  await page.locator('.pd-interlevel').waitFor({ state: 'detached' });
}

/** 打开过一次游戏以后断网：首页、标题页、新游戏、读档、当前语言、没取过的语言。 */
async function offlinePlay(browser: Browser, base: string, deployment: Deployment): Promise<void> {
  const context = await browser.newContext({ locale: 'zh-CN' });
  const first = await open(context, gameOf(base));
  // 首页的脚本和字体在装 service worker 时存下，没打开过首页也有。
  await waitCached(first, [...FIRST_VISIT, 'assets/hub-', 'fonts/hub-zh-Hans-']);
  await first.close();
  deployment.down = true;

  // 只打开过游戏页，断网时首页也打得开，从首页点得进游戏。
  const hub = await context.newPage();
  hub.setDefaultTimeout(TIMEOUT);
  const problems = watchPage(hub);
  await hub.goto(base);
  await checkHubShown(hub, 'zh-Hans');
  checkNoProblems(problems);
  await hub.locator('a[href="original/"]').click();
  await hub.locator('.pd-title-page').waitFor();
  await hub.close();

  const errors: string[] = [];
  const page = await open(context, gameOf(base));
  page.on('pageerror', (error) => errors.push(error.message));
  // 装成应用要用的 manifest 和图标也存下了。
  const kept = await page.evaluate(async () =>
    Promise.all(
      ['../manifest.webmanifest', '../icons/favicon-32.png'].map(
        async (file) => (await fetch(file)).ok,
      ),
    ),
  );
  check(kept.every(Boolean), '断网时取不到 manifest 或图标。');
  const language = () => page.evaluate(() => document.documentElement.lang);
  check((await language()) === 'zh-Hans', '断网时没有用上当前语言。');
  await startGame(page);
  await page.waitForTimeout(1000);

  await page.reload();
  await page.locator('.pd-title-page').waitFor();
  await page.locator('.pd-dashboard-item').first().click();
  // 有存档的职业，按钮第一个是读档。
  await page.locator('.pd-start-actions button').first().click();
  await page.locator('.pd-hud').waitFor();
  await page.locator('.pd-interlevel').waitFor({ state: 'detached' });

  await page.reload();
  await page.locator('.pd-lang').click();
  await page.locator('.pd-languages bdi[lang="ko"]').click();
  await page.locator('dialog[open]').nth(1).waitFor();
  check((await language()) === 'zh-Hans', '断网时换到没取过的语言，界面语言变了。');
  check(errors.length === 0, `断网时页面抛错：${errors.join('\n')}`);
  deployment.down = false;
  await wikiNotCached(page, base);
  await context.close();
}

/** 装着 service worker 时看过 wiki，缓存里也不能有它的文件。 */
async function wikiNotCached(page: Page, base: string): Promise<void> {
  for (const address of ['wiki/', 'wiki/original/ja/monsters/']) {
    await page.goto(`${base}${address}`);
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => document.fonts.ready);
  }
  check(
    await page.evaluate(() => navigator.serviceWorker.controller !== null),
    '前提：wiki 页面应当在 service worker 的作用范围里。',
  );
  const { urls } = await cachedFiles(page);
  const wiki = urls.filter((url) => WIKI_FILE.test(url.slice(base.length)));
  check(wiki.length === 0, `缓存里有 wiki 的文件：${wiki.join('、')}`);
}

interface Versions {
  readonly first: string;
  readonly second: string;
}

const NOTICE = '.bottom-notices [role="status"] button';

const mark = (page: Page) => page.evaluate(() => Reflect.set(window, 'pdMarker', true));
/** 做过记号的页面还是原来那一个，没有被刷新。 */
const marked = (page: Page) => page.evaluate(() => Reflect.get(window, 'pdMarker') === true);
const update = (page: Page) =>
  page.evaluate(async () => (await navigator.serviceWorker.getRegistration())?.update());

async function waitCacheCount(page: Page, count: number): Promise<void> {
  const until = Date.now() + TIMEOUT;
  while ((await cachedFiles(page)).caches !== count) {
    check(Date.now() < until, `缓存一直不是 ${count} 个。`);
    await page.waitForTimeout(200);
  }
}

/**
 * 一个标签页玩着的时候发布新版，再开一个标签页：玩着的不换，还拿得到旧文件，旧缓存留着。
 * 存档同时只让一个标签页用，第二个停在「已经在另一个标签页里打开」。
 */
async function twoTabs(
  browser: Browser,
  base: string,
  deployment: Deployment,
  { first, second }: Versions,
): Promise<void> {
  deployment.directory = first;
  const context = await browser.newContext({ locale: 'zh-CN' });
  const playing = await open(context, gameOf(base));
  await waitCached(playing, FIRST_VISIT);
  await startGame(playing);
  await mark(playing);

  deployment.directory = second;
  const other = await context.newPage();
  other.setDefaultTimeout(TIMEOUT);
  await other.goto(gameOf(base));
  await other.getByRole('button', { name: '重试' }).waitFor();
  check((await running(other)) === entryOf(second), '新开的标签页不是新版。');
  await waitCacheCount(other, 2);
  await waitCached(other, [entryOf(second), `lang-zh-Hans-${'0'.repeat(10)}`]);

  check(await marked(playing), '玩着的标签页被换掉了。');
  check((await running(playing)) === entryOf(first), '玩着的标签页应当还是旧版。');
  check((await playing.locator(NOTICE).count()) === 0, '地牢里出现了新版本提示。');
  // 服务器上已经没有旧的入口脚本，缓存里还有。
  const old = await playing.evaluate(
    async (path) => (await fetch(`../${path}`)).status,
    entryOf(first),
  );
  check(old === 200, `旧页面取旧文件得到 ${old}。`);
  await context.close();
}

/** 标题页开着时发布新版：提示出现，页面不自己换；点了才换，换完删旧缓存，断网时还是新版和当前语言。 */
async function clickUpdate(
  browser: Browser,
  base: string,
  deployment: Deployment,
  { first, second }: Versions,
): Promise<void> {
  deployment.directory = first;
  const context = await browser.newContext({ locale: 'zh-CN' });
  const page = await open(context, gameOf(base));
  await waitCached(page, FIRST_VISIT);
  await mark(page);

  deployment.directory = second;
  await update(page);
  await page.locator(NOTICE).waitFor();
  check(await marked(page), '没点提示页面就换了。');
  check((await running(page)) === entryOf(first), '提示出现时页面应当还是旧版。');
  await page.locator(NOTICE).click();
  await page.waitForFunction(() => Reflect.get(window, 'pdMarker') !== true);
  await page.locator('.pd-title-page').waitFor();
  check((await running(page)) === entryOf(second), '点了提示以后不是新版。');
  await waitCacheCount(page, 1);
  check((await page.locator(NOTICE).count()) === 0, '新版页面还在提示更新。');

  // 新版的中文是跟着旧版用过的一起存下的。
  deployment.down = true;
  await page.reload();
  await page.locator('.pd-title-page').waitFor();
  check((await running(page)) === entryOf(second), '断网时不是新版。');
  check(
    (await page.evaluate(() => document.documentElement.lang)) === 'zh-Hans',
    '更新以后断网丢了当前语言。',
  );
  deployment.down = false;
  await context.close();
}

/**
 * 发布新版以后直接打开游戏页：页面已经是新的，不该提示更新。启用着的还是旧版的 service worker 时，
 * 页面要拿自己的 HTML 来比。这里让服务器上的 sw.js 还是旧的，新版不会抢在页面检查之前启用。
 */
async function openNewPage(
  browser: Browser,
  base: string,
  deployment: Deployment,
  { first, second }: Versions,
  work: string,
): Promise<void> {
  const mixed = join(work, 'new-page');
  cpSync(second, mixed, { recursive: true });
  cpSync(join(first, 'sw.js'), join(mixed, 'sw.js'));

  deployment.directory = first;
  const context = await browser.newContext({ locale: 'zh-CN' });
  const before = await open(context, gameOf(base));
  await waitCached(before, FIRST_VISIT);
  await before.close();

  deployment.directory = mixed;
  const page = await open(context, gameOf(base));
  check((await running(page)) === entryOf(second), '前提：打开的应当是新版页面。');
  await page.waitForTimeout(3000);
  check((await page.locator(NOTICE).count()) === 0, '新版页面提示有更新。');
  await context.close();
}

/** 不点提示，下次打开是新版；控制着页面时拿到旧的游戏页不会一直重载；撤掉以后清理干净。 */
async function laterAndRemoval(
  browser: Browser,
  base: string,
  deployment: Deployment,
  { first, second }: Versions,
  removed: string,
): Promise<void> {
  deployment.directory = first;
  const context = await browser.newContext({ locale: 'zh-CN' });
  const before = await open(context, gameOf(base));
  await waitCached(before, FIRST_VISIT);
  deployment.directory = second;
  await update(before);
  await before.locator(NOTICE).waitFor();
  await before.close();
  const after = await open(context, gameOf(base));
  check((await running(after)) === entryOf(second), '下次打开时不是新版。');

  let loads = 0;
  after.on('request', (request) => {
    loads += request.isNavigationRequest() ? 1 : 0;
  });
  deployment.stale = 1;
  await after.reload({ waitUntil: 'commit' });
  await after.locator('.pd-title-page').waitFor();
  check(loads === 2, `拿到一次旧游戏页时页面载入了 ${loads} 次，应当是 2 次`);

  // 服务器上的游戏页一直指着取不到的脚本：第三次用缓存里完整的那一版进去。
  loads = 0;
  deployment.stale = Number.POSITIVE_INFINITY;
  await after.reload({ waitUntil: 'commit' });
  await after.locator('.pd-title-page').waitFor();
  check((await running(after)) === entryOf(second), '没有用缓存里的版本进去。');
  check(loads === 3, `脚本一直取不到时页面载入了 ${loads} 次，应当是 3 次`);
  deployment.stale = 0;

  await mark(after);
  deployment.directory = removed;
  await update(after);
  await after.waitForFunction(async () => {
    const registrations = await navigator.serviceWorker.getRegistrations();
    return registrations.length === 0 && (await caches.keys()).length === 0;
  });
  check(await marked(after), '撤掉时页面被刷新了。');
  await context.close();
}

/**
 * OFFLINE_ENABLED 关掉时的产物：页面不注册；以前装上的 service worker 换成 dist/sw.js，删掉缓存并注销。
 * 旧的那个用同一份产物生成。从一个文本文件的地址上注册和查更新，页面的脚本不参与，清理只能是 sw.js 做的。
 */
async function checkRemoved(
  browser: Browser,
  base: string,
  deployment: Deployment,
  work: string,
): Promise<void> {
  const built = deployment.directory;
  const before = join(work, 'before');
  cpSync(built, before, { recursive: true });
  await writeWorker(before, true);

  const context = await browser.newContext({ locale: 'en-US' });
  const page = await open(context, gameOf(base));
  // 页面过一小会儿才处理 service worker。
  await page.waitForTimeout(2000);
  check(
    (await page.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).length)) ===
      0,
    '开关关掉时页面还是注册了 service worker。',
  );

  deployment.directory = before;
  await page.goto(`${base}licenses/README.txt`);
  await page.evaluate(async (url) => {
    await navigator.serviceWorker.register(url);
    await navigator.serviceWorker.ready;
  }, `${base}sw.js`);
  check((await cachedFiles(page)).caches > 0, '前提：旧的 service worker 没有存下文件。');

  deployment.directory = built;
  await update(page);
  await page.waitForFunction(async () => {
    const registrations = await navigator.serviceWorker.getRegistrations();
    return registrations.length === 0 && (await caches.keys()).length === 0;
  });
  await context.close();
}

const NEWER = '.pd-newer[open] button';
const NEWER_SAVE = '{"saveFormat":1000}';

/** 在不打开游戏的页面上读写游戏的存档数据库：写进 text，返回现在的内容。 */
function badgesFile(page: Page, text?: string): Promise<unknown> {
  return page.evaluate(async (written) => {
    const wait = <T>(request: IDBRequest<T>): Promise<T> =>
      new Promise((done, fail) => {
        request.addEventListener('success', () => {
          done(request.result);
        });
        request.addEventListener('error', () => {
          fail(new Error('读写不了数据库'));
        });
      });
    const database = await wait(indexedDB.open('pixel-dungeon-anthology:original', 1));
    const transaction = database.transaction('files', 'readwrite');
    const store = transaction.objectStore('files');
    if (written !== null) {
      await wait(store.put(written, 'badges.dat'));
    }
    const found: unknown = await wait(store.get('badges.dat'));
    database.close();
    return found;
  }, text ?? null);
}

/**
 * 存档是新版本写的，打开的又是缓存里的旧页面（服务器应答太慢或者断网）：点刷新先换到新的 service worker，
 * 拿到服务器上的新版页面；断网时点了照样刷新、照样提示。存档一直原样。
 */
async function newerSave(
  browser: Browser,
  base: string,
  deployment: Deployment,
  { first, second }: Versions,
): Promise<void> {
  deployment.directory = first;
  const context = await browser.newContext({ locale: 'zh-CN' });
  const before = await open(context, gameOf(base));
  await waitCached(before, FIRST_VISIT);
  await before.goto(`${base}licenses/README.txt`);
  await badgesFile(before, NEWER_SAVE);
  await before.close();

  deployment.down = true;
  const page = await context.newPage();
  page.setDefaultTimeout(TIMEOUT);
  await page.goto(gameOf(base));
  await page.locator(NEWER).waitFor();
  check((await page.locator('.pd-title-page').count()) === 0, '存档是新版本写的却进了标题页。');
  await page.keyboard.press('Escape');
  await page.keyboard.press('Escape');
  check(await page.locator(NEWER).isVisible(), '按 Esc 关掉了窗口。');

  // 断网时点刷新：页面照样刷新，还能从缓存打开。
  await mark(page);
  await page.locator(NEWER).click();
  await page.waitForFunction(() => Reflect.get(window, 'pdMarker') !== true);
  await page.locator(NEWER).waitFor();
  check((await running(page)) === entryOf(first), '断网时应当还是旧版。');

  // 服务器有新版，但游戏页应答得比 service worker 肯等的时间长。
  deployment.down = false;
  deployment.directory = second;
  deployment.slow = PAGE_TIMEOUT_MS + 2000;
  await mark(page);
  await page.locator(NEWER).click();
  await page.locator('.pd-newer .pd-busy').waitFor();
  await page.waitForFunction(() => Reflect.get(window, 'pdMarker') !== true);
  await page.locator(NEWER).waitFor();
  check((await running(page)) === entryOf(second), '点刷新以后拿到的还是缓存里的旧页面。');
  deployment.slow = 0;
  await page.goto(`${base}licenses/README.txt`);
  check((await badgesFile(page)) === NEWER_SAVE, '存档被改了。');
  await context.close();
}

export async function checkOffline(
  browser: Browser,
  base: string,
  deployment: Deployment,
): Promise<void> {
  const built = deployment.directory;
  const work = mkdtempSync(join(tmpdir(), 'pd-versions-'));
  try {
    if (!OFFLINE_ENABLED) {
      await checkRemoved(browser, base, deployment, work);
      return;
    }
    const second = join(work, 'second');
    await nextVersion(built, second);
    const removed = join(work, 'removed');
    cpSync(second, removed, { recursive: true });
    await writeWorker(removed, false);
    const versions = { first: built, second };
    await offlinePlay(browser, base, deployment);
    await twoTabs(browser, base, deployment, versions);
    await clickUpdate(browser, base, deployment, versions);
    await openNewPage(browser, base, deployment, versions, work);
    await newerSave(browser, base, deployment, versions);
    await laterAndRemoval(browser, base, deployment, versions, removed);
  } finally {
    Object.assign(deployment, { directory: built, down: false, stale: 0, slow: 0 });
    rmSync(work, { recursive: true, force: true });
  }
}
