// 由 run.ts 起的子进程：启动一次 Vitest，然后按父进程发来的消息一次次跑测试，不监听文件。
// 每个测试文件在新开的工作进程里跑（配置里的 isolate），所以上一次的模块状态带不到下一次，要管的是这个进程里
// 留下的两样东西：缓存的转换结果（跑之前和之后都让被改的文件和引用它的模块失效），
// 和上一次的测试结果（跑之前清掉，否则工作进程没来得及登记测试文件就没了时，报告里还是上一次的）。
// 死循环时由父进程把这个进程连同它的工作进程一起停掉。
import { existsSync, rmSync } from 'node:fs';
import { join, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { HostJob, HostMessage, HostSetup } from './protocol.ts';

// 内容是 run.ts 用同一个类型写出来的。
// oxlint-disable-next-line typescript/no-unsafe-assignment
const setup: HostSetup = JSON.parse(process.argv[2] ?? '');
const { repoRoot, file, tests, dir } = setup;

// 父进程没了（包括被强行停掉），自己连同工作进程一起停，不留下占着处理器的进程。
process.on('disconnect', () => {
  process.kill(-process.pid, 'SIGKILL');
});

// vitest run 命令在建 Vitest 之前设的环境变量。
process.env['TEST'] = 'true';
process.env['VITEST'] = 'true';
process.env['NODE_ENV'] ??= 'test';
// 先清掉外面传进来的，否则在被改错的测试里再跑一次时，不改的那次也会用上外面的改法。
function clearMutation(): void {
  delete process.env['MUTATE_FILE'];
  delete process.env['MUTATE_MARK'];
  delete process.env['MUTATE_MUTATION'];
}
clearMutation();

function send(message: HostMessage): void {
  process.send?.(message);
}

// 要用被测仓库里装的那一份 Vitest，路径运行时才知道，类型只能在这里写上。
// oxlint-disable-next-line typescript/no-unsafe-assignment
const node: typeof import('vitest/node') = await import(
  pathToFileURL(join(repoRoot, 'node_modules', 'vitest', 'dist', 'node.js')).href
);

const vitest = await node.createVitest({
  root: repoRoot,
  config: join(import.meta.dirname, 'vitest.config.ts'),
  watch: false,
  run: true,
  reporters: ['json'],
  outputFile: join(dir, 'report.json'),
  ...(setup.maxWorkers === undefined ? {} : { maxWorkers: setup.maxWorkers }),
});
await vitest.standalone();
const specifications = await vitest.globTestSpecifications([...tests]);

function environments() {
  return vitest.projects.flatMap((project) => Object.values(project.vite.environments));
}

/** 让源文件和直接引用它的模块失效，下次用到时重新转换。 */
function invalidate(): void {
  const files = new Set([file]);
  for (const environment of environments()) {
    for (const module of environment.moduleGraph.getModulesByFile(file) ?? []) {
      for (const importer of module.importers) {
        if (importer.file !== null) files.add(importer.file);
      }
    }
  }
  for (const path of files) vitest.invalidateFile(path);
}

/** 现在这个进程会交给测试的源文件内容（转换以后的）。 */
async function transformed(): Promise<string | undefined> {
  try {
    const result = await vitest.projects[0]?.vite.environments['ssr']?.transformRequest(file);
    return result?.code;
  } catch {
    return undefined;
  }
}

const unchanged = await transformed();

function loadedFiles(): string[] {
  const files = new Set<string>();
  for (const environment of environments()) {
    for (const module of environment.moduleGraph.idToModuleMap.values()) {
      const path = module.file;
      if (path === null || !path.startsWith(repoRoot + sep)) continue;
      if (path.includes(`${sep}node_modules${sep}`) || !existsSync(path)) continue;
      files.add(path);
    }
  }
  return [...files];
}

async function run(job: HostJob): Promise<void> {
  invalidate();
  rmSync(job.mark, { force: true });
  vitest.state.filesMap.clear();
  vitest.state.idMap.clear();
  if (job.mutation !== undefined) {
    process.env['MUTATE_FILE'] = file;
    process.env['MUTATE_MARK'] = job.mark;
    process.env['MUTATE_MUTATION'] = JSON.stringify([job.mutation]);
  }
  process.exitCode = 0;
  let code = 1;
  // 一个测试文件都没对上时不跑，没有报告，算没跑成。
  if (specifications.length > 0) {
    await vitest.runTestSpecifications(specifications);
    code = Number(process.exitCode);
  }
  process.exitCode = 0;
  const complete = specifications.every((specification) => {
    const state = specification.testModule?.state();
    return state === 'passed' || state === 'failed' || state === 'skipped';
  });
  clearMutation();
  invalidate();
  const dirty = (await transformed()) !== unchanged;
  send({ type: 'done', code, files: loadedFiles(), dirty, complete });
}

process.on('message', (message: HostJob | 'close') => {
  // 出了没接住的错就直接退出，父进程会换一个新的进程重跑这一条。
  if (message === 'close') {
    void vitest.close().finally(() => process.exit(0));
    return;
  }
  run(message).catch((error: unknown) => {
    // 父进程会把错误输出的最后几行打印出来。
    console.error(error);
    process.exit(1);
  });
});

const tmpDir: unknown = Reflect.get(vitest, '_tmpDir');
send({ type: 'ready', tmpDir: typeof tmpDir === 'string' ? tmpDir : null });
