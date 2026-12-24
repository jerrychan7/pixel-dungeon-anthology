// 查进程还在不在、什么时候启动的、是不是当前进程的上级。新写的。
// Linux 读 /proc，别的系统用 ps 命令。查询结果不可信时返回 undefined，表示「不知道」，
// 调用的一方不能把它当成「进程不在了」。

import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

export interface ProcessRef {
  readonly pid: number;
  /** 表示进程启动时间的文字，只用来比较是否相同。查不到时是空字符串，这时只按进程号判断。 */
  readonly start: string;
}

interface Stat {
  readonly state: string;
  readonly ppid: number;
  readonly start: string;
}

type ReadText = (path: string) => string;

const readText: ReadText = (path) => readFileSync(path, 'utf8');

const useProc = process.platform === 'linux' || process.platform === 'android';

const errorCode = (error: unknown): unknown =>
  error instanceof Error && 'code' in error ? error.code : undefined;

/**
 * 解析 /proc/<pid>/stat。第 2 个字段是括号里的程序名，里面可能有空格和括号，所以从最后一个右括号往后数。
 * 启动时间取第 22 个字段：开机以来的时钟刻数，系统校时不会改变它。
 */
export function parseProcStat(text: string): Stat | undefined {
  const end = text.lastIndexOf(')');
  const fields = text
    .slice(end + 1)
    .trim()
    .split(/\s+/);
  const [state = '', ppid = ''] = fields;
  const start = fields[19] ?? '';
  return end >= 0 && /^[A-Za-z]$/.test(state) && /^\d+$/.test(ppid) && /^\d+$/.test(start)
    ? { state, ppid: Number(ppid), start }
    : undefined;
}

/** 读不到时返回 null 表示进程不在，返回 undefined 表示不知道。 */
function procStat(pid: number, read: ReadText): Stat | null | undefined {
  try {
    return parseProcStat(read(`/proc/${pid}/stat`));
  } catch (error) {
    const code = errorCode(error);
    return code === 'ENOENT' || code === 'ESRCH' ? null : undefined;
  }
}

/** 刻数在每次开机后从 0 数起，所以前面接上每次开机都不同的 boot_id。读不到 boot_id 时只比刻数。 */
function bootId(read: ReadText): string {
  try {
    return read('/proc/sys/kernel/random/boot_id').trim();
  } catch {
    return '';
  }
}

/** self 是调用者自己的进程号，它一定在运行，查不到它说明结果不可信。 */
export function readProc(
  pids: number[],
  self: number,
  read: ReadText = readText,
): Map<number, string> | undefined {
  const boot = bootId(read);
  const found = new Map<number, string>();
  for (const pid of new Set([...pids, self])) {
    const stat = procStat(pid, read);
    if (stat === undefined) {
      return undefined;
    }
    if (stat !== null && stat.state !== 'Z') {
      found.set(pid, `${boot}:${stat.start}`);
    }
  }
  return found.has(self) ? found : undefined;
}

export interface PsResult {
  readonly status: number | null;
  readonly signal: NodeJS.Signals | null;
  readonly error?: Error | undefined;
  readonly stdout: string;
}

/**
 * 解析 ps -o pid=,stat=,lstart= 的结果。要查的进程里包括 self，所以正常时退出码是 0、输出里有 self。
 * 已经退出、只是还没被上级回收的进程（状态以 Z 开头）不算在运行。
 */
export function parsePs(result: PsResult, self: number): Map<number, string> | undefined {
  if (result.error !== undefined || result.signal !== null || result.status !== 0) {
    return undefined;
  }
  const found = new Map<number, string>();
  for (const line of result.stdout.split('\n').filter((one) => one.trim() !== '')) {
    const match = /^\s*(\d+)\s+([A-Za-z]\S*)\s+(\S.*\d{4})\s*$/.exec(line);
    if (match === null) {
      return undefined;
    }
    const [, pid = '', stat = '', start = ''] = match;
    if (!stat.startsWith('Z')) {
      found.set(Number(pid), start.split(/\s+/).join(' '));
    }
  }
  return found.has(self) ? found : undefined;
}

// 固定语言和时区：几个检出里的环境变量不同时，同一个进程的启动时间也要打印成同样的文字。
const ps = (args: string[]): PsResult =>
  spawnSync('ps', args, { encoding: 'utf8', env: { ...process.env, LC_ALL: 'C', TZ: 'UTC' } });

/** 查一批进程号，返回其中还在运行的进程和它们的启动时间。不知道时返回 undefined。 */
export function runningProcesses(pids: number[]): Map<number, string> | undefined {
  if (useProc) {
    return readProc(pids, process.pid);
  }
  const list = [...new Set([...pids, process.pid])].join(',');
  return parsePs(ps(['-o', 'pid=,stat=,lstart=', '-p', list]), process.pid);
}

/** 进程号相同还不够：原来的进程退出以后，进程号会分给别的进程，所以启动时间也要相同。 */
export function isSameProcess(running: Map<number, string>, ref: ProcessRef): boolean {
  const start = running.get(ref.pid);
  return start !== undefined && (ref.start === '' || start === '' || start === ref.start);
}

function parentOf(): (pid: number) => number | undefined {
  if (useProc) {
    return (pid) => procStat(pid, readText)?.ppid;
  }
  const result = ps(['-A', '-o', 'pid=,ppid=']);
  const complete = result.signal === null && result.status === 0;
  const parents = new Map(
    (complete ? result.stdout.split('\n') : []).map((line) => {
      const [child = '', parent = ''] = line.trim().split(/\s+/);
      return [Number(child), Number(parent)];
    }),
  );
  return (pid) => parents.get(pid);
}

/** pid 是不是当前进程的某一级上级。查不出某一级的上级时返回 undefined，表示不知道。 */
export function isAncestor(pid: number): boolean | undefined {
  const parent = parentOf();
  const seen = new Set<number>();
  for (let at = process.ppid; at > 1 && !seen.has(at);) {
    if (at === pid) {
      return true;
    }
    seen.add(at);
    const next = parent(at);
    if (next === undefined) {
      return undefined;
    }
    at = next;
  }
  return false;
}
