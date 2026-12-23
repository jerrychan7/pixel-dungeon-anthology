// 子进程出问题和收尾的情况，都真的起子进程。
import { spawn } from 'node:child_process';
import {
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  utimesSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { runMutate } from './cli.ts';
import { createRunner, type Runner } from './run.ts';

const repoRoot = join(import.meta.dirname, '..', '..', '..');
const fixtures = join(import.meta.dirname, 'fixtures');
const source = join(fixtures, 'sample.ts');
const sampleTest = join(fixtures, 'sample.test.ts');
const FAILING = { from: 'value > max', to: 'value < max' };
const EQUIVALENT = { from: 'value > max', to: 'value >= max' };

let dir = '';
let runner: Runner | undefined;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'mutate-host-'));
});

afterEach(async () => {
  vi.unstubAllEnvs();
  await runner?.close();
  runner = undefined;
  rmSync(dir, { recursive: true, force: true });
});

/** 进程收到信号以后，机器忙时系统要过一会儿才收走它。 */
async function gone(pid: number): Promise<void> {
  await vi.waitFor(() => {
    expect(() => process.kill(pid, 0)).toThrow('ESRCH');
  }, 20_000);
}

/** 让改过的代码把跑测试的子进程（工作进程的父进程）的进程号写进文件。 */
function recordHost(path: string) {
  return {
    from: 'return value > max',
    to: `process.getBuiltinModule('node:fs').writeFileSync(${JSON.stringify(path)}, String(process.ppid));\n  return value > max`,
  };
}

describe('工作进程没来得及登记测试文件就没了', () => {
  it('不拿上一条改法留下的结果当这一条的', async () => {
    const flag = join(dir, 'kill-one');
    const preload = join(dir, 'preload.cjs');
    // 有 flag 文件时，第一个起来的工作进程删掉它，然后杀掉自己。
    writeFileSync(
      preload,
      `if ((process.argv[1] ?? '').includes('workers')) {
        try {
          require('node:fs').unlinkSync(${JSON.stringify(flag)});
          process.kill(process.pid, 'SIGKILL');
        } catch {}
      }`,
    );
    vi.stubEnv('NODE_OPTIONS', `--require=${preload}`);
    runner = createRunner({
      repoRoot,
      file: source,
      tests: [sampleTest, join(fixtures, 'again.test.ts')],
    });
    const run1 = await runner.run(FAILING, 60_000);
    expect(run1.outcome, run1.reason).toBe('failed');
    writeFileSync(flag, '');
    const run2 = await runner.run(EQUIVALENT, 60_000);
    expect(run2.outcome, run2.reason).toBe('passed');
    expect(existsSync(flag)).toBe(false);
  }, 120_000);
});

describe('跑测试的子进程自己出问题', () => {
  it('两条之间没了，下一条换新的子进程跑', async () => {
    const pidFile = join(dir, 'pid');
    runner = createRunner({ repoRoot, file: source, tests: [sampleTest] });
    const run3 = await runner.run(recordHost(pidFile), 60_000);
    expect(run3.outcome, run3.reason).toBe('passed');
    const pid = Number(readFileSync(pidFile, 'utf8'));
    process.kill(pid, 'SIGKILL');
    await gone(pid);
    const run4 = await runner.run(FAILING, 60_000);
    expect(run4.outcome, run4.reason).toBe('failed');
  }, 120_000);

  it('跑到一半没了，换新的子进程重跑这一条，以重跑的结果为准', async () => {
    const flag = join(dir, 'kill-once');
    writeFileSync(flag, '');
    runner = createRunner({ repoRoot, file: source, tests: [sampleTest] });
    // 有 flag 文件时删掉它，然后杀掉自己的父进程，也就是跑测试的子进程
    const kill = `try { process.getBuiltinModule('node:fs').unlinkSync(${JSON.stringify(flag)}); process.kill(process.ppid, 'SIGKILL'); } catch {}`;
    const mutation = { from: 'return value > max', to: `${kill}\n  return value < max` };
    const run5 = await runner.run(mutation, 60_000);
    expect(run5.outcome, run5.reason).toBe('failed');
    expect(existsSync(flag)).toBe(false);
  }, 120_000);

  it('已经被信号杀掉时，收尾不用干等', async () => {
    const pidFile = join(dir, 'pid');
    const current = createRunner({ repoRoot, file: source, tests: [sampleTest] });
    await current.run(recordHost(pidFile), 60_000);
    const pid = Number(readFileSync(pidFile, 'utf8'));
    process.kill(pid, 'SIGKILL');
    await gone(pid);
    // 让父进程先收到子进程退出的事件
    await new Promise((resolve) => setTimeout(resolve, 500));
    const startedAt = performance.now();
    await current.close();
    expect(performance.now() - startedAt).toBeLessThan(10_000);
  }, 120_000);

  it('起不来时打印它的错误输出', async () => {
    const lines: string[] = [];
    runner = createRunner({
      repoRoot: dir,
      file: source,
      tests: [sampleTest],
      log: (line) => lines.push(line),
    });
    const run6 = await runner.run(undefined, 60_000);
    expect(run6.outcome, run6.reason).toBe('broken');
    expect(lines.join('\n')).toContain('Cannot find module');
  }, 60_000);
});

describe('停掉 mutate 时不留下进程和临时目录', () => {
  it.each<[NodeJS.Signals, number | null]>([
    ['SIGINT', 130],
    ['SIGTERM', 130],
    // 强行停掉时父进程来不及收拾，靠子进程发现父进程没了
    ['SIGKILL', null],
  ])(
    '%s',
    async (signal, code) => {
      const pidFile = join(dir, 'pid');
      const mutations = join(dir, 'mutations.json');
      const loop = `process.getBuiltinModule('node:fs').writeFileSync(${JSON.stringify(pidFile)}, process.pid + ' ' + process.ppid); for (;;) {}`;
      writeFileSync(
        mutations,
        JSON.stringify([{ from: 'return value > max', to: `${loop}\n  return value > max` }]),
      );
      const temp = mkdtempSync(join(dir, 'tmp-'));
      const child = spawn(
        process.execPath,
        [join(repoRoot, 'scripts', 'mutate.ts'), source, mutations, sampleTest],
        { cwd: repoRoot, env: { ...process.env, TMPDIR: temp }, stdio: 'ignore' },
      );
      const exited = new Promise<number | null>((resolve) => child.on('exit', resolve));
      try {
        await vi.waitFor(() => {
          expect(readFileSync(pidFile, 'utf8')).toContain(' ');
        }, 90_000);
        const pids = readFileSync(pidFile, 'utf8').split(' ').map(Number);
        child.kill(signal);
        expect(await exited).toBe(code);
        for (const pid of pids) await gone(pid);
        if (code !== null) {
          expect(readdirSync(temp).filter((name) => name.startsWith('mutate-'))).toEqual([]);
        }
      } finally {
        child.kill('SIGKILL');
      }
    },
    150_000,
  );
});

describe('载入过的别的文件被改', () => {
  it.each(['只改了改动时间（改了又改回也是这样）'])(
    '%s',
    async () => {
      const dep = join(fixtures, 'dep.ts');
      const mutations = join(dir, 'mutations.json');
      writeFileSync(mutations, JSON.stringify([FAILING, EQUIVALENT, FAILING]));
      const test = join(fixtures, 'dep.test.ts');
      const current = createRunner({ repoRoot, file: source, tests: [test] });
      runner = current;
      const err: string[] = [];
      let runs = 0;
      const code = await runMutate([source, mutations, test, '--parallel=1'], {
        repoRoot: () => repoRoot,
        out: () => {},
        err: (line) => err.push(line),
        run: async ({ mutation, timeoutMs }) => {
          const result = await current.run(mutation, timeoutMs);
          runs += 1;
          // 第一条改法跑完以后有人动了依赖
          if (runs === 2) utimesSync(dep, new Date(), new Date());
          return result;
        },
      });
      expect(code).toBe(2);
      expect(runs).toBe(2);
      expect(err.join('\n')).toContain('dep.ts');
    },
    120_000,
  );
});
