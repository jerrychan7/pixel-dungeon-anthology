import { mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { createServer } from 'vite';
import { expect, test, vi } from 'vitest';
import { unwatchedPaths } from './unwatched-paths.ts';

/**
 * 等到 done 成立，而且没有还没完成的文件系统请求。chokidar 扫描和处理事件都是一个接一个的文件
 * 系统请求，从定时器回调里看到一个都没有时，手上的事已经做完了。
 */
async function whenIdle(done: () => boolean): Promise<void> {
  // 先让出一次，让调用方之前排下的回调都跑完。
  await new Promise((resolve) => {
    setImmediate(resolve);
  });
  await vi.waitFor(
    () => {
      expect(process.getActiveResourcesInfo().filter((r) => r.startsWith('FSReq'))).toEqual([]);
      expect(done()).toBe(true);
    },
    { timeout: 20_000, interval: 10 },
  );
}

// chokidar 有两套监听方式：macOS 上默认用 fsevents，Linux 上只有 Node 的 fs.watch。在 macOS 上
// 设 useFsEvents: false 就走 Linux 那一套，两套都跑，本机能发现 Linux 上才有的问题。
test.for([
  { name: '默认的监听方式', watch: {} },
  { name: '不用 fsevents', watch: { useFsEvents: false } },
])('不监听根目录下的 *.ignore 和 coverage，照常监听 src（$name）', async ({ watch }) => {
  // 项目自己放在一个 .ignore 目录里。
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
    server: { middlewareMode: true, ws: false, watch: { ...watch, ignored: unwatchedPaths(root) } },
  });
  try {
    const listWatched = (): string[] =>
      Object.entries(server.watcher.getWatched()).flatMap(([directory, names]) =>
        names.map((name) => join(directory, name)),
      );
    // 要等整棵树扫完才能断言某个文件没被监听。chokidar 的 ready 事件会在扫完之前发；src/a.ts
    // 出现时别的目录往往还没扫到。扫描还没发出第一个请求时也没有未完成的请求，所以两个条件都要。
    await whenIdle(() => listWatched().some((path) => path.endsWith(join('tree', 'src', 'a.ts'))));
    const watched = listWatched();
    for (const file of files.slice(1)) {
      expect(watched.filter((path) => path.endsWith(join('tree', file)))).toEqual([]);
    }

    // 没扫到不等于改了没反应：fsevents 监听的是整个根目录，里面任何文件一改它都会收到，要靠
    // ignored 挡掉。先在不该监听的目录里写新文件，最后在 src 里写一个，等它报上来。
    const added: string[] = [];
    server.watcher.on('add', (path) => {
      added.push(relative(realpathSync(root), path).replaceAll('\\', '/'));
    });
    for (const file of [...files.slice(1), 'src/a.ts']) {
      writeFileSync(join(root, file, '..', 'new.html'), '');
    }
    await whenIdle(() => added.includes('src/new.html'));
    expect(added).toEqual(['src/new.html']);
  } finally {
    await server.close();
    rmSync(temporary, { recursive: true, force: true });
  }
});
