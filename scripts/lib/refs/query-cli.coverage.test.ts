// coverage 文字输出和 JSON 输出的端到端用例：仓库、文档在临时目录里现写，索引与钉住提交的文件树、内容用手写的替身，
// 不依赖工作区里的 pd.ignore/。每条输出整行核对，改了一个数、一个标点都会被发现。
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { blobsFromWorkspace, handIndex, treeOfWorkspace, write } from './coverage-fixture.ts';
import { type IndexNode, openIndex } from './index-reader.ts';
import { contentHash, gitBlobs, gitTree } from './lock.ts';
import { runQuery } from './query-cli.ts';

vi.mock('./index-reader.ts', () => ({ openIndex: vi.fn() }));
vi.mock('./lock.ts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./lock.ts')>();
  return { ...actual, gitBlobs: vi.fn(), gitTree: vi.fn() };
});

const COMMIT = '0123456789abcdef0123456789abcdef01234567';
let root: string;
let out: string[];
let err: string[];

beforeEach(() => {
  vi.clearAllMocks();
  root = mkdtempSync(join(tmpdir(), 'refs-coverage-text-'));
  out = [];
  err = [];
  vi.spyOn(console, 'log').mockImplementation((...args: unknown[]) => {
    out.push(args.join(' '));
  });
  vi.spyOn(console, 'error').mockImplementation((...args: unknown[]) => {
    err.push(args.join(' '));
  });
  // 用例不另设时：钉住提交的文件树就是工作区，内容也从工作区读（测试目录不是 git 仓库）。
  vi.mocked(gitTree).mockImplementation((repoPath) => treeOfWorkspace(repoPath));
  vi.mocked(gitBlobs).mockImplementation(blobsFromWorkspace);
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
  vi.mocked(openIndex).mockReset();
  vi.restoreAllMocks();
});

/** 写 upstream.lock.json：entries 是仓库键到提交的对象。 */
function writeLock(entries: Record<string, string>): void {
  const lock = Object.fromEntries(
    Object.entries(entries).map(([repo, commit]) => [repo, { commit }]),
  );
  write(root, 'upstream.lock.json', `${JSON.stringify(lock, null, 2)}\n`);
}

const X_JAVA = 'class X {\n  int f;\n  void m() {}\n}\n';

/** 一个 X.java 的节点：file、class X（第 1–4 行，左花括号在第 1 行）、字段 f（第 2 行）、方法 m（第 3 行）。 */
function xNodes(name: string): IndexNode[] {
  return [
    {
      kind: 'file',
      name: `${name}.java`,
      qualifiedName: name,
      startLine: 1,
      endLine: 4,
      signature: '',
    },
    { kind: 'class', name: 'X', qualifiedName: 'X', startLine: 1, endLine: 4, signature: '' },
    {
      kind: 'field',
      name: 'f',
      qualifiedName: 'X::f',
      startLine: 2,
      endLine: 2,
      signature: 'int f',
    },
    {
      kind: 'method',
      name: 'm',
      qualifiedName: 'X::m',
      startLine: 3,
      endLine: 3,
      signature: 'void m()',
    },
  ];
}

// D.java：接口 I 在第 1–2 行；枚举 E 在第 3–5 行，两个枚举常量都在第 4 行；类 C 带注解（注解第 6 行、左花括号第 7 行），
// 里面依次是常量 K（8）、字段 f（9）、构造器（10–11）、方法 run（12–13）、方法 one（14）。
const D_JAVA = [
  'public interface I {',
  '}',
  'public enum E {',
  '    A, B',
  '}',
  '@Deprecated',
  'class C {',
  '    static final int K = 1;',
  '    int f;',
  '    C() {',
  '    }',
  '    void run() {',
  '    }',
  '    void one() {}',
  '}',
  '',
].join('\n');

const D_NODES: IndexNode[] = [
  { kind: 'file', name: 'D.java', qualifiedName: 'D', startLine: 1, endLine: 15, signature: '' },
  {
    kind: 'interface',
    name: 'I',
    qualifiedName: 'espd::I',
    startLine: 1,
    endLine: 2,
    signature: 'public interface I',
  },
  {
    kind: 'enum',
    name: 'E',
    qualifiedName: 'espd::E',
    startLine: 3,
    endLine: 5,
    signature: 'public enum E',
  },
  {
    kind: 'enum_member',
    name: 'A',
    qualifiedName: 'espd::E::A',
    startLine: 4,
    endLine: 4,
    signature: 'A',
  },
  {
    kind: 'enum_member',
    name: 'B',
    qualifiedName: 'espd::E::B',
    startLine: 4,
    endLine: 4,
    signature: 'B',
  },
  {
    kind: 'class',
    name: 'C',
    qualifiedName: 'espd::C',
    startLine: 6,
    endLine: 15,
    signature: 'class C',
  },
  {
    kind: 'constant',
    name: 'K',
    qualifiedName: 'espd::C::K',
    startLine: 8,
    endLine: 8,
    signature: 'int K',
  },
  {
    kind: 'field',
    name: 'f',
    qualifiedName: 'espd::C::f',
    startLine: 9,
    endLine: 9,
    signature: 'int f',
  },
  {
    kind: 'method',
    name: 'C',
    qualifiedName: 'espd::C::C',
    startLine: 10,
    endLine: 11,
    signature: '()',
  },
  {
    kind: 'method',
    name: 'run',
    qualifiedName: 'espd::C::run',
    startLine: 12,
    endLine: 13,
    signature: 'void run()',
  },
  {
    kind: 'method',
    name: 'one',
    qualifiedName: 'espd::C::one',
    startLine: 14,
    endLine: 14,
    signature: 'void one()',
  },
];

/** espd 里四个文件：A.java 按名字指到 f 和 m；B.java、D.java 只有文件链接；C.java 没有链接。成员一共 19 个，指到 2 个。 */
function writeEspd(): void {
  writeLock({ espd: COMMIT });
  write(root, 'pd.ignore/espd/src/p/A.java', X_JAVA);
  write(root, 'pd.ignore/espd/src/p/B.java', X_JAVA);
  write(root, 'pd.ignore/espd/src/q/C.java', X_JAVA);
  write(root, 'pd.ignore/espd/src/p/D.java', D_JAVA);
  write(
    root,
    'docs/research/espd/plan.md',
    '[A](/pd.ignore/espd/src/p/A.java#f,m) [B](/pd.ignore/espd/src/p/B.java) [D](/pd.ignore/espd/src/p/D.java)\n',
  );
  espdIndex(['src/p/A.java', 'src/p/B.java', 'src/p/D.java', 'src/q/C.java']);
}

/**
 * espd 的索引替身：每个文件都在索引里，节点是 X.java 那一套，D.java 是 D_NODES。
 * 文件记录里的内容哈希按 hashes 给；没有给的记 null。
 */
function espdIndex(
  indexed: readonly string[],
  hashes: ReadonlyMap<string, string | null> = new Map(),
): void {
  vi.mocked(openIndex).mockImplementation(async (indexRoot) => {
    if (basename(indexRoot) !== 'espd') throw new Error('没有索引');
    return handIndex(
      indexed,
      indexed.map((file): readonly [string, readonly IndexNode[]] => [
        file,
        file === 'src/p/D.java' ? D_NODES : xNodes(file.slice(file.lastIndexOf('/') + 1, -5)),
      ]),
      hashes,
    );
  });
}

const ESPD = join('pd.ignore', 'espd');
const D_LINE =
  'pd.ignore/espd/src/p/D.java  没指到 10 个成员：接口 I L1、枚举 E L3、枚举常量 A L4、枚举常量 B L4、类 C L6–7、常量 K L8、字段 f L9、构造器 C L10–11、方法 run L12–13、方法 one L14';
// 读不到文件内容时类型没有类声明的行段：类 C 只写起始行，别的成员不变。
const D_LINE_UNREADABLE = D_LINE.replace('类 C L6–7', '类 C L6');
const FINAL_HINT = '只统计 docs/research/<变体>/ 下指向对应仓库的引用；移植前要先补调研文档。';

describe('coverage 按变体、仓库和范围统计', () => {
  it.each(['--variant espd', 'espd'])(
    '%s 和 --scope 在读索引、源码和排除项之前生效',
    async (selector) => {
      writeEspd();
      writeLock({ espd: COMMIT, 'original/PD-classes': COMMIT, 'original/pixel-dungeon': COMMIT });
      write(root, 'pd.ignore/original/PD-classes/src/p/A.java', X_JAVA);
      write(root, 'docs/porting/exclude.json', '[');
      write(
        root,
        'docs/porting/espd/exclude.json',
        JSON.stringify([{ repo: 'espd', file: 'src/q/C.java', reason: '测试' }]),
      );
      const index = handIndex(['src/p/A.java'], [['src/p/A.java', xNodes('A')]]);
      const nodes = vi.spyOn(index, 'nodesInFiles');
      const records = vi.spyOn(index, 'files');
      const record = vi.spyOn(index, 'file');
      vi.mocked(openIndex).mockResolvedValue(index);
      expect(
        await runQuery(root, 'coverage', [...selector.split(' '), '--json', '--scope', 'p/A.java']),
      ).toBe(0);
      expect(err).toEqual([]);
      expect(out).toHaveLength(1);
      expect(JSON.parse(out[0] ?? '')).toMatchObject({
        missing: [],
        repos: [
          { repoKey: 'espd', total: 1, covered: 1, members: { total: 3, pointed: 2, excluded: 0 } },
        ],
      });
      expect(gitTree).toHaveBeenCalledExactlyOnceWith(join(root, ESPD), COMMIT);
      expect(openIndex).toHaveBeenCalledExactlyOnceWith(join(root, ESPD));
      expect(nodes).toHaveBeenCalledExactlyOnceWith(['src/p/A.java']);
      expect(records).not.toHaveBeenCalled();
      expect(record).toHaveBeenCalledExactlyOnceWith('src/p/A.java');
      expect(gitBlobs).toHaveBeenCalledExactlyOnceWith(join(root, ESPD), COMMIT, ['src/p/A.java']);
    },
  );

  it('原版两仓共用索引，只查入选路径；无节点时区分缺文件和没解析出节点', async () => {
    writeLock({ 'original/PD-classes': COMMIT, 'original/pixel-dungeon': COMMIT });
    for (const key of ['PD-classes', 'pixel-dungeon'])
      for (const file of ['src/p/A.java', 'src/p/B.java', 'src/q/C.java'])
        write(root, `pd.ignore/original/${key}/${file}`, X_JAVA);
    const index = handIndex(
      ['PD-classes/src/p/A.java', 'PD-classes/src/p/B.java', 'pixel-dungeon/src/p/A.java'],
      [
        ['PD-classes/src/p/A.java', xNodes('A')],
        ['pixel-dungeon/src/p/A.java', xNodes('A')],
      ],
    );
    const records = vi.spyOn(index, 'files');
    const record = vi.spyOn(index, 'file');
    const nodes = vi.spyOn(index, 'nodesInFiles');
    vi.mocked(openIndex).mockResolvedValue(index);
    expect(
      await runQuery(root, 'coverage', ['--variant', 'original', '--scope', 'src/p', '--json']),
    ).toBe(0);
    expect(openIndex).toHaveBeenCalledTimes(1);
    expect(records).not.toHaveBeenCalled();
    expect(nodes.mock.calls).toEqual([
      [['PD-classes/src/p/A.java', 'PD-classes/src/p/B.java']],
      [['pixel-dungeon/src/p/A.java', 'pixel-dungeon/src/p/B.java']],
    ]);
    expect(record.mock.calls).toEqual([
      ['PD-classes/src/p/B.java'],
      ['pixel-dungeon/src/p/B.java'],
    ]);
    expect(out[0]).toContain('在索引里一个节点都没有，如 src/p/B.java');
    expect(out[0]).toContain('不在索引里');
    expect(gitBlobs).not.toHaveBeenCalled();
  });

  it('--variant original 选两仓；--all 和默认汇总一致，包含参考仓库', async () => {
    writeLock({
      'original/PD-classes': COMMIT,
      'original/pixel-dungeon': COMMIT,
      'pixel-dungeon-gdx': COMMIT,
    });
    for (const key of ['original/PD-classes', 'original/pixel-dungeon', 'pixel-dungeon-gdx'])
      write(root, `pd.ignore/${key}/src/X.java`, X_JAVA);
    write(
      root,
      'docs/porting/exclude.json',
      JSON.stringify([{ repo: 'original/PD-classes', file: 'src/X.java', reason: '测试' }]),
    );
    vi.mocked(openIndex).mockRejectedValue(new Error('没有索引'));
    expect(await runQuery(root, 'coverage', ['--variant', 'original', '--json'])).toBe(0);
    expect(JSON.parse(out[0] ?? '')).toMatchObject({
      missing: [],
      repos: [
        { repoKey: 'original/PD-classes', excludedFiles: ['src/X.java'] },
        { repoKey: 'original/pixel-dungeon', excludedFiles: [] },
      ],
    });
    expect(openIndex).toHaveBeenCalledExactlyOnceWith(join(root, 'pd.ignore/original'));
    expect(await runQuery(root, 'coverage', ['--all', '--json'])).toBe(0);
    expect(await runQuery(root, 'coverage', ['--json'])).toBe(0);
    expect(out[1]).toEqual(out[2]);
    expect(out[1]).toContain('pixel-dungeon-gdx');
  });

  it('完整的 pd.ignore 路径不读其他仓库的文件树，和变体取交集', async () => {
    writeEspd();
    writeLock({ espd: COMMIT, 'original/PD-classes': COMMIT });
    write(root, 'pd.ignore/original/PD-classes/src/p/A.java', X_JAVA);
    const args = ['--scope', '/pd.ignore/espd/src/p/A.java', '--json'];
    expect(await runQuery(root, 'coverage', args)).toBe(0);
    expect(await runQuery(root, 'coverage', ['--variant', 'original', ...args])).toBe(1);
    expect(gitTree).toHaveBeenCalledExactlyOnceWith(join(root, ESPD), COMMIT);
    expect(JSON.parse(out[0] ?? '')).toMatchObject({
      missing: [],
      repos: [{ repoKey: 'espd', total: 1 }],
    });
    expect(JSON.parse(out[1] ?? '')).toEqual({ missing: [], repos: [] });
  });

  it('按包段汇总匹配的文件，列出其中的缺口', async () => {
    writeEspd();
    expect(await runQuery(root, 'coverage', ['--all', '--scope=src.q'])).toBe(0);
    expect(out[0]).toBe('espd  文件 0/1  成员 0/3');
    expect(out[1]).toBe('pd.ignore/espd/src/q/C.java');
  });

  it('范围没有文件时说明原因，退出 1，不开索引；JSON 仍能解析', async () => {
    writeEspd();
    expect(await runQuery(root, 'coverage', ['--scope', 'absent', '--json'])).toBe(1);
    expect(err.join('')).toContain('--scope absent');
    expect(JSON.parse(out[0] ?? '')).toEqual({ repos: [], missing: [] });
    expect(openIndex).not.toHaveBeenCalled();
    expect(gitBlobs).not.toHaveBeenCalled();
  });

  it.each([
    'espd --variant espd',
    'espd --all',
    '--variant other',
    '--variant espd --all',
    '--scope --json',
    '--scope=..',
    '--json --json',
    '--bad',
  ])('参数错误 %s：退出 2，不读清单', async (args) => {
    expect(await runQuery(root, 'coverage', args.split(' '))).toBe(2);
    expect(err).toHaveLength(1);
    expect(out).toEqual([]);
    expect(gitTree).not.toHaveBeenCalled();
  });
});

describe('coverage 的文字输出：给仓库名', () => {
  it('汇总行、没被引用的文件、还有成员没被指到的文件和每个成员、末句', async () => {
    writeEspd();
    expect(await runQuery(root, 'coverage', ['espd'])).toBe(0);
    expect(err).toEqual([]);
    expect(out).toEqual([
      'espd  文件 3/4  成员 2/19',
      'pd.ignore/espd/src/q/C.java',
      'pd.ignore/espd/src/p/A.java  没指到 1 个成员：类 X L1',
      'pd.ignore/espd/src/p/B.java  没指到 3 个成员：类 X L1、字段 f L2、方法 m L3',
      D_LINE,
      '还有 1 个文件没被调研文档引用；被引用的 3 个文件里还有 14 个成员没被指到（只统计 docs/research/<变体>/ 下指向对应仓库的引用）。',
    ]);
  });

  it('成员全被指到、文件全被引用时：没有没指到的行，末句里是 0 个', async () => {
    writeEspd();
    write(
      root,
      'docs/research/espd/plan.md',
      '[A](/pd.ignore/espd/src/p/A.java#X,f,m) [B](/pd.ignore/espd/src/p/B.java#X,f,m) [C](/pd.ignore/espd/src/q/C.java#X,f,m) [D](/pd.ignore/espd/src/p/D.java#I,E,A,B,C,K,f,run,one)\n',
    );
    expect(await runQuery(root, 'coverage', ['espd'])).toBe(0);
    // 构造器 C 的名字和类 C 相同，#C 把两个都指到了。
    expect(out).toEqual([
      'espd  文件 4/4  成员 19/19',
      '还有 0 个文件没被调研文档引用；被引用的 4 个文件里还有 0 个成员没被指到（只统计 docs/research/<变体>/ 下指向对应仓库的引用）。',
    ]);
  });

  it('索引打不开：汇总行写「成员 算不出来（原因）」，没指到的行不列，末句换成重建索引的做法', async () => {
    writeEspd();
    vi.mocked(openIndex).mockRejectedValue(new Error('坏了'));
    expect(await runQuery(root, 'coverage', ['espd'])).toBe(0);
    expect(err).toEqual([]);
    expect(out).toEqual([
      `espd  文件 3/4  成员 算不出来（espd：${join(root, ESPD)} 的索引打不开：坏了）`,
      'pd.ignore/espd/src/q/C.java',
      '还有 1 个文件没被调研文档引用；成员数算不出来，按 README.md「目录」一节重建索引后再跑：cd pd.ignore/espd && pnpm exec codegraph init --yes --local-only（只统计 docs/research/<变体>/ 下指向对应仓库的引用）。',
    ]);
  });

  it('索引不是按钉住的提交建的（有文件不在索引里）：末句里的做法是同步索引；能算的文件照常列', async () => {
    writeEspd();
    espdIndex(['src/p/A.java', 'src/p/B.java', 'src/p/D.java']);
    expect(await runQuery(root, 'coverage', ['espd'])).toBe(0);
    expect(out).toEqual([
      `espd  文件 3/4  成员 算不出来（espd：1 个 Java 文件不在索引里（${join(root, ESPD)}），如 src/q/C.java）`,
      'pd.ignore/espd/src/q/C.java',
      'pd.ignore/espd/src/p/A.java  没指到 1 个成员：类 X L1',
      'pd.ignore/espd/src/p/B.java  没指到 3 个成员：类 X L1、字段 f L2、方法 m L3',
      D_LINE,
      '还有 1 个文件没被调研文档引用；成员数算不出来，索引不是按钉住的提交建的，先同步索引：pd.ignore/espd && pnpm exec codegraph sync（只统计 docs/research/<变体>/ 下指向对应仓库的引用）。',
    ]);
  });

  it('索引不是按钉住的提交建的（记的内容哈希与钉住提交里的内容对不上）：汇总行写明提交和文件，末句里的做法是同步索引；成员表照常列', async () => {
    writeEspd();
    // 索引里只有 src/p/B.java 记了哈希，而且不是钉住提交里那个内容的哈希。
    espdIndex(
      ['src/p/A.java', 'src/p/B.java', 'src/p/D.java', 'src/q/C.java'],
      new Map([
        ['src/p/B.java', contentHash('class X {\n  int f;\n  void m() {}\n}\n// 别的版本\n')],
      ]),
    );
    expect(await runQuery(root, 'coverage', ['espd'])).toBe(0);
    expect(err).toEqual([]);
    expect(out).toEqual([
      `espd  文件 3/4  成员 算不出来（espd：索引里记的文件内容与钉住提交 ${COMMIT} 里的不一致：1 个文件，如 src/p/B.java）`,
      'pd.ignore/espd/src/q/C.java',
      'pd.ignore/espd/src/p/A.java  没指到 1 个成员：类 X L1',
      'pd.ignore/espd/src/p/B.java  没指到 3 个成员：类 X L1、字段 f L2、方法 m L3',
      D_LINE,
      '还有 1 个文件没被调研文档引用；成员数算不出来，索引不是按钉住的提交建的，先同步索引：pd.ignore/espd && pnpm exec codegraph sync（只统计 docs/research/<变体>/ 下指向对应仓库的引用）。',
    ]);
  });

  it('索引打不开，错误信息以句号结尾：原因里去掉句号，句子末尾只有一个「。」', async () => {
    writeEspd();
    vi.mocked(openIndex).mockRejectedValue(new Error('database is locked.'));
    expect(await runQuery(root, 'coverage', [])).toBe(0);
    expect(out).toEqual([
      `espd  文件 3/4  成员 算不出来（espd：${join(root, ESPD)} 的索引打不开：database is locked）`,
      '  src/q  1',
      '缺失仓库：无',
      'espd：成员数算不出来，按 README.md「目录」一节重建索引后再跑：cd pd.ignore/espd && pnpm exec codegraph init --yes --local-only。',
      FINAL_HINT,
    ]);
  });

  it('upstream.lock.json 里没有这个仓库的提交：文件一级照常算，末句里的做法是先记下提交', async () => {
    writeEspd();
    writeLock({ other: COMMIT });
    expect(await runQuery(root, 'coverage', ['espd'])).toBe(0);
    expect(out).toEqual([
      'espd  文件 3/4  成员 算不出来（upstream.lock.json 里没有 espd 的提交，成员数算不出来）',
      'pd.ignore/espd/src/q/C.java',
      '还有 1 个文件没被调研文档引用；成员数算不出来，先在 upstream.lock.json 里记下这个仓库钉住的提交（只统计 docs/research/<变体>/ 下指向对应仓库的引用）。',
    ]);
  });

  it('读不到钉住提交的文件树：清单按工作区列，末句里的做法是检出到钉住的提交', async () => {
    writeEspd();
    vi.mocked(gitTree).mockReturnValue(null);
    expect(await runQuery(root, 'coverage', ['espd'])).toBe(0);
    expect(out).toEqual([
      `espd  文件 3/4  成员 算不出来（读不到 espd 钉住提交 ${COMMIT} 的文件树，文件清单按工作区列）`,
      'pd.ignore/espd/src/q/C.java',
      `还有 1 个文件没被调研文档引用；成员数算不出来，到 pd.ignore/ 下把这个仓库检出到钉住的提交（只统计 docs/research/<变体>/ 下指向对应仓库的引用）。`,
    ]);
  });

  it('读不到钉住提交里的文件内容：原因写明提交和错误，末句里的做法是检出到钉住的提交', async () => {
    writeEspd();
    vi.mocked(gitBlobs).mockImplementation(() => {
      throw new Error('不是一个 git 仓库');
    });
    expect(await runQuery(root, 'coverage', ['espd'])).toBe(0);
    expect(out).toEqual([
      `espd  文件 3/4  成员 算不出来（读不到钉住提交 ${COMMIT} 里的文件内容：不是一个 git 仓库）`,
      'pd.ignore/espd/src/q/C.java',
      'pd.ignore/espd/src/p/A.java  没指到 1 个成员：类 X L1',
      'pd.ignore/espd/src/p/B.java  没指到 3 个成员：类 X L1、字段 f L2、方法 m L3',
      D_LINE_UNREADABLE,
      `还有 1 个文件没被调研文档引用；成员数算不出来，到 pd.ignore/ 下把这个仓库检出到钉住的提交（只统计 docs/research/<变体>/ 下指向对应仓库的引用）。`,
    ]);
  });

  it('文件在文件树里却读不到内容：原因里列出文件，成员照索引列，类型只写一个行号', async () => {
    writeEspd();
    vi.mocked(gitBlobs).mockImplementation((repoPath, commit, wanted) => {
      const got = blobsFromWorkspace(repoPath, commit, wanted);
      got.set('src/p/B.java', null);
      return got;
    });
    expect(await runQuery(root, 'coverage', ['espd'])).toBe(0);
    expect(out[0]).toBe(
      `espd  文件 3/4  成员 算不出来（钉住提交 ${COMMIT} 里读不到 1 个文件的内容（不是 UTF-8 编码）：src/p/B.java）`,
    );
    expect(out[3]).toBe(
      'pd.ignore/espd/src/p/B.java  没指到 3 个成员：类 X L1、字段 f L2、方法 m L3',
    );
    expect(out.at(-1)).toBe(
      `还有 1 个文件没被调研文档引用；成员数算不出来，重新检出解决不了：这些文件不是 UTF-8 编码。不移植它们就整份写进 exclude.json 并写明理由；要移植就先让上游把编码改成 UTF-8，再更新 upstream.lock.json（只统计 docs/research/<变体>/ 下指向对应仓库的引用）。`,
    );
  });

  it('多给了参数是用法不对：退出码 2，stderr 写明只接受一个参数；加 --json 也一样', async () => {
    writeEspd();
    expect(await runQuery(root, 'coverage', ['espd', 'extra'])).toBe(2);
    expect(await runQuery(root, 'coverage', ['espd', 'extra', '--json'])).toBe(2);
    expect(out).toEqual([]);
    expect(err).toEqual(['coverage 只接受一个参数。', 'coverage 只接受一个参数。']);
  });

  it('仓库的目录不存在：stderr 说该去准备它，退出码 1', async () => {
    writeEspd();
    writeLock({ espd: COMMIT, gone: COMMIT });
    expect(await runQuery(root, 'coverage', ['gone'])).toBe(1);
    expect(out).toEqual([]);
    expect(err).toEqual(['gone 的目录不存在。按 README「目录」一节准备它。']);
  });

  it('仓库的目录存在但没有可算的 Java 文件：stderr 说明，退出码 1', async () => {
    writeEspd();
    writeLock({ espd: COMMIT, empty: COMMIT });
    write(root, 'pd.ignore/empty/README.md', '# 没有源码的仓库\n');
    expect(await runQuery(root, 'coverage', ['empty'])).toBe(1);
    expect(err).toEqual(['empty 的目录存在，但没有 Java 文件可算。']);
  });

  it('没有这个仓库：stderr 列出清单里有的仓库，退出码 1', async () => {
    writeEspd();
    writeLock({ espd: COMMIT, gone: COMMIT, empty: COMMIT });
    write(root, 'pd.ignore/empty/README.md', '# 没有源码的仓库\n');
    expect(await runQuery(root, 'coverage', ['nope'])).toBe(1);
    expect(out).toEqual([]);
    expect(err).toEqual(['没有这个仓库：nope。清单里有：espd、gone、empty']);
  });
});

describe('coverage 只读对应变体的排除项', () => {
  const writeExclude = (entries: unknown): void => {
    write(root, 'docs/porting/espd/exclude.json', JSON.stringify(entries));
  };
  const entry = (file: string, name?: string): object => ({
    repo: 'espd',
    file,
    name,
    reason: '测试',
  });

  it('排除的成员单独计数、不算没指到；整份排除的文件不算没被引用；已经指到的不再记成排除', async () => {
    writeEspd();
    writeExclude([
      entry('src/q/C.java'),
      entry('src/p/A.java', 'X'),
      entry('src/p/A.java', 'f'),
      entry('src/p/B.java', 'm'),
    ]);
    expect(await runQuery(root, 'coverage', ['espd'])).toBe(0);
    expect(err).toEqual([]);
    expect(out).toEqual([
      'espd  文件 3/4（另有 1 个整份排除）  成员 2/19（另排除 5）',
      'pd.ignore/espd/src/p/B.java  没指到 2 个成员：类 X L1、字段 f L2',
      D_LINE,
      '还有 0 个文件没被调研文档引用；被引用的 3 个文件里还有 12 个成员没被指到（只统计 docs/research/<变体>/ 下指向对应仓库的引用）。',
    ]);
  });

  it('没被引用的文件只排除了一部分成员时，仍列在没被引用的文件里', async () => {
    writeEspd();
    writeExclude([entry('src/q/C.java', 'm')]);
    expect(await runQuery(root, 'coverage', ['espd'])).toBe(0);
    expect(out[0]).toBe('espd  文件 3/4  成员 2/19（另排除 1）');
    expect(out[1]).toBe('pd.ignore/espd/src/q/C.java');
  });

  it('排除清单不是合法的 JSON：stderr 提醒，当作没有排除项', async () => {
    writeEspd();
    write(root, 'docs/porting/espd/exclude.json', '[');
    expect(await runQuery(root, 'coverage', ['espd'])).toBe(0);
    expect(err).toHaveLength(1);
    expect(out[0]).toBe('espd  文件 3/4  成员 2/19');
  });
});

describe('coverage 的文字输出：不给仓库名', () => {
  it('每个仓库一行汇总，下面列没被引用的文件最多的 10 个包，再多只报个数；然后是缺失仓库和提示行', async () => {
    writeLock({ espd: COMMIT, empty: COMMIT });
    write(root, 'pd.ignore/empty/README.md', '# 没有源码的仓库\n');
    // src/p01 有两个文件，排最前；其余 10 个包各一个文件。一共 11 个包，只列到第十个。
    const singles = Array.from(
      { length: 10 },
      (_, i) => `src/p${String(i + 2).padStart(2, '0')}/F.java`,
    );
    const files = ['src/p01/F.java', 'src/p01/G.java', ...singles];
    for (const file of files) write(root, `pd.ignore/espd/${file}`, X_JAVA);
    espdIndex(files);
    expect(await runQuery(root, 'coverage', [])).toBe(0);
    expect(err).toEqual([]);
    expect(out).toEqual([
      'espd  文件 0/12  成员 0/36',
      '  src/p01  2',
      ...Array.from({ length: 9 }, (_, i) => `  src/p${String(i + 2).padStart(2, '0')}  1`),
      '  ……另有 1 个包没列出',
      '缺失仓库：empty（没有可算的 Java 文件）',
      FINAL_HINT,
    ]);
  });

  it('成员数算不出来的仓库每个一行「<仓库>：成员数算不出来，<该怎么做>。」，各按各的原因', async () => {
    writeEspd();
    writeLock({ espd: COMMIT, other: COMMIT, fourth: COMMIT });
    for (const repo of ['other', 'third', 'fourth'])
      write(root, `pd.ignore/${repo}/src/A.java`, X_JAVA);
    // espd 的索引打不开；other 的文件不在索引里；third 在 upstream.lock.json 里没有提交；fourth 读不到文件树。
    vi.mocked(openIndex).mockImplementation(async (indexRoot) => {
      if (basename(indexRoot) === 'espd') throw new Error('坏了');
      return handIndex([], []);
    });
    vi.mocked(gitTree).mockImplementation((repoPath) =>
      basename(repoPath) === 'fourth' ? null : treeOfWorkspace(repoPath),
    );
    expect(await runQuery(root, 'coverage', [])).toBe(0);
    expect(out).toEqual([
      `espd  文件 3/4  成员 算不出来（espd：${join(root, ESPD)} 的索引打不开：坏了）`,
      '  src/q  1',
      `fourth  文件 0/1  成员 算不出来（读不到 fourth 钉住提交 ${COMMIT} 的文件树，文件清单按工作区列）`,
      '  src  1',
      `other  文件 0/1  成员 算不出来（other：1 个 Java 文件不在索引里（${join(root, 'pd.ignore/other')}），如 src/A.java）`,
      '  src  1',
      'third  文件 0/1  成员 算不出来（upstream.lock.json 里没有 third 的提交，成员数算不出来）',
      '  src  1',
      '缺失仓库：无',
      'espd：成员数算不出来，按 README.md「目录」一节重建索引后再跑：cd pd.ignore/espd && pnpm exec codegraph init --yes --local-only。',
      'fourth：成员数算不出来，到 pd.ignore/ 下把这个仓库检出到钉住的提交。',
      'other：成员数算不出来，索引不是按钉住的提交建的，先同步索引：pd.ignore/other && pnpm exec codegraph sync。',
      'third：成员数算不出来，先在 upstream.lock.json 里记下这个仓库钉住的提交。',
      FINAL_HINT,
    ]);
  });

  it('没有算不出来的仓库时没有提示行；缺失仓库里目录不存在的排在前、没有 Java 文件的排在后', async () => {
    writeEspd();
    writeLock({ espd: COMMIT, gone: COMMIT, empty: COMMIT });
    write(root, 'pd.ignore/empty/README.md', '# 没有源码的仓库\n');
    expect(await runQuery(root, 'coverage', [])).toBe(0);
    expect(out).toEqual([
      'espd  文件 3/4  成员 2/19',
      '  src/q  1',
      '缺失仓库：gone（目录不存在）、empty（没有可算的 Java 文件）',
      FINAL_HINT,
    ]);
  });

  it('只有目录不存在的仓库时，「缺失仓库」也照这个格式写', async () => {
    writeEspd();
    writeLock({ espd: COMMIT, gone: COMMIT });
    expect(await runQuery(root, 'coverage', [])).toBe(0);
    expect(out).toEqual([
      'espd  文件 3/4  成员 2/19',
      '  src/q  1',
      '缺失仓库：gone（目录不存在）',
      FINAL_HINT,
    ]);
  });

  it('pd.ignore/ 不存在：先打一行说该去准备上游仓库，退出码仍是 0', async () => {
    writeLock({ alpha: COMMIT, empty: COMMIT });
    expect(await runQuery(root, 'coverage', [])).toBe(0);
    expect(err).toEqual([]);
    expect(out).toEqual([
      '没找到 pd.ignore/ 目录，按 README「目录」一节准备上游仓库。',
      '缺失仓库：alpha（目录不存在）、empty（目录不存在）',
      FINAL_HINT,
    ]);
    // 给了一个目录不存在的仓库名时还是退出码 1。
    out = [];
    expect(await runQuery(root, 'coverage', ['alpha'])).toBe(1);
    expect(out).toEqual([]);
    expect(err).toEqual(['alpha 的目录不存在。按 README「目录」一节准备它。']);
  });
});
/** 没指到的成员在 JSON 输出里的一行，每个键都在这里。 */
interface MissingJson {
  readonly id: string;
  readonly kind: string;
  readonly name: string;
  readonly startLine: number;
  readonly endLine: number;
  readonly declEndLine: number | null;
  readonly constructor: boolean;
}

/** 一个 X.java 里没被指到的成员在 JSON 里的三行：类声明、字段、方法。file 是文件相对仓库根的路径。 */
function missingOfX(file: string): readonly MissingJson[] {
  const prefix = `espd:${file}#`;
  return [
    {
      id: `${prefix}X`,
      kind: 'class',
      name: 'X',
      startLine: 1,
      endLine: 4,
      declEndLine: 1,
      constructor: false,
    },
    {
      id: `${prefix}f@2`,
      kind: 'field',
      name: 'f',
      startLine: 2,
      endLine: 2,
      declEndLine: null,
      constructor: false,
    },
    {
      id: `${prefix}m@3`,
      kind: 'method',
      name: 'm',
      startLine: 3,
      endLine: 3,
      declEndLine: null,
      constructor: false,
    },
  ];
}

/**
 * D.java 没被指到的成员，和读得到内容时列的一样：接口 I、枚举 E 和它的两个枚举常量、
 * 类 C（从注解行 6 开始，左花括号在第 7 行）和它的常量、字段、构造器、方法。
 */
const D_MISSING: readonly unknown[] = [
  {
    id: 'espd:src/p/D.java#I',
    kind: 'interface',
    name: 'I',
    startLine: 1,
    endLine: 2,
    declEndLine: 1,
    constructor: false,
  },
  {
    id: 'espd:src/p/D.java#E',
    kind: 'enum',
    name: 'E',
    startLine: 3,
    endLine: 5,
    declEndLine: 3,
    constructor: false,
  },
  {
    id: 'espd:src/p/D.java#A@4',
    kind: 'enumMember',
    name: 'A',
    startLine: 4,
    endLine: 4,
    declEndLine: null,
    constructor: false,
  },
  {
    id: 'espd:src/p/D.java#B@4',
    kind: 'enumMember',
    name: 'B',
    startLine: 4,
    endLine: 4,
    declEndLine: null,
    constructor: false,
  },
  // 类 C 从注解行（6）开始，左花括号在第 7 行。
  {
    id: 'espd:src/p/D.java#C',
    kind: 'class',
    name: 'C',
    startLine: 6,
    endLine: 15,
    declEndLine: 7,
    constructor: false,
  },
  {
    id: 'espd:src/p/D.java#K@8',
    kind: 'constant',
    name: 'K',
    startLine: 8,
    endLine: 8,
    declEndLine: null,
    constructor: false,
  },
  {
    id: 'espd:src/p/D.java#f@9',
    kind: 'field',
    name: 'f',
    startLine: 9,
    endLine: 9,
    declEndLine: null,
    constructor: false,
  },
  {
    id: 'espd:src/p/D.java#C@10',
    kind: 'method',
    name: 'C',
    startLine: 10,
    endLine: 11,
    declEndLine: null,
    constructor: true,
  },
  {
    id: 'espd:src/p/D.java#run@12',
    kind: 'method',
    name: 'run',
    startLine: 12,
    endLine: 13,
    declEndLine: null,
    constructor: false,
  },
  {
    id: 'espd:src/p/D.java#one@14',
    kind: 'method',
    name: 'one',
    startLine: 14,
    endLine: 14,
    declEndLine: null,
    constructor: false,
  },
];

describe('coverage 的 JSON 输出', () => {
  it('--json 也只输出指定仓库；没指到的成员带 declEndLine，算得出来时 remedy 是 null', async () => {
    writeEspd();
    writeLock({ espd: COMMIT, gone: COMMIT });
    expect(await runQuery(root, 'coverage', ['espd', '--json'])).toBe(0);
    expect(err).toEqual([]);
    expect(out).toHaveLength(1);
    const parsed: unknown = JSON.parse(out[0] ?? '');
    // 整个输出逐个键核对：类型的 declEndLine 是左花括号那一行，别的成员是 null。
    expect(parsed).toEqual({
      missing: [],
      repos: [
        {
          repoKey: 'espd',
          total: 4,
          covered: 3,
          excludedFiles: [],
          uncovered: ['src/q/C.java'],
          uncoveredPackages: [{ rel: 'src/q', files: 1 }],
          members: {
            total: 19,
            pointed: 2,
            excluded: 0,
            unavailable: null,
            remedy: null,
            partial: [
              // A.java 按名字指到了 f 和 m，只剩类声明。
              { file: 'src/p/A.java', missing: [missingOfX('src/p/A.java')[0]] },
              { file: 'src/p/B.java', missing: missingOfX('src/p/B.java') },
              {
                file: 'src/p/D.java',
                missing: D_MISSING,
              },
            ],
          },
        },
      ],
    });
  });

  it('--json 时 uncoveredPackages 给全量，不止文字输出里的前 10 个：按文件数从多到少，一样多按包路径排', async () => {
    writeLock({ espd: COMMIT });
    // src/z 有三个文件、src/p01 有两个，其余十个包各一个文件：一共十二个包，文字输出只列前十个。
    const singles = Array.from(
      { length: 10 },
      (_, i) => `src/p${String(i + 2).padStart(2, '0')}/F.java`,
    );
    singles[0] = 'src/a9/F.java';
    const files = [
      'src/p01/F.java',
      'src/p01/G.java',
      'src/z/A.java',
      'src/z/B.java',
      'src/z/C.java',
      ...singles,
    ];
    for (const file of files) write(root, `pd.ignore/espd/${file}`, X_JAVA);
    espdIndex(files);
    expect(await runQuery(root, 'coverage', ['--json'])).toBe(0);
    const parsed: unknown = JSON.parse(out[0] ?? '');
    expect(parsed).toMatchObject({
      repos: [
        {
          repoKey: 'espd',
          total: 15,
          covered: 0,
          uncoveredPackages: [
            { rel: 'src/z', files: 3 },
            { rel: 'src/p01', files: 2 },
            { rel: 'src/a9', files: 1 },
            ...Array.from({ length: 9 }, (_, i) => ({
              rel: `src/p${String(i + 3).padStart(2, '0')}`,
              files: 1,
            })),
          ],
        },
      ],
    });
  });

  it('算不出来时 members.total 是 null、unavailable 是原因、remedy 是该怎么做的一句话', async () => {
    writeEspd();
    vi.mocked(openIndex).mockRejectedValue(new Error('坏了'));
    expect(await runQuery(root, 'coverage', ['--json'])).toBe(0);
    const parsed: unknown = JSON.parse(out[0] ?? '');
    expect(parsed).toEqual({
      missing: [],
      repos: [
        {
          repoKey: 'espd',
          total: 4,
          covered: 3,
          excludedFiles: [],
          uncovered: ['src/q/C.java'],
          uncoveredPackages: [{ rel: 'src/q', files: 1 }],
          members: {
            total: null,
            pointed: 0,
            excluded: 0,
            unavailable: `espd：${join(root, ESPD)} 的索引打不开：坏了`,
            remedy:
              '按 README.md「目录」一节重建索引后再跑：cd pd.ignore/espd && pnpm exec codegraph init --yes --local-only',
            partial: [],
          },
        },
      ],
    });
  });

  it('--json 时读不到文件内容的文件：没指到的成员照索引列，类型的 declEndLine 是 null', async () => {
    writeEspd();
    vi.mocked(gitBlobs).mockImplementation((repoPath, commit, wanted) => {
      const got = blobsFromWorkspace(repoPath, commit, wanted);
      got.set('src/p/B.java', null);
      return got;
    });
    expect(await runQuery(root, 'coverage', ['--json'])).toBe(0);
    const parsed: unknown = JSON.parse(out[0] ?? '');
    expect(parsed).toMatchObject({
      repos: [
        {
          repoKey: 'espd',
          members: {
            total: null,
            pointed: 2,
            excluded: 0,
            unavailable: `钉住提交 ${COMMIT} 里读不到 1 个文件的内容（不是 UTF-8 编码）：src/p/B.java`,
            remedy:
              '重新检出解决不了：这些文件不是 UTF-8 编码。不移植它们就整份写进 exclude.json 并写明理由；要移植就先让上游把编码改成 UTF-8，再更新 upstream.lock.json',
            partial: [
              { file: 'src/p/A.java', missing: [missingOfX('src/p/A.java')[0]] },
              {
                // 读不到内容的 B.java：类声明不知道到哪一行，declEndLine 是 null；字段、方法照索引里的行号列。
                file: 'src/p/B.java',
                missing: [
                  {
                    id: 'espd:src/p/B.java#X',
                    kind: 'class',
                    name: 'X',
                    startLine: 1,
                    endLine: 4,
                    declEndLine: null,
                    constructor: false,
                  },
                  { id: 'espd:src/p/B.java#f@2', kind: 'field', name: 'f', declEndLine: null },
                  { id: 'espd:src/p/B.java#m@3', kind: 'method', name: 'm', declEndLine: null },
                ],
              },
              // 读得到内容的 D.java：和读得到内容时一样，类型的 declEndLine 照常有值。
              { file: 'src/p/D.java', missing: D_MISSING },
            ],
          },
        },
      ],
    });
  });

  it('--json 时索引不是按钉住的提交建的：members.unavailable 写明提交和文件，remedy 是同步索引的做法，total 是 null', async () => {
    writeEspd();
    espdIndex(
      ['src/p/A.java', 'src/p/B.java', 'src/p/D.java', 'src/q/C.java'],
      new Map([['src/p/B.java', '0'.repeat(64)]]),
    );
    expect(await runQuery(root, 'coverage', ['--json'])).toBe(0);
    const parsed: unknown = JSON.parse(out[0] ?? '');
    expect(parsed).toMatchObject({
      missing: [],
      repos: [
        {
          repoKey: 'espd',
          total: 4,
          covered: 3,
          excludedFiles: [],
          uncovered: ['src/q/C.java'],
          members: {
            total: null,
            pointed: 2,
            excluded: 0,
            unavailable: `espd：索引里记的文件内容与钉住提交 ${COMMIT} 里的不一致：1 个文件，如 src/p/B.java`,
            remedy:
              '索引不是按钉住的提交建的，先同步索引：pd.ignore/espd && pnpm exec codegraph sync',
          },
        },
      ],
    });
  });
});
