// scripts/porting.ts 的命令行入口：用子进程跑真实的脚本。仓库是临时目录，清单是手写的小样本，不依赖真实的上游仓库。
// 例外是 status 里有已移植或已验证条目的几条：status 从此还要互查调研文档，要开 pd.ignore/ 下的索引、读钉住提交里的文件内容，
// 子进程里造不出这些，所以在进程内跑 runStatus，索引和 git 换成假的（见 statusInProcess）。
import { type SpawnSyncReturns, spawnSync } from 'node:child_process';
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { type IndexNode, openIndex } from '../refs/index-reader.ts';
import { gitBlobs } from '../refs/lock.ts';
import { runStatus, type Write } from './cli.ts';
import { summaryJsonOf } from './coverage-report.ts';

vi.mock('../refs/index-reader.ts', () => ({ openIndex: vi.fn() }));
vi.mock('../refs/lock.ts', async (loadOriginal) => ({
  ...(await loadOriginal<typeof import('../refs/lock.ts')>()),
  gitBlobs: vi.fn(),
}));

const script = join(import.meta.dirname, '..', '..', 'porting.ts');

const COMMIT = 'aaaa1111bbbb2222cccc3333dddd4444eeee5555';
const REPO = 'original/game';
const FILE = 'src/com/example/Hero.java';
const LINK = `/pd.ignore/${REPO}/${FILE}`;
const PREFIX = `${REPO}:${FILE}`;

/** 一份最小的清单：一个文件，一个类，类里两个 ready 重载和一个 actInteract。 */
const LEDGER = {
  repos: [
    {
      repo: REPO,
      commit: COMMIT,
      files: 2,
      byExtension: { java: 1, png: 1 },
      resources: [{ ext: 'png', files: ['assets/icon.png'] }],
      java: [
        {
          file: FILE,
          lines: 36,
          parsed: true,
          types: 1,
          methods: 3,
          fields: 1,
          constants: 0,
          enumMembers: 0,
          anonymousClasses: 0,
          anonymousMethods: 0,
          items: [
            {
              id: `${PREFIX}#Hero`,
              kind: 'class',
              name: 'Hero',
              owner: null,
              startLine: 3,
              endLine: 36,
              declEndLine: 3,
              fields: 1,
              constants: 0,
              enumMembers: 0,
              anonymous: 0,
            },
            {
              id: `${PREFIX}#STR@4`,
              kind: 'field',
              name: 'STR',
              owner: 'Hero',
              startLine: 4,
              endLine: 4,
            },
            ...[10, 14].map((line) => ({
              id: `${PREFIX}#ready@${line}`,
              kind: 'method',
              name: 'ready',
              owner: 'Hero',
              startLine: line,
              endLine: line + 1,
              constructor: false,
              signature: 'public boolean ready()',
              anonymous: 0,
            })),
            {
              id: `${PREFIX}#actInteract@18`,
              kind: 'method',
              name: 'actInteract',
              owner: 'Hero',
              startLine: 18,
              endLine: 24,
              constructor: false,
              signature: 'public boolean actInteract()',
              anonymous: 0,
            },
          ],
        },
      ],
    },
  ],
};

let root: string;
let env: NodeJS.ProcessEnv;

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'porting-cli-'));
  // 脚本用 `git -C <目录> rev-parse --show-toplevel` 找仓库根。测试目录不是 git 仓库，
  // 所以在 PATH 前面放一个假的 git：只回答这一条命令，别的命令一律失败。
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
  write('upstream.lock.json', JSON.stringify({ [REPO]: { commit: COMMIT } }));
  write('porting.ignore/ledger.json', JSON.stringify(LEDGER));
  write('docs/porting/exclude.json', '[]');
});

afterEach(() => {
  vi.mocked(openIndex).mockReset();
  vi.mocked(gitBlobs).mockReset();
  rmSync(root, { recursive: true, force: true });
});

/** 在临时仓库的根目录跑脚本。要启动一个 Node 进程并加载 TypeScript 的解析器，大约一秒。 */
function run(...args: string[]): SpawnSyncReturns<string> {
  return spawnSync(process.execPath, [script, ...args], { cwd: root, env, encoding: 'utf8' });
}

function write(rel: string, text: string): void {
  const abs = join(root, rel);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, text);
}

function isJsonObject(value: unknown): value is Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// 两个 ready 重载同名：只移植第一个时要写行号段，只写 ready 会两个都算上。
const READY = `${LINK}#ready:10-11`;
const HERO_SOURCE = `// 对应 [Hero.java](${READY})。\nexport const ready = true;\n`;
const HERO_TEST = `// 覆盖：[Hero.java](${LINK}#actInteract)。\nimport { it } from 'vitest';\nit('ready', () => {});\n`;
/** 源文件的「对应」里也有测试里那个 actInteract：源文件与测试文件的声明对得上。 */
const HERO_SOURCE_ALL = `// 对应 [Hero.java](${LINK}#ready:10-11,actInteract)。\nexport const ready = true;\n`;
const ACT = `${PREFIX}#actInteract@18`;
const TEST_ONLY = '只有覆盖声明、没有对应声明的条目';

/** 和 LEDGER 对应的索引节点：互查时从它们现算成员表，再和清单逐项核对。原版两个仓库共用索引，路径前面多出仓库目录名。 */
const HERO_NODES: readonly IndexNode[] = [
  {
    kind: 'file',
    name: 'Hero.java',
    qualifiedName: 'src/com/example/Hero.java',
    startLine: 1,
    endLine: 36,
    signature: '',
  },
  {
    kind: 'class',
    name: 'Hero',
    qualifiedName: 'com.example::Hero',
    startLine: 3,
    endLine: 36,
    signature: '',
  },
  {
    kind: 'field',
    name: 'STR',
    qualifiedName: 'com.example::Hero::STR',
    startLine: 4,
    endLine: 4,
    signature: '',
  },
  ...[10, 14].map((line): IndexNode => ({
    kind: 'method',
    name: 'ready',
    qualifiedName: 'com.example::Hero::ready',
    startLine: line,
    endLine: line + 1,
    signature: 'public boolean ready()',
  })),
  {
    kind: 'method',
    name: 'actInteract',
    qualifiedName: 'com.example::Hero::actInteract',
    startLine: 18,
    endLine: 24,
    signature: 'public boolean actInteract()',
  },
];

/** 钉住提交里的 Hero.java，36 行：互查找类声明结束的那一行时要读它，类体的左花括号在第 3 行。 */
const HERO_JAVA = [
  'package com.example;',
  '',
  'public class Hero {',
  '\tpublic String STR;',
  ...Array.from({ length: 31 }, (_, index) => `\t// 第 ${index + 5} 行`),
  '}',
].join('\n');

/**
 * 在进程内跑 status，输出按 scripts/porting.ts 的 status 拼：--json 时 stdout 只有汇总的 JSON，文字汇总在 stderr。
 * 先把互查要的东西备好：pd.ignore/original/game 和索引的目录、一篇指到声明过的条目的调研文档、假的索引和 git。
 */
async function statusInProcess(
  json = false,
): Promise<{ status: number; stdout: string; stderr: string }> {
  mkdirSync(join(root, 'pd.ignore/original/game'), { recursive: true });
  mkdirSync(join(root, 'pd.ignore/original/.codegraph'), { recursive: true });
  write('docs/research/hero.md', `# Hero\n\n见 [Hero.java](${LINK}#ready:10-11,actInteract)。\n`);
  const indexed = `game/${FILE}`;
  vi.mocked(openIndex).mockResolvedValue({
    files: () => [{ path: indexed, contentHash: null }],
    file: (path) => (path === indexed ? { path, contentHash: null } : null),
    nodesIn: (path) => (path === indexed ? HERO_NODES : []),
    nodesInFiles: (paths) =>
      new Map(paths.map((path) => [path, path === indexed ? HERO_NODES : []])),
    close: () => {},
  });
  vi.mocked(gitBlobs).mockImplementation(
    (_repoPath, _commit, paths) =>
      new Map(paths.map((path) => [path, path === FILE ? HERO_JAVA : null])),
  );
  const out: string[] = [];
  const err: string[] = [];
  const log: Write = json ? (line) => err.push(line) : (line) => out.push(line);
  const result = await runStatus(root, log);
  if (json && result.coverage !== null)
    out.push(JSON.stringify(summaryJsonOf(result.coverage), null, 2));
  return { status: result.code, stdout: `${out.join('\n')}\n`, stderr: `${err.join('\n')}\n` };
}

describe('用法', () => {
  it('不带参数、子命令不认识、带多余的参数都打印用法并退出 2', () => {
    for (const args of [[], ['bogus'], ['generate', '--json'], ['status', '--json', 'x']]) {
      const result = run(...args);
      expect(result.status).toBe(2);
      expect(result.stdout).toBe('');
      expect(result.stderr).toContain('用法：pnpm run porting generate');
    }
  });

  it('help、--help、-h、-- help 都把用法打到 stdout 并退出 0', () => {
    for (const args of [['help'], ['--help'], ['-h'], ['--', 'help']]) {
      const result = run(...args);
      expect(result.status).toBe(0);
      expect(result.stderr).toBe('');
      expect(result.stdout).toContain('用法：pnpm run porting generate');
    }
  });

  it('用法里五条子命令各有一行，选项、退出码、示例都写着', () => {
    const result = run('help');
    const lines = result.stdout.trimEnd().split('\n');
    for (const line of [
      '用法：pnpm run porting generate',
      '      pnpm run porting status [--json]',
      '      pnpm run porting show <路径> [--json]',
      '      pnpm run porting find <名字> [--limit <n>] [--json]',
      '      pnpm run porting pending [--repo <仓库键>] [--pkg <路径前缀>] [--status 未开始|已移植] [--limit <n>] [--json]',
    ])
      expect(lines).toContain(line);
    expect(lines[0]).toBe(
      '移植清单：从钉住的原版 Java 源码列出全部可搬运项，再从我方源码与测试的文件头统计进度。',
    );
    for (const heading of ['选项：', '退出码：', '示例：']) expect(lines).toContain(heading);
    expect(result.stdout).toContain('--limit <n>');
    expect(result.stdout).toContain('默认 50');
    expect(lines.at(-1)).toBe('说明见 docs/porting/README.md。');
  });

  it('只是看用法的时候不跑 git：在不是仓库的目录里也能看', () => {
    const bare = mkdtempSync(join(tmpdir(), 'porting-help-bare-'));
    try {
      const none = spawnSync(process.execPath, [script], { cwd: bare, encoding: 'utf8' });
      expect(none.status).toBe(2);
      expect(none.stdout).toBe('');
      expect(none.stderr).not.toContain('porting 出错');
      for (const args of [['help'], ['--help'], ['-h']]) {
        const result = spawnSync(process.execPath, [script, ...args], {
          cwd: bare,
          encoding: 'utf8',
        });
        expect(result.status).toBe(0);
        expect(result.stdout).not.toBe('');
        expect(result.stderr).toBe('');
      }
    } finally {
      rmSync(bare, { recursive: true, force: true });
    }
  });

  it('argv 开头的一个 -- 去掉以后照常分派：-- status 与 status 一样', () => {
    const result = run('--', 'status');
    expect(result.status).toBe(0);
    expect(result.stdout).toContain(
      '已写入 porting.ignore/coverage.json 与 porting.ignore/coverage.md。',
    );
  });
});

describe('generate', () => {
  /** upstream.lock.json 里一个合格的条目，commit 由调用方给。 */
  const entry = (commit: string): Record<string, unknown> => ({
    url: 'https://github.com/example/game',
    version: '1.0',
    commit,
    committed: '2020-01-01',
  });

  it('upstream.lock.json 的 commit 不是 40 位小写十六进制时退出 1，报错里带着条目的键，不写清单', () => {
    for (const commit of ['aaaa1111bbbb2222cccc3333dddd4444eeee555', COMMIT.toUpperCase()]) {
      write('upstream.lock.json', JSON.stringify({ [REPO]: entry(commit) }));
      const result = run('generate');
      expect(result.status).toBe(1);
      expect(result.stdout).toContain(
        `upstream.lock.json 的 ${REPO}：commit 必须是 40 位小写十六进制`,
      );
      expect(result.stdout).toContain('没有生成清单');
      expect(existsSync(join(root, 'porting.ignore', 'ledger.md'))).toBe(false);
    }
  });
});

describe('status', () => {
  it('没有清单时退出 1，并说先跑 generate', () => {
    rmSync(join(root, 'porting.ignore'), { recursive: true });
    const result = run('status');
    expect(result.status).toBe(1);
    expect(result.stdout).toContain(
      '没有 porting.ignore/ledger.json，先跑 pnpm run porting generate。',
    );
  });

  it('清单里的提交和 upstream.lock.json 不一样时退出 1，说清单过期了', () => {
    write(
      'porting.ignore/ledger.json',
      JSON.stringify({
        repos: [{ ...LEDGER.repos[0], commit: 'ffff0000ffff0000ffff0000ffff0000ffff0000' }],
      }),
    );
    const result = run('status');
    expect(result.status).toBe(1);
    expect(result.stdout).toContain('清单过期了，重新跑 pnpm run porting generate。');
  });

  it('清单的形状不对时退出 1，并列出位置', () => {
    write('porting.ignore/ledger.json', JSON.stringify({ repos: [{ repo: 5 }] }));
    const result = run('status');
    expect(result.status).toBe(1);
    expect(result.stdout).toContain('repos[0].repo: 必须是字符串，现在是「5」');
    expect(result.stdout).toContain('porting.ignore/ledger.json 的形状不对');
  });

  it('exclude.json 缺了、条目没命中清单、缺 reason 都退出 1', () => {
    rmSync(join(root, 'docs/porting'), { recursive: true });
    expect(run('status').stdout).toContain('没有 docs/porting/exclude.json。');

    write(
      'docs/porting/exclude.json',
      JSON.stringify([
        { repo: REPO, file: FILE, name: 'nope', reason: '写错了名字' },
        { repo: REPO, file: FILE, name: 'ready' },
      ]),
    );
    const result = run('status');
    expect(result.status).toBe(1);
    expect(result.stdout).toContain(
      '第 1 条没有命中任何条目：original/game/src/com/example/Hero.java 的 nope',
    );
    expect(result.stdout).toContain('第 2 条的 reason 应该是非空的字符串，现在是缺的');
  });

  it('exclude.json 里有不认识的字段时退出 1，报错里指出是第几条的哪个字段', () => {
    write(
      'docs/porting/exclude.json',
      JSON.stringify([
        {
          repo: REPO,
          file: FILE,
          name: 'actInteract',
          reason: '不在移植范围内',
          patten: '写错了字段名',
        },
      ]),
    );
    const result = run('status');
    expect(result.status).toBe(1);
    expect(result.stdout).toContain(
      'docs/porting/exclude.json 形状不对：第 1 条 有不认识的字段 patten，只认 repo、file、name、reason',
    );
  });

  it('源文件头的「对应」算已移植，测试文件头的「覆盖：」算已验证；写出 coverage.json 与 coverage.md', async () => {
    write('src/hero/Hero.ts', HERO_SOURCE_ALL);
    write('src/hero/Hero.test.ts', HERO_TEST);
    const result = await statusInProcess();
    expect(result.status).toBe(0);
    expect(result.stdout).toContain('已移植 1');
    expect(result.stdout).toContain('已验证 1');
    expect(result.stdout).toContain('未开始 3');
    expect(result.stdout).toContain('进行 1');
    // 源文件与测试文件的声明对得上：这一节是 0 处。
    expect(result.stdout).toContain(`${TEST_ONLY}：0 处`);
    expect(result.stdout).toContain(
      '已写入 porting.ignore/coverage.json 与 porting.ignore/coverage.md。',
    );
    expect(existsSync(join(root, 'porting.ignore/coverage.json'))).toBe(true);
    const md = readFileSync(join(root, 'porting.ignore/coverage.md'), 'utf8');
    expect(md).toContain('src/hero/Hero.ts');
    expect(md).toContain('src/hero/Hero.test.ts');
    expect(md).toContain(`## ${TEST_ONLY}\n没有。`);
  });

  it('排除的条目不算进分母；排除的条目又有声明时退出 1', async () => {
    write(
      'docs/porting/exclude.json',
      JSON.stringify([{ repo: REPO, file: FILE, name: 'actInteract', reason: '不在移植范围内' }]),
    );
    write('src/hero/Hero.ts', HERO_SOURCE);
    const clean = await statusInProcess();
    expect(clean.status).toBe(0);
    expect(clean.stdout).toContain('排除 1');
    // 没开始的还有类自己、另一个 ready 重载和字段 STR。
    expect(clean.stdout).toContain('未开始 3');

    write('src/hero/Hero.test.ts', HERO_TEST);
    const conflict = await statusInProcess();
    expect(conflict.status).toBe(1);
    expect(conflict.stdout).toContain('这个条目已经排除（不在移植范围内），这里又声明了它');
    // 这个条目也只有测试的声明：两处各报各的，去掉测试里的这条声明就都没有了。
    expect(conflict.stdout).toContain(`${TEST_ONLY}：1 处`);
  });

  it('字段也是条目：exclude.json 的 name 能排除它，「对应」写 #STR 接到它上面', () => {
    write(
      'docs/porting/exclude.json',
      JSON.stringify([{ repo: REPO, file: FILE, name: 'STR', reason: '不移植' }]),
    );
    const excluded = run('status');
    expect(excluded.status).toBe(0);
    expect(excluded.stdout).toContain('排除 1');
    // 没开始的还有类自己、两个 ready 重载和 actInteract。
    expect(excluded.stdout).toContain('未开始 4');
    write('src/hero/Hero.ts', `// 对应 [Hero.java](${LINK}#STR)。\nexport const STR = 1;\n`);
    const conflict = run('status');
    expect(conflict.status).toBe(1);
    expect(conflict.stdout).toContain('这个条目已经排除（不移植），这里又声明了它');
  });

  it('接不上的引用逐条列出位置，退出 1', () => {
    write(
      'src/hero/Hero.ts',
      `// 对应 [Hero.java](${LINK}#nope)、[Mob.java](${LINK.replace('Hero', 'Mob')})。\n`,
    );
    const result = run('status');
    expect(result.status).toBe(1);
    expect(result.stdout).toContain('src/hero/Hero.ts:1:7');
    expect(result.stdout).toContain('里找不到条目：nope');
    expect(result.stdout).toContain(
      '清单里没有这个文件：/pd.ignore/original/game/src/com/example/Mob.java',
    );
  });

  it('条目只有测试的「覆盖：」声明、没有任何源文件的「对应」声明时报出来，退出 1', () => {
    write('src/hero/Hero.test.ts', HERO_TEST);
    const result = run('status');
    expect(result.status).toBe(1);
    expect(result.stdout).toContain(`${TEST_ONLY}：1 处`);
    expect(result.stdout).toContain(
      `src/hero/Hero.test.ts:1:7 条目 ${ACT} 只有测试的「覆盖：」声明，没有任何源文件的「对应」声明。在对应源文件开头的「对应」里补上它，或去掉测试里的这条。`,
    );
    // 状态照样算已验证：这一条只报出来，不改状态的算法。
    expect(result.stdout).toContain('已验证 1');
    const md = readFileSync(join(root, 'porting.ignore/coverage.md'), 'utf8');
    expect(md).toContain(
      `## ${TEST_ONLY}\n- \`src/hero/Hero.test.ts:1:7\`：条目 ${ACT} 只有测试的「覆盖：」声明`,
    );
  });

  it('源文件声明了、测试没声明不报：那是已移植、还没有验证，退出 0', async () => {
    write('src/hero/Hero.ts', HERO_SOURCE);
    const result = await statusInProcess();
    expect(result.status).toBe(0);
    expect(result.stdout).toContain(`${TEST_ONLY}：0 处`);
    expect(result.stdout).toContain('已移植 1');
    expect(result.stdout).toContain('已验证 0');
  });

  it('声明写在文件头之外的不采信，列出来但不影响退出码', () => {
    write('src/hero/Hero.ts', `export const ready = true;\n// 对应 [Hero.java](${LINK}#ready)。\n`);
    const result = run('status');
    expect(result.status).toBe(0);
    expect(result.stdout).toContain('声明不在文件头（文件开头连续的注释才算文件头），没有采信');
    expect(result.stdout).toContain('已移植 0');
  });

  it('--json：stdout 只有汇总的 JSON，文字汇总挪到 stderr', async () => {
    write('src/hero/Hero.ts', HERO_SOURCE_ALL);
    write('src/hero/Hero.test.ts', HERO_TEST);
    const result = await statusInProcess(true);
    expect(result.status).toBe(0);
    const parsed: unknown = JSON.parse(result.stdout);
    if (!isJsonObject(parsed)) throw new Error(`stdout 不是 JSON 对象：${result.stdout}`);
    const summary = parsed;
    expect(summary.summary).toEqual({
      types: 1,
      methods: 3,
      attributes: 1,
      started: 1,
      verified: 1,
      excluded: 0,
      untouched: 3,
      classes: { untouched: 0, ongoing: 1, complete: 0, verified: 0, excluded: 0 },
      portedRate: 0.4,
      verifiedRate: 0.2,
    });
    expect(Array.isArray(summary.byRepo)).toBe(true);
    expect(summary.counts).toEqual({
      unresolved: 0,
      conflicts: 0,
      testOnly: 0,
      ignored: 0,
      errors: 0,
    });
    // stdout 里除了 JSON 没有别的文字。
    expect(result.stderr).toContain('已移植 1');
  });
});
