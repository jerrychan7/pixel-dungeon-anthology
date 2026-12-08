// check-refs.ts 的命令行入口：用子进程跑真实的脚本。仓库是临时目录，没有真实仓库的 upstream.lock.json。
// 多数测试不是 git 仓库，用假的 git 回答仓库根；钉住的上游仓库那条用真实的 git。
import { type SpawnSyncReturns, execFileSync, spawnSync } from 'node:child_process';
import { chmodSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const script = join(import.meta.dirname, '..', '..', 'check-refs.ts');

let root: string;
let env: NodeJS.ProcessEnv;

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'refs-check-refs-'));
  // 脚本用 `git -C <目录> rev-parse --show-toplevel` 找仓库根。测试目录不是 git 仓库，
  // 所以在 PATH 前面放一个假的 git：只回答这一条命令，仓库根就是 -C 收到的目录，别的命令一律失败。
  mkdirSync(join(root, 'bin'));
  writeFileSync(
    join(root, 'bin', 'git'),
    [
      '#!/bin/sh',
      'case "$*" in',
      '  *" rev-parse --show-toplevel") echo "$2"; exit 0 ;;',
      'esac',
      'echo "测试用的假 git 不支持这条命令：git $*" >&2',
      'exit 1',
      '',
    ].join('\n'),
  );
  chmodSync(join(root, 'bin', 'git'), 0o755);
  env = { ...process.env, PATH: `${join(root, 'bin')}${delimiter}${process.env.PATH ?? ''}` };
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

/** 在临时仓库的根目录跑脚本。要启动一个 Node 进程并加载 TypeScript 的解析器，大约一秒。 */
function run(...args: string[]): SpawnSyncReturns<string> {
  return spawnSync(process.execPath, [script, ...args], { cwd: root, env, encoding: 'utf8' });
}

/** 用真实的 git 跑脚本：PATH 前面没有假的 git，仓库根由 git 自己找。 */
function runWithRealGit(): SpawnSyncReturns<string> {
  return spawnSync(process.execPath, [script], { cwd: root, encoding: 'utf8' });
}

function write(rel: string, text: string): void {
  const abs = join(root, rel);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, text);
}

/** 在仓库的 dir 下跑真实的 git，返回输出。提交人的名字和邮箱现给，不签名，不读全局配置。 */
function git(dir: string, args: readonly string[]): string {
  return execFileSync(
    'git',
    [
      '-C',
      join(root, dir),
      '-c',
      'user.name=test',
      '-c',
      'user.email=test@example.com',
      '-c',
      'commit.gpgsign=false',
      ...args,
    ],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] },
  ).trim();
}

describe('check-refs.ts 的命令行入口', () => {
  it('认不出的子命令打印用法，退出码 2', () => {
    const result = run('nosuchcmd');
    expect(result.status).toBe(2);
    expect(result.stderr).toContain('用法：node scripts/check-refs.ts');
    expect(result.stdout).toBe('');
  }, 30_000);

  it('不带参数是全量核对，不是用法错误：读不到 upstream.lock.json 时退出码 2 并说明原因', () => {
    const result = run();
    expect(result.status).toBe(2);
    expect(result.stderr).toContain('读不了 upstream.lock.json');
    expect(result.stderr).not.toContain('用法');
    expect(result.stdout).toBe('');
  }, 30_000);
});

describe('Java 引用要不要索引', () => {
  /** 仓库根下的 x.java（不在 pd.ignore/ 里，没有索引），docs/n.md 里两条引用都只写行号段。 */
  function writeJavaRefs(): void {
    write('upstream.lock.json', '{}\n');
    write('x.java', 'class X {\n  void f() {}\n}\n');
    write('docs/n.md', '# n\n见 [x](../x.java#L1-L2) 与 [y](../x.java#L1)。\n');
  }

  it('只写行号段的 Java 引用不需要索引：没有 .codegraph 也不报错，行号照常核对', () => {
    writeJavaRefs();
    const result = run();
    expect(result.status).toBe(0);
    expect(result.stdout).toContain('0 个错误');
    expect(result.stdout).not.toContain('索引');

    // 行号段仍然按文件内容核对：x.java 只有 3 行。
    write('docs/n.md', '# n\n见 [x](../x.java#L1-L9)。\n');
    const outOfRange = run();
    expect(outOfRange.status).toBe(1);
    expect(outOfRange.stdout).toContain('行号超出文件（共 3 行）：L1-L9');
  }, 60_000);

  it('片段里有符号项时仍然要索引：pd.ignore/ 之外的 .java 没有索引，照样报错', () => {
    writeJavaRefs();
    write('docs/s.md', '# s\n[f](../x.java#f)\n');
    const result = run();
    expect(result.status).toBe(1);
    expect(result.stdout).toContain('Java 符号要靠 CodeGraph 索引核对，索引里没有 x.java');
    expect(result.stdout).toContain('1 个错误');
  }, 30_000);

  it('pd.ignore/ 下的 Java 钉在真实 git 仓库的提交上：只写行号段不报错，带符号项时报没有索引', () => {
    git('.', ['init', '-q']);
    write('pd.ignore/r/X.java', 'class X {\n  void f() {}\n}\n');
    git('pd.ignore/r', ['init', '-q']);
    git('pd.ignore/r', ['add', 'X.java']);
    git('pd.ignore/r', ['commit', '-q', '-m', 'x']);
    const commit = git('pd.ignore/r', ['rev-parse', 'HEAD']);
    write('upstream.lock.json', `${JSON.stringify({ r: { commit } })}\n`);
    write('docs/n.md', '# n\n见 [X](/pd.ignore/r/X.java#L1-L2) 与 [Y](/pd.ignore/r/X.java#L1)。\n');

    const lineOnly = runWithRealGit();
    expect(lineOnly.status).toBe(0);
    expect(lineOnly.stdout).toContain('0 个错误');
    expect(lineOnly.stdout).not.toContain('索引');

    write('docs/n.md', '# n\n见 [X](/pd.ignore/r/X.java#f)。\n');
    const symbol = runWithRealGit();
    expect(symbol.status).toBe(1);
    expect(symbol.stdout).toContain('没有 .codegraph 索引');
  }, 60_000);
});
