// 同一个子进程连着跑和超时的处理。单独放一个文件，能和 cli.test.ts 里别的起 Vitest 的测试同时跑。
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createRunner, type Outcome } from './run.ts';

const repoRoot = join(import.meta.dirname, '..', '..', '..');
const fixtures = join(import.meta.dirname, 'fixtures');
const source = join(fixtures, 'sample.ts');

let dir = '';

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'mutate-runner-'));
});

afterEach(() => {
  rmSync(dir, { recursive: true, force: true });
});

describe('一个子进程跑多条', { timeout: 180_000 }, () => {
  it('同一个子进程连着跑，上一条的改法和模块状态不带到下一条', async () => {
    const runner = createRunner({
      repoRoot,
      file: source,
      tests: [join(fixtures, 'sample.test.ts')],
    });
    const failing = { from: 'value > max', to: 'value < max' };
    const pidFile = join(dir, 'pid');
    const record = `process.getBuiltinModule('node:fs').writeFileSync(${JSON.stringify(pidFile)}, String(process.pid));`;
    const loop = { from: 'return value > max', to: `${record} for (;;) {}\n  return value > max` };
    const outcomes: Outcome[] = [];
    const reasons: string[] = [];
    const run = async (mutation?: { from: string; to: string }, timeoutMs = 60_000) => {
      const { outcome, reason, files } = await runner.run(mutation, timeoutMs);
      outcomes.push(outcome);
      reasons.push(`${outcomes.length}. ${outcome} ${reason}`);
      return files;
    };
    try {
      expect(await run()).toContain(source);
      await run(failing);
      // 不改：上一条的改法要是还在，这里会失败
      await run();
      await run({ from: ': value;', to: ': (;' });
      await run();
      // 载入模块时就抛错
      await run({ from: 'export function', to: "throw new Error('x');\nexport function" });
      await run();
      await run(loop, 20_000);
      const pid = Number(readFileSync(pidFile, 'utf8'));
      // 进程收到信号以后，机器忙时系统要过一会儿才收走它
      await vi.waitFor(() => {
        expect(() => process.kill(pid, 0)).toThrow('ESRCH');
      }, 10_000);
      // 死循环以后换新的子进程接着跑
      await run(failing);
      await run();
    } finally {
      await runner.close();
    }
    expect(outcomes, reasons.join('\n')).toEqual([
      'passed',
      'failed',
      'passed',
      'broken',
      'passed',
      'broken',
      'passed',
      'timeout',
      'failed',
      'passed',
    ]);
  }, 180_000);

  it.each<[string, string, number]>([
    ['死循环时工作进程在用处理器，不重跑', 'for (;;) {}', 1],
    [
      '超时的时候工作进程闲着，换新的子进程再跑一次',
      'Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0);',
      2,
    ],
  ])(
    '%s',
    async (_, hang, times) => {
      const runner = createRunner({
        repoRoot,
        file: source,
        tests: [join(fixtures, 'sample.test.ts')],
      });
      const runs = join(dir, 'runs');
      const record = `process.getBuiltinModule('node:fs').appendFileSync(${JSON.stringify(runs)}, 'x');`;
      try {
        const base = await runner.run(undefined, 60_000);
        expect(base.outcome, base.reason).toBe('passed');
        const mutation = {
          from: 'return value > max',
          to: `${record} ${hang}\n  return value > max`,
        };
        const hung = await runner.run(mutation, 15_000);
        expect(hung.outcome, hung.reason).toBe('timeout');
      } finally {
        await runner.close();
      }
      expect(readFileSync(runs, 'utf8')).toHaveLength(times);
    },
    180_000,
  );
});
