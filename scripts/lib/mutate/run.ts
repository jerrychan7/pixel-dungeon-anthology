// 起一个子进程（host.ts），让它启动一次 Vitest、一次次跑指定的测试，从它的 JSON 报告判断结果。
// 子进程到时间停不下来就连工作进程一起停掉，下一次换新的。
import { spawn, spawnSync, type ChildProcess } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Mutation } from './mutations.ts';
import type { HostJob, HostMessage, HostSetup } from './protocol.ts';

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
  /** 跑这次时载入过的项目文件，用来发现中途有没有被人改过。 */
  readonly files?: readonly string[];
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

export interface Runner {
  /** 跑一次。mutation 不传时不改。一次跑完才能跑下一次。 */
  readonly run: (mutation: Mutation | undefined, timeoutMs: number) => Promise<RunResult>;
  /** 停掉子进程，删掉临时目录。 */
  readonly close: () => Promise<void>;
}

export type RunnerOptions = Pick<RunOptions, 'repoRoot' | 'file' | 'tests'> & {
  readonly maxWorkers?: number;
  /** 子进程自己退出时，打印它的错误输出。 */
  readonly log?: (line: string) => void;
};

/** 子进程启动 Vitest 最多等多久，也是不改时那一次的时限。 */
const START_TIMEOUT_MS = 300_000;
/** 要子进程自己收尾退出时最多等多久。 */
const CLOSE_TIMEOUT_MS = 20_000;
/** 子进程的错误输出保留最后多少行。 */
const ERROR_LINES = 30;
/** 子进程退出以后，最多再等多久把它的错误输出读完。 */
const DRAIN_TIMEOUT_MS = 2000;

interface Host {
  readonly child: ChildProcess;
  /** 下一条消息；子进程退出了返回 crash，到时间没等到返回 timeout。 */
  readonly next: (timeoutMs: number) => Promise<HostMessage | 'crash' | 'timeout'>;
  readonly stop: () => void;
  /** 错误输出的最后几行。 */
  readonly errors: () => string[];
  tmpDir: string | null;
  /** 已经跑过几次。 */
  jobs: number;
}

/** 正在用的子进程和临时目录，自己被停掉时要一起收拾。 */
const live = new Set<() => void>();
let watching = false;

function watchExit(): void {
  if (watching) return;
  watching = true;
  // process.exit 不会执行外面的 finally，所以子进程和临时目录也在这里收拾。
  process.on('exit', () => {
    for (const clean of live) clean();
  });
  // 自己被停掉时，子进程不在同一个进程组，收不到信号，要替它停。
  for (const signal of STOP_SIGNALS) {
    process.once(signal, () => {
      process.exit(130);
    });
  }
}

/** 判断工作进程闲不闲时，隔多久看两次它们用掉的处理器时间。 */
const IDLE_WINDOW_MS = 3000;
/** 这段时间里增加的处理器时间不到这么多秒，就算是闲着。机器很忙时死循环分到的也远多于这个数。 */
const IDLE_CPU_SECONDS = 0.1;

/** 进程组里除组长以外的进程一共用掉的处理器时间，单位是秒。 */
function cpuSecondsOfWorkers(leader: number | undefined): number {
  const { stdout } = spawnSync('ps', ['-A', '-o', 'pid=,pgid=,time='], { encoding: 'utf8' });
  let total = 0;
  for (const line of stdout.split('\n')) {
    const [pid, group, time = ''] = line.trim().split(/\s+/);
    if (Number(group) !== leader || Number(pid) === leader) continue;
    total += time.split(/[-:]/).reduce((sum, part) => sum * 60 + Number(part), 0);
  }
  return total;
}

/** 子进程开的工作进程这时是不是都闲着。死循环和内存快满时一定在用处理器；都闲着是卡在别处了。 */
async function workersIdle(host: ChildProcess): Promise<boolean> {
  const before = cpuSecondsOfWorkers(host.pid);
  await new Promise((resolve) => setTimeout(resolve, IDLE_WINDOW_MS));
  return cpuSecondsOfWorkers(host.pid) - before < IDLE_CPU_SECONDS;
}

function startHost(setup: HostSetup): Host {
  // detached 让子进程自成一个进程组：超时的时候要连 Vitest 开的工作进程一起停掉，否则死循环会一直占着处理器。
  const child = spawn(
    process.execPath,
    [join(import.meta.dirname, 'host.ts'), JSON.stringify(setup)],
    { cwd: setup.repoRoot, detached: true, stdio: ['ignore', 'ignore', 'pipe', 'ipc'] },
  );
  let tail = '';
  child.stderr?.setEncoding('utf8').on('data', (text: string) => {
    tail = (tail + text)
      .split('\n')
      .slice(-ERROR_LINES - 1)
      .join('\n');
  });
  const queue: (HostMessage | 'crash')[] = [];
  let wake: (() => void) | undefined;
  const push = (message: HostMessage | 'crash'): void => {
    queue.push(message);
    wake?.();
  };
  child.on('message', (message: HostMessage) => {
    push(message);
  });
  child.on('error', () => {
    push('crash');
  });
  const stopGroup = (): void => {
    if (child.pid === undefined) return;
    try {
      process.kill(-child.pid, 'SIGKILL');
    } catch {
      // 进程组已经没有了，不用再停。
    }
  };
  const host: Host = {
    child,
    errors: () => tail.split('\n').filter((line) => line.trim() !== ''),
    tmpDir: null,
    jobs: 0,
    async next(timeoutMs) {
      if (queue.length === 0) {
        await new Promise<void>((resolve) => {
          const timer = setTimeout(resolve, timeoutMs);
          wake = () => {
            clearTimeout(timer);
            resolve();
          };
        });
        wake = undefined;
      }
      return queue.shift() ?? 'timeout';
    },
    stop() {
      stopGroup();
      child.stderr?.destroy();
      if (host.tmpDir !== null) rmSync(host.tmpDir, { recursive: true, force: true });
      live.delete(host.stop);
    },
  };
  child.on('exit', () => {
    // 子进程自己崩了时，它开的工作进程还在这个进程组里，一起停掉。
    stopGroup();
    // 等错误输出读完再报告，打印出来的才全。
    const timer = setTimeout(push, DRAIN_TIMEOUT_MS, 'crash');
    child.once('close', () => {
      clearTimeout(timer);
      push('crash');
    });
  });
  live.add(host.stop);
  return host;
}

/** 结合改法有没有用上、有没有语法错误，定下最后的结果。 */
function judge(mutation: Mutation | undefined, mark: string, result: RunResult): RunResult {
  if (existsSync(`${mark}.syntax`))
    return { ...result, outcome: 'broken', reason: '改完有语法错误' };
  // 改法没有生效时，失败和超时也不能算测试发现了它。
  if (mutation !== undefined && !existsSync(mark) && result.outcome !== 'broken')
    return { ...result, outcome: 'notLoaded' };
  return result;
}

interface Attempt {
  readonly result: RunResult;
  readonly suspect: boolean;
  readonly doubtful: boolean;
}

/** 语法错误是改法自己的问题，重跑也一样。 */
function suspicion(result: RunResult, idle: boolean): Pick<Attempt, 'suspect' | 'doubtful'> {
  const { outcome, reason } = result;
  return {
    suspect: (outcome === 'broken' && reason !== '改完有语法错误') || outcome === 'notLoaded',
    doubtful: idle && outcome === 'timeout',
  };
}

export function createRunner(options: RunnerOptions): Runner {
  watchExit();
  const dir = mkdtempSync(join(tmpdir(), 'mutate-report-'));
  const removeDir = (): void => {
    rmSync(dir, { recursive: true, force: true });
    live.delete(removeDir);
  };
  live.add(removeDir);
  const report = join(dir, 'report.json');
  const mark = join(dir, 'applied');
  let host: Host | undefined;

  const drop = (): void => {
    host?.stop();
    host = undefined;
  };

  /**
   * 在现在的子进程里跑一次。
   * - suspect：没跑成、没加载源文件，或者有测试文件没跑完。在连着跑过的子进程里遇到，要换新的重跑。
   * - doubtful：子进程自己退出了，或者超时时闲着。新起的子进程遇到也要重跑一次。
   */
  async function attempt(mutation: Mutation | undefined, timeoutMs: number): Promise<Attempt> {
    const crash = (): Attempt => {
      const errors = host?.errors() ?? [];
      if (errors.length > 0) {
        options.log?.('跑测试的子进程退出了，它的错误输出最后几行：');
        for (const line of errors) options.log?.(`  ${line}`);
      }
      drop();
      const result: RunResult = { outcome: 'broken', reason: '跑测试的子进程退出了' };
      return { result, suspect: true, doubtful: true };
    };
    for (const path of [report, mark, `${mark}.syntax`, `${mark}.mjs`])
      rmSync(path, { force: true });
    if (host === undefined) {
      const { repoRoot, file, tests, maxWorkers } = options;
      host = startHost({
        repoRoot,
        file,
        tests,
        dir,
        ...(maxWorkers === undefined ? {} : { maxWorkers }),
      });
      const ready = await host.next(START_TIMEOUT_MS);
      if (typeof ready === 'string' || ready.type !== 'ready') return crash();
      host.tmpDir = ready.tmpDir;
    }
    const current = host;
    const job: HostJob = { mark, ...(mutation === undefined ? {} : { mutation }) };
    current.jobs += 1;
    current.child.send(job, () => {
      // 发不出去说明子进程没了，下面会收到 crash。
    });
    const message = await current.next(timeoutMs);
    if (message === 'timeout') {
      const idle = await workersIdle(current.child);
      drop();
      // 超时但工作进程都闲着，不像是改出了死循环。
      const result = judge(mutation, mark, { outcome: 'timeout', reason: '' });
      return { result, ...suspicion(result, idle) };
    }
    if (message === 'crash' || message.type !== 'done') return crash();
    if (message.dirty) drop();
    let ran = resultOf(existsSync(report) ? readFileSync(report, 'utf8') : '', message.code);
    if (!message.complete && ran.outcome === 'passed')
      ran = { outcome: 'broken', reason: '有测试文件没有跑完' };
    const result = judge(mutation, mark, { ...ran, files: message.files });
    const { suspect, doubtful } = suspicion(result, false);
    return { result, suspect: suspect || !message.complete, doubtful };
  }

  return {
    async run(mutation, timeoutMs) {
      const reused = host !== undefined && host.jobs > 0;
      const first = await attempt(mutation, timeoutMs);
      // 通过、失败和死循环的超时直接用。没跑成、没加载源文件、有测试文件没跑完，可能是子进程里的 Vitest
      // 连着跑时出了问题，换一个新的子进程重跑，以新的结果为准。
      if (!first.doubtful && !(reused && first.suspect)) return first.result;
      drop();
      return (await attempt(mutation, timeoutMs)).result;
    },
    async close() {
      const current = host;
      host = undefined;
      // 被信号杀掉的子进程 exitCode 是 null，要连 signalCode 一起看，否则白等一个已经没了的进程。
      const running = current?.child.exitCode === null && current.child.signalCode === null;
      if (current !== undefined && running) {
        const exited = new Promise<void>((resolve) => {
          const timer = setTimeout(resolve, CLOSE_TIMEOUT_MS);
          current.child.once('exit', () => {
            clearTimeout(timer);
            resolve();
          });
        });
        current.child.send('close', () => {
          // 同上。
        });
        await exited;
      }
      current?.stop();
      removeDir();
    },
  };
}

/** 只跑一次。 */
export async function runTests(options: RunOptions): Promise<RunResult> {
  const runner = createRunner(options);
  try {
    return await runner.run(options.mutation, options.timeoutMs);
  } finally {
    await runner.close();
  }
}
