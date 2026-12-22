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
  // 脚本用 `git --no-optional-locks -C <目录> rev-parse --show-toplevel` 找仓库根。测试目录不是 git 仓库，
  // 所以在 PATH 前面放一个假的 git：只回答这一条命令，仓库根就是 -C 收到的目录，别的命令一律失败。
  mkdirSync(join(root, 'bin'));
  writeFileSync(
    join(root, 'bin', 'git'),
    [
      '#!/bin/sh',
      'case "$*" in',
      '  *" rev-parse --show-toplevel") echo "$3"; exit 0 ;;',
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
  });

  it('不带参数是全量核对，不是用法错误：读不到 upstream.lock.json 时退出码 2 并说明原因', () => {
    const result = run();
    expect(result.status).toBe(2);
    expect(result.stderr).toContain('读不了 upstream.lock.json');
    expect(result.stderr).not.toContain('用法');
    expect(result.stdout).toBe('');
  });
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
  });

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

describe('文档整篇检查', () => {
  /** 只写 upstream.lock.json，不做任何钉住核对。 */
  function writeBase(): void {
    write('upstream.lock.json', '{}\n');
  }

  /** 一份完整合法的文档仓库：docs/a.md 和列出它的 docs/README.md。 */
  function writeIndexedDocs(): void {
    writeBase();
    write('docs/a.md', '# a\n');
    write(
      'docs/README.md',
      ['# 文档', '', '| 文件 | 一句话 |', '|---|---|', '| [a.md](a.md) | 甲 |', ''].join('\n'),
    );
  }

  it('docs/ 下的文档缺一级标题时报错', () => {
    writeBase();
    write('docs/n.md', '## 只有二级标题\n正文\n');
    const result = run();
    expect(result.status).toBe(1);
    expect(result.stdout).toContain('docs/n.md:1:1  文档缺少一级标题  ← ## 只有二级标题');
  }, 60_000);

  it('docs/ 下的文档有多个一级标题时，报在每一条多出来的标题所在行', () => {
    writeBase();
    write('docs/n.md', ['# 第一个', '', '正文', '', '# 第二个', ''].join('\n'));
    const result = run();
    expect(result.status).toBe(1);
    expect(result.stdout).toContain('docs/n.md:5:1  文档有多个一级标题：第二个  ← # 第二个');
    expect(result.stdout).not.toContain('文档缺少一级标题');
    expect(result.stdout).not.toContain('# 第一个  ←');
  }, 60_000);

  it('围栏代码和 HTML 注释里的 # 不算标题', () => {
    writeBase();
    write(
      'docs/n.md',
      ['# 标题', '', '```md', '# 围栏里', '```', '', '<!--', '# 注释里', '-->', ''].join('\n'),
    );
    const valid = run();
    expect(valid.status).toBe(0);
    expect(valid.stdout).toContain('0 个错误');

    write('docs/m.md', ['```md', '# 只有围栏里', '```', ''].join('\n'));
    const missing = run();
    expect(missing.status).toBe(1);
    expect(missing.stdout).toContain('docs/m.md:1:1  文档缺少一级标题');
  }, 60_000);

  it('docs/ 下多出一份没列入索引的文档时报错', () => {
    writeIndexedDocs();
    write('docs/extra.md', '# extra\n');
    const result = run();
    expect(result.status).toBe(1);
    expect(result.stdout).toContain('docs/README.md:3:1  索引表缺少：docs/extra.md');
  }, 60_000);

  it('索引表的行指向 docs/ 之外的文件时报错', () => {
    writeBase();
    write('other.md', '# 别的文档\n');
    write(
      'docs/README.md',
      ['# 文档', '', '| 文件 | 一句话 |', '|---|---|', '| [别的](../other.md) | 乙 |', ''].join(
        '\n',
      ),
    );
    const result = run();
    expect(result.status).toBe(1);
    expect(result.stdout).toContain(
      'docs/README.md:5:3  索引表的链接不是 docs/ 下的 .md 文档：../other.md',
    );
    expect(result.stdout).not.toContain('目标不存在');
  }, 60_000);

  it('索引表列了不存在的 docs/ 文档时只报目标不存在，不重复报索引问题', () => {
    writeBase();
    write(
      'docs/README.md',
      ['# 文档', '', '| 文件 | 一句话 |', '|---|---|', '| [没有](missing.md) | 丙 |', ''].join(
        '\n',
      ),
    );
    const result = run();
    expect(result.status).toBe(1);
    expect(result.stdout).toContain('docs/README.md:5:3  目标不存在：docs/missing.md');
    expect(result.stdout).not.toContain('索引表');
    expect(result.stdout).toContain('1 个错误');
  }, 60_000);

  it('合法仓库通过：索引表完整且 docs/ 下每份文档恰好一个一级标题（./、URL 编码、锚点都认）', () => {
    writeBase();
    write('docs/a.md', '# a\n');
    write('docs/sub/b c.md', '# b\n');
    write(
      'docs/README.md',
      [
        '# 文档',
        '',
        '| 文件 | 一句话 |',
        '|---|---|',
        '| [a.md](./a.md) | 甲 |',
        '| [b.md](sub/b%20c.md#b) | 乙 |',
        '',
      ].join('\n'),
    );
    const result = run();
    expect(result.status).toBe(0);
    expect(result.stdout).toContain('0 个错误');
  }, 60_000);

  it('仓库根目录的文档没有一级标题时不报错', () => {
    writeIndexedDocs();
    write('AGENTS.md', '根目录的说明，没有一级标题。\n');
    const result = run();
    expect(result.status).toBe(0);
    expect(result.stdout).toContain('0 个错误');
  }, 60_000);
});

describe('check：只核对给定的几个文件', () => {
  beforeEach(() => {
    write('upstream.lock.json', '{}\n');
    write('docs/README.md', '# 文档\n\n| 文件 | 一句话 |\n|---|---|\n');
    write('docs/a.md', '# a\n[没有](nope.md)\n');
    write('docs/b.md', '# b\n[锚点](a.md#a)\n');
    write('src/x.ts', '// [没有](/docs/gone.md)\nexport const x = 1;\n');
  });

  it('只报给定文件里的问题，每一行都和全量核对里的相同；没给的文件和索引表不报', () => {
    const all = run();
    const some = run('check', 'docs/a.md', 'src/x.ts');
    expect(some.status).toBe(1);
    const lines = some.stdout.split('\n').filter((line) => line.includes('  ← '));
    expect(lines).toEqual([
      'docs/a.md:2:1  目标不存在：docs/nope.md  ← [没有](nope.md)',
      'src/x.ts:1:4  目标不存在：docs/gone.md  ← // [没有](/docs/gone.md)',
    ]);
    for (const line of lines) expect(all.stdout).toContain(line);
    expect(all.stdout).toContain('索引表缺少：docs/a.md');
    expect(some.stdout).toContain(
      '检查了 1 份文档、1 份源码，共 2 条引用（跳过 0 条外链）：2 个错误',
    );
  }, 60_000);

  it('给定的文件没有问题时退出码 0，别的文件有错也不影响；同一个文件写两次只核对一次', () => {
    const result = run('--', 'check', 'docs/b.md', './docs/b.md');
    expect(result.status).toBe(0);
    expect(result.stdout).toContain('检查了 1 份文档、0 份源码，共 1 条引用');
  }, 60_000);

  it('给的是 docs/README.md 时，索引表按仓库里的全部文档核对', () => {
    const result = run('check', 'docs/README.md');
    expect(result.status).toBe(1);
    expect(result.stdout).toContain('索引表缺少：docs/a.md');
    expect(result.stdout).toContain('索引表缺少：docs/b.md');
    expect(result.stdout).not.toContain('目标不存在');
  }, 60_000);

  it('文件不存在或不在检查范围里：每个都说明，什么都不核对，退出码 1', () => {
    write('scripts/y.ts', 'export {};\n');
    const result = run('check', 'docs/a.md', 'docs/none.md', 'scripts/y.ts', 'docs');
    expect(result.status).toBe(1);
    expect(result.stdout).toBe('');
    expect(result.stderr).toContain('文件不存在：docs/none.md');
    expect(result.stderr).toContain('不在检查范围里：scripts/y.ts');
    expect(result.stderr).toContain('不在检查范围里：docs。');
  }, 60_000);

  it('不给文件、给了 --strict 或不支持的选项：用法不对，退出码 2', () => {
    expect(run('check').stderr).toContain('用法：');
    for (const args of [[], ['docs/a.md', '--strict'], ['docs/a.md', '--json']])
      expect(run('check', ...args).status).toBe(2);
  }, 60_000);
});
