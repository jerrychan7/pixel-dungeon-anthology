// 起一个 Vitest 子进程跑指定的测试，从它的 JSON 报告判断结果。
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Mutation } from './mutations.ts';

/**
 * 一次运行的结果：
 * - passed：测试全部通过；
 * - failed：有测试失败；
 * - timeout：到时间还没跑完，多半是改出了死循环；
 * - notLoaded：没有加载过源文件，改法没有生效，测试通过还是失败都和它无关；
 * - broken：没有跑成，例如改完有语法错误。
 */
export type Outcome = 'passed' | 'failed' | 'timeout' | 'notLoaded' | 'broken';

export interface RunResult {
  readonly outcome: Outcome;
  /** 第一条失败的原因，用来看失败是不是改法引起的；没有失败时是空字符串。 */
  readonly reason: string;
}

export interface RunOptions {
  readonly repoRoot: string;
  /** 源文件的绝对路径。 */
  readonly file: string;
  /** 不传时不改，用来确认测试本来是通过的。 */
  readonly mutation?: Mutation;
  readonly tests: readonly string[];
  readonly timeoutMs: number;
}

const STOP_SIGNALS = ['SIGINT', 'SIGTERM', 'SIGHUP'] as const;

function field(value: unknown, name: string): unknown {
  return typeof value === 'object' && value !== null ? Reflect.get(value, name) : undefined;
}

function list(value: unknown): readonly unknown[] {
  return Array.isArray(value) ? value : [];
}

function firstLine(value: unknown): string {
  return typeof value === 'string' ? (value.trim().split('\n')[0] ?? '') : '';
}

function reasonOf(data: unknown): string {
  const files = list(field(data, 'testResults'));
  for (const file of files) {
    for (const test of list(field(file, 'assertionResults'))) {
      if (field(test, 'status') !== 'failed') continue;
      const message = firstLine(list(field(test, 'failureMessages'))[0]);
      return `${firstLine(field(test, 'title'))}：${message}`;
    }
  }
  return files.map((file) => firstLine(field(file, 'message'))).find((line) => line !== '') ?? '';
}

/** 从 Vitest 的 JSON 报告和退出码判断结果。报告读不出来时算 broken。 */
export function resultOf(report: string, code: number | null): RunResult {
  let data: unknown;
  try {
    data = JSON.parse(report);
  } catch {
    return { outcome: 'broken', reason: '没有得到测试报告' };
  }
  const reason = reasonOf(data);
  if (Number(field(data, 'numFailedTests') ?? 0) > 0) return { outcome: 'failed', reason };
  const ran = Number(field(data, 'numPassedTests') ?? 0) > 0;
  if (code === 0 && ran) return { outcome: 'passed', reason: '' };
  if (reason !== '') return { outcome: 'broken', reason };
  return {
    outcome: 'broken',
    reason: ran ? '没有测试失败，但 Vitest 没有正常结束，可能有没处理的异常' : '一条测试都没有跑到',
  };
}

export async function runTests(options: RunOptions): Promise<RunResult> {
  const dir = mkdtempSync(join(tmpdir(), 'mutate-report-'));
  try {
    const report = join(dir, 'report.json');
    const mark = join(dir, 'applied');
    const end = await runVitest(options, dir, report, mark);
    if (existsSync(`${mark}.syntax`)) return { outcome: 'broken', reason: '改完有语法错误' };
    const result: RunResult =
      end === 'timeout'
        ? { outcome: 'timeout', reason: '' }
        : resultOf(existsSync(report) ? readFileSync(report, 'utf8') : '', end);
    // 改法没有生效时，失败和超时也不能算测试发现了它。
    if (options.mutation !== undefined && !existsSync(mark) && result.outcome !== 'broken')
      return { outcome: 'notLoaded', reason: result.reason };
    return result;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

/** 跑完返回退出码，到时间还没跑完返回 timeout。 */
async function runVitest(
  options: RunOptions,
  dir: string,
  report: string,
  mark: string,
): Promise<number | null | 'timeout'> {
  const { repoRoot, file, mutation, tests, timeoutMs } = options;
  const args = [
    join(repoRoot, 'node_modules', 'vitest', 'vitest.mjs'),
    'run',
    '--root',
    repoRoot,
    '--config',
    join(import.meta.dirname, 'vitest.config.ts'),
    '--reporter=json',
    `--outputFile=${report}`,
    ...tests,
  ];
  const env = { ...process.env };
  // 先清掉外面传进来的，否则在被改错的测试里再跑一次时，不改的那次也会用上外面的改法。
  delete env['MUTATE_FILE'];
  delete env['MUTATE_MARK'];
  delete env['MUTATE_MUTATION'];
  if (mutation !== undefined) {
    env['MUTATE_FILE'] = file;
    env['MUTATE_MARK'] = mark;
    env['MUTATE_MUTATION'] = JSON.stringify([mutation]);
  }
  return new Promise((resolve, reject) => {
    // detached 让子进程自成一个进程组：超时的时候要连 Vitest 开的工作进程一起停掉，否则死循环会一直占着处理器。
    const child = spawn(process.execPath, args, {
      cwd: repoRoot,
      env,
      detached: true,
      stdio: 'ignore',
    });
    const stopGroup = (): void => {
      if (child.pid === undefined) return;
      try {
        process.kill(-child.pid, 'SIGKILL');
      } catch {
        // 进程组已经没有了，不用再停。
      }
    };
    // process.exit 不会执行外面的 finally，所以临时目录也在这里删。
    const onExit = (): void => {
      stopGroup();
      rmSync(dir, { recursive: true, force: true });
    };
    // 自己被停掉时，子进程不在同一个进程组，收不到信号，要替它停。
    const onSignal = (): void => {
      process.exit(130);
    };
    process.once('exit', onExit);
    for (const signal of STOP_SIGNALS) process.once(signal, onSignal);
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      stopGroup();
    }, timeoutMs);
    const finish = (): void => {
      clearTimeout(timer);
      process.off('exit', onExit);
      for (const signal of STOP_SIGNALS) process.off(signal, onSignal);
    };
    child.on('error', (error) => {
      finish();
      reject(error);
    });
    child.on('close', (code) => {
      finish();
      resolve(timedOut ? 'timeout' : code);
    });
  });
}
