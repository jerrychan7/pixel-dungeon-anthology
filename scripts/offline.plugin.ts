// vite 插件：打包写完全部文件以后，按 dist/ 里的内容生成 sw.js。开发服务器不提供它。新写的。
// service worker 的代码在 src/platform/service-worker.ts，做法见 docs/architecture/tech-stack.md 的「断网也能玩」。

import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { type Plugin, transformWithOxc } from 'vite';
import type { WorkerFile, WorkerSettings } from '../src/platform/service-worker.ts';
import { CACHE_PREFIX, OFFLINE_ENABLED, WORKER_FILE } from '../src/shared/offline.ts';

const SOURCE = join(import.meta.dirname, '../src/platform/service-worker.ts');

/**
 * 不进清单的文件：wiki 的页面、脚本、样式和字体，wiki 断网时不能看，改 wiki 也不让浏览器装新版本；
 * 只给搜索引擎和链接预览取的站点地图和分享图，玩游戏用不到。
 */
const UNLISTED: readonly RegExp[] = [
  /^wiki\//,
  /^(assets|fonts)\/wiki-/,
  /^sitemap\.xml$/,
  /^preview\.webp$/,
];

/**
 * 装 service worker 时就存的文件。不在其中的用到才存：
 * 各语言的译文和像素字体（26 种语言合起来将近 4 MB，一个玩家只用一两种），曲子（约 1.8 MB，没有它也能玩）。
 * 语言名字的两个小字体（fonts/names-*）哪种界面语言都要，首页的小字体（fonts/hub-*）让首页断网时也打得开。
 */
export function storedNow(path: string): boolean {
  return !/^assets\/lang-|^fonts\/(?!names-|hub-)|\.mp3$/.test(path);
}

/** dist/ 里要进清单的文件。 */
export function listFiles(directory: string): WorkerFile[] {
  return readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(directory, join(entry.parentPath, entry.name)).split(sep).join('/'))
    .filter((path) => path !== WORKER_FILE && !path.split('/').some((part) => part.startsWith('.')))
    .filter((path) => !UNLISTED.some((pattern) => pattern.test(path)))
    .toSorted()
    .map((path) => ({
      path,
      digest: createHash('sha256')
        .update(readFileSync(join(directory, path)))
        .digest('hex'),
      now: storedNow(path),
    }));
}

/** sw.js 的内容。enabled 为 false 时是撤掉 service worker 用的版本。 */
export async function workerScript(
  files: readonly WorkerFile[],
  enabled: boolean = OFFLINE_ENABLED,
): Promise<string> {
  const { code } = await transformWithOxc(readFileSync(SOURCE, 'utf8'), SOURCE);
  const version = createHash('sha256').update(JSON.stringify(files)).digest('hex').slice(0, 16);
  const settings: WorkerSettings = { prefix: CACHE_PREFIX, version, files };
  const call = enabled
    ? `serviceWorker(self, ${JSON.stringify(settings)});`
    : `removedServiceWorker(self, ${JSON.stringify({ prefix: CACHE_PREFIX })});`;
  return `${code.replaceAll(/^export /gm, '')}\n${call}\n`;
}

export async function writeWorker(directory: string, enabled?: boolean): Promise<void> {
  const script = await workerScript(listFiles(directory), enabled);
  writeFileSync(join(directory, WORKER_FILE), script);
}

export function offline(): Plugin {
  let out = '';
  return {
    name: 'offline',
    apply: 'build',
    configResolved(config) {
      // outDir 可以是绝对路径。
      out = resolve(config.root, config.build.outDir);
    },
    // 排在别的插件写完以后：清单要包括它们生成的全部文件。
    writeBundle: {
      order: 'post',
      async handler() {
        await writeWorker(out);
      },
    },
  };
}
