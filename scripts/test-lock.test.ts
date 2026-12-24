// 在临时 git 仓库里启动真的排队脚本。要发信号、查进程，只在非 Windows 上跑。

import { type ChildProcess, execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const SCRIPT = fileURLToPath(new URL('./test-lock.ts', import.meta.url));

let repo: string;
let started: ChildProcess[] = [];

/** 跑这份测试的进程可能本身就拿着名额，也可能在 CI 上，这些环境变量要去掉。 */
function cleanEnv(extra: Record<string, string>): NodeJS.ProcessEnv {
  const env = Object.fromEntries(
    Object.entries(process.env).filter(([name]) => !/^(PD_TEST_|GIT_|CI$)/.test(name)),
  );
  return { ...env, PD_TEST_LOCK_POLL_MS: '50', ...extra };
}

interface Run {
  readonly child: ChildProcess;
  readonly out: () => string;
  readonly err: () => string;
  readonly ended: Promise<{ code: number | null; signal: NodeJS.Signals | null }>;
}

function lock(args: string[], env: Record<string, string> = {}): Run {
  const child = spawn(process.execPath, [SCRIPT, ...args], { cwd: repo, env: cleanEnv(env) });
  started.push(child);
  let out = '';
  let err = '';
  child.stdout.on('data', (data: Buffer) => (out += data.toString()));
  child.stderr.on('data', (data: Buffer) => (err += data.toString()));
  const ended = new Promise<Awaited<Run['ended']>>((done) => {
    child.on('close', (code, signal) => {
      done({ code, signal });
    });
  });
  return { child, out: () => out, err: () => err, ended };
}

const nodeCommand = (code: string): string[] => ['--', process.execPath, '-e', code];

/**
 * 命令往 log 里记开始，等到 release 文件出现再记结束。
 * 脚本被 kill -9 时命令不会跟着退出，所以临时目录删掉以后它要自己退出。
 */
function holding(name: string): { args: string[]; release: () => void } {
  const flag = join(repo, `release-${name}`);
  const code = `const fs = require('node:fs');
    fs.appendFileSync('log', '+${name} ');
    setInterval(() => {
      if (!fs.existsSync(${JSON.stringify(repo)})) {
        process.exit(1);
      }
      if (fs.existsSync(${JSON.stringify(flag)})) {
        fs.appendFileSync('log', '-${name} ');
        process.exit(0);
      }
    }, 20);`;
  return {
    args: nodeCommand(code),
    release: () => {
      writeFileSync(flag, '');
    },
  };
}

const log = (): string =>
  existsSync(join(repo, 'log')) ? readFileSync(join(repo, 'log'), 'utf8') : '';

async function until(condition: () => boolean): Promise<void> {
  while (!condition()) {
    await sleep(20);
  }
}

function database<T>(use: (db: DatabaseSync) => T): T {
  const db = new DatabaseSync(join(repo, '.git/pd-test-lock/queue.sqlite'), { timeout: 10_000 });
  try {
    return use(db);
  } finally {
    db.close();
  }
}

const rows = (): number =>
  database((db) => Number(db.prepare('SELECT count(*) AS n FROM tickets').get()?.['n']));

beforeEach(() => {
  repo = mkdtempSync(join(tmpdir(), 'pd-test-lock-'));
  execFileSync('git', ['init', '-q'], { cwd: repo, env: cleanEnv({}) });
});

afterEach(() => {
  for (const child of started) {
    child.kill('SIGKILL');
  }
  started = [];
  rmSync(repo, { recursive: true, force: true, maxRetries: 3 });
});

describe.skipIf(process.platform === 'win32')('test-lock', () => {
  it('同时只运行一个，按排队的先后运行，排队时说明在等谁', async () => {
    const [a, b, c] = [holding('a'), holding('b'), holding('c')];
    const first = lock(a.args);
    await until(() => log() === '+a ');
    const second = lock(b.args);
    await until(() => second.err().includes('排队中'));
    const third = lock(c.args);
    await until(() => third.err().includes('前面有 2 个'));
    expect(second.err()).toContain(repo.split('/').at(-1));
    expect(second.err()).toContain('已运行');

    const status = lock(['status']);
    await status.ended;
    expect(
      status
        .out()
        .trim()
        .split('\n')
        .filter((line) => line.includes('进程 ')),
    ).not.toEqual([]);

    // c 的结束文件先放好：它要是插了队，日志里会排在 b 前面。
    c.release();
    a.release();
    await until(() => log().includes('+b'));
    expect(log()).toBe('+a -a +b ');
    b.release();
    await Promise.all([first.ended, second.ended, third.ended]);
    expect(log()).toBe('+a -a +b -b +c -c ');
    expect(rows()).toBe(0);
  });

  it('PD_TEST_SLOTS=2 时两个同时运行', async () => {
    const [a, b] = [holding('a'), holding('b')];
    const env = { PD_TEST_SLOTS: '2' };
    const runs = [lock(a.args, env), lock(b.args, env)];
    await until(() => log().includes('+a') && log().includes('+b'));
    a.release();
    b.release();
    await Promise.all(runs.map((run) => run.ended));
  });

  it('脚本被 kill -9 后，命令结束了名额才收回', async () => {
    const [a, b] = [holding('a'), holding('b')];
    const first = lock(a.args);
    await until(() => log() === '+a ');
    await until(
      () =>
        database((db) => db.prepare('SELECT child_pid FROM tickets').get()?.['child_pid']) !== null,
    );
    first.child.kill('SIGKILL');
    const second = lock(b.args);
    await until(() => second.err().includes('排队中'));
    await sleep(300);
    expect(log()).toBe('+a ');
    a.release();
    await until(() => log().includes('+b'));
    b.release();
    expect((await second.ended).code).toBe(0);
  });

  it('进程号还在但启动时间不同，说明进程号分给了别的进程，名额收回', async () => {
    await lock(nodeCommand('')).ended;
    database((db) =>
      db
        .prepare(
          `INSERT INTO tickets (pid, start, cwd, command, queued_at, started_at)
           VALUES (?, 'Thu Jan 1 00:00:00 1970', '/x', 'old', 0, 0)`,
        )
        .run(process.pid),
    );
    const run = lock(nodeCommand(''), { PD_TEST_LOCK_TIMEOUT: '5' });
    expect((await run.ended).code).toBe(0);
    expect(rows()).toBe(0);
  });

  it('超过最长等待时间以 75 退出，命令没有运行', async () => {
    const a = holding('a');
    lock(a.args);
    await until(() => log() === '+a ');
    const second = lock(holding('b').args, { PD_TEST_LOCK_TIMEOUT: '0.2' });
    expect((await second.ended).code).toBe(75);
    expect(log()).toBe('+a ');
    expect(rows()).toBe(1);
    a.release();
  });

  it('原样转发输出和退出码', async () => {
    const run = lock(
      nodeCommand('console.log("out"); console.error("err"); process.exitCode = 7;'),
    );
    expect((await run.ended).code).toBe(7);
    expect(run.out()).toBe('out\n');
    expect(run.err()).toBe('err\n');
    expect(rows()).toBe(0);
  });

  it('把中断信号转给命令，自己也以同一个信号结束', async () => {
    const run = lock(
      nodeCommand(`process.on('SIGTERM', () => {
          require('node:fs').writeFileSync('log', 'got');
          process.removeAllListeners('SIGTERM');
          process.kill(process.pid, 'SIGTERM');
        });
        console.log('ready');
        setTimeout(() => {}, 60_000);`),
    );
    await until(() => run.out().includes('ready'));
    run.child.kill('SIGTERM');
    expect((await run.ended).signal).toBe('SIGTERM');
    expect(log()).toBe('got');
    expect(rows()).toBe(0);
  });

  it('排队时被中断，离开队列', async () => {
    const a = holding('a');
    lock(a.args);
    await until(() => log() === '+a ');
    const second = lock(holding('b').args);
    await until(() => second.err().includes('排队中'));
    second.child.kill('SIGINT');
    expect((await second.ended).signal).toBe('SIGINT');
    expect(rows()).toBe(1);
    a.release();
  });

  it('拿着名额的命令再调用脚本时直接运行', async () => {
    const inner = [SCRIPT, ...nodeCommand('console.log("inner")')];
    const run = lock(
      nodeCommand(
        `require('node:child_process').execFileSync(process.execPath, ${JSON.stringify(inner)}, { stdio: 'inherit' })`,
      ),
      { PD_TEST_LOCK_TIMEOUT: '5' },
    );
    expect((await run.ended).code).toBe(0);
    expect(run.out()).toBe('inner\n');
  });

  it('环境变量指向的进程不是上级时照常排队', async () => {
    const a = holding('a');
    const first = lock(a.args);
    await until(() => log() === '+a ');
    const id = database((db) => db.prepare('SELECT id FROM tickets').get()?.['id']);
    const second = lock(nodeCommand(''), {
      PD_TEST_LOCK_HOLDER: `${Number(id)}:${first.child.pid}`,
      PD_TEST_LOCK_TIMEOUT: '0.2',
    });
    expect((await second.ended).code).toBe(75);
    a.release();
  });

  // Linux 上不启动 ps，这种发信号的办法用不上。
  it.runIf(process.platform === 'darwin')('轮到自己的同时收到中断信号，不启动命令', async () => {
    // 假的 ps 在第一次被调用时给脚本发 SIGINT，信号在脚本查进程、拿名额的过程中到达。
    // 只发一次：命令万一启动了，后面的调用不能再发信号把它结束掉。
    const fake = `#!/bin/sh
[ -e "${repo}/sent" ] || { : > "${repo}/sent"; kill -INT $PPID; }
exec /bin/ps "$@"
`;
    writeFileSync(join(repo, 'ps'), fake, { mode: 0o755 });
    const run = lock(nodeCommand("require('node:fs').writeFileSync('log', 'ran')"), {
      PATH: `${repo}:${process.env['PATH']}`,
    });
    expect((await run.ended).signal).toBe('SIGINT');
    expect(log()).toBe('');
    expect(rows()).toBe(0);
  });

  it('数据库损坏时不运行命令，报错写明文件和恢复办法', async () => {
    await lock(nodeCommand('')).ended;
    writeFileSync(join(repo, '.git/pd-test-lock/queue.sqlite'), 'broken'.repeat(1000));
    const run = lock(nodeCommand('console.log("ran")'));
    expect((await run.ended).code).toBe(2);
    expect(run.out()).toBe('');
    expect(run.err()).toContain('pd-test-lock/queue.sqlite');
    expect(run.err()).toContain('删掉目录');
  });

  it('CI=true 时不排队', async () => {
    const a = holding('a');
    lock(a.args);
    await until(() => log() === '+a ');
    expect((await lock(nodeCommand(''), { CI: 'true' }).ended).code).toBe(0);
    a.release();
  });
});
