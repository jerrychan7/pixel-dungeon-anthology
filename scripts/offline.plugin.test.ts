// 打包时生成 sw.js：清单里有什么、哪些一开始就存、生成的脚本能执行。新写的。

import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';
import { build } from 'vite';
import { afterAll, expect, test } from 'vitest';
import { CACHE_PREFIX } from '../src/shared/offline.ts';
import { listFiles, offline, storedNow, workerScript } from './offline.plugin.ts';

const directory = mkdtempSync(join(tmpdir(), 'pd-offline-'));
mkdirSync(join(directory, 'assets'));
writeFileSync(join(directory, 'index.html'), 'page');
writeFileSync(join(directory, 'assets/a.js'), 'script');
writeFileSync(join(directory, 'sw.js'), 'old');
writeFileSync(join(directory, '.DS_Store'), '');
afterAll(() => {
  rmSync(directory, { recursive: true, force: true });
});

test('清单里是产物里的全部文件，不含 sw.js 和点开头的', () => {
  expect(listFiles(directory).map((file) => file.path)).toEqual(['assets/a.js', 'index.html']);
});

test('wiki 的页面、脚本和字体，站点地图和分享图不进清单', () => {
  const site = mkdtempSync(join(tmpdir(), 'pd-offline-wiki-'));
  for (const file of [
    'wiki/index.html',
    'wiki/original/index.html',
    'assets/wiki-abc.js',
    'fonts/wiki-ja.woff2',
    'sitemap.xml',
    'preview.webp',
    'assets/a.js',
    'original/index.html',
  ]) {
    mkdirSync(join(site, file, '..'), { recursive: true });
    writeFileSync(join(site, file), file);
  }
  try {
    expect(listFiles(site).map((file) => file.path)).toEqual([
      'assets/a.js',
      'original/index.html',
    ]);
  } finally {
    rmSync(site, { recursive: true, force: true });
  }
});

test('首页的小字体一开始就存', () => {
  expect(storedNow('fonts/hub-ja-10.d10ece000b.woff2')).toBe(true);
});

test('译文、像素字体和曲子用到才存，别的一开始就存', () => {
  expect(
    [
      'index.html',
      'assets/index-Bx5cwpUo.js',
      'fonts/names-10.d03dc2bfef.woff2',
      'original-assets/sounds.ed11611013.pack',
      'original-assets/font1x.2a2fa7ecf5.woff2',
      'licenses/README.txt',
    ].filter((path) => !storedNow(path)),
  ).toEqual([]);
  expect(
    [
      'assets/lang-zh-Hans-9a9a0082ed.json',
      'fonts/zh-Hans-10.d10ece000b.woff2',
      'original-assets/theme.34770dad6e.mp3',
    ].filter(storedNow),
  ).toEqual([]);
});

test.each([true, false])('生成的脚本能当普通脚本执行（启用：%s）', async (enabled) => {
  const listened: string[] = [];
  const self = {
    registration: { scope: 'https://example.test/' },
    addEventListener: (type: string) => listened.push(type),
  };
  runInNewContext(await workerScript(listFiles(directory), enabled), { self, URL });
  expect(listened).toEqual(
    enabled ? ['install', 'activate', 'fetch', 'message'] : ['install', 'activate'],
  );
});

test('部署流程补的撤掉版删掉本项目在这个目录下的缓存，注销自己', async () => {
  const workflow = readFileSync(
    join(import.meta.dirname, '../.github/workflows/checks.yml'),
    'utf8',
  );
  const script = /<<'EOF'\n([\s\S]*?)\n +EOF\n/.exec(workflow)?.[1] ?? '';
  const names = [`${CACHE_PREFIX}/game/|a`, `${CACHE_PREFIX}/game/|language`, 'other'];
  const done: string[] = [];
  const works: Promise<unknown>[] = [];
  const self = {
    registration: {
      scope: 'https://example.test/game/',
      unregister: async () => {
        done.push('unregister');
      },
    },
    skipWaiting: async () => {},
    addEventListener: (_type: string, listener: (event: object) => void) => {
      listener({ waitUntil: (work: Promise<unknown>) => works.push(work) });
    },
  };
  const caches = {
    keys: async () => names,
    delete: async (name: string) => {
      done.push(name);
    },
  };
  runInNewContext(script, { self, caches, URL });
  await Promise.all(works);
  expect(done).toEqual([...names.slice(0, 2), 'unregister']);
});

test('outDir 给绝对路径时 sw.js 写在那个目录里', async () => {
  const root = mkdtempSync(join(tmpdir(), 'pd-offline-root-'));
  const out = mkdtempSync(join(tmpdir(), 'pd-offline-out-'));
  try {
    writeFileSync(join(root, 'index.html'), '<p>page</p>');
    await build({
      root,
      configFile: false,
      logLevel: 'silent',
      plugins: [offline()],
      build: { outDir: out, emptyOutDir: true },
    });
    expect(readFileSync(join(out, 'sw.js'), 'utf8')).toContain('index.html');
  } finally {
    rmSync(root, { recursive: true, force: true });
    rmSync(out, { recursive: true, force: true });
  }
});
