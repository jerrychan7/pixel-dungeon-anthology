// 前几组把运行测试的函数换成假的，只查参数、汇总和退出码；最后一组真的起 Vitest，用 fixtures/ 下的小样本。
import { mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { runMutate } from './cli.ts';
import { resultOf, runTests, type Outcome, type RunOptions, type RunResult } from './run.ts';

const repoRoot = join(import.meta.dirname, '..', '..', '..');
const fixtures = join(import.meta.dirname, 'fixtures');
const source = join(fixtures, 'sample.ts');

let dir = '';
let out: string[] = [];
let err: string[] = [];

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'mutate-'));
  out = [];
  err = [];
});

afterEach(() => {
  rmSync(dir, { recursive: true, force: true });
});

function mutationsFile(content: unknown): string {
  const path = join(dir, 'mutations.json');
  writeFileSync(path, JSON.stringify(content));
  return path;
}

async function mutate(
  args: readonly string[],
  run?: (options: RunOptions) => Promise<RunResult>,
): Promise<number> {
  const code = await runMutate(args, {
    repoRoot: () => repoRoot,
    out: (line) => out.push(line),
    err: (line) => err.push(line),
    ...(run === undefined ? {} : { run }),
  });
  return code;
}

const TWO = [
  { from: 'value > max', to: 'value < max' },
  { from: ': value;', to: ': max;' },
];

describe('参数', () => {
  it('help 打印用法，退出 0；缺参数时退出 2', async () => {
    expect(await mutate(['--', 'help'])).toBe(0);
    expect(out.join('\n')).toContain('用法');
    expect(await mutate([source])).toBe(2);
    expect(err.join('\n')).toContain('用法');
  });

  it('文件不存在时逐个列出，退出 2', async () => {
    expect(await mutate([join(dir, 'a.ts'), join(dir, 'b.json')])).toBe(2);
    expect(err).toEqual([
      `找不到文件：${join(dir, 'a.ts')}`,
      `找不到文件：${join(dir, 'b.json')}`,
      `找不到文件：${join(dir, 'a.test.ts')}`,
    ]);
  });

  it('改法用不了时不跑测试，退出 2', async () => {
    const file = mutationsFile([...TWO, { from: '没有这一段', to: '' }]);
    const code = await mutate([source, file], () => {
      throw new Error('不应该跑测试');
    });
    expect(code).toBe(2);
    expect(err).toEqual(['第 3 条改法用不了：源文件里找不到原文。']);
  });
});

function result(outcome: Outcome, reason = ''): RunResult {
  return { outcome, reason };
}

const THREE = [...TWO, { from: 'value > max', to: 'value >= max' }];

describe('汇总', () => {
  it('不改的时候测试就没通过，退出 2，不再往下跑', async () => {
    let runs = 0;
    const code = await mutate([source, mutationsFile(TWO)], async () => {
      runs += 1;
      return Promise.resolve(result('failed', '原因'));
    });
    expect(code).toBe(2);
    expect(runs).toBe(1);
    expect(err[0]).toContain('原因');
  });

  it.each<[Outcome, number]>([
    ['failed', 0],
    ['timeout', 0],
    ['passed', 1],
    ['broken', 1],
    ['notLoaded', 1],
  ])('有一条改法的结果是 %s 时，退出码是 %i', async (outcome, expected) => {
    const code = await mutate([source, mutationsFile(TWO)], async ({ mutation }) => {
      return Promise.resolve(
        mutation === undefined ? result('passed') : result(outcome, '失败的原因'),
      );
    });
    expect(code).toBe(expected);
    expect(out[0]).toContain('value > max');
    expect(out[1]).toContain('失败的原因');
    expect(out[2]).toContain(': value;');
  });

  it('一条跑完才跑下一条，改错的每次都带着时限', async () => {
    let running = 0;
    const limits: number[] = [];
    await mutate([source, mutationsFile(TWO), '--parallel=1'], async ({ timeoutMs }) => {
      running += 1;
      expect(running).toBe(1);
      limits.push(timeoutMs);
      await new Promise((resolve) => setTimeout(resolve, 5));
      running -= 1;
      return result('passed');
    });
    expect(limits).toEqual([300_000, 15_000, 15_000]);
  });
});

describe('同时跑几条', () => {
  it.each<[string[], number]>([
    [[], 2],
    [['--parallel=1'], 1],
    [['--parallel=8'], 3],
  ])('参数是 %j 时最多同时跑 %i 条', async (flags, expected) => {
    let running = 0;
    let most = 0;
    await mutate([source, mutationsFile(THREE), ...flags], async () => {
      running += 1;
      most = Math.max(most, running);
      await new Promise((resolve) => setTimeout(resolve, 20));
      running -= 1;
      return result('passed');
    });
    expect(most).toBe(expected);
  });

  it('后面的先跑完时，仍然按改法文件里的顺序打印', async () => {
    await mutate([source, mutationsFile(THREE)], async ({ mutation }) => {
      const wait = mutation?.to === 'value < max' ? 50 : 1;
      await new Promise((resolve) => setTimeout(resolve, wait));
      return result('passed');
    });
    expect(out.slice(0, 3).map((line) => line.split(' → ')[1])).toEqual(
      THREE.map(({ to }) => JSON.stringify(to)),
    );
  });

  it('--parallel= 后面不是正整数时退出 2', async () => {
    expect(await mutate([source, mutationsFile(TWO), '--parallel=0'])).toBe(2);
    expect(err).toEqual(['--parallel= 后面要写正整数。']);
  });
});

describe('中途文件被人改了', () => {
  function copy(name: string): string {
    const path = join(dir, name);
    writeFileSync(path, readFileSync(source, 'utf8'));
    return path;
  }

  it.each(['源文件', '测试文件', '载入过的别的文件'])('%s被改过就停下，退出 2', async (which) => {
    const file = copy('a.ts');
    const test = copy('a.test.ts');
    const other = copy('b.ts');
    const changed = { 源文件: file, 测试文件: test, 载入过的别的文件: other }[which] ?? '';
    let runs = 0;
    const code = await mutate([file, mutationsFile(THREE), '--parallel=1'], async () => {
      runs += 1;
      // 不改时一次、第一条改法一次以后，有人改了文件
      if (runs === 3) writeFileSync(changed, '改过了');
      return Promise.resolve({ ...result('passed'), files: [other] });
    });
    expect(code).toBe(2);
    expect(runs).toBe(3);
    // 改之前跑完的那条照常打印，改之后的不打印，也没有汇总
    expect(out).toHaveLength(1);
    expect(err[0]).toContain('被改过');
    expect(err[1]).toContain(changed.slice(dir.length));
  });
});

describe('resultOf', () => {
  it('按报告和退出码判断', () => {
    expect(resultOf('{"numFailedTests":0,"numPassedTests":3}', 0).outcome).toBe('passed');
    expect(resultOf('{"numFailedTests":1,"numPassedTests":2}', 1).outcome).toBe('failed');
    // 测试文件加载失败：没有一条测试失败，但退出码不是 0
    expect(resultOf('{"numFailedTests":0,"numPassedTests":2}', 1).outcome).toBe('broken');
    expect(resultOf('{"numFailedTests":0,"numPassedTests":0}', 0).outcome).toBe('broken');
    expect(resultOf('', 1).outcome).toBe('broken');
    expect(resultOf('{"numPassedTests":2}', 1).reason).toContain('没有正常结束');
    expect(resultOf('{"numPassedTests":0}', 1).reason).toContain('一条测试都没有跑到');
  });

  it('取第一条失败的测试名和原因的第一行', () => {
    const report = {
      numFailedTests: 1,
      testResults: [
        {
          assertionResults: [
            { status: 'passed', title: 'a', failureMessages: [] },
            { status: 'failed', title: 'b', failureMessages: ['Error: x\n  at y'] },
          ],
        },
      ],
    };
    expect(resultOf(JSON.stringify(report), 1).reason).toBe('b：Error: x');
  });
});

// 每条都要起 Vitest，机器忙时超过默认的 30 秒，整组放宽时限。
describe('真的跑 Vitest', { timeout: 180_000 }, () => {
  const labels = (): string[] =>
    out.filter((line) => line.includes(' → ')).map((line) => line.split(' ')[0]?.trim() ?? '');

  it('分得出发现、没发现和跑不起来，不改磁盘上的源文件', async () => {
    const before = readFileSync(source, 'utf8');
    const file = mutationsFile([
      { from: 'value > max', to: 'value < max' },
      // 相等时返回哪一个都一样，测试不会失败
      { from: 'value > max', to: 'value >= max' },
      { from: ': value;', to: ': (;' },
    ]);
    const code = await mutate([source, file]);
    expect(code, out.join('\n')).toBe(1);
    expect(labels(), out.join('\n')).toEqual(['发现了', '没发现', '跑不起来']);
    expect(readFileSync(source, 'utf8')).toBe(before);
  });

  it('语法错误在用例里面才暴露时，也是跑不起来，不算发现', async () => {
    const from = 'return value';
    const file = mutationsFile([
      { from, to: 'return ((value' },
      { from, to: 'const a = 1; const a = 2; return value' },
      { from, to: 'break; return value' },
      { from, to: 'if (/(/.test("")) return 1; return value' },
    ]);
    const code = await mutate([source, file, join(fixtures, 'dynamic.test.ts')]);
    expect(code, out.join('\n')).toBe(1);
    expect(labels(), out.join('\n')).toEqual(['跑不起来', '跑不起来', '跑不起来', '跑不起来']);
  });

  it('没有加载源文件时，测试失败也不算发现', async () => {
    const file = mutationsFile([{ from: 'value > max', to: 'value < max' }]);
    const code = await mutate([source, file, join(fixtures, 'unrelated.test.ts')]);
    expect(code, out.join('\n')).toBe(1);
    expect(labels(), out.join('\n')).toEqual(['没加载源文件']);
  });

  it('界面源文件按转换之前的原文改', async () => {
    const file = mutationsFile([
      { from: "? 'big'", to: "? 'huge'" },
      { from: `<div class="a">{big ? 'x' : 'y'}</div>`, to: 'null' },
    ]);
    const code = await mutate([join(fixtures, 'view.tsx'), file]);
    expect(code, out.join('\n')).toBe(0);
    expect(labels(), out.join('\n')).toEqual(['发现了', '发现了']);
  });

  it('源文件写成软链接时，改的是它指向的文件', async () => {
    const link = join(dir, 'link.ts');
    symlinkSync(source, link);
    const file = mutationsFile([{ from: 'value > max', to: 'value < max' }]);
    const code = await mutate([link, file, join(fixtures, 'sample.test.ts')]);
    expect(code, out.join('\n')).toBe(0);
  });

  it('死循环到时间就停，工作进程也一起停掉', async () => {
    const pidFile = join(dir, 'pid');
    const { outcome, reason } = await runTests({
      repoRoot,
      file: source,
      tests: [join(fixtures, 'sample.test.ts')],
      timeoutMs: 20_000,
      mutation: {
        from: 'return value > max',
        to: `process.getBuiltinModule('node:fs').writeFileSync(${JSON.stringify(pidFile)}, String(process.pid)); for (;;) {}\n  return value > max`,
      },
    });
    expect(outcome, reason).toBe('timeout');
    const pid = Number(readFileSync(pidFile, 'utf8'));
    // 进程收到信号以后，机器忙时系统要过一会儿才收走它
    await vi.waitFor(() => {
      expect(() => process.kill(pid, 0)).toThrow('ESRCH');
    }, 10_000);
  });

  it('改法没有生效时认得出来，接着跑的几条也一样', async () => {
    const file = mutationsFile([
      { from: 'value > max', to: 'value < max' },
      { from: ': value;', to: ': max;' },
      { from: 'value > max', to: 'value >= max' },
    ]);
    const unrelated = join(fixtures, 'unrelated.test.ts');
    const code = await mutate([source, file, unrelated, '--parallel=1']);
    expect(code, out.join('\n')).toBe(1);
    expect(labels(), out.join('\n')).toEqual(['没加载源文件', '没加载源文件', '没加载源文件']);
  });
});
