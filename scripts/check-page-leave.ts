// 在真的 Chrome 和 WebKit 里查离开、回到游戏页面时存档丢不丢。新写的。
// 用法：先 pnpm run build，再 pnpm run check:leave。参数可以给另一个打包目录，用来对照旧版本。
// 说明见 docs/conventions/testing.md 的「离开页面时的存档」。
// WebKit 用 Playwright 装好的那一份，或者环境变量 PD_WEBKIT 指的启动脚本；都没有时只查 Chrome。
//
// 两件事：
// 1. 进地牢、过几回合、按后退离开，再打开游戏，这几回合还在。
// 2. 离开时有没写成的内容，页面留在内存里；另一个标签页接着玩并存了档；回到原来的页面，不能盖掉它。

import { existsSync } from 'node:fs';
import { createServer } from 'node:http';
import { join, resolve } from 'node:path';
import { type Browser, type BrowserContext, chromium, type Page, webkit } from 'playwright';
import { check, PREFIX, serve } from './lib/subpath-server.ts';

const dist = resolve(process.argv[2] ?? join(import.meta.dirname, '..', 'dist'));
// 游戏页面在产物里的位置。
const GAME = existsSync(join(dist, 'original', 'index.html')) ? 'original/' : '';

const sleep = (time: number): Promise<void> =>
  new Promise((done) => {
    setTimeout(done, time);
  });

// 产物以外加一个别的页面，后退时回到它。
const files = serve({ directory: dist, stale: 0, down: false });
const server = createServer((request, response) => {
  if (request.url === `${PREFIX}away.html`) {
    response.writeHead(200, { 'Content-Type': 'text/html' }).end('<p>away</p>');
  } else {
    files.emit('request', request, response);
  }
});
await new Promise<void>((done) => {
  server.listen(0, '127.0.0.1', done);
});
const address = server.address();
check(typeof address === 'object' && address !== null, '服务器没有监听到端口。');
const base = `http://127.0.0.1:${address.port}${PREFIX}`;

// 从数据库里读战士进行中那一局过了几回合。没有存档时是 -1。
function turns(page: Page): Promise<number> {
  return page.evaluate(async () => {
    const wait = <T>(request: IDBRequest<T>): Promise<T> =>
      new Promise((done, fail) => {
        request.addEventListener('success', () => {
          done(request.result);
        });
        request.addEventListener('error', () => {
          fail(new Error('读不了数据库', { cause: request.error }));
        });
      });
    for (const { name } of await indexedDB.databases()) {
      if (name?.startsWith('pixel-dungeon-anthology') !== true) {
        continue;
      }
      const database = await wait(indexedDB.open(name));
      const store = database.transaction('files').objectStore('files');
      const text: unknown = await wait(store.get('warrior.dat'));
      database.close();
      if (typeof text === 'string') {
        return Number(/"duration":([0-9.]+)/.exec(text)?.[1] ?? -1);
      }
    }
    return -1;
  });
}

async function open(page: Page): Promise<void> {
  await page.goto(`${base}${GAME}`);
  await page.locator('.pd-title-page').waitFor({ timeout: 60_000 });
}

// 从标题页用战士进地牢，有存档时接着玩。
async function enter(page: Page): Promise<void> {
  await page.locator('.pd-dashboard-item').first().click();
  await page.locator('.pd-start-actions button').first().click();
  const story = page.locator('dialog[open] .pd-story');
  const hud = page.locator('.pd-hud');
  await story.or(hud).first().waitFor();
  if (await story.isVisible()) {
    await page.keyboard.press('Escape');
  }
  await hud.waitFor();
  await page.locator('.pd-interlevel').waitFor({ state: 'detached' });
  await sleep(1500);
  for (let n = 0; n < 4 && (await page.locator('dialog[open]').count()) > 0; n += 1) {
    await page.keyboard.press('Escape');
    await sleep(500);
  }
}

// 工具栏第一个按钮是原地等待一回合。
async function rest(page: Page, count: number): Promise<void> {
  for (let n = 0; n < count; n += 1) {
    await page.locator('.pd-tool').first().click();
    await sleep(300);
    await turnDone(page);
  }
}

// 回合要跟着画面走：没有新的一帧，或者旁边怪物的攻击动画没放完时，固定等一段时间以后这一回合还没走完，
// 存档里少一回合。先等两帧，让按钮变得不能点；再等它能点。
async function turnDone(page: Page): Promise<void> {
  await page.evaluate(
    () =>
      new Promise<void>((done, fail) => {
        const timer = setTimeout(() => {
          fail(new Error('一分钟没有两帧画面。'));
        }, 60_000);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            clearTimeout(timer);
            done();
          });
        });
      }),
  );
  await page
    .waitForFunction(
      () => document.querySelector('.pd-tool')?.getAttribute('aria-disabled') === null,
      undefined,
      { timeout: 60_000 },
    )
    .catch(async (error: unknown) => {
      // 一直不能点时，把画面上的字带进报错：角色死了、弹出了窗口，还是回合真的卡住，从这里分得出来。
      const text = await page.locator('body').innerText();
      throw new Error(`一分钟没有走完这一回合。画面上的字：${text.replaceAll(/\s+/g, ' ')}`, {
        cause: error,
      });
    });
}

// 不离开页面，让游戏像切到后台那样存一次档。
async function hide(page: Page): Promise<void> {
  await page.evaluate(() => {
    Object.defineProperty(document, 'visibilityState', { configurable: true, value: 'hidden' });
    document.dispatchEvent(new Event('visibilitychange'));
    Object.defineProperty(document, 'visibilityState', { configurable: true, value: 'visible' });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await sleep(1000);
}

async function back(page: Page): Promise<void> {
  await page.goBack({ waitUntil: 'commit' });
  await sleep(2000);
}

// 通过、失败，或者这个浏览器里没有测到要测的情形。
type Result = '通过' | '失败' | '没有测到';

async function loss(context: BrowserContext): Promise<Result> {
  const page = await context.newPage();
  await page.goto(`${base}away.html`);
  await open(page);
  await enter(page);
  const before = await turns(page);
  await rest(page, 8);
  await back(page);
  await open(page);
  const after = await turns(page);
  console.log(`  后退离开：进地牢时 ${before} 回合，过了 8 回合，再打开游戏时 ${after} 回合`);
  return after >= before + 8 ? '通过' : '失败';
}

async function overwrite(context: BrowserContext): Promise<Result> {
  // 打开开关以后，这个标签页的写事务开不了，像空间满了一样。开关记在 localStorage 里，别的标签页能关掉。
  await context.addInitScript(() => {
    // 这个标签页里有没有页面是从内存里恢复出来的。
    addEventListener('pageshow', (event) => {
      if (event.persisted) {
        sessionStorage.setItem('pd-check-restored', '1');
      }
    });
    // oxlint-disable-next-line typescript/unbound-method -- 下面用 call 调用
    const original = IDBDatabase.prototype.transaction;
    IDBDatabase.prototype.transaction = function (stores, mode, options) {
      if (
        mode === 'readwrite' &&
        sessionStorage.getItem('pd-check-broken') !== null &&
        localStorage.getItem('pd-check-full') !== null
      ) {
        throw new DOMException('full', 'QuotaExceededError');
      }
      return original.call(this, stores, mode, options);
    };
  });
  const first = await context.newPage();
  await first.goto(`${base}away.html`);
  await open(first);
  await enter(first);
  await first.evaluate(() => {
    sessionStorage.setItem('pd-check-broken', '1');
    localStorage.setItem('pd-check-full', '1');
  });
  await rest(first, 2);
  await back(first);

  const second = await context.newPage();
  await open(second);
  await second.evaluate(() => {
    localStorage.removeItem('pd-check-full');
  });
  await enter(second);
  await rest(second, 20);
  await hide(second);
  const saved = await turns(second);

  await first.goForward({ waitUntil: 'commit' });
  await sleep(3500);
  const restored = await first.evaluate(() => sessionStorage.getItem('pd-check-restored') !== null);
  const now = await turns(second);
  console.log(
    `  回到旧页面：另一个标签页存到 ${saved} 回合，之后数据库里是 ${now} 回合；` +
      `旧页面${restored ? '是从内存里恢复的' : '没有留在内存里，是重新载入的'}`,
  );
  if (now !== saved) {
    return '失败';
  }
  return restored ? '通过' : '没有测到';
}

function webkitPath(): string | null {
  const given = process.env['PD_WEBKIT'];
  if (given !== undefined) {
    return given;
  }
  return existsSync(webkit.executablePath()) ? webkit.executablePath() : null;
}

const engines: [string, () => Promise<Browser>][] = [
  [
    'Chrome',
    // Playwright 默认关掉后退缓存，这里要它开着。
    () =>
      chromium.launch({ channel: 'chrome', ignoreDefaultArgs: ['--disable-back-forward-cache'] }),
  ],
];
const path = webkitPath();
if (path === null) {
  console.log('没有装 Playwright 的 WebKit，只查 Chrome。装好的那一份可以用 PD_WEBKIT 指给它。');
} else {
  engines.push(['WebKit', () => webkit.launch({ executablePath: path })]);
}

let failed = false;
for (const [name, launch] of engines) {
  const browser = await launch();
  console.log(`${name} ${browser.version()}`);
  for (const [title, run] of [
    ['后退离开不丢进度', loss],
    ['回到旧页面不盖掉新存档', overwrite],
  ] as const) {
    const context = await browser.newContext({
      locale: 'en-US',
      viewport: { width: 900, height: 700 },
    });
    const result = await run(context).catch((error: unknown): Result => {
      console.error(error);
      return '失败';
    });
    console.log(`  ${result}：${title}`);
    // Chrome 两件事都应当测得到。Playwright 控制的 WebKit 不从内存里恢复页面，第二件事测不到。
    failed ||= result === '失败' || (name === 'Chrome' && result !== '通过');
    await context.close();
  }
  await browser.close();
}
server.closeAllConnections();
server.close();
process.exitCode = failed ? 1 : 0;
