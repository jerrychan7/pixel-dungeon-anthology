// 互查里读文件、开索引的那一部分，连着 status 端到端跑：在临时目录里造最小的 upstream.lock.json、清单、调研文档和源码声明，
// 索引和 git 换成假的（openIndex、gitBlobs），断言终端输出、coverage.md、coverage.json 和退出码。
// 夹具照 cli.test.ts 的做法：清单是手写的小样本，不依赖真实的上游仓库和索引。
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
import { gitBlobs } from '../refs/lock.ts';
import { runStatus, type Write } from './cli.ts';
import { filesToCheck } from './crosscheck-input.ts';
import { javaFileOf } from './ledger.ts';
import { computeCoverage, type Hit } from './status.ts';
import type { CoverageFile, Ledger, LedgerJavaFile } from './types.ts';

vi.mock('../refs/index-reader.ts', () => ({ openIndex: vi.fn() }));
vi.mock('../refs/lock.ts', async (loadOriginal) => ({
  ...(await loadOriginal<typeof import('../refs/lock.ts')>()),
  gitBlobs: vi.fn(),
}));

const COMMIT = 'aaaa1111bbbb2222cccc3333dddd4444eeee5555';
const REPO = 'original/game';
const HERO = 'src/com/example/Hero.java';
const MOB = 'src/com/example/Mob.java';
const ITEM = 'src/com/example/Item.java';
const LINK = `/pd.ignore/${REPO}/${HERO}`;
const MOB_LINK = `/pd.ignore/${REPO}/${MOB}`;
const REPO_DIR = 'pd.ignore/original/game';
const INDEX_DIR = 'pd.ignore/original/.codegraph';
/** 原版两个仓库共用 pd.ignore/original 的索引，文件在索引里的路径前面多出仓库目录名。 */
const indexed = (file: string): string => `game/${file}`;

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

function ledgerOf(java: readonly LedgerJavaFile[]): Ledger {
  return {
    repos: [
      {
        repo: REPO,
        commit: COMMIT,
        files: java.length,
        byExtension: { java: java.length },
        resources: [],
        java,
      },
    ],
  };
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

  it('没有已移植或已验证条目、也没有调研链接的仓库没有要算的文件', () => {
    const ledger = ledgerOf([heroFile, itemFile]);
    expect(filesToCheck(ledger, computeCoverage(ledger, [], new Map()).items, new Map())).toEqual(
      new Map([[REPO, new Set()]]),
    );
  });
});

/** 假的索引：只记每个文件在索引里的节点；另外记下 nodesInFiles 被问过哪些文件、有没有关。 */
interface HandIndex extends IndexReader {
  readonly asked: string[][];
  closed: boolean;
}

function handIndex(nodes: Record<string, readonly IndexNode[]>): HandIndex {
  const records: readonly IndexFileRecord[] = Object.keys(nodes).map((path) => ({
    path,
    contentHash: null,
  }));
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

/** 让 openIndex 回到假的索引、gitBlobs 回到给定的文件内容（键是相对仓库根的文件路径）。 */
function upstream(
  nodes: Record<string, readonly IndexNode[]>,
  contents: Record<string, string>,
): Upstream {
  const index = handIndex(nodes);
  const gitAsked: string[][] = [];
  vi.mocked(openIndex).mockResolvedValue(index);
  vi.mocked(gitBlobs).mockImplementation((_repoPath, _commit, paths) => {
    gitAsked.push([...paths]);
    return new Map(paths.map((path) => [path, contents[path] ?? null]));
  });
  return { index, gitAsked };
}

/** 一切正常的上游：三个文件都在索引里、内容都读得到。 */
const normal = (): Upstream =>
  upstream(
    { [indexed(HERO)]: HERO_NODES, [indexed(MOB)]: MOB_NODES, [indexed(ITEM)]: ITEM_NODES },
    { [HERO]: HERO_TEXT, [MOB]: MOB_TEXT, [ITEM]: ITEM_TEXT },
  );

interface Fixture {
  /** 清单里的 Java 文件；默认是 Hero、Mob、Item 三个。 */
  readonly java?: readonly LedgerJavaFile[];
  /** docs/research/ 下的文档：文件名 → 内容。 */
  readonly research?: Record<string, string>;
  /** src/ 下的源文件与测试文件：路径 → 内容。 */
  readonly sources?: Record<string, string>;
  /** docs/porting/exclude.json 的内容；默认是空数组。 */
  readonly exclude?: string;
  /** pd.ignore/original/game 目录在不在；默认在。 */
  readonly repoDir?: boolean;
  /** pd.ignore/original/.codegraph 目录在不在；默认在。 */
  readonly indexDir?: boolean;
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
  const java = options.java ?? [heroFile, mobFile, itemFile];
  write(root, 'upstream.lock.json', JSON.stringify({ [REPO]: { commit: COMMIT } }));
  write(root, 'porting.ignore/ledger.json', JSON.stringify(ledgerOf(java)));
  write(root, 'docs/porting/exclude.json', options.exclude ?? '[]');
  for (const [name, text] of Object.entries(options.research ?? {}))
    write(root, `docs/research/${name}`, text);
  for (const [path, text] of Object.entries(options.sources ?? {}))
    write(root, `src/${path}`, text);
  if (options.repoDir !== false) mkdirSync(join(root, REPO_DIR), { recursive: true });
  if (options.indexDir !== false) mkdirSync(join(root, INDEX_DIR), { recursive: true });
  return root;
}

afterEach(() => {
  vi.mocked(openIndex).mockReset();
  vi.mocked(gitBlobs).mockReset();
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
const ROW = `  ${REPO}  ${HERO}  `;

describe('status 的互查：能算的时候', () => {
  it('已移植或已验证的条目都被调研文档指到时互查通过，退出 0；终端和 coverage.md 末尾各有一段', async () => {
    normal();
    const root = fixture({
      research: { 'hero.md': heroResearch('ready:10-11,actInteract') },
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
    expect(run.text).toContain('已移植 1');
    expect(run.text).toContain('已验证 1');
  });

  it('没有调研文档指到时条目列出来，退出 1；coverage.md 里也有这一段，已验证的写已验证', async () => {
    normal();
    const root = fixture({
      sources: {
        'hero/Hero.ts': HERO_SOURCE,
        'hero/Hero.test.ts': `// 覆盖：[Hero.java](${LINK}#actInteract)。\n`,
      },
    });
    const run = await status(root);
    expect(run.code).toBe(1);
    expect(run.lines.slice(-4)).toEqual([
      `${TITLE}：2 个`,
      `${ROW}方法 \`ready\` L10–11  已移植`,
      `  ${REPO}  ${HERO}  方法 \`actInteract\` L18–24  已验证`,
      '共 2 个条目没有被调研文档指到，互查不通过。',
    ]);
    // 没有声明的条目（类自己、字段、另一个重载）不列。
    expect(run.md).toContain(
      `## ${TITLE}\n\n共 2 个条目没有被调研文档指到，互查不通过。\n\n- ${REPO}  ${HERO}  方法 \`ready\` L10–11  已移植\n- ${REPO}  ${HERO}  方法 \`actInteract\` L18–24  已验证`,
    );
    // 没被指到的条目不是错误：coverage.json 的 errors 里没有它们，退出码由 status 自己按条数定。
    expect(run.coverage?.errors).toEqual([]);
  });

  it('指到的是同名成员里的哪一个按 id 分：链接指到 ready 的第二个重载，不算指到第一个', async () => {
    normal();
    const root = fixture({
      research: { 'hero.md': heroResearch('ready:14-15') },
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
      research: { 'hero.md': heroResearch('ready:10-11') },
      sources: { 'hero/Hero.ts': HERO_SOURCE },
    });
    const run = await status(root);
    // actInteract 被排除了：它的「对应」声明是冲突，报在冲突里，互查不列它。
    expect(run.code).toBe(1);
    expect(run.text).toContain('排除 1');
    expect(run.text).toContain('这个条目已经排除（不在移植范围内），这里又声明了它');
    expect(run.text).not.toContain('actInteract` L18–24');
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

describe('status 的互查：只对需要的文件算成员表', () => {
  it('进了索引和 git 的只有有已移植条目的文件和被调研链接指到的文件，一次问完，用完关掉索引', async () => {
    const fake = normal();
    const root = fixture({
      research: {
        'hero.md': heroResearch('ready:10-11'),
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

  it('被调研链接指到、但没有已移植条目的文件照样核对清单和成员表：对不上时退出 1', async () => {
    upstream(
      {
        [indexed(HERO)]: HERO_NODES,
        [indexed(MOB)]: [node('class', 'Mob', 'com.example::Mob', [3, 6]), ...MOB_NODES.slice(2)],
      },
      { [HERO]: HERO_TEXT, [MOB]: MOB_TEXT },
    );
    const root = fixture({
      research: {
        'hero.md': heroResearch('ready:10-11'),
        'mob.md': `# Mob\n\n[Mob.java](${MOB_LINK}#act)。\n`,
      },
      sources: { 'hero/Hero.ts': READY_SOURCE },
    });
    const run = await status(root);
    expect(run.code).toBe(1);
    expect(run.text).toContain(
      `  清单和索引对不上：${REPO} 的 ${MOB} 第 1 个条目（类 \`Mob\` L3–7）行号段不同：清单里是 L3–7，索引里是 L3–6。先跑 pnpm run porting generate。`,
    );
    expect(run.lines.at(-1)).toBe(
      '共 0 个条目没有被调研文档指到；清单和索引对不上，或者算不了互查，见上面的错误，互查不通过。',
    );
    expect(run.coverage?.errors).toEqual([
      `清单和索引对不上：${REPO} 的 ${MOB} 第 1 个条目（类 \`Mob\` L3–7）行号段不同：清单里是 L3–7，索引里是 L3–6。先跑 pnpm run porting generate。`,
    ]);
  });
});

describe('status 的互查：算不了的时候退出 1，错误里写明哪个仓库、缺什么、按 README「目录」一节该怎么办', () => {
  const FAILING =
    '共 0 个条目没有被调研文档指到；清单和索引对不上，或者算不了互查，见上面的错误，互查不通过。';

  it('pd.ignore/ 下没有这个仓库的目录', async () => {
    normal();
    const root = fixture({ sources: { 'hero/Hero.ts': READY_SOURCE }, repoDir: false });
    const run = await status(root);
    expect(run.code).toBe(1);
    expect(run.text).toContain(
      `  算不了互查：${REPO} 的仓库目录 pd.ignore/${REPO} 不存在。先按 README「目录」一节把它 clone 到这个目录、切到 upstream.lock.json 记的提交，再建索引：cd pd.ignore/original && pnpm exec codegraph init --yes --local-only。`,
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
      `  算不了互查：${REPO} 用的索引 pd.ignore/original/.codegraph 不存在。先按 README「目录」一节建索引：cd pd.ignore/original && pnpm exec codegraph init --yes --local-only。`,
    );
    expect(run.lines.at(-1)).toBe(FAILING);
    expect(vi.mocked(openIndex)).not.toHaveBeenCalled();
  });

  it('索引打不开', async () => {
    vi.mocked(openIndex).mockRejectedValue(new Error('坏了'));
    const root = fixture({ sources: { 'hero/Hero.ts': READY_SOURCE } });
    const run = await status(root);
    expect(run.code).toBe(1);
    expect(run.text).toContain(
      `  算不了互查：${REPO} 的成员表算不出来：${join(root, 'pd.ignore/original')} 的索引打不开：坏了。先按 README「目录」一节核对 pd.ignore/ 下的仓库和索引：仓库在 upstream.lock.json 记的提交上，索引按这个提交建（cd pd.ignore/original && pnpm exec codegraph init --yes --local-only）。`,
    );
    expect(run.lines.at(-1)).toBe(FAILING);
  });

  it('清单里的文件不在索引里', async () => {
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
      `  算不了互查：${REPO} 的成员表算不出来：1 个 Java 文件不在索引里（${join(root, 'pd.ignore/original')}），如 ${MOB}。`,
    );
    expect(run.lines.at(-1)).toBe(FAILING);
    // 不在索引里的文件不去 git 里读；在索引里的照常读。
    expect(fake.gitAsked).toEqual([[HERO]]);
  });

  it('钉住的提交读不到文件内容', async () => {
    vi.mocked(openIndex).mockResolvedValue(handIndex({ [indexed(HERO)]: HERO_NODES }));
    vi.mocked(gitBlobs).mockImplementation(() => {
      throw new Error('坏了的仓库');
    });
    const root = fixture({ sources: { 'hero/Hero.ts': READY_SOURCE }, java: [heroFile] });
    const run = await status(root);
    expect(run.code).toBe(1);
    expect(run.text).toContain(
      `  算不了互查：${REPO} 的成员表算不出来：读不到钉住提交 ${COMMIT} 里的文件内容：坏了的仓库。先按 README「目录」一节核对 pd.ignore/ 下的仓库和索引`,
    );
    expect(run.lines.at(-1)).toBe(FAILING);
  });

  it('清单和成员表对不上：提示先跑 generate，这个文件的条目不判断有没有被指到', async () => {
    const shifted = HERO_NODES.map((entry) =>
      entry.name === 'ready' && entry.startLine === 10 ? { ...entry, endLine: 12 } : entry,
    );
    upstream({ [indexed(HERO)]: shifted }, { [HERO]: HERO_TEXT });
    const root = fixture({ sources: { 'hero/Hero.ts': READY_SOURCE }, java: [heroFile] });
    const run = await status(root);
    expect(run.code).toBe(1);
    const error = `清单和索引对不上：${REPO} 的 ${HERO} 第 4 个条目（\`ready\` L10–11）行号段不同：清单里是 L10–11，索引里是 L10–12。先跑 pnpm run porting generate。`;
    expect(run.text).toContain(`  ${error}`);
    // 对不上的文件一个条目也不列：互查那一段只有标题和最后一句。
    expect(run.lines.slice(-2)).toEqual([`${TITLE}：0 个`, FAILING]);
    expect(run.text).not.toContain('  已移植');
    expect(run.md).toContain(`## ${TITLE}\n\n${FAILING}\n`);
    expect(run.coverage?.errors).toEqual([error]);
  });
});
