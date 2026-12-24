// 限制整台机器上同时运行几个耗资源的命令（完整测试、界面测试、扫描、打包），超出的按先后顺序排队。新写的。
// 用法和环境变量见下面的 USAGE，说明见 docs/conventions/testing.md。

import { type ChildProcess, execFileSync, spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { setImmediate, setTimeout as sleep } from 'node:timers/promises';
import { isAncestor, runningProcesses } from './lib/test-lock/processes.ts';
import { describe, Queue, type Ticket } from './lib/test-lock/queue.ts';

const USAGE = `用法：
  node scripts/test-lock.ts -- <命令> [参数…]   拿到名额后运行命令，拿不到就排队
  node scripts/test-lock.ts status              查看正在运行和排队的命令（pnpm run test:queue）
环境变量：
  PD_TEST_SLOTS          同时运行几个，默认 1
  PD_TEST_LOCK_TIMEOUT   最多排队多少秒，默认不限；超时以退出码 75 结束
  CI=true                不排队，直接运行`;

/** 记着拿到名额的那一行和进程号，传给命令和它启动的进程。 */
const HOLDER = 'PD_TEST_LOCK_HOLDER';
const SIGNALS = ['SIGINT', 'SIGTERM', 'SIGHUP', 'SIGQUIT'] as const;
const REPORT_EVERY_MS = 60_000;

const say = (message: string): void => {
  process.stderr.write(`[test-lock] ${message}\n`);
};

function positive(name: string, fallback: number): number {
  const value = process.env[name];
  if (value === undefined || value === '') {
    return fallback;
  }
  const number = Number(value);
  if (!(number > 0)) {
    throw new Error(`环境变量 ${name} 要是正数，现在是「${value}」。`);
  }
  return number;
}

/** 排队记录的目录，打开过以后用在报错里。 */
let queueDirectory: string | undefined;

/** 数据库放在 git 公共目录里：同一个仓库的所有检出共用它，也不会进版本库。不在 git 仓库里时返回 undefined。 */
function openQueue(): Queue | undefined {
  let common: string;
  try {
    common = execFileSync('git', ['rev-parse', '--git-common-dir'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return undefined;
  }
  queueDirectory = join(resolve(common), 'pd-test-lock');
  mkdirSync(queueDirectory, { recursive: true });
  return new Queue(join(queueDirectory, 'queue.sqlite'));
}

/** 数据库损坏或目录写不进去时，在报错后面说明文件在哪、怎么恢复。 */
function recovery(error: unknown): string {
  const code = error instanceof Error && 'code' in error ? String(error.code) : '';
  if (
    queueDirectory === undefined ||
    !/^(ERR_SQLITE|EACCES|EPERM|EROFS|ENOTDIR|EEXIST)/.test(code)
  ) {
    return '';
  }
  return `
排队记录是 ${join(queueDirectory, 'queue.sqlite')}。
先确认这个目录和文件当前用户能写。文件损坏的话，等经过这个脚本的命令全部结束（用 ps 查），
再删掉目录 ${queueDirectory}，下次运行会重新建。`;
}

/** 当前进程是不是由一个已经拿到名额的命令启动的。是的话再排队会一直等自己的上级。 */
function insideHolder(queue: Queue): boolean {
  const id = Number(process.env[HOLDER]?.split(':')[0]);
  const ticket = queue.live().find((one) => one.id === id && one.startedAt !== undefined);
  // 环境变量可能是很久以前留下的（例如从测试里打开的终端），所以还要确认那个进程确实是自己的上级。
  // 查不出上级时按是上级处理：错了只是多同时运行一个，反过来错了会一直等自己的上级。
  return (
    ticket !== undefined &&
    [ticket.owner, ticket.child].some((ref) => ref !== undefined && isAncestor(ref.pid) !== false)
  );
}

/**
 * 收到过的中断信号。整个脚本只在这里装一次信号处理，中途不拆掉：
 * 拆掉再装的间隙里收到的信号会丢。命令启动以后收到的信号转给它。
 */
const interrupt: {
  signal?: NodeJS.Signals;
  child?: ChildProcess;
  readonly waiting: AbortController;
} = { waiting: new AbortController() };

function watchSignals(): void {
  for (const signal of SIGNALS) {
    process.on(signal, () => {
      // 在终端里按 Ctrl-C 时命令会收到两次 SIGINT（系统发一次，这里转发一次）。
      // vitest run 和 vite build 收到第一次就退出，多一次没有影响；不转发的话 kill -INT 脚本进程号会没有作用。
      interrupt.signal = signal;
      interrupt.child?.kill(signal);
      interrupt.waiting.abort();
    });
  }
}

/** 让事件循环处理完已经到达的信号。 */
async function deliverSignals(): Promise<void> {
  await setImmediate();
  await setImmediate();
}

/** 排队直到轮到自己。超时或收到中断信号时返回 false。 */
async function waitForTurn(queue: Queue, id: number): Promise<boolean> {
  const slots = Math.floor(positive('PD_TEST_SLOTS', 1)) || 1;
  const limit = positive('PD_TEST_LOCK_TIMEOUT', Infinity) * 1000;
  // 多久看一次能不能开始。每次要启动一个 ps 进程，所以不设得更短。测试里用环境变量改短。
  const poll = positive('PD_TEST_LOCK_POLL_MS', 1000);
  const begin = Date.now();
  let reportAt = begin;
  for (;;) {
    await deliverSignals();
    if (interrupt.signal !== undefined) {
      return false;
    }
    const tickets = queue.live();
    const ahead = tickets.filter((ticket) => ticket.id < id);
    if (!tickets.some((ticket) => ticket.id === id)) {
      throw new Error('排队记录里自己的那一行不见了。');
    }
    if (ahead.length < slots) {
      queue.markStarted(id);
      if (reportAt !== begin) {
        say('轮到了，开始运行。');
      }
      return true;
    }
    if (Date.now() - begin >= limit) {
      say(`排队超过 ${limit / 1000} 秒，放弃。\n${list(ahead)}`);
      return false;
    }
    if (Date.now() >= reportAt) {
      say(`排队中，同时只运行 ${slots} 个，前面有 ${ahead.length} 个：\n${list(ahead)}`);
      reportAt = Date.now() + REPORT_EVERY_MS;
    }
    try {
      await sleep(poll, undefined, { signal: interrupt.waiting.signal });
    } catch {
      // 收到中断信号时提前结束等待，下一轮开头处理。
    }
  }
}

const list = (tickets: Ticket[]): string =>
  tickets.map((ticket) => `  ${describe(ticket)}`).join('\n');

/** 用同一个信号结束自己，让上级看到的结果和不经过这个脚本时一样。 */
function dieBy(signal: NodeJS.Signals): void {
  process.removeAllListeners(signal);
  process.kill(process.pid, signal);
}

function start(command: string[], env: NodeJS.ProcessEnv): ChildProcess {
  if (process.platform !== 'win32') {
    const [file = '', ...args] = command;
    return spawn(file, args, { stdio: 'inherit', env });
  }
  // Windows 上 node_modules/.bin 里的命令是 .cmd 文件，要经过命令行解释器才能启动。
  const line = command.map((arg) => (/^[\w./:=-]+$/.test(arg) ? arg : `"${arg}"`)).join(' ');
  return spawn(line, { stdio: 'inherit', env, shell: true });
}

/**
 * 运行命令并转发信号，把命令的退出码记到本进程上。命令是被信号结束的话返回那个信号，
 * 调用的一方清理完排队记录以后再用它结束自己。
 */
async function run(
  command: string[],
  env: NodeJS.ProcessEnv,
  started?: (pid: number) => void,
): Promise<NodeJS.Signals | null> {
  await deliverSignals();
  // 启动命令以前就收到了中断信号：不启动命令。
  if (interrupt.signal !== undefined) {
    return interrupt.signal;
  }
  const child = start(command, env);
  interrupt.child = child;
  const ended = new Promise<[number | null, NodeJS.Signals | null]>((done) => {
    child.on('exit', (code, signal) => {
      done([code, signal]);
    });
    child.on('error', (error) => {
      say(`启动不了命令：${error.message}`);
      done([127, null]);
    });
  });
  if (child.pid !== undefined) {
    started?.(child.pid);
  }
  const [code, signal] = await ended;
  delete interrupt.child;
  if (signal === null) {
    process.exitCode = code ?? 1;
  }
  return signal;
}

async function runQueued(queue: Queue, command: string[]): Promise<NodeJS.Signals | null> {
  const startOf = (pid: number): string => runningProcesses([pid])?.get(pid) ?? '';
  const owner = { pid: process.pid, start: startOf(process.pid) };
  const id = queue.add(owner, process.cwd(), command.join(' '));
  try {
    if (!(await waitForTurn(queue, id))) {
      if (interrupt.signal !== undefined) {
        return interrupt.signal;
      }
      process.exitCode = 75;
      return null;
    }
    return await run(command, { ...process.env, [HOLDER]: `${id}:${process.pid}` }, (pid) => {
      // 先只记进程号：查启动时间要花时间，这段时间里脚本被 kill -9 的话名额会提前放出。
      queue.setChild(id, { pid, start: '' });
      queue.setChild(id, { pid, start: startOf(pid) });
    });
  } finally {
    try {
      queue.remove(id);
    } catch (error) {
      // 命令的退出码照常返回。本进程退出以后，这条记录会被别的命令删掉。
      say(`删不掉自己的排队记录：${String(error)}${recovery(error)}`);
    }
  }
}

/** 返回值是结束了命令的信号，本进程要接着用它结束自己。 */
async function main(args: string[]): Promise<NodeJS.Signals | null> {
  if (args[0] === 'status') {
    const queue = openQueue();
    const tickets = queue?.live() ?? [];
    console.log(tickets.length === 0 ? '没有正在运行或排队的命令。' : list(tickets));
    queue?.close();
    return null;
  }
  const command = args[0] === '--' ? args.slice(1) : [];
  if (command.length === 0) {
    console.error(USAGE);
    process.exitCode = 2;
    return null;
  }
  // CI 上一台机器只跑一份。Windows 没有 ps 命令，判断不了排队的进程还在不在，所以不排队。
  if (process.env['CI'] === 'true' || process.platform === 'win32') {
    return run(command, process.env);
  }
  const queue = openQueue();
  if (queue === undefined) {
    say('这里不是 git 仓库，不排队，直接运行。');
    return run(command, process.env);
  }
  try {
    return await (insideHolder(queue) ? run(command, process.env) : runQueued(queue, command));
  } finally {
    queue.close();
  }
}

try {
  watchSignals();
  const signal = await main(process.argv.slice(2));
  if (signal !== null) {
    dieBy(signal);
  }
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`test-lock 出错：${message}${recovery(error)}`);
  process.exitCode = 2;
}
