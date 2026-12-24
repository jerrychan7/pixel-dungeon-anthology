import { describe, expect, it } from 'vitest';
import { parseProcStat, parsePs, type PsResult, readProc } from './processes.ts';

const ps = (stdout: string, rest: Partial<PsResult> = {}): PsResult => ({
  status: 0,
  signal: null,
  stdout,
  ...rest,
});

const SELF = '  10 S    Thu Dec 24 15:00:00 2026\n';
const OTHER = '  11 R+   Thu Dec  3 09:00:00 2026\n';

describe('parsePs', () => {
  it('返回还在运行的进程和启动时间，僵尸进程不算', () => {
    const dead = '  12 Z    Thu Dec 24 15:00:00 2026\n';
    expect(parsePs(ps(SELF + OTHER + dead), 10)).toEqual(
      new Map([
        [10, 'Thu Dec 24 15:00:00 2026'],
        [11, 'Thu Dec 3 09:00:00 2026'],
      ]),
    );
  });

  it('ps 被信号杀掉、退出码不是 0、启动不了时是不知道', () => {
    expect(parsePs(ps('', { status: null, signal: 'SIGKILL' }), 10)).toBeUndefined();
    expect(parsePs(ps(SELF, { status: null, signal: 'SIGTERM' }), 10)).toBeUndefined();
    expect(parsePs(ps(SELF, { status: 2 }), 10)).toBeUndefined();
    expect(parsePs(ps('', { status: 1 }), 10)).toBeUndefined();
    expect(parsePs(ps(SELF, { error: new Error('EAGAIN') }), 10)).toBeUndefined();
  });

  it('输出解析不了、没有自己时是不知道', () => {
    expect(parsePs(ps(`${SELF}garbage\n`), 10)).toBeUndefined();
    expect(parsePs(ps(`${SELF}  11 S    Thu Dec 3\n`), 10)).toBeUndefined();
    expect(parsePs(ps(OTHER), 10)).toBeUndefined();
    expect(parsePs(ps(''), 10)).toBeUndefined();
  });
});

// 字段依次是进程号、程序名、状态、上级进程号，第 22 个是启动时的时钟刻数。
const stat = (pid: number, state: string, start: number): string =>
  `${pid} (a) b (c)) ${state} 1 ${'0 '.repeat(17)}${start} 4096 100\n`;

describe('读 /proc', () => {
  const files = new Map([
    ['/proc/sys/kernel/random/boot_id', 'boot\n'],
    ['/proc/10/stat', stat(10, 'S', 500)],
    ['/proc/11/stat', stat(11, 'Z', 600)],
  ]);
  const read =
    (failure = 'ENOENT') =>
    (path: string): string => {
      const text = files.get(path);
      if (text === undefined) {
        throw Object.assign(new Error(path), { code: failure });
      }
      return text;
    };

  it('程序名里有空格和括号时也取得到状态、上级和启动刻数', () => {
    expect(parseProcStat(stat(10, 'S', 500))).toEqual({ state: 'S', ppid: 1, start: '500' });
    expect(parseProcStat('10 (node) S 1')).toBeUndefined();
    expect(parseProcStat('')).toBeUndefined();
  });

  it('启动时间由 boot_id 和刻数组成，僵尸进程和不存在的进程不算', () => {
    expect(readProc([11, 12], 10, read())).toEqual(new Map([[10, 'boot:500']]));
  });

  it('读某个进程出别的错、或读不到自己时是不知道', () => {
    expect(readProc([12], 10, read('EACCES'))).toBeUndefined();
    expect(readProc([10], 12, read())).toBeUndefined();
  });
});
