// 互查里读文件、开索引的那一部分，连着 status 端到端跑：在临时目录里造最小的 upstream.lock.json、清单、调研文档和源码声明，
// 索引和 git 换成假的（openIndex、gitBlobs），断言终端输出、coverage.md、coverage.json 和退出码。
// 夹具照 cli.test.ts 的做法：清单是手写的小样本，不依赖真实的上游仓库和索引。
// 假索引和真索引一样记着文件内容的哈希：refs 靠它核对索引是不是按钉住的提交建的，对不上就算不了互查。
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  openIndex,
  type IndexFileRecord,
  type IndexNode,
  type IndexReader,
} from '../refs/index-reader.ts';
import { rebuildIndexRemedy, recreateIndexRemedy } from '../refs/index-problems.ts';
import { contentHash, gitBlobs, headOf } from '../refs/lock.ts';
import { pointedIdsOf, researchIndex } from '../refs/coverage.ts';
import {
  REMEDIES,
  openMemberSource,
  unavailableMembers,
  type MemberSource,
  type UnavailableReason,
} from '../refs/repo-members.ts';
import { runStatus, type Write } from './cli.ts';
import { filesToCheck } from './crosscheck-input.ts';
import { javaFileOf } from './ledger.ts';
import { computeCoverage, type Hit } from './status.ts';
import type { CoverageFile, Ledger, LedgerJavaFile, LedgerRepo } from './types.ts';

vi.mock('../refs/index-reader.ts', () => ({ openIndex: vi.fn() }));
vi.mock('../refs/lock.ts', async (loadOriginal) => ({
  ...(await loadOriginal<typeof import('../refs/lock.ts')>()),
  gitBlobs: vi.fn(),
  // 默认取不到工作区的 HEAD：按「工作区在钉住的提交上」给做法；要看「工作区不在钉住的提交上」的用例自己设。
  headOf: vi.fn(() => null),
}));
// 下面三个平时照原样工作，只有要让它们出错的用例才换掉实现。
vi.mock('../refs/repo-members.ts', async (loadOriginal) => {
  const actual = await loadOriginal<typeof import('../refs/repo-members.ts')>();
  return { ...actual, openMemberSource: vi.fn(actual.openMemberSource) };
});
vi.mock('../refs/coverage.ts', async (loadOriginal) => {
  const actual = await loadOriginal<typeof import('../refs/coverage.ts')>();
  return {
    ...actual,
    researchIndex: vi.fn(actual.researchIndex),
    pointedIdsOf: vi.fn(actual.pointedIdsOf),
  };
});

const COMMIT = 'aaaa1111bbbb2222cccc3333dddd4444eeee5555';
const REPO = 'original/pixel-dungeon';
/** 索引不存在时建索引的做法一句（lib/refs/index-problems.ts），索引目录是 pd.ignore/original。 */
const REBUILD = rebuildIndexRemedy('pd.ignore/original');
/** 索引与钉住提交的内容不一致时同步索引的做法一句。已经建好的索引 codegraph init 不动，所以是 sync。 */
const SYNC = '先同步索引：pd.ignore/original && pnpm exec codegraph sync';
/** 索引打不开时删掉重建的做法一句（lib/refs/index-problems.ts），索引目录是 pd.ignore/original。 */
const RECREATE = recreateIndexRemedy('pd.ignore/original');
/** 工作区在钉住的提交上时，索引不是按钉住的提交建的的做法。 */
const STALE_REMEDY = `索引不是按钉住的提交建的，${SYNC}`;
/** 没有被换成假的那份 repo-members.ts：要让别的仓库照原样算的用例从这里拿真的 openMemberSource。 */
const actualMembers =
  await vi.importActual<typeof import('../refs/repo-members.ts')>('../refs/repo-members.ts');
/** 和 original/pixel-dungeon 共用 pd.ignore/original 索引的另一个仓库。 */
const ENGINE = 'original/PD-classes';
const HERO = 'src/com/example/Hero.java';
const MOB = 'src/com/example/Mob.java';
const ITEM = 'src/com/example/Item.java';
const LINK = `/pd.ignore/${REPO}/${HERO}`;
const MOB_LINK = `/pd.ignore/${REPO}/${MOB}`;
const ENGINE_LINK = `/pd.ignore/${ENGINE}/${MOB}`;
const REPO_DIR = 'pd.ignore/original/pixel-dungeon';
const INDEX_DIR = 'pd.ignore/original/.codegraph';
/** 原版两个仓库共用 pd.ignore/original 的索引，文件在索引里的路径前面多出仓库目录名。 */
const indexed = (file: string, dir = 'pixel-dungeon'): string => `${dir}/${file}`;
/** 「清单和索引对不上」后面接的做法。 */
const REGENERATE = '清单比索引旧，或者不是用这个索引生成的，先跑 pnpm run porting generate。';

function node(
  kind: string,
  name: string,
  qualifiedName: string,
  lines: readonly [number, number],
  signature = '',
): IndexNode {
  return { kind, name, qualifiedName, startLine: lines[0], endLine: lines[1], signature };
}

/** Hero.java：类 Hero 里有字段 STR、构造器、两个 ready 重载和 actInteract。 */
const HERO_NODES: readonly IndexNode[] = [
  node('file', 'Hero.java', 'src/com/example/Hero.java', [1, 36]),
  node('class', 'Hero', 'com.example::Hero', [3, 36]),
  node('field', 'STR', 'com.example::Hero::STR', [4, 4]),
  node('method', 'Hero', 'com.example::Hero::Hero', [7, 8], '()'),
  node('method', 'ready', 'com.example::Hero::ready', [10, 11], '()'),
  node('method', 'ready', 'com.example::Hero::ready', [14, 15], '( int n )'),
  node('method', 'actInteract', 'com.example::Hero::actInteract', [18, 24], '()'),
];

/** HERO_NODES 对应的文件内容，36 行；Hero 的类体左花括号在第 3 行。 */
const HERO_TEXT = [
  'package com.example;',
  '',
  'public class Hero {',
  '\tpublic String STR;',
  '',
  '',
  '\tpublic Hero() {',
  '\t}',
  '',
  '\tpublic boolean ready() {',
  '\t\treturn true;',
  '\t}',
  '',
  '\tpublic boolean ready( int n ) {',
  '\t\treturn true;',
  '\t}',
  '',
  '\tpublic void actInteract() {',
  '\t}',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '}',
].join('\n');

/** Mob.java：7 行，类里一个方法 act。 */
const MOB_NODES: readonly IndexNode[] = [
  node('file', 'Mob.java', 'src/com/example/Mob.java', [1, 7]),
  node('class', 'Mob', 'com.example::Mob', [3, 7]),
  node('method', 'act', 'com.example::Mob::act', [5, 6], '()'),
];
const MOB_TEXT = [
  'package com.example;',
  '',
  'public class Mob {',
  '\tint hp;',
  '\tpublic void act() {',
  '\t}',
  '}',
].join('\n');

/** Item.java：清单里有、但谁也没指到它。 */
const ITEM_NODES: readonly IndexNode[] = [
  node('file', 'Item.java', 'src/com/example/Item.java', [1, 5]),
  node('class', 'Item', 'com.example::Item', [3, 5]),
];
const ITEM_TEXT = ['package com.example;', '', 'public class Item {', '}', ''].join('\n');

const P = `${REPO}:${HERO}#`;
const READY = `${P}ready@10`;
const ACT_INTERACT = `${P}actInteract@18`;

/** 清单里的三个文件，和索引节点、文件内容一一对应：generate 会写出同样的记录。 */
const heroFile = javaFileOf(`${REPO}:${HERO}`, HERO, HERO_NODES, HERO_TEXT).record;
const mobFile = javaFileOf(`${REPO}:${MOB}`, MOB, MOB_NODES, MOB_TEXT).record;
const itemFile = javaFileOf(`${REPO}:${ITEM}`, ITEM, ITEM_NODES, ITEM_TEXT).record;
/** original/PD-classes 里的 Mob.java：和 original/pixel-dungeon 的 Mob.java 同名同内容，但是另一个仓库的条目。 */
const engineMobFile = javaFileOf(`${ENGINE}:${MOB}`, MOB, MOB_NODES, MOB_TEXT).record;

function repoOf(java: readonly LedgerJavaFile[], repo = REPO): LedgerRepo {
  return {
    repo,
    commit: COMMIT,
    files: java.length,
    byExtension: { java: java.length },
    resources: [],
    java,
  };
}

function ledgerOf(java: readonly LedgerJavaFile[], ...extra: readonly LedgerRepo[]): Ledger {
  return { repos: [repoOf(java), ...extra] };
}

function hitsOf(marker: '对应' | '覆盖', ...ids: string[]): Hit[] {
  return ids.map((id) => ({ id, source: { file: 'src/x.ts', line: 1, col: 1, marker } }));
}

describe('filesToCheck', () => {
  it('有已移植或已验证条目的文件，加上被调研链接指到的清单内文件；链接指到清单外的不算', () => {
    const ledger = ledgerOf([heroFile, mobFile, itemFile]);
    const items = computeCoverage(
      ledger,
      [...hitsOf('对应', READY), ...hitsOf('覆盖', ACT_INTERACT)],
      new Map(),
    ).items;
    const links = new Map([
      [
        REPO,
        new Map([
          [MOB, ['act']],
          ['src/test/Foo.java', ['x']],
        ]),
      ],
    ]);
    expect(filesToCheck(ledger, items, links)).toEqual(new Map([[REPO, new Set([HERO, MOB])]]));
  });

  it('文件里只有已验证的条目、没有已移植的条目时也要查', () => {
    const ledger = ledgerOf([heroFile, itemFile]);
    const items = computeCoverage(ledger, hitsOf('覆盖', ACT_INTERACT), new Map()).items;
    expect(filesToCheck(ledger, items, new Map())).toEqual(new Map([[REPO, new Set([HERO])]]));
  });

  it('没有已移植或已验证条目、也没有调研链接的仓库没有要算的文件', () => {
    const ledger = ledgerOf([heroFile, itemFile]);
    expect(filesToCheck(ledger, computeCoverage(ledger, [], new Map()).items, new Map())).toEqual(
      new Map([[REPO, new Set()]]),
    );
  });
});

/** 假的索引：只记每个文件在索引里的节点和内容哈希；另外记下 nodesInFiles 被问过哪些文件、有没有关。 */
interface HandIndex extends IndexReader {
  readonly asked: string[][];
  closed: boolean;
}

/**
 * recorded 是索引里记的内容哈希（键是索引里的路径）；没记的路径按 contents 里这个文件的内容算，和真索引一样，
 * contents 里也没有的文件记 null（真索引在老版本里不记哈希，null 的意思是没有哈希可比）。
 */
function handIndex(
  nodes: Record<string, readonly IndexNode[]>,
  recorded: Readonly<Record<string, string | null>> = {},
  contents: Readonly<Record<string, string>> = {},
): HandIndex {
  const records: readonly IndexFileRecord[] = Object.keys(nodes).map((path) => {
    const text = contents[path.replace(/^[^/]+\//, '')];
    return {
      path,
      contentHash: Object.hasOwn(recorded, path)
        ? (recorded[path] ?? null)
        : text === undefined
          ? null
          : contentHash(text),
    };
  });
  const index: HandIndex = {
    asked: [],
    closed: false,
    files: () => records,
    file: (path) => records.find((record) => record.path === path) ?? null,
    nodesIn: (path) => nodes[path] ?? [],
    nodesInFiles: (paths) => {
      index.asked.push([...paths]);
      return new Map(paths.map((path) => [path, nodes[path] ?? []]));
    },
    close: () => {
      index.closed = true;
    },
  };
  return index;
}

interface Upstream {
  readonly index: HandIndex;
  /** gitBlobs 每次被问了哪些文件。 */
  readonly gitAsked: string[][];
}

interface UpstreamOptions {
  /** 索引里记的内容哈希，键是索引里的路径；没给的按 contents 算。 */
  readonly recorded?: Readonly<Record<string, string | null>>;
  /** gitBlobs 的实现；默认按 contents 回答，contents 里没有的文件回 null（钉住的提交里没有这个文件）。 */
  readonly git?: (paths: readonly string[]) => Map<string, string | null>;
}

/** 让 openIndex 回到假的索引、gitBlobs 回到给定的文件内容（键是相对仓库根的文件路径）。 */
function upstream(
  nodes: Record<string, readonly IndexNode[]>,
  contents: Record<string, string>,
  options: UpstreamOptions = {},
): Upstream {
  const index = handIndex(nodes, options.recorded, contents);
  const gitAsked: string[][] = [];
  vi.mocked(openIndex).mockResolvedValue(index);
  vi.mocked(gitBlobs).mockImplementation((_repoPath, _commit, paths) => {
    gitAsked.push([...paths]);
    return options.git
      ? options.git(paths)
      : new Map(paths.map((path) => [path, contents[path] ?? null]));
  });
  return { index, gitAsked };
}

/** 一切正常的上游：三个文件都在索引里、索引记的哈希和内容一致、内容都读得到。 */
const normal = (): Upstream =>
  upstream(
    { [indexed(HERO)]: HERO_NODES, [indexed(MOB)]: MOB_NODES, [indexed(ITEM)]: ITEM_NODES },
    { [HERO]: HERO_TEXT, [MOB]: MOB_TEXT, [ITEM]: ITEM_TEXT },
  );

interface Fixture {
  /** 清单里 original/pixel-dungeon 的 Java 文件；默认是 Hero、Mob、Item 三个。 */
  readonly java?: readonly LedgerJavaFile[];
  /** 清单里排在 original/pixel-dungeon 后面的别的仓库；会在 pd.ignore/ 下建它们的目录。 */
  readonly repos?: readonly LedgerRepo[];
  /** docs/research/original/ 下的文档：文件名 → 内容。 */
  readonly research?: Record<string, string>;
  /** src/ 下的源文件与测试文件：路径 → 内容。 */
  readonly sources?: Record<string, string>;
  /** docs/porting/exclude.json 的内容；默认是空数组。 */
  readonly exclude?: string;
  /** pd.ignore/original/pixel-dungeon 目录在不在；默认在。 */
  readonly repoDir?: boolean;
  /** pd.ignore/original/.codegraph 目录在不在；默认在。 */
  readonly indexDir?: boolean;
  /** pd.ignore/original/.codegraph/codegraph.db 在不在；默认在（一个空文件，真的索引不会去开它）。 */
  readonly indexDb?: boolean;
}

const roots: string[] = [];

function write(root: string, rel: string, text: string): void {
  const abs = join(root, rel);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, text);
}

/** 造一个最小的仓库：锁文件、清单、exclude.json，加上用例给的调研文档、源码声明和 pd.ignore/ 下的目录。 */
function fixture(options: Fixture = {}): string {
  const root = mkdtempSync(join(tmpdir(), 'porting-crosscheck-'));
  roots.push(root);
  const extra = options.repos ?? [];
  write(
    root,
    'upstream.lock.json',
    JSON.stringify(
      Object.fromEntries(
        [REPO, ...extra.map((repo) => repo.repo)].map((repo) => [repo, { commit: COMMIT }]),
      ),
    ),
  );
  write(
    root,
    'porting.ignore/ledger.json',
    JSON.stringify(ledgerOf(options.java ?? [heroFile, mobFile, itemFile], ...extra)),
  );
  write(root, 'docs/porting/exclude.json', options.exclude ?? '[]');
  for (const [name, text] of Object.entries(options.research ?? {}))
    write(root, `docs/research/original/${name}`, text);
  for (const [path, text] of Object.entries(options.sources ?? {}))
    write(root, `src/${path}`, text);
  if (options.repoDir !== false) mkdirSync(join(root, REPO_DIR), { recursive: true });
  for (const repo of extra) mkdirSync(join(root, 'pd.ignore', repo.repo), { recursive: true });
  if (options.indexDir !== false) {
    mkdirSync(join(root, INDEX_DIR), { recursive: true });
    // 打开索引以前会先看库文件在不在：目录在、库文件不在按「没有建好的索引」处理，所以替身索引也要有这个文件。
    if (options.indexDb !== false) writeFileSync(join(root, INDEX_DIR, 'codegraph.db'), '');
  }
  return root;
}

afterEach(() => {
  vi.mocked(openIndex).mockReset();
  vi.mocked(gitBlobs).mockReset();
  vi.mocked(headOf).mockReset();
  // 这三个是 vi.fn(原来的实现)，mockReset 回到原来的实现，也清掉没用的 mockImplementationOnce。
  for (const mock of [
    vi.mocked(openMemberSource),
    vi.mocked(researchIndex),
    vi.mocked(pointedIdsOf),
  ])
    mock.mockReset();
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});

interface StatusRun {
  readonly code: number;
  /** status 打印的全部行。 */
  readonly lines: readonly string[];
  readonly text: string;
  readonly coverage: CoverageFile | null;
  readonly md: string;
}

/** 在临时仓库里跑 status，收集它打印的行和写出的 coverage.md。 */
async function status(root: string): Promise<StatusRun> {
  const lines: string[] = [];
  const log: Write = (line) => lines.push(line);
  const result = await runStatus(root, log);
  return {
    code: result.code,
    lines,
    text: lines.join('\n'),
    coverage: result.coverage,
    md: readFileSync(join(root, 'porting.ignore/coverage.md'), 'utf8'),
  };
}

const TITLE = '已移植或已验证、但没有调研文档指到的条目';
/** 源文件声明了 ready 的第一个重载和 actInteract。 */
const HERO_SOURCE = `// 对应 [Hero.java](${LINK}#ready:10-11,actInteract)。\nexport const ready = true;\n`;
/** 只声明 ready 的第一个重载。 */
const READY_SOURCE = `// 对应 [Hero.java](${LINK}#ready:10-11)。\nexport const ready = true;\n`;
/** 调研文档里指向 Hero.java 的一条链接。 */
const heroResearch = (fragment: string): string =>
  `# Hero\n\n见 [Hero.java](${LINK}#${fragment})。\n`;
/**
 * 调研文档里既指到类声明、又指到成员的链接。类的成员有已移植的时，类声明自己也要被指到
 * （docs/porting/README.md「统计覆盖率」），所以「都被指到」的用例要多一条指向类的链接。
 */
const heroResearchWithClass = (fragment: string): string =>
  `# Hero\n\n见 [Hero.java](${LINK}#Hero)、[成员](${LINK}#${fragment})。\n`;
const ROW = `  ${REPO}  ${HERO}  `;

describe('status 的互查：能算的时候', () => {
  it('原版只算 original 下的调研，技术、共享、根目录及其它变体的文档都不计', async () => {
    normal();
    const root = fixture({ sources: { 'Hero.ts': READY_SOURCE } });
    for (const dir of ['', 'technical/', 'shared/', 'espd/'])
      write(root, `docs/research/${dir}hero.md`, heroResearchWithClass('ready:10-11'));
    expect((await status(root)).code).toBe(1);
    write(root, 'docs/research/original/hero.md', heroResearchWithClass('ready:10-11'));
    expect((await status(root)).code).toBe(0);
  });

  it('先按整份清单解析声明，再按范围统计进度；不查其它文件、不覆盖整份进度', async () => {
    normal();
    const root = fixture({
      sources: { 'Hero.ts': `${READY_SOURCE}`, 'Mob.ts': `// 对应 [Mob](${MOB_LINK}#act)。` },
      exclude: JSON.stringify([{ repo: REPO, file: ITEM, reason: '不移植' }]),
      research: { 'hero.md': heroResearchWithClass('ready:10-11') },
    });
    const full = await status(root);
    expect(full.code).toBe(1);
    const path = join(root, 'porting.ignore/coverage.json');
    const before = readFileSync(path, 'utf8');
    const part = await runStatus(root, () => {}, 'original', 'Hero.java');
    expect(part.code).toBe(0);
    expect(part.coverage?.items).toEqual(
      full.coverage?.items.filter((item) => item.id.startsWith(`${REPO}:${HERO}#`)),
    );
    expect(part.coverage?.excluded).toEqual([]);
    expect((await runStatus(root, () => {}, 'original', 'NoFile.java')).code).toBe(1);
    expect(readFileSync(path, 'utf8')).toBe(before);
    expect(readFileSync(join(root, 'porting.ignore/coverage.md'), 'utf8')).toBe(full.md);
  });

  it('同名 Java 只有明确指向 espd 的声明才计入 espd，互查和排除也只读自己的目录', async () => {
    const target = `/pd.ignore/espd/${HERO}`;
    const root = fixture({
      sources: {
        'Hero.ts': `// 对应 Hero.java、[原版](${LINK})、[参考](/pd.ignore/pixel-dungeon-gdx/${HERO})。`,
      },
      research: { 'hero.md': heroResearchWithClass('ready:10-11').replaceAll(LINK, target) },
      exclude: JSON.stringify([{ repo: REPO, file: HERO, reason: '只排除原版' }]),
    });
    write(
      root,
      'upstream.lock.json',
      JSON.stringify({ espd: { commit: COMMIT }, [REPO]: { commit: COMMIT } }),
    );
    const file = javaFileOf(`espd:${HERO}`, HERO, HERO_NODES, HERO_TEXT).record;
    write(
      root,
      'porting.ignore/espd/ledger.json',
      JSON.stringify({ repos: [repoOf([file], 'espd')] }),
    );
    write(root, 'docs/porting/espd/exclude.json', '[]');
    write(root, 'pd.ignore/espd/.codegraph/codegraph.db', '');
    upstream({ [HERO]: HERO_NODES }, { [HERO]: HERO_TEXT });
    const check = () => runStatus(root, () => {}, 'espd');
    const first = await check();
    expect(first.code).toBe(0);
    expect(first.coverage?.summary).toMatchObject({
      untouched: file.items.length,
      verified: 0,
      excluded: 0,
    });
    write(root, 'src/mixed.ts', `// 对应 [原版](${LINK})、[简单发芽](${target}#ready:10-11)。`);
    write(root, 'src/mixed.test.ts', `// 覆盖：[简单发芽](${target}#ready:10-11)。`);
    expect((await check()).code).toBe(1);
    write(
      root,
      'docs/research/espd/hero.md',
      heroResearchWithClass('ready:10-11').replaceAll(LINK, target),
    );
    const result = await check();
    expect(result.code).toBe(0);
    expect(result.coverage?.summary).toMatchObject({ tested: 1, verified: 1, started: 0 });
    write(
      root,
      'docs/porting/espd/exclude.json',
      JSON.stringify([{ repo: REPO, file: HERO, reason: '跨变体' }]),
    );
    expect((await check()).coverage?.errors.join(' ')).toContain('不属于 espd');
  });

  it('已移植或已验证的条目都被调研文档指到时互查通过，退出 0；终端和 coverage.md 末尾各有一段', async () => {
    normal();
    const root = fixture({
      research: { 'hero.md': heroResearchWithClass('ready:10-11,actInteract') },
      sources: {
        'hero/Hero.ts': HERO_SOURCE,
        'hero/Hero.test.ts': `// 覆盖：[Hero.java](${LINK}#actInteract)。\n`,
      },
    });
    const run = await status(root);
    expect(run.code).toBe(0);
    expect(run.lines.slice(-3)).toEqual([
      '已写入 porting.ignore/coverage.json 与 porting.ignore/coverage.md。',
      `${TITLE}：0 个`,
      '共 0 个条目没有被调研文档指到，互查通过。',
    ]);
    expect(run.md).toContain(`## ${TITLE}\n\n共 0 个条目没有被调研文档指到，互查通过。`);
    expect(run.coverage?.errors).toEqual([]);
    expect(run.text).toContain('只有「对应」声明的条目 1');
    expect(run.text).toContain('有「覆盖」声明的条目 1');
  });

  it('没有调研文档指到时条目列出来，退出 1；类自己未开始、但成员有已移植的，类声明也列；coverage.md 里也有这一段，已验证的写已验证', async () => {
    normal();
    const root = fixture({
      sources: {
        'hero/Hero.ts': HERO_SOURCE,
        'hero/Hero.test.ts': `// 覆盖：[Hero.java](${LINK}#actInteract)。\n`,
      },
    });
    const run = await status(root);
    expect(run.code).toBe(1);
    expect(run.lines.slice(-5)).toEqual([
      `${TITLE}：3 个`,
      `${ROW}类 \`Hero\` L3–36  未开始`,
      `${ROW}方法 \`ready\` L10–11  已移植`,
      `  ${REPO}  ${HERO}  方法 \`actInteract\` L18–24  已验证`,
      '共 3 个条目没有被调研文档指到，互查不通过。',
    ]);
    // 没有声明的条目（字段、另一个重载）不列；类自己虽然未开始，成员有已移植的，所以也列。
    expect(run.md).toContain(
      `## ${TITLE}\n\n共 3 个条目没有被调研文档指到，互查不通过。\n\n- ${REPO}  ${HERO}  类 \`Hero\` L3–36  未开始\n- ${REPO}  ${HERO}  方法 \`ready\` L10–11  已移植\n- ${REPO}  ${HERO}  方法 \`actInteract\` L18–24  已验证`,
    );
    // 没被指到的条目不是错误：coverage.json 的 errors 里没有它们，退出码由 status 自己按条数定。
    expect(run.coverage?.errors).toEqual([]);
  });

  it('指到的是同名成员里的哪一个按 id 分：链接指到 ready 的第二个重载，不算指到第一个', async () => {
    normal();
    const root = fixture({
      research: { 'hero.md': heroResearchWithClass('ready:14-15') },
      sources: { 'hero/Hero.ts': READY_SOURCE },
    });
    const run = await status(root);
    expect(run.code).toBe(1);
    expect(run.lines.slice(-2)).toEqual([
      `${ROW}方法 \`ready\` L10–11  已移植`,
      '共 1 个条目没有被调研文档指到，互查不通过。',
    ]);
  });

  it('排除的条目不查：状态是排除的条目有声明也不列（声明了排除的条目另有冲突的错误，退出 1）', async () => {
    normal();
    const root = fixture({
      exclude: JSON.stringify([
        { repo: REPO, file: HERO, name: 'actInteract', reason: '不在移植范围内' },
      ]),
      research: { 'hero.md': heroResearchWithClass('ready:10-11') },
      sources: { 'hero/Hero.ts': HERO_SOURCE },
    });
    const run = await status(root);
    // actInteract 被排除了：它的「对应」声明是冲突，报在冲突里，互查不列它。
    expect(run.code).toBe(1);
    expect(run.text).toContain('排除 1');
    // 每行开头写明是哪个条目（文件、种类、名字、行段），和「接不上」「冲突」两类问题的写法一致。
    expect(run.text).toContain(
      `  src/hero/Hero.ts:1:7 ${HERO} 方法 \`actInteract\` L18–24 已经排除（不在移植范围内），这里又声明了它`,
    );
    // 互查那一节不列它。
    expect(run.text).not.toContain(`  ${REPO}  ${HERO}  方法 \`actInteract\``);
    expect(run.lines.slice(-2)).toEqual([
      `${TITLE}：0 个`,
      '共 0 个条目没有被调研文档指到，互查通过。',
    ]);
  });

  it('链接指到、但不在清单里的 Java 文件不算要查的文件；没有已移植条目时不开索引、不读 git，退出 0', async () => {
    normal();
    const root = fixture({
      research: { 'x.md': `# 测试源码\n\n[Foo.java](/pd.ignore/${REPO}/src/test/Foo.java#x)。\n` },
      repoDir: false,
      indexDir: false,
    });
    const run = await status(root);
    expect(run.code).toBe(0);
    expect(vi.mocked(openIndex)).not.toHaveBeenCalled();
    expect(vi.mocked(gitBlobs)).not.toHaveBeenCalled();
    expect(run.lines.at(-1)).toBe('共 0 个条目没有被调研文档指到，互查通过。');
  });
});

describe('status 的互查：只对需要的文件从索引算成员', () => {
  it('进了索引和 git 的只有有已移植条目的文件和被调研链接指到的文件，一次问完，用完关掉索引', async () => {
    const fake = normal();
    const root = fixture({
      research: {
        'hero.md': heroResearchWithClass('ready:10-11'),
        'mob.md': `# Mob\n\n[Mob.java](${MOB_LINK}#act)。\n`,
      },
      sources: { 'hero/Hero.ts': READY_SOURCE },
    });
    const run = await status(root);
    expect(run.code).toBe(0);
    expect(fake.index.asked).toEqual([[indexed(HERO), indexed(MOB)]]);
    expect(fake.gitAsked).toEqual([[HERO, MOB]]);
    expect(fake.index.closed).toBe(true);
  });

  it('被调研链接指到、但没有已移植条目的文件照样核对清单和索引：对不上时退出 1', async () => {
    upstream(
      {
        [indexed(HERO)]: HERO_NODES,
        [indexed(MOB)]: [node('class', 'Mob', 'com.example::Mob', [3, 6]), ...MOB_NODES.slice(2)],
      },
      { [HERO]: HERO_TEXT, [MOB]: MOB_TEXT },
    );
    const root = fixture({
      research: {
        'hero.md': heroResearchWithClass('ready:10-11'),
        'mob.md': `# Mob\n\n[Mob.java](${MOB_LINK}#act)。\n`,
      },
      sources: { 'hero/Hero.ts': READY_SOURCE },
    });
    const run = await status(root);
    expect(run.code).toBe(1);
    expect(run.text).toContain(
      `  清单和索引对不上：${REPO} 的 ${MOB} 第 1 个条目（类 \`Mob\` L3–7）行号段不同：清单里是 L3–7，索引里是 L3–6。${REGENERATE}`,
    );
    expect(run.lines.at(-1)).toBe(
      '共 0 个条目没有被调研文档指到；清单和索引对不上，或者算不了互查，见上面的错误，互查不通过。',
    );
    expect(run.coverage?.errors).toEqual([
      `清单和索引对不上：${REPO} 的 ${MOB} 第 1 个条目（类 \`Mob\` L3–7）行号段不同：清单里是 L3–7，索引里是 L3–6。${REGENERATE}`,
    ]);
  });
});

describe('status 的互查：算不了的时候退出 1，错误里写明哪个仓库、什么原因、该怎么做', () => {
  const FAILING =
    '共 0 个条目没有被调研文档指到；清单和索引对不上，或者算不了互查，见上面的错误，互查不通过。';

  it('pd.ignore/ 下没有这个仓库的目录', async () => {
    normal();
    const root = fixture({ sources: { 'hero/Hero.ts': READY_SOURCE }, repoDir: false });
    const run = await status(root);
    expect(run.code).toBe(1);
    expect(run.text).toContain(
      `  算不了互查：${REPO} 的仓库目录 pd.ignore/${REPO} 不存在。按 DEV.md「目录」一节准备它。`,
    );
    expect(run.lines.at(-1)).toBe(FAILING);
    // 目录都没有，不去开索引。
    expect(vi.mocked(openIndex)).not.toHaveBeenCalled();
  });

  it('仓库目录在，但没有索引', async () => {
    normal();
    const root = fixture({ sources: { 'hero/Hero.ts': READY_SOURCE }, indexDir: false });
    const run = await status(root);
    expect(run.code).toBe(1);
    expect(run.text).toContain(
      `  算不了互查：${REPO} 用的索引 pd.ignore/original/.codegraph 不存在。${REBUILD}。`,
    );
    expect(run.lines.at(-1)).toBe(FAILING);
    expect(vi.mocked(openIndex)).not.toHaveBeenCalled();
  });

  it('.codegraph 目录在、里面没有 codegraph.db：不去开索引，原因是我们自己的一句话，做法里带着重建索引的命令', async () => {
    normal();
    const root = fixture({ sources: { 'hero/Hero.ts': READY_SOURCE }, indexDb: false });
    const run = await status(root);
    expect(run.code).toBe(1);
    const error = `算不了互查：pd.ignore/original 的 .codegraph 目录里没有建好的索引（缺 codegraph.db）。${REBUILD}。`;
    expect(run.text).toContain(`  ${error}`);
    expect(run.coverage?.errors).toEqual([error]);
    // 没有转述 codegraph 自己的话（「… 下没有 .codegraph 索引」）。
    expect(run.text).not.toContain('codegraph 索引');
    expect(run.lines.at(-1)).toBe(FAILING);
    expect(vi.mocked(openIndex)).not.toHaveBeenCalled();
  });

  it('索引打不开：库文件在，光建索引不会重建，做法是删掉旧索引再重建', async () => {
    vi.mocked(openIndex).mockRejectedValue(new Error('坏了'));
    const root = fixture({ sources: { 'hero/Hero.ts': READY_SOURCE } });
    const run = await status(root);
    expect(run.code).toBe(1);
    expect(run.text).toContain(
      `  算不了互查：${REPO}：${join(root, 'pd.ignore/original')} 的索引打不开（.codegraph 目录和 codegraph.db 都在）：坏了。${RECREATE}。`,
    );
    expect(run.lines.at(-1)).toBe(FAILING);
  });

  it('清单里的文件不在索引里：索引不是按钉住的提交建的，做法是同步索引', async () => {
    // 索引里没有 Mob.java：files() 不报它，节点也取不到。
    const fake = upstream(
      { [indexed(HERO)]: HERO_NODES, [indexed(ITEM)]: ITEM_NODES },
      { [HERO]: HERO_TEXT, [ITEM]: ITEM_TEXT },
    );
    const root = fixture({
      research: { 'mob.md': `# Mob\n\n[Mob.java](${MOB_LINK}#act)。\n` },
      sources: { 'hero/Hero.ts': READY_SOURCE },
    });
    const run = await status(root);
    expect(run.code).toBe(1);
    expect(run.text).toContain(
      `  算不了互查：${REPO}：1 个 Java 文件不在索引里（${join(root, 'pd.ignore/original')}），如 ${MOB}。${STALE_REMEDY}。`,
    );
    expect(run.lines.at(-1)).toBe(FAILING);
    // 不在索引里的文件不去 git 里读；在索引里的照常读。
    expect(fake.gitAsked).toEqual([[HERO]]);
  });

  it('索引不是按钉住的提交建的、工作区又不在钉住的提交上：原因句末尾写工作区现在在哪个提交，做法先检出再同步索引', async () => {
    // 索引里没有 Mob.java。
    upstream(
      { [indexed(HERO)]: HERO_NODES, [indexed(ITEM)]: ITEM_NODES },
      { [HERO]: HERO_TEXT, [ITEM]: ITEM_TEXT },
    );
    const root = fixture({
      research: { 'mob.md': `# Mob\n\n[Mob.java](${MOB_LINK}#act)。\n` },
      sources: { 'hero/Hero.ts': READY_SOURCE },
    });
    // 工作区的 HEAD 是另一个提交。
    const head = 'fedcba9876543210fedcba9876543210fedcba98';
    vi.mocked(headOf).mockReturnValue(head);
    const run = await status(root);
    expect(run.code).toBe(1);
    expect(run.text).toContain(
      `  算不了互查：${REPO}：1 个 Java 文件不在索引里（${join(root, 'pd.ignore/original')}），如 ${MOB}；工作区现在在 ${head.slice(0, 7)}。先到 pd.ignore/${REPO} 下执行 git checkout ${COMMIT}，再同步索引：pd.ignore/original && pnpm exec codegraph sync。`,
    );
    expect(run.lines.at(-1)).toBe(FAILING);
    // 取不到 HEAD（不是 git 仓库）时不提工作区：只说同步索引。
    vi.mocked(headOf).mockReturnValue(null);
    const again = await status(root);
    expect(again.text).toContain(
      `  算不了互查：${REPO}：1 个 Java 文件不在索引里（${join(root, 'pd.ignore/original')}），如 ${MOB}。${STALE_REMEDY}。`,
    );
    expect(again.text).not.toContain('工作区现在在');
  });

  it('索引里记的文件内容哈希和钉住提交里的内容对不上：索引过期，做法是同步索引，不提示先跑 generate', async () => {
    upstream(
      { [indexed(HERO)]: HERO_NODES },
      { [HERO]: HERO_TEXT },
      { recorded: { [indexed(HERO)]: contentHash(`${HERO_TEXT}\n// 另一个提交里多出来的一行`) } },
    );
    const root = fixture({ sources: { 'hero/Hero.ts': READY_SOURCE }, java: [heroFile] });
    const run = await status(root);
    expect(run.code).toBe(1);
    expect(run.text).toContain(
      `  算不了互查：${REPO}：索引里记的文件内容与钉住提交 ${COMMIT} 里的不一致：1 个文件，如 ${HERO}。${STALE_REMEDY}。`,
    );
    expect(run.text).not.toContain('先跑 pnpm run porting generate');
    expect(run.lines.at(-1)).toBe(FAILING);
  });

  it('读钉住提交里的内容时 git 出错：做法是检出仓库', async () => {
    vi.mocked(openIndex).mockResolvedValue(handIndex({ [indexed(HERO)]: HERO_NODES }));
    vi.mocked(gitBlobs).mockImplementation(() => {
      throw new Error('坏了的仓库');
    });
    const root = fixture({ sources: { 'hero/Hero.ts': READY_SOURCE }, java: [heroFile] });
    const run = await status(root);
    expect(run.code).toBe(1);
    expect(run.text).toContain(
      `  算不了互查：${REPO}：读不到钉住提交 ${COMMIT} 里的文件内容：坏了的仓库。${REMEDIES.content}。`,
    );
    expect(run.lines.at(-1)).toBe(FAILING);
  });

  it('钉住的提交里的文件不是 UTF-8 编码（gitBlobs 回 null，不抛错）：也报算不了互查，原因写明不是 UTF-8 编码，做法说重新检出解决不了', async () => {
    // 索引记的哈希和清单一致，问题只在 git 那边读不到内容。
    upstream(
      { [indexed(HERO)]: HERO_NODES },
      { [HERO]: HERO_TEXT },
      { git: (paths) => new Map(paths.map((path) => [path, null])) },
    );
    const root = fixture({ sources: { 'hero/Hero.ts': READY_SOURCE }, java: [heroFile] });
    const run = await status(root);
    expect(run.code).toBe(1);
    const error = `算不了互查：${REPO}：钉住提交 ${COMMIT} 里读不到 1 个文件的内容（不是 UTF-8 编码）：${HERO}。${REMEDIES.encoding}。`;
    expect(run.text).toContain(`  ${error}`);
    expect(run.coverage?.errors).toEqual([error]);
    expect(REMEDIES.encoding).toBe(
      '重新检出解决不了：这些文件不是 UTF-8 编码。不移植它们就整份写进 exclude.json 并写明理由；要移植就先让上游把编码改成 UTF-8，再更新 upstream.lock.json',
    );
    // 没有说清单和索引对不上：那会让人去跑 generate，跑了也没有用。
    expect(run.text).not.toContain('  清单和索引对不上：');
    // 也没有让人去重新检出：那解决不了编码的问题。
    expect(run.text).not.toContain('检出到钉住的提交');
    expect(run.lines.at(-1)).toBe(FAILING);
  });

  it('成员算不出来的六种原因各接成员数据给的做法（做法照抄，不由 status 自己配）；原因的文字以句号结尾时不出现「.。」', async () => {
    const reasons = ['index', 'staleIndex', 'noCommit', 'tree', 'content', 'encoding'] as const;
    for (const reason of reasons) {
      vi.mocked(openIndex).mockReset();
      const remedy = `做法：${reason}`;
      vi.mocked(openMemberSource).mockImplementationOnce(async (): Promise<MemberSource> => ({
        repo: async () => unavailableMembers(REPO, [HERO], reason, '模拟的原因.', remedy),
        release: () => {},
        close: () => {},
      }));
      const root = fixture({ sources: { 'hero/Hero.ts': READY_SOURCE }, java: [heroFile] });
      const run = await status(root);
      expect(run.code, reason).toBe(1);
      expect(run.coverage?.errors, reason).toEqual([
        `算不了互查：${REPO}：模拟的原因。${remedy}。`,
      ]);
      expect(run.lines.at(-1), reason).toBe(FAILING);
    }
  });

  it('打开索引、读钉住提交时出了错：这个仓库报算不了互查，别的仓库照算，退出 1', async () => {
    upstream(
      { [indexed(HERO)]: HERO_NODES, [indexed(MOB, 'PD-classes')]: MOB_NODES },
      { [HERO]: HERO_TEXT, [MOB]: MOB_TEXT },
    );
    const real = await actualMembers.openMemberSource();
    const failing: MemberSource = {
      repo: (location, commit, files, linked) =>
        location.repoKey === REPO
          ? Promise.reject(new Error('读不了 codegraph.db.'))
          : real.repo(location, commit, files, linked),
      release: (indexRoot) => {
        real.release(indexRoot);
      },
      close: () => {
        real.close();
      },
    };
    vi.mocked(openMemberSource).mockImplementationOnce(async () => failing);
    const root = fixture({
      java: [heroFile],
      repos: [repoOf([engineMobFile], ENGINE)],
      sources: {
        'hero/Hero.ts': READY_SOURCE,
        'mob/Mob.ts': `// 对应 [Mob.java](${ENGINE_LINK}#act)。\nexport const act = () => {};\n`,
      },
    });
    const run = await status(root);
    expect(run.code).toBe(1);
    // 兜底的错误也带着做法：这不是准备仓库或索引能解决的，要原样反馈。
    const error = `算不了互查：${REPO}：读索引或钉住提交时出错：读不了 codegraph.db。这不是准备仓库或索引能解决的问题：把这条错误原样记下来，反馈给维护这套脚本的人。`;
    expect(run.coverage?.errors).toEqual([error]);
    // original/PD-classes 照算：它的 act 已移植、没有调研文档指到，类 Mob 的成员有已移植的、类声明也没被指到，
    // 都数在标题的个数里（结果丢了的话是 0 个）。有问题时这一段只有标题和最后一句，不列条目。
    const verdict =
      '共 2 个条目没有被调研文档指到；清单和索引对不上，或者算不了互查，见上面的错误，互查不通过。';
    expect(run.lines.slice(-2)).toEqual([`${TITLE}：2 个`, verdict]);
    expect(run.md).toContain(`## ${TITLE}\n\n${verdict}\n`);
  });

  it('refs 没有事先读完、到问 membersOf 时才发现读不到内容：也算不了互查，不说成清单和索引对不上', async () => {
    // MemberSource 允许 repo() 返回时还什么都没读（refs 的注释：不先 preload 也可以问 membersOf，只是每个文件各起一次 git 进程），
    // 读不到内容的原因要到 membersOf 被问到时才记下。互查要把要查的文件都问一遍，原因才记全。
    const reason = `读不到钉住提交 ${COMMIT} 里的文件内容：坏了的仓库`;
    let unavailable: string | null = null;
    vi.mocked(openMemberSource).mockImplementationOnce(async (): Promise<MemberSource> => ({
      repo: async () => ({
        repoKey: REPO,
        files: [HERO],
        total: null,
        get unavailable(): string | null {
          return unavailable;
        },
        get reason(): UnavailableReason | null {
          return unavailable === null ? null : 'content';
        },
        get remedy(): string | null {
          return unavailable === null ? null : REMEDIES.content;
        },
        memberCountOf: () => 0,
        membersOf: () => {
          unavailable ??= reason;
          return null;
        },
        preload: () => {},
      }),
      release: () => {},
      close: () => {},
    }));
    const root = fixture({ sources: { 'hero/Hero.ts': READY_SOURCE }, java: [heroFile] });
    const run = await status(root);
    expect(run.code).toBe(1);
    expect(run.coverage?.errors).toEqual([`算不了互查：${REPO}：${reason}。${REMEDIES.content}。`]);
    // 不说成清单和索引对不上：那会让人去跑 generate，跑了也没有用。
    expect(run.text).not.toContain('  清单和索引对不上：');
    expect(run.lines.at(-1)).toBe(FAILING);
  });

  it('refs 没有事先读完、问 membersOf 时读索引或钉住提交出了错：也记成这个仓库算不了互查', async () => {
    vi.mocked(openMemberSource).mockImplementationOnce(async (): Promise<MemberSource> => ({
      repo: async () => ({
        repoKey: REPO,
        files: [HERO],
        total: 0,
        unavailable: null,
        reason: null,
        remedy: null,
        memberCountOf: () => 0,
        membersOf: () => {
          throw new Error('cat-file 进程起不来');
        },
        preload: () => {},
      }),
      release: () => {},
      close: () => {},
    }));
    const root = fixture({ sources: { 'hero/Hero.ts': READY_SOURCE }, java: [heroFile] });
    const run = await status(root);
    expect(run.code).toBe(1);
    expect(run.coverage?.errors).toEqual([
      `算不了互查：${REPO}：读索引或钉住提交时出错：cat-file 进程起不来。这不是准备仓库或索引能解决的问题：把这条错误原样记下来，反馈给维护这套脚本的人。`,
    ]);
    expect(run.lines.at(-1)).toBe(FAILING);
  });

  it('清单和索引对不上：提示说清单比索引旧、或者不是用这个索引生成的，这个文件的条目不判断有没有被指到', async () => {
    const shifted = HERO_NODES.map((entry) =>
      entry.name === 'ready' && entry.startLine === 10 ? { ...entry, endLine: 12 } : entry,
    );
    upstream({ [indexed(HERO)]: shifted }, { [HERO]: HERO_TEXT });
    const root = fixture({ sources: { 'hero/Hero.ts': READY_SOURCE }, java: [heroFile] });
    const run = await status(root);
    expect(run.code).toBe(1);
    const error = `清单和索引对不上：${REPO} 的 ${HERO} 第 4 个条目（\`ready\` L10–11）行号段不同：清单里是 L10–11，索引里是 L10–12。${REGENERATE}`;
    expect(run.text).toContain(`  ${error}`);
    // 对不上的文件一个条目也不列：互查那一段只有标题和最后一句。
    expect(run.lines.slice(-2)).toEqual([`${TITLE}：0 个`, FAILING]);
    expect(run.text).not.toContain('  已移植');
    expect(run.md).toContain(`## ${TITLE}\n\n${FAILING}\n`);
    expect(run.coverage?.errors).toEqual([error]);
  });
});

describe('status 的互查：不是读索引、读钉住提交时出的错原样抛出', () => {
  it('建不起本仓库文档的索引（读不了文档，或者工具自己的缺陷）时不记成算不了互查', async () => {
    normal();
    const root = fixture({ sources: { 'hero/Hero.ts': READY_SOURCE } });
    vi.mocked(researchIndex).mockImplementationOnce(() => {
      throw new TypeError('工具自己的缺陷');
    });
    await expect(runStatus(root, () => {})).rejects.toThrow('工具自己的缺陷');
  });

  it('判断调研链接指到了谁时出的错也原样抛出', async () => {
    normal();
    const root = fixture({
      research: { 'hero.md': heroResearch('ready:10-11') },
      sources: { 'hero/Hero.ts': READY_SOURCE },
    });
    vi.mocked(pointedIdsOf).mockImplementationOnce(() => {
      throw new TypeError('判断链接时出错');
    });
    await expect(runStatus(root, () => {})).rejects.toThrow('判断链接时出错');
  });
});
