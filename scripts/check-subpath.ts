// 把打包产物放在一个子目录下，用无头 Chrome 打开走一遍，查有没有取不到的文件。部署前必须过。新写的。
// 用法：先 pnpm run build，再 pnpm run check:subpath。浏览器的选法和界面测试一样，见 docs/conventions/ui-testing.md。
// VITE_SOURCE_REF 要和打包时设的一样。
// 服务器只回子目录下的文件，别的路径一律 404，缓存头也给得和 GitHub Pages 上的项目页差不多。
// 另查浏览器缓存着旧 index.html、它指的脚本已经被删掉时页面怎么办，见 index.html 里的处理。

import { existsSync, readFileSync, statSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import { extname, join, normalize, sep } from 'node:path';
import { type Browser, chromium, type Page } from 'playwright';
import { LICENSE_GROUPS, PROJECT_LICENSE } from '../src/shared/license-list.ts';
import { LICENSES_PATH, sourceUrl } from '../src/shared/project-url.ts';
import { wantsBundled } from './lib/test-browser.ts';

const PREFIX = '/pixel-dungeon-anthology/';
const root = join(import.meta.dirname, '..');
const dist = join(root, 'dist');
const TIMEOUT = 60_000;

const TYPES: Readonly<Record<string, string>> = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.mp3': 'audio/mpeg',
  '.png': 'image/png',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

/** 接下来还要把几次 index.html 的请求回成旧版的。 */
interface Deployment {
  stale: number;
}

/** 旧版的 index.html：指向的脚本和样式表在服务器上已经没有了。 */
function outdated(html: string): string {
  return html.replaceAll(/(\.\/assets\/[^"]+)\.(js|css)"/g, '$1-old.$2"');
}

function serve(deployment: Deployment): Server {
  return createServer((request, response) => {
    const path = decodeURIComponent((request.url ?? '').split('?')[0] ?? '');
    const inside = path.startsWith(PREFIX) ? normalize(path.slice(PREFIX.length) || '.') : '..';
    let file = join(dist, inside);
    if (inside.split(sep)[0] !== '..' && existsSync(file) && statSync(file).isDirectory()) {
      file = join(file, 'index.html');
    }
    if (inside.split(sep)[0] === '..' || !existsSync(file)) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, {
      'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream',
      'Cache-Control': 'max-age=600',
    });
    if (file === join(dist, 'index.html') && deployment.stale > 0) {
      deployment.stale -= 1;
      response.end(outdated(readFileSync(file, 'utf8')));
      return;
    }
    response.end(readFileSync(file));
  });
}

function check(condition: boolean, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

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
  const version = `v ${String(manifest.version)}`;

  await page.goto(base);
  const title = page.locator('.pd-title-page');
  await title.waitFor();
  check((await page.locator('.pd-version').textContent()) === version, `标题页没有显示 ${version}`);
  await icons(page, base);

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
  await page.goto(base);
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

/** 页面先拿到旧版的 index.html：能自己换到新版；一直拿到旧版时停下来提示，点重试能进去。 */
async function staleEntry(browser: Browser, base: string, deployment: Deployment): Promise<void> {
  const url = `${base}?keep=1`;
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
  check(existsSync(join(dist, 'index.html')), '没有 dist/index.html，先运行 pnpm run build。');
  const deployment: Deployment = { stale: 0 };
  const server = serve(deployment);
  await new Promise<void>((done) => {
    server.listen(0, '127.0.0.1', done);
  });
  const address = server.address();
  check(typeof address === 'object' && address !== null, '服务器没有监听到端口。');
  const origin = `http://127.0.0.1:${address.port}`;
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
      await walk(page, `${origin}${PREFIX}`, requested);
      await staleEntry(browser, `${origin}${PREFIX}`, deployment);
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
