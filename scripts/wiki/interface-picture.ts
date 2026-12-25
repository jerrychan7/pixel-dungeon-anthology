// 从真的游戏里截 wiki 讲地牢画面的那两张图（从左往右、从右往左各一张），连同图上每个部分的位置。新写的。
//
//   node scripts/wiki/interface-picture.ts           重截，写进 src/wiki/interface/
//   node scripts/wiki/interface-picture.ts --check   不写文件，只比状态栏、按钮和工具栏那几块的像素
//
// 自己开一个开发服务器，用一个全新的浏览器环境：存档、设置都是临时的，碰不到平时玩的那些。
// 场面怎样摆见 src/ui/testing/interface-scene.ts。过时了怎样发现见
// docs/architecture/wiki-interface-guide.md 的「怎样知道图过时了」。

import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { chromium, type Browser, type Page } from 'playwright';
import { createServer, type ViteDevServer } from 'vite';
import { MIN_HEIGHT_P, MIN_WIDTH_P } from '../../src/shared/default-zoom.ts';
import { decodeWebp } from '../../src/shared/webp.ts';
import {
  inputDigest,
  type PictureData,
  PICTURE_DIRECTIONS,
  pictureFile,
  type Rect,
} from '../../src/wiki/interface/picture.ts';
import { findEncoder } from '../lib/generated-assets/encoder.ts';
import { decodeInPage, type Screenshot, smallestWebp } from '../lib/smallest-webp.ts';
import { wantsBundled } from '../lib/test-browser.ts';

const root = resolve(import.meta.dirname, '..', '..');
const directory = join(root, 'src/wiki/interface');
const SCENE = '/src/ui/testing/interface-scene.ts';
const { values: options } = parseArgs({ options: { check: { type: 'boolean' } } });

interface Shot extends Screenshot {
  readonly parts: Record<string, Rect>;
}

// 开发服务器按页面里的地址载入模块，和游戏自己用的是同一份。下面几段在页面里运行，写成文本，
// 免得类型检查按 Node 去解析这些地址。
const inPage = <T>(page: Page, body: string): Promise<T> =>
  page.evaluate<T>(`(async () => { ${body} })()`);

async function enterDungeon(page: Page): Promise<void> {
  await page.locator('.pd-dashboard-item').first().click({ timeout: 180_000 });
  await page.locator('.pd-start-actions button').first().click();
  // 第一次开局先有一段介绍，关掉它才进地牢。
  const intro = page.locator('dialog[open] .pd-story');
  const hud = page.locator('.pd-hud');
  await intro.or(hud).first().waitFor({ timeout: 120_000 });
  if (await intro.isVisible()) {
    await page.waitForTimeout(1500);
    await page.keyboard.press('Escape');
  }
  await hud.waitFor({ timeout: 120_000 });
  await page.locator('.pd-interlevel').waitFor({ state: 'detached', timeout: 60_000 });
  // 新开局先弹出故事窗口，淡入以后才接受按键。
  const dialog = page.locator('dialog[open]');
  for (let n = 0; n < 5 && (await dialog.count()) > 0; n += 1) {
    await page.waitForTimeout(1500);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(500);
  }
  if ((await dialog.count()) > 0) {
    throw new Error(`进地牢后窗口关不掉：${await dialog.innerText()}`);
  }
  await page.locator('.pd-toolbar > .pd-tool:not([aria-disabled="true"])').first().waitFor();
}

async function shoot(browser: Browser, base: string, language: string): Promise<Shot> {
  const context = await browser.newContext({
    viewport: { width: MIN_WIDTH_P, height: MIN_HEIGHT_P },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
    locale: 'en-US',
  });
  try {
    const page = await context.newPage();
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(`${base}original/?lang=${language}`, { timeout: 180_000 });
    await enterDungeon(page);
    await inPage(
      page,
      `const scene = await import('${SCENE}');
       const { GameInput } = await import('/src/logic/GameInput.ts');
       scene.stageScene();
       GameInput.save();`,
    );
    // 存档写进数据库要一点时间。
    await page.waitForTimeout(2000);
    await page.reload({ timeout: 180_000 });
    await enterDungeon(page);
    await inPage(
      page,
      `const scene = await import('${SCENE}');
       const { Actor } = await import('/src/logic/actors/Actor.ts');
       const { notify } = await import('/src/logic/outside.ts');
       const { wipeLog } = await import('/src/ui/hud/log-store.ts');
       scene.interruptScene();
       // 和近战打中时发的事件一样：怪物头上出现血条。
       const mob = Actor.findChar(scene.HEALTH_BAR_CELL);
       notify({ kind: 'target', char: mob.sprite.ref, by: 'attack' });
       wipeLog();`,
    );
    // 图里不留文字，也不要闪光和转动。飘字和闪白两秒内放完。
    await page.addStyleTag({
      content:
        '*, *::before, *::after { animation: none !important; transition: none !important; }' +
        '.pd-log, .pd-gold, .pd-tag-flash { visibility: hidden !important; }',
    });
    await page.mouse.move(0, 0);
    await page.waitForTimeout(3000);
    const parts = await inPage<Record<string, Rect>>(
      page,
      `const scene = await import('${SCENE}'); return scene.measureParts();`,
    );
    const png = await page.screenshot({ scale: 'css', animations: 'disabled' });
    const image = await decodeInPage(page, png);
    if (errors.length > 0) {
      throw new Error(`游戏页面出错：\n${errors.join('\n')}`);
    }
    return { ...image, png, parts };
  } finally {
    await context.close();
  }
}

// 地图里的怪物和水面在动，只比界面盖住的几块：状态栏的各部分、右边的按钮和工具栏。
function differingParts(shot: Shot, stored: Uint8Array, parts: Record<string, Rect>): string[] {
  const moving = new Set(['messages', 'hero', 'compass']);
  return Object.entries(parts)
    .filter(([name]) => !moving.has(name))
    .filter(([, [left, top, width, height]]) => {
      for (let y = Math.ceil(top); y < Math.floor(top + height); y += 1) {
        for (let x = Math.ceil(left); x < Math.floor(left + width); x += 1) {
          const at = (y * shot.width + x) * 4;
          if (stored.subarray(at, at + 3).join() !== shot.data.subarray(at, at + 3).join()) {
            return true;
          }
        }
      }
      return false;
    })
    .map(([name]) => name);
}

async function startServer(): Promise<{ server: ViteDevServer; base: string }> {
  // 5173 是平时开发用的端口，别的检查脚本用 8123、8124；被占时 Vite 换下一个。
  const server = await createServer({
    root,
    configFile: join(root, 'vite.config.ts'),
    logLevel: 'warn',
    server: { port: 5197, host: '127.0.0.1' },
  });
  await server.listen();
  const base = server.resolvedUrls?.local[0];
  if (base === undefined) {
    throw new Error('开发服务器没有监听到端口。');
  }
  return { server, base };
}

async function main(): Promise<number> {
  const encoder = findEncoder();
  if (encoder instanceof Error) {
    throw encoder;
  }
  const { server, base } = await startServer();
  const browser = await chromium.launch({ channel: wantsBundled() ? 'chromium' : 'chrome' });
  try {
    const data: Partial<Record<'ltr' | 'rtl', Record<string, Rect>>> = {};
    let failed = 0;
    for (const { direction, language } of PICTURE_DIRECTIONS) {
      const shot = await shoot(browser, base, language);
      const file = join(directory, pictureFile(direction));
      if (options.check === true) {
        const stored = decodeWebp(readFileSync(file));
        const different = differingParts(shot, stored.data, shot.parts);
        console.log(
          different.length === 0
            ? `${pictureFile(direction)} 和现在的界面一致`
            : `${pictureFile(direction)} 这几块不一样了：${different.join('、')}`,
        );
        failed += different.length === 0 ? 0 : 1;
      } else {
        const webp = await smallestWebp(encoder, shot);
        writeFileSync(file, webp);
        data[direction] = shot.parts;
        console.log(`写了 ${pictureFile(direction)}，${webp.length} 字节`);
      }
    }
    if (options.check !== true && data.ltr !== undefined && data.rtl !== undefined) {
      const stored: PictureData = {
        digest: inputDigest(),
        width: MIN_WIDTH_P,
        height: MIN_HEIGHT_P,
        parts: { ltr: data.ltr, rtl: data.rtl },
      };
      writeFileSync(join(directory, 'screen.json'), `${JSON.stringify(stored, null, 2)}\n`);
    }
    return failed === 0 ? 0 : 1;
  } finally {
    await browser.close();
    await server.close();
  }
}

process.exitCode = await main();
