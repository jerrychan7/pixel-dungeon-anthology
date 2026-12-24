// 把打包产物放在一个子目录下，用无头 Chrome 打开走一遍，查有没有取不到的文件。部署前必须过。新写的。
// 用法：先 pnpm run build，再 pnpm run check:subpath。浏览器的选法和界面测试一样，见 docs/conventions/ui-testing.md。
// VITE_SOURCE_REF 要和打包时设的一样。
// 首页另查：打开它不下载游戏。
// 服务器见 lib/subpath-server.ts。断网能不能玩、发布新版本以后怎样换，见 check-offline.ts。
// 另查浏览器缓存着旧版游戏页、它指的脚本已经被删掉时页面怎么办，见 original/index.html 里的处理。

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { type Browser, chromium, type Page } from 'playwright';
import { LICENSE_GROUPS, PROJECT_LICENSE } from '../src/shared/license-list.ts';
import { LICENSES_PATH, sourceUrl } from '../src/shared/project-url.ts';
import { checkOffline } from './check-offline.ts';
import { check, type Deployment, listen, PREFIX, TIMEOUT } from './lib/subpath-server.ts';
import { wantsBundled } from './lib/test-browser.ts';

const root = join(import.meta.dirname, '..');
const dist = join(root, 'dist');

/** 取一个产物里的文件，确认取得到。返回正文。 */
async function get(page: Page, base: string, file: string): Promise<string> {
  const response = await page.request.get(`${base}${file}`);
  check(response.ok(), `${file} 取不到：${response.status()}`);
  return response.text();
}

/** 取一张 PNG，读出它写在文件头里的宽和高，和要求的边长比。url 是完整网址。 */
async function checkIcon(page: Page, url: string, sizes: string | null): Promise<void> {
  const response = await page.request.get(url);
  check(response.ok(), `图标 ${url} 取不到：${response.status()}`);
  const file = await response.body();
  check(file.toString('latin1', 1, 4) === 'PNG', `图标 ${url} 不是 PNG`);
  const actual = `${file.readUInt32BE(16)}x${file.readUInt32BE(20)}`;
  check(sizes === null || actual === sizes, `图标 ${url} 是 ${actual}，应当是 ${sizes}`);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

/** 页面引用的图标和 manifest 取得到，manifest 浏览器读得懂，图标的尺寸和写的一致。 */
async function icons(page: Page, base: string): Promise<void> {
  const links = await page.$$eval('link[rel="icon"], link[rel="apple-touch-icon"]', (all) =>
    all.map((link) => ({
      url: link instanceof HTMLLinkElement ? link.href : '',
      sizes: link.getAttribute('sizes'),
    })),
  );
  check(links.length === 2, `页面引用了 ${links.length} 个图标，应当是 2 个`);
  for (const { url, sizes } of links) {
    await checkIcon(page, url, sizes);
  }

  const session = await page.context().newCDPSession(page);
  const { url, errors, data } = await session.send('Page.getAppManifest');
  await session.detach();
  check(url === `${base}manifest.webmanifest`, `manifest 的网址是 ${url}`);
  check(errors.length === 0, `manifest 有错误：${errors.map((one) => one.message).join('；')}`);
  const manifest: unknown = JSON.parse(data ?? 'null');
  check(isRecord(manifest), 'manifest 是空的');
  for (const key of ['id', 'name', 'short_name', 'display', 'theme_color', 'background_color']) {
    check(typeof manifest[key] === 'string' && manifest[key] !== '', `manifest 里没有 ${key}`);
  }
  for (const key of ['start_url', 'scope']) {
    const target = new URL(String(manifest[key]), url).href;
    check(target === base, `manifest 的 ${key} 指到了 ${target}`);
  }
  const list = manifest['icons'];
  check(Array.isArray(list), 'manifest 里没有图标');
  const declared: string[] = [];
  for (const icon of list as unknown[]) {
    check(isRecord(icon), 'manifest 的图标格式不对');
    const sizes = String(icon['sizes']);
    const purpose = typeof icon['purpose'] === 'string' ? icon['purpose'] : 'any';
    declared.push(`${sizes} ${purpose}`);
    await checkIcon(page, new URL(String(icon['src']), url).href, sizes);
  }
  for (const wanted of ['192x192 any', '512x512 any', '512x512 maskable']) {
    check(declared.includes(wanted), `manifest 里缺 ${wanted} 的图标`);
  }
}

async function walk(page: Page, base: string, requested: readonly string[]): Promise<void> {
  const manifest: unknown = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
  check(
    typeof manifest === 'object' && manifest !== null && 'version' in manifest,
    'package.json 里没有版本号。',
  );
  const lock: unknown = JSON.parse(readFileSync(join(root, 'upstream.lock.json'), 'utf8'));
  const original: unknown = isRecord(lock) ? lock['original/pixel-dungeon'] : null;
  check(isRecord(original), 'upstream.lock.json 里没有原版仓库。');
  // 括号里的简称在 src/content/game-info.ts，这里只核对两个版本号。
  const version = `v ${String(manifest.version)} (`;
  const ported = ` ${String(original['ported'])})`;

  const game = `${base}original/`;
  await page.goto(game);
  const title = page.locator('.pd-title-page');
  await title.waitFor();
  const shown = (await page.locator('.pd-version').textContent()) ?? '';
  check(
    shown.startsWith(version) && shown.endsWith(ported),
    `标题页应当显示 ${version}…${ported}，实际是 ${shown}`,
  );
  await icons(page, base);
  const name = await page.title();
  check(name.startsWith('Pixel Dungeon - '), `游戏页的标题是 ${name}`);

  // 关于页：源码链接和许可窗口。
  await page.locator('.pd-dashboard-item').nth(3).click();
  const source = await page.locator('.pd-about-source').getAttribute('href');
  const wanted = sourceUrl(process.env['VITE_SOURCE_REF']);
  check(source === wanted, `关于页的源码链接是 ${source}，应当是 ${wanted}`);
  await page.locator('.pd-about-licenses').click();
  await page.locator('.pd-licenses .pd-button').first().click();
  await page
    .locator('.pd-license-text')
    .filter({ hasText: 'GNU GENERAL PUBLIC LICENSE' })
    .waitFor();
  const licenses = [...LICENSE_GROUPS.flatMap((group) => group.entries), PROJECT_LICENSE];
  for (const file of new Set([LICENSES_PATH, ...licenses.map((entry) => entry.file)])) {
    check((await get(page, base, file)).length > 100, `${file} 是空的`);
  }

  // 每种语言的词条文件。
  const list: unknown = JSON.parse(await get(page, base, 'languages.json'));
  check(Array.isArray(list) && list.length > 0, 'languages.json 里没有语言。');
  for (const item of list) {
    const one: unknown = item;
    check(typeof one === 'object' && one !== null && 'file' in one, 'languages.json 的格式不对。');
    await get(page, base, String(one.file));
  }

  // 换语言：中文要载入打包时生成的像素字体。
  await page.goto(game);
  await title.waitFor();
  const first = page.locator('.pd-dashboard-item').first();
  const english = await first.textContent();
  await page.locator('.pd-lang').click();
  await page.locator('.pd-languages bdi[lang="zh-Hans"]').click();
  await page.waitForFunction(() => document.documentElement.lang === 'zh-Hans');
  check((await first.textContent()) !== english, '换语言以后标题页的字没有变。');

  // 进地牢。第一次玩先看一段故事，关掉它才进去。
  await first.click();
  await page.locator('.pd-start-actions button').first().click();
  await page.locator('dialog[open] .pd-story').waitFor();
  await page.keyboard.press('Escape');
  await page.locator('.pd-hud').waitFor();
  await page.locator('.pd-interlevel').waitFor({ state: 'detached' });

  await page.waitForLoadState('networkidle');
  const failed = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].filter((f) => f.status === 'error').map((f) => f.family);
  });
  check(failed.length === 0, `字体载入失败：${failed.join('、')}`);
  check(
    requested.some((path) => /\.(mp3|pack)$/.test(path)),
    '没有发出任何声音文件的请求。',
  );
}

/**
 * 打开首页：不下载游戏的脚本、大图、声音和词条，不注册 service worker，链接能进游戏。
 * 不带结尾斜杠的地址要转到带斜杠的。
 */
async function hub(browser: Browser, base: string): Promise<void> {
  const context = await browser.newContext({ locale: 'en-US' });
  const page = await context.newPage();
  page.setDefaultTimeout(TIMEOUT);
  const requested: string[] = [];
  page.on('request', (request) => requested.push(new URL(request.url()).pathname));
  await page.goto(base);
  await icons(page, base);
  const name = await page.title();
  check(name === 'Pixel Dungeon Anthology: Web Edition', `首页的标题是 ${name}`);
  // 页面脚本要取文件、注册 service worker 的话，这段时间里会发出来。
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1000);
  const game =
    /\/(original-assets\/|assets\/(original|lang)-|languages\.json$|sw\.js$)|\.(mp3|pack)$/;
  const loaded = requested.filter((path) => game.test(path));
  check(loaded.length === 0, `首页请求了游戏的文件：${loaded.join('、')}`);
  const registered = await page.evaluate(
    async () => (await navigator.serviceWorker.getRegistrations()).length,
  );
  check(registered === 0, '首页注册了 service worker。');

  await page.locator('a[href="original/"]').click();
  await page.locator('.pd-title-page').waitFor();
  check(page.url() === `${base}original/`, `首页的链接打开了 ${page.url()}`);
  await page.goto(`${base}original?keep=1`);
  await page.locator('.pd-title-page').waitFor();
  check(page.url() === `${base}original/?keep=1`, `不带斜杠的地址打开后是 ${page.url()}`);
  await context.close();
}

/** 页面先拿到旧版的游戏页：能自己换到新版；一直拿到旧版时停下来提示，点重试能进去。 */
async function staleEntry(browser: Browser, base: string, deployment: Deployment): Promise<void> {
  const url = `${base}original/?keep=1`;
  const open = async (stale: number): Promise<{ page: Page; loads: () => number }> => {
    deployment.stale = stale;
    const context = await browser.newContext({ locale: 'en-US' });
    const page = await context.newPage();
    page.setDefaultTimeout(TIMEOUT);
    let loads = 0;
    page.on('request', (request) => {
      if (request.isNavigationRequest()) loads += 1;
    });
    await page.goto(url, { waitUntil: 'commit' });
    return { page, loads: () => loads };
  };
  const arrived = async (page: Page): Promise<void> => {
    await page.locator('.pd-title-page').waitFor();
    check(page.url() === url, `重新载入以后网址变成了 ${page.url()}`);
  };

  const once = await open(1);
  await arrived(once.page);
  check(once.loads() === 2, `旧版只给一次时页面载入了 ${once.loads()} 次，应当是 2 次`);
  await once.page.context().close();

  const always = await open(Number.POSITIVE_INFINITY);
  const retry = always.page.getByRole('button', { name: 'Retry' });
  await retry.waitFor();
  // 等一会儿，看它是不是还在自己重新载入。
  await always.page.waitForTimeout(2000);
  check(always.loads() === 2, `一直是旧版时页面载入了 ${always.loads()} 次，应当停在 2 次`);
  deployment.stale = 0;
  await retry.click();
  await arrived(always.page);
  await always.page.context().close();
}

async function main(): Promise<void> {
  check(
    existsSync(join(dist, 'original/index.html')),
    '没有 dist/original/index.html，先运行 pnpm run build。',
  );
  const deployment: Deployment = { directory: dist, stale: 0, down: false };
  const server = await listen(deployment);
  const { base } = server;
  const { origin } = new URL(base);
  const browser = await chromium.launch({ channel: wantsBundled() ? 'chromium' : 'chrome' });
  const problems: string[] = [];
  const requested: string[] = [];
  try {
    const page = await browser.newPage({ locale: 'en-US' });
    page.setDefaultTimeout(TIMEOUT);
    page.on('request', (request) => {
      const url = new URL(request.url());
      if (url.protocol === 'data:' || url.protocol === 'blob:') return;
      requested.push(url.pathname);
      if (url.origin !== origin || !url.pathname.startsWith(PREFIX)) {
        problems.push(`请求到了子目录外面：${request.url()}`);
      }
    });
    page.on('response', (response) => {
      if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
    });
    page.on('pageerror', (error) => problems.push(`页面抛错：${error.message}`));
    page.on('console', (message) => {
      if (message.type() === 'error') problems.push(`控制台报错：${message.text()}`);
    });
    try {
      await hub(browser, base);
      await walk(page, base, requested);
      await staleEntry(browser, base, deployment);
      await checkOffline(browser, base, deployment);
    } catch (error) {
      problems.push(error instanceof Error ? error.message : String(error));
    }
  } finally {
    await browser.close();
    server.close();
  }
  if (problems.length > 0) {
    console.error(`产物放在 ${PREFIX} 下有问题：\n${problems.join('\n')}`);
    process.exitCode = 1;
    return;
  }
  console.log(`产物放在 ${PREFIX} 下检查通过，共 ${requested.length} 次请求。`);
}

await main();
