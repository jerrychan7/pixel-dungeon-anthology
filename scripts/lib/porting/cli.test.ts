// scripts/porting.ts 的命令行入口：用子进程跑真实的脚本。仓库是临时目录，清单是手写的小样本，不依赖真实的上游仓库。
// 例外是 status 里有已移植或已验证条目的几条：status 从此还要互查调研文档，要开 pd.ignore/ 下的索引、读钉住提交里的文件内容，
// 子进程里造不出这些，所以在进程内跑 runStatus，索引和 git 换成假的（见 statusInProcess）。
import { execFileSync, type SpawnSyncReturns, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  type IndexFileRecord,
  type IndexNode,
  type IndexReader,
  openIndex,
} from '../refs/index-reader.ts';
import { contentHash, gitBlobs, gitTree, pinnedState } from '../refs/lock.ts';
import { recreateIndexRemedy } from '../refs/index-problems.ts';
import { reposOf } from '../variants.ts';
import { GAMES } from './selection.ts';
import { runGenerate, runStatus, type Write } from './cli.ts';
import { summaryJsonOf } from './coverage-report.ts';

vi.mock('../refs/index-reader.ts', () => ({ openIndex: vi.fn() }));
vi.mock('../refs/lock.ts', async (loadOriginal) => {
  const actual = await loadOriginal<typeof import('../refs/lock.ts')>();
  return {
    ...actual,
    gitBlobs: vi.fn(),
    // 这两个默认照原来的做（真的去跑 git）；generate 的几条用例把它们换成假的，好把问题清单断言准。
    gitTree: vi.fn(actual.gitTree),
    pinnedState: vi.fn(actual.pinnedState),
  };
});

const script = join(import.meta.dirname, '..', '..', 'porting.ts');

const COMMIT = 'aaaa1111bbbb2222cccc3333dddd4444eeee5555';
const REPO = 'original/pixel-dungeon';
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
              hasBody: true,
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
              hasBody: true,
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

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'porting-cli-'));
  // 入口用 git rev-parse 找根目录。Windows 不能把 PATH 里的 shell 脚本当 git 执行。
  execFileSync('git', ['init', '--quiet', root]);
  write('upstream.lock.json', JSON.stringify({ [REPO]: { commit: COMMIT } }));
  write('porting.ignore/ledger.json', JSON.stringify(LEDGER));
  write('docs/porting/exclude.json', '[]');
});

afterEach(() => {
  vi.mocked(openIndex).mockReset();
  vi.mocked(gitBlobs).mockReset();
  vi.mocked(gitTree).mockReset();
  vi.mocked(pinnedState).mockReset();
  rmSync(root, { recursive: true, force: true });
});

/** 在临时仓库的根目录跑脚本。要启动一个 Node 进程并加载 TypeScript 的解析器，大约一秒。 */
function run(...args: string[]): SpawnSyncReturns<string> {
  return spawnSync(process.execPath, [script, ...args], { cwd: root, encoding: 'utf8' });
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
  // 第 10、14、18 行是三个方法的声明，都带方法体。
  ...Array.from({ length: 31 }, (_, index) =>
    [10, 14, 18].includes(index + 5) ? '\tpublic boolean m() {}' : `\t// 第 ${index + 5} 行`,
  ),
  '}',
].join('\n');

/**
 * 在进程内跑 status，输出按 scripts/porting.ts 的 status 拼：--json 时 stdout 只有汇总的 JSON，文字汇总在 stderr。
 * 先把互查要的东西备好：pd.ignore/original/pixel-dungeon 和索引的目录、一篇指到声明过的条目的调研文档、假的索引和 git。
 */
async function statusInProcess(
  json = false,
): Promise<{ status: number; stdout: string; stderr: string }> {
  mkdirSync(join(root, 'pd.ignore/original/pixel-dungeon'), { recursive: true });
  mkdirSync(join(root, 'pd.ignore/original/.codegraph'), { recursive: true });
  // 打开索引之前先看 .codegraph/codegraph.db 在不在；索引是假的，库文件放一个空的就行。
  writeFileSync(join(root, 'pd.ignore/original/.codegraph/codegraph.db'), '');
  // 类的成员有已移植的，类声明自己也要被指到（docs/porting/README.md「统计覆盖率」）。
  write(
    'docs/research/original/hero.md',
    `# Hero\n\n见 [Hero.java](${LINK}#Hero)、[方法](${LINK}#ready:10-11,actInteract)。\n`,
  );
  const indexed = `pixel-dungeon/${FILE}`;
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
      '移植清单：从钉住的 Java 源码列出全部可搬运项，再从我方源码与测试的文件头统计进度。',
    );
    for (const heading of ['选项：', '退出码：', '示例：']) expect(lines).toContain(heading);
    expect(result.stdout).toContain('--limit <n>');
    expect(result.stdout).toContain('默认 50');
    expect(lines.at(-1)).toBe('说明见 docs/porting/README.md。');
  });

  it('用法里写着 status 会互查已移植或已验证的条目有没有被调研文档指到；退出码 1 的那行写着互查不通过的几种情况', () => {
    const lines = run('help').stdout.trimEnd().split('\n');
    // 两条说明各占一行，没有折成两行。
    expect(lines).toContain(
      '          读清单与 src/ 下源文件、测试文件开头的声明，写覆盖率并打印汇总，互查已移植或已验证的条目有没有被 docs/research/<变体>/ 下的调研文档指到。',
    );
    expect(lines).toContain(
      '  1  有错误：找不到文件或条目；读不了数据（清单、覆盖率文件缺失或形状不对）；status 的汇总里有错误（清单过期、接不上的声明等），或者互查不通过（有已移植或已验证的条目没被调研文档指到、清单和索引对不上、算不了互查）。',
    );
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

  /** 钉住提交里有、索引里没有的另一个 Java 文件。 */
  const OTHER = 'src/com/example/Other.java';

  /**
   * 清单的两个文件（ledger.json、ledger.md）各在不在。status 的用例一开始就备好了一份清单，
   * 所以检查「没有写出清单」的 generate 用例先把它删掉：generate 没写清单时两个都不该在；
   * 要验证上一次生成的清单没被覆盖的用例则先放一份哨兵清单。
   */
  function ledgerWritten(): boolean[] {
    return ['ledger.json', 'ledger.md'].map((name) =>
      existsSync(join(root, 'porting.ignore', name)),
    );
  }

  function forgetLedger(): void {
    rmSync(join(root, 'porting.ignore'), { recursive: true, force: true });
  }

  /**
   * 在进程内跑 generate，upstream.lock.json 里是一个合格的条目。索引和 git 可以换成假的（子进程里换不了），
   * 输出逐行收进数组。
   */
  async function generateInProcess(): Promise<{ status: number; lines: string[] }> {
    write('upstream.lock.json', JSON.stringify({ [REPO]: entry(COMMIT) }));
    const lines: string[] = [];
    const { code: status } = await runGenerate(root, (line) => lines.push(line));
    return { status, lines };
  }

  /** 备好一次能跑到底的 generate：索引目录里有库文件，工作区在钉住的提交上，钉住提交里只有 Hero.java。 */
  function pinnedClean(): void {
    write('pd.ignore/original/.codegraph/codegraph.db', '');
    vi.mocked(pinnedState).mockReturnValue({ kind: 'ok', head: COMMIT, dirtyTracked: false });
    vi.mocked(gitTree).mockReturnValue([FILE]);
    vi.mocked(gitBlobs).mockReturnValue(new Map([[FILE, HERO_JAVA]]));
  }

  /** 假的索引：只有记录表和 Hero.java 的节点，够 generate 走完一遍。 */
  function standInIndex(records: readonly IndexFileRecord[]): IndexReader {
    return {
      files: () => records,
      file: (path) => records.find((record) => record.path === path) ?? null,
      nodesIn: (path) => (path === `pixel-dungeon/${FILE}` ? HERO_NODES : []),
      nodesInFiles: (paths) =>
        new Map(paths.map((path) => [path, path === `pixel-dungeon/${FILE}` ? HERO_NODES : []])),
      close: () => {},
    };
  }

  it('局部 generate 只预览选中的文件，不写清单；范围外的缺失节点不阻塞预览', async () => {
    write('upstream.lock.json', JSON.stringify({ [REPO]: entry(COMMIT) }));
    pinnedClean();
    vi.mocked(gitTree).mockReturnValue([FILE, OTHER]);
    vi.mocked(openIndex).mockResolvedValue(
      standInIndex([{ path: `pixel-dungeon/${FILE}`, contentHash: contentHash(HERO_JAVA) }]),
    );
    const preview = (scope: string) => runGenerate(root, () => {}, 'original', scope);
    expect(await preview('Hero.java')).toEqual({ code: 0 });
    expect(await preview('NoSuch.java')).toEqual({ code: 1, empty: true });
    expect(await preview('Other.java')).toEqual({ code: 1 });
    expect(readFileSync(join(root, 'porting.ignore/ledger.json'), 'utf8')).toBe(
      JSON.stringify(LEDGER),
    );
    expect(ledgerWritten()).toEqual([true, false]);
  });

  it('upstream.lock.json 的 commit 不是 40 位小写十六进制时退出 1，报错里带着条目的键，不写清单', () => {
    forgetLedger();
    for (const commit of ['aaaa1111bbbb2222cccc3333dddd4444eeee555', COMMIT.toUpperCase()]) {
      write('upstream.lock.json', JSON.stringify({ [REPO]: entry(commit) }));
      const result = run('generate');
      expect(result.status).toBe(1);
      expect(result.stdout).toContain(
        `upstream.lock.json 的 ${REPO}：commit 必须是 40 位小写十六进制`,
      );
      expect(result.stdout).toContain('没有生成清单');
      expect(ledgerWritten()).toEqual([false, false]);
    }
  });

  it('upstream.lock.json 里没有 original/ 开头的仓库时退出 1，不写清单', () => {
    forgetLedger();
    write('upstream.lock.json', JSON.stringify({ 'remastered/game': entry(COMMIT) }));
    const result = run('generate');
    expect(result.status).toBe(1);
    expect(result.stdout).toContain(
      'upstream.lock.json 里没有 original 的仓库，没有东西可以盘点。',
    );
    expect(ledgerWritten()).toEqual([false, false]);
  });

  it('索引目录不存在、建不了清单时退出 1，不写清单', async () => {
    forgetLedger();
    // 这里要用真的 openIndex：索引目录不在时它抛错，generate 停在这里。
    const actual =
      await vi.importActual<typeof import('../refs/index-reader.ts')>('../refs/index-reader.ts');
    vi.mocked(openIndex).mockImplementation(actual.openIndex);
    const { status, lines } = await generateInProcess();
    expect(status).toBe(1);
    expect(lines).toEqual([
      `建不了清单：${join(root, 'pd.ignore/original')} 下没有 .codegraph 索引`,
    ]);
    expect(ledgerWritten()).toEqual([false, false]);
  });

  it('索引与钉住提交的内容不一致：退出 1，问题逐条打印，不写清单，上一次生成的清单原样留着', async () => {
    // 先放一份上一次生成的清单，哨兵内容用来确认这次没有覆盖它。
    const oldJson = '{"repos":[]}\n';
    const oldMd = '# 上一次生成的清单\n';
    write('porting.ignore/ledger.json', oldJson);
    write('porting.ignore/ledger.md', oldMd);
    // 索引里 Hero.java 的内容哈希是「多一行」的哈希，钉住提交里没有 Other.java。
    pinnedClean();
    vi.mocked(gitTree).mockReturnValue([FILE, OTHER]);
    vi.mocked(openIndex).mockResolvedValue(
      standInIndex([
        {
          path: `pixel-dungeon/${FILE}`,
          contentHash: contentHash(`${HERO_JAVA}\n// 多出来的一行\n`),
        },
      ]),
    );
    const { status, lines } = await generateInProcess();
    expect(status).toBe(1);
    const from = lines.indexOf('问题：3 条');
    expect(lines.slice(from, from + 4)).toEqual([
      '问题：3 条',
      `  ${REPO}：钉住提交里的 Java 文件不在索引里：${OTHER}`,
      `  ${REPO}：索引与钉住提交的内容不一致，先同步索引：pd.ignore/original && pnpm exec codegraph sync：${FILE}`,
      `  ${REPO} 解析不出任何条目：${OTHER}`,
    ]);
    expect(lines.at(-1)).toBe('清单有上面这些问题，没有生成清单。');
    expect(readFileSync(join(root, 'porting.ignore', 'ledger.json'), 'utf8')).toBe(oldJson);
    expect(readFileSync(join(root, 'porting.ignore', 'ledger.md'), 'utf8')).toBe(oldMd);

    // 没有上一次的清单时也不新建这两个文件。
    forgetLedger();
    const fresh = await generateInProcess();
    expect(fresh.status).toBe(1);
    expect(fresh.lines.at(-1)).toBe('清单有上面这些问题，没有生成清单。');
    expect(ledgerWritten()).toEqual([false, false]);
  });

  it('索引没有记录内容哈希：单独报一条，退出 1，不写清单，上一次生成的清单原样留着', async () => {
    const oldJson = '{"repos":[]}\n';
    const oldMd = '# 上一次生成的清单\n';
    write('porting.ignore/ledger.json', oldJson);
    write('porting.ignore/ledger.md', oldMd);
    pinnedClean();
    vi.mocked(openIndex).mockResolvedValue(
      standInIndex([{ path: `pixel-dungeon/${FILE}`, contentHash: null }]),
    );
    const { status, lines } = await generateInProcess();
    expect(status).toBe(1);
    const from = lines.indexOf('问题：1 条');
    expect(lines.slice(from, from + 2)).toEqual([
      '问题：1 条',
      `  ${REPO}：索引没有记录内容哈希，没法核对它是不是按钉住的提交建的，${recreateIndexRemedy('pd.ignore/original')}：${FILE}`,
    ]);
    expect(lines.at(-1)).toBe('清单有上面这些问题，没有生成清单。');
    expect(readFileSync(join(root, 'porting.ignore', 'ledger.json'), 'utf8')).toBe(oldJson);
    expect(readFileSync(join(root, 'porting.ignore', 'ledger.md'), 'utf8')).toBe(oldMd);

    forgetLedger();
    const fresh = await generateInProcess();
    expect(fresh.status).toBe(1);
    expect(ledgerWritten()).toEqual([false, false]);
  });

  it('没有问题时写入 ledger.json 与 ledger.md，退出 0', async () => {
    forgetLedger();
    pinnedClean();
    vi.mocked(openIndex).mockResolvedValue(
      standInIndex([{ path: `pixel-dungeon/${FILE}`, contentHash: contentHash(HERO_JAVA) }]),
    );
    const { status, lines } = await generateInProcess();
    expect(status).toBe(0);
    expect(lines).toContain('问题：0 条');
    expect(lines.at(-1)).toBe('已写入 porting.ignore/ledger.json 与 porting.ignore/ledger.md。');
    expect(ledgerWritten()).toEqual([true, true]);
    expect(
      JSON.parse(readFileSync(join(root, 'porting.ignore', 'ledger.json'), 'utf8')),
    ).toMatchObject({
      repos: [{ repo: REPO, commit: COMMIT }],
    });
  });
});

describe('status', () => {
  it('--all 不把缺清单的变体报成已完成，也不把参考仓库当移植目标', () => {
    const result = run('status', '--all', '--json');
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('generate --variant espd');
    expect(JSON.parse(result.stdout)).toMatchObject({
      variants: GAMES.map((variant) =>
        variant === 'original'
          ? { variant, code: 0, summary: { untouched: 5 } }
          : { variant, code: 1, summary: null },
      ),
    });
    expect(result.stdout).not.toContain('gdx');
  });

  it('--all --scope 部分变体为空时只统计命中的变体，全部为空才报错', () => {
    const lock: Record<string, { commit: string }> = { [REPO]: { commit: COMMIT } };
    for (const game of GAMES) {
      if (game === 'original') continue;
      const repo = reposOf(game)[0];
      if (repo === undefined) throw new Error(game);
      lock[repo] = { commit: COMMIT };
      write(`porting.ignore/${game}/ledger.json`, JSON.stringify(LEDGER).replaceAll(REPO, repo));
      write(`docs/porting/${game}/exclude.json`, '[]');
    }
    write('upstream.lock.json', JSON.stringify(lock));
    const result = run('status', '--all', '--scope', '/pd.ignore/espd/src', '--json');
    expect(result.status).toBe(0);
    expect(JSON.parse(result.stdout)).toMatchObject({
      variants: [{ variant: 'espd', code: 0, summary: { untouched: 5 } }],
    });
    expect(run('status', '--all', '--scope', 'NoSuch.java').status).toBe(1);
    expect(existsSync(join(root, 'porting.ignore/espd/coverage.json'))).toBe(false);
  });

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
      '第 1 条没有命中任何条目：original/pixel-dungeon/src/com/example/Hero.java 的 nope',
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
      'docs/porting/exclude.json 形状不对：第 1 条 有不认识的字段 patten，只认 repo、file、name、lines、reason',
    );
  });

  it('源文件头的「对应」算已移植，测试文件头的「覆盖：」算已验证；写出 coverage.json 与 coverage.md', async () => {
    write('src/hero/Hero.ts', HERO_SOURCE_ALL);
    write('src/hero/Hero.test.ts', HERO_TEST);
    const result = await statusInProcess();
    expect(result.status).toBe(0);
    expect(result.stdout).toContain('只有「对应」声明的条目 1');
    expect(result.stdout).toContain('有「覆盖」声明的条目 1');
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
    // 每行开头写明是哪个条目（文件、种类、名字、行段），和「接不上」「冲突」两类问题的写法一致。
    expect(conflict.stdout).toContain(
      'src/hero/Hero.test.ts:1:7 src/com/example/Hero.java 方法 `actInteract` L18–24 已经排除（不在移植范围内），这里又声明了它',
    );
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
    expect(conflict.stdout).toContain(
      'src/hero/Hero.ts:1:7 src/com/example/Hero.java 字段 `STR` L4 已经排除（不移植），这里又声明了它',
    );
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
      '清单里没有这个文件：/pd.ignore/original/pixel-dungeon/src/com/example/Mob.java',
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
    expect(result.stdout).toContain('有「覆盖」声明的条目 1');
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
    expect(result.stdout).toContain('只有「对应」声明的条目 1');
    expect(result.stdout).toContain('有「覆盖」声明的条目 0');
  });

  it('声明写在文件头之外的不采信，列出来但不影响退出码', () => {
    write('src/hero/Hero.ts', `export const ready = true;\n// 对应 [Hero.java](${LINK}#ready)。\n`);
    const result = run('status');
    expect(result.status).toBe(0);
    expect(result.stdout).toContain('声明不在文件头（文件开头连续的注释才算文件头），没有采信');
    expect(result.stdout).toContain('只有「对应」声明的条目 0');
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
      testable: 3,
      tested: 1,
      excluded: 0,
      untouched: 3,
      classes: { untouched: 0, ongoing: 1, complete: 0, verified: 0, excluded: 0 },
      portedRate: 0.4,
      testedRate: 1 / 3,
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
    expect(result.stderr).toContain('只有「对应」声明的条目 1');
  });

  it('条目只有测试的「覆盖：」声明、别的都没有时：--json 的 counts 里只有 testOnly 是 1，退出码 1', async () => {
    write('src/hero/Hero.test.ts', HERO_TEST);
    const result = await statusInProcess(true);
    expect(result.status).toBe(1);
    expect(countsOf(result.stdout)).toEqual({
      unresolved: 0,
      conflicts: 0,
      testOnly: 1,
      ignored: 0,
      errors: 0,
    });
  });

  it('接不上、冲突、只有覆盖声明、没采信、错误各有一条时：汇总里每个数都是 1，「错误：1 条」，--json 的 counts 里五个数都是 1，退出码 1', async () => {
    // 接不上：源文件的文件头引用了清单里没有的条目。
    write('src/hero/Hero.ts', `// 对应 [Hero.java](${LINK}#nope)。\nexport const ready = true;\n`);
    // 冲突、只有覆盖声明：actInteract 被排除，测试文件的文件头又声明了它（两处各报各的）。
    //    错误：第二条排除在清单里命中不了任何条目。
    write(
      'docs/porting/exclude.json',
      JSON.stringify([
        { repo: REPO, file: FILE, name: 'actInteract', reason: '不移植' },
        { repo: REPO, file: FILE, name: 'nope', reason: '写错了' },
      ]),
    );
    write('src/hero/Hero.test.ts', HERO_TEST);
    // 没采信：声明写在文件头之外。
    write('src/hero/Other.ts', `export const other = 1;\n// 对应 [Hero.java](${LINK}#ready)。\n`);

    const text = await statusInProcess();
    expect(text.status).toBe(1);
    for (const line of [
      '接不上的引用：1 处',
      '被排除的条目又有声明：1 处',
      `${TEST_ONLY}：1 处`,
      '文件头里没有采信的 Java 引用：1 处',
      '错误：1 条',
      `  docs/porting/exclude.json 第 2 条没有命中任何条目：${REPO}/${FILE} 的 nope`,
    ])
      expect(text.stdout).toContain(line);

    const json = await statusInProcess(true);
    expect(json.status).toBe(1);
    expect(countsOf(json.stdout)).toEqual({
      unresolved: 1,
      conflicts: 1,
      testOnly: 1,
      ignored: 1,
      errors: 1,
    });
    // 写出去的 coverage.json 里错误也是这一条。
    const written: unknown = JSON.parse(
      readFileSync(join(root, 'porting.ignore', 'coverage.json'), 'utf8'),
    );
    expect(isJsonObject(written) && written.errors).toEqual([
      `docs/porting/exclude.json 第 2 条没有命中任何条目：${REPO}/${FILE} 的 nope`,
    ]);
  });

  /** --json 的 stdout 里的 counts。 */
  function countsOf(stdout: string): unknown {
    const parsed: unknown = JSON.parse(stdout);
    if (!isJsonObject(parsed)) throw new Error(`stdout 不是 JSON 对象：${stdout}`);
    return parsed.counts;
  }
});
