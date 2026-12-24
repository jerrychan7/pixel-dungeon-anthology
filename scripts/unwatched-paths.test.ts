import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'vite';
import { expect, test } from 'vitest';
import { unwatchedPaths } from './unwatched-paths.ts';

test('不监听根目录下的 *.ignore 和 coverage，项目自己在 .ignore 目录里时照常监听 src', async () => {
  const temporary = mkdtempSync(join(tmpdir(), 'pd-watch-'));
  const root = join(temporary, 'plans.ignore', 'tree');
  const files = [
    'src/a.ts',
    'plans.ignore/other/index.html',
    'pd.ignore/a.java',
    'porting.ignore/coverage.md',
    'coverage/index.html',
  ];
  for (const file of files) {
    mkdirSync(join(root, file, '..'), { recursive: true });
    writeFileSync(join(root, file), '');
  }
  const server = await createServer({
    root,
    configFile: false,
    logLevel: 'silent',
    server: { middlewareMode: true, ws: false, watch: { ignored: unwatchedPaths(root) } },
  });
  try {
    // ready 只发一次，createServer 返回时可能已经发过了（目录很小，扫得快），那时再挂监听永远
    // 等不到。chokidar 扫完就把 _readyEmitted 置为 true，之后才发事件；查它和挂监听之间没有异步
    // 步骤，两种先后次序都不会错过。
    if (Reflect.get(server.watcher, '_readyEmitted') !== true) {
      await new Promise<void>((resolve) => {
        server.watcher.once('ready', () => {
          resolve();
        });
      });
    }
    const watched = Object.entries(server.watcher.getWatched()).flatMap(([directory, names]) =>
      names.map((name) => join(directory, name)),
    );
    expect(watched.some((path) => path.endsWith(join('tree', 'src', 'a.ts')))).toBe(true);
    for (const file of files.slice(1)) {
      expect(watched.filter((path) => path.endsWith(join('tree', file)))).toEqual([]);
    }
  } finally {
    await server.close();
    rmSync(temporary, { recursive: true, force: true });
  }
});
