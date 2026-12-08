// 查询层的测试：文档、源码和上游仓库都在临时目录里现写，不依赖工作区里的文件，也不联网。
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  aggregateCoverage,
  buildIndex,
  exploreSections,
  listJavaTrees,
  type DocSection,
  sectionText,
  sectionsOf,
  unusedDocs,
} from './query.ts';

let root: string;

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'refs-query-'));
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

/** text 也可以给字节：写不是合法 UTF-8 的文件时用。 */
function write(rel: string, text: string | Uint8Array): void {
  const abs = join(root, rel);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, text);
}

function sectionOf(text: string, anchor: string): DocSection {
  const section = sectionsOf(text).find((item) => item.anchor === anchor);
  if (section === undefined) throw new Error(`没有这一节：${anchor}`);
  return section;
}

describe('sectionsOf', () => {
  // 行号：1 # 一，2 a1，3 ## 二，4 a2，5 ### 三，6 a3，7 ## 四，8 a4，9 # 五，10 空，11 a5，12 末尾换行。
  const nested = [
    '# 一',
    'a1',
    '## 二',
    'a2',
    '### 三',
    'a3',
    '## 四',
    'a4',
    '# 五',
    '',
    'a5',
    '',
  ].join('\n');

  it('一节到下一个层级不高于它的标题的前一行为止，含下面的子节', () => {
    expect(
      sectionsOf(nested).map((section) => [
        section.anchor,
        section.level,
        section.line,
        section.endLine,
      ]),
    ).toEqual([
      ['一', 1, 1, 8],
      ['二', 2, 3, 6],
      ['三', 3, 5, 6],
      ['四', 2, 7, 8],
      ['五', 1, 9, 11],
    ]);
  });

  it('中间没有别的层级时，隔级的标题也算子节', () => {
    expect(
      sectionsOf('# 一\n### 三\nx\n').map((section) => [section.anchor, section.endLine]),
    ).toEqual([
      ['一', 3],
      ['三', 3],
    ]);
  });

  it('围栏代码里的 # 不算标题，末尾的空行不属于任何一节', () => {
    const text = '# 一\n\n```\n# 不是标题\n```\n\n\n';
    expect(sectionsOf(text).map((section) => [section.anchor, section.endLine])).toEqual([
      ['一', 5],
    ]);
  });

  it('重名标题的锚点带 -1、-2', () => {
    expect(sectionsOf('## 标题\n## 标题\n').map((section) => section.anchor)).toEqual([
      '标题',
      '标题-1',
    ]);
  });

  it('sectionText 从标题行到结束行', () => {
    expect(sectionText(nested, sectionOf(nested, '二'))).toBe('## 二\na2\n### 三\na3');
    expect(sectionText(nested, sectionOf(nested, '五'))).toBe('# 五\n\na5');
  });
});

describe('buildIndex', () => {
  it('md 与 TS 注释里的链接都解析成仓库相对路径，按所在文件与行列排序', () => {
    write(
      'README.md',
      '# 首页\n- [相对](docs/a.md)\n- [纯锚点](#首页)\n- [外链](https://example.com/x)\n',
    );
    write(
      'docs/a.md',
      '# A\n见 [b](b.md#小节) 与 [上层](../README.md) 与 [越界](../../outside.md)。\n',
    );
    write('docs/b.md', '# B\n## 小节\n正文\n');
    write(
      'src/x.ts',
      [
        '// 对应 [Hero.java](/pd.ignore/espd/app/H.java#ready,actInteract)。',
        'export const x = 1;',
        '// 见 [a](../docs/a.md)',
        'export const y = 2;',
        '',
      ].join('\n'),
    );

    const index = buildIndex(root);
    expect([...index.docs.keys()]).toEqual(['README.md', 'docs/a.md', 'docs/b.md']);
    expect(index.docs.get('docs/b.md')?.sections.map((section) => section.anchor)).toEqual([
      'b',
      '小节',
    ]);
    expect(index.refs).toEqual([
      {
        sourceRel: 'README.md',
        line: 2,
        col: 3,
        raw: 'docs/a.md',
        repoRel: 'docs/a.md',
        external: false,
      },
      {
        sourceRel: 'README.md',
        line: 3,
        col: 3,
        raw: '#首页',
        repoRel: 'README.md',
        anchor: '首页',
        external: false,
      },
      { sourceRel: 'README.md', line: 4, col: 3, raw: 'https://example.com/x', external: true },
      {
        sourceRel: 'docs/a.md',
        line: 2,
        col: 3,
        raw: 'b.md#小节',
        repoRel: 'docs/b.md',
        anchor: '小节',
        external: false,
      },
      {
        sourceRel: 'docs/a.md',
        line: 2,
        col: 18,
        raw: '../README.md',
        repoRel: 'README.md',
        external: false,
      },
      {
        sourceRel: 'docs/a.md',
        line: 2,
        col: 39,
        raw: '../../outside.md',
        repoRel: undefined,
        external: false,
      },
      {
        sourceRel: 'src/x.ts',
        line: 1,
        col: 7,
        raw: '/pd.ignore/espd/app/H.java#ready,actInteract',
        repoRel: 'pd.ignore/espd/app/H.java',
        anchor: 'ready,actInteract',
        external: false,
      },
      {
        sourceRel: 'src/x.ts',
        line: 3,
        col: 6,
        raw: '../docs/a.md',
        repoRel: 'docs/a.md',
        external: false,
      },
    ]);
  });
});

describe('unusedDocs', () => {
  function writeDocs(): void {
    // README.md 没有入链，但它是入口文档。
    write('README.md', '[a](docs/a.md)\n');
    write('docs/a.md', '[b](b.md) [自己](#top) [自己](a.md)\n');
    write('docs/b.md', '# b\n');
    write('docs/c.md', '# c\n');
    write('docs/e.md', '[自己](e.md)\n');
    write('docs/d.md', '# d\n');
    write('src/x.ts', '// 见 [d](../docs/d.md)\nexport const x = 1;\n');
  }

  it('入口文档、被 md 或 TS 引用的文档、只引用自己的文档', () => {
    writeDocs();
    const index = buildIndex(root);
    expect(unusedDocs(index, root)).toEqual(['docs/c.md', 'docs/e.md']);
    expect(unusedDocs(index, root, ['README.md', 'docs/c.md', 'docs/e.md'])).toEqual([]);
  });
});

describe('listJavaTrees 与 aggregateCoverage', () => {
  type Lock = Map<string, { commit: string }>;

  // 测试目录不是 git 仓库，gitTree 读不到钉住的树，会退回工作区。
  function lockOf(): Lock {
    return new Map([
      ['espd', { commit: 'test' }],
      ['original/pixel-dungeon', { commit: 'test' }],
    ]);
  }

  function writeRepos(): void {
    for (const file of [
      'pd.ignore/espd/src/a/A.java',
      'pd.ignore/espd/src/a/B.java',
      'pd.ignore/espd/src/b/C.java',
      'pd.ignore/espd/src/b/D.java',
      'pd.ignore/espd/src/b/E.java',
      'pd.ignore/espd/src/c/F.java',
      'pd.ignore/espd/build/generated/G.java',
      'pd.ignore/espd/.git/objects/H.java',
      'pd.ignore/original/pixel-dungeon/X.java',
      'pd.ignore/original/pixel-dungeon/.codegraph/Y.java',
    ])
      write(file, 'class X {}\n');
    write('pd.ignore/empty/README.md', '# 没有源码的仓库\n');
  }

  it('每个仓库的 Java 文件相对各自仓库的根，跳过 .git、build、.codegraph 等目录', () => {
    writeRepos();
    // 一个 Java 文件都没有的仓库也在表里，列表为空。
    expect(listJavaTrees(root, lockOf())).toEqual([
      { repoKey: 'empty', files: [] },
      {
        repoKey: 'espd',
        files: [
          'src/a/A.java',
          'src/a/B.java',
          'src/b/C.java',
          'src/b/D.java',
          'src/b/E.java',
          'src/c/F.java',
        ],
      },
      { repoKey: 'original/pixel-dungeon', files: ['X.java'] },
    ]);
  });

  it('pd.ignore 不存在时没有仓库', () => {
    expect(listJavaTrees(root, new Map()).length).toBe(0);
  });

  it('只统计 docs/research/ 下的引用，别的文档与 TS 注释里的引用不算', () => {
    writeRepos();
    write(
      'docs/research/plan.md',
      '[A](/pd.ignore/espd/src/a/A.java) [C](/pd.ignore/espd/src/b/C.java#L1-L2)\n',
    );
    write('docs/plan.md', '[B](/pd.ignore/espd/src/a/B.java)\n');
    write('src/x.ts', '// 见 [E](../pd.ignore/espd/src/b/E.java)\nconst x = 1;\n');

    const coverage = aggregateCoverage(buildIndex(root), listJavaTrees(root, lockOf()));
    expect(coverage.repos).toEqual([
      {
        repoKey: 'espd',
        total: 6,
        covered: 2,
        uncoveredPackages: [
          { rel: 'src/b', files: 2 },
          { rel: 'src/a', files: 1 },
          { rel: 'src/c', files: 1 },
        ],
        uncovered: ['src/a/B.java', 'src/b/D.java', 'src/b/E.java', 'src/c/F.java'],
      },
      {
        repoKey: 'original/pixel-dungeon',
        total: 1,
        covered: 0,
        uncoveredPackages: [{ rel: '.', files: 1 }],
        uncovered: ['X.java'],
      },
    ]);
    expect(coverage.missing).toEqual(['empty']);
  });
});

describe('exploreSections', () => {
  beforeEach(() => {
    write(
      'docs/a.md',
      [
        '# 苹果',
        '苹果很甜。',
        '## 香蕉',
        '这里是正文，提到苹果一次。',
        '## 无关',
        '完全不相干。',
        '# 香梨',
        '这一节不讲水果。',
        '',
      ].join('\n'),
    );
    write('docs/b.md', '# 别的\n提到 apple 两次：Apple。\n');
    write('docs/c.md', '# c\n苹果。\n');
  });

  it('标题命中加分多，正文里每出现一次加一分；没有命中的小节不出现', () => {
    expect(
      exploreSections(buildIndex(root), '苹果', 10).map((hit) => [hit.rel, hit.anchor, hit.score]),
    ).toEqual([
      ['docs/a.md', '苹果', 11],
      ['docs/a.md', '香蕉', 1],
      ['docs/c.md', 'c', 1],
    ]);
  });

  it('关键词不分大小写，摘要取正文里第一行含关键词的行', () => {
    expect(exploreSections(buildIndex(root), 'APPLE', 10)).toEqual([
      {
        rel: 'docs/b.md',
        anchor: '别的',
        title: '别的',
        line: 1,
        score: 2,
        snippet: '提到 apple 两次：Apple。',
      },
    ]);
  });

  it('多个关键词时标题与正文的分数都累加', () => {
    expect(
      exploreSections(buildIndex(root), '苹果 香蕉', 10).map((hit) => [hit.anchor, hit.score]),
    ).toEqual([
      ['苹果', 11],
      ['香蕉', 11],
      ['c', 1],
    ]);
  });

  it('第一个标题之前的内容与没有标题的整份文档也能搜到', () => {
    write('docs/pre.md', '前言里提到关键词。\n# 后记\n无关。\n');
    write('docs/plain.md', '整份都没有标题，也提到关键词。\n');
    const hits = exploreSections(buildIndex(root), '关键词', 10).map((hit) => [
      hit.rel,
      hit.anchor,
    ]);
    expect(hits).toEqual([
      ['docs/plain.md', ''],
      ['docs/pre.md', ''],
    ]);
  });

  it('父节的分数只算自己的正文，子节命中的词不算到父节头上', () => {
    write('docs/parent.md', ['# 父', '只这一行。', '## 子', '关键词。', ''].join('\n'));
    const hits = exploreSections(buildIndex(root), '关键词', 10);
    expect(hits.map((hit) => [hit.rel, hit.anchor])).toEqual([['docs/parent.md', '子']]);
  });

  it('同分按文件、行号排，limit 截断', () => {
    const index = buildIndex(root);
    expect(exploreSections(index, '苹果', 10).map((hit) => hit.anchor)).toEqual([
      '苹果',
      '香蕉',
      'c',
    ]);
    expect(exploreSections(index, '苹果', 2).map((hit) => hit.anchor)).toEqual(['苹果', '香蕉']);
    expect(exploreSections(index, '苹果', 0)).toEqual([]);
    expect(exploreSections(index, '   ', 10)).toEqual([]);
  });

  it('只有标题命中时摘要取第一行非空行，摘要截到 120 个字符', () => {
    const index = buildIndex(root);
    expect(exploreSections(index, '香梨', 10).map((hit) => hit.snippet)).toEqual([
      '这一节不讲水果。',
    ]);

    write('docs/long.md', `# 长\n${'很'.repeat(130)}关键词。\n`);
    const hit = exploreSections(buildIndex(root), '关键词', 10)[0];
    expect(hit?.snippet.length).toBe(120);
    expect(hit?.snippet.startsWith('很很')).toBe(true);
  });
});

describe('buildIndex 的坏输入', () => {
  it('不是合法 UTF-8 的文档照常进索引，只是里面没有链接，也不影响别的文档', () => {
    write('docs/bad.md', Buffer.from([0xff, 0xfe, 0x80, 0x0a]));
    write('README.md', '[坏文档](docs/bad.md)\n');

    const index = buildIndex(root);
    expect([...index.docs.keys()]).toEqual(['README.md', 'docs/bad.md']);
    expect(index.docs.get('docs/bad.md')?.links).toEqual([]);
    expect(index.refs.map((ref) => ref.sourceRel)).toEqual(['README.md']);
  });

  it('坏编码的文档里有链接写法时，链接照样进 refs，坏字节换成替换字符', () => {
    write('README.md', '# 首页\n');
    write(
      'docs/bad.md',
      Buffer.concat([Buffer.from([0xff, 0xfe, 0x80]), Buffer.from(' 见 [首页](../README.md)\n')]),
    );

    const index = buildIndex(root);
    expect(index.refs.map((ref) => [ref.sourceRel, ref.repoRel])).toEqual([
      ['docs/bad.md', 'README.md'],
    ]);
  });

  it('语法错误的源码不抛错，它的注释里即使有链接也不进 refs', () => {
    write('README.md', '# 首页\n');
    write('src/bad.ts', '// 见 [README](../README.md)\nconst = ;\n');
    write('src/ok.ts', '// 见 [README](../README.md)\nexport const ok = 1;\n');

    // 解析失败的文件一个链接也不给；同一份注释在能解析的文件里照常进 refs。
    const index = buildIndex(root);
    expect(index.refs.map((ref) => ref.sourceRel)).toEqual(['src/ok.ts']);
  });

  it('只有源码没有文档时 docs 是空的，源码注释里的引用照常进 refs', () => {
    write('src/one.ts', '// 见 [x](../README.md)\n');

    const index = buildIndex(root);
    expect(index.docs.size).toBe(0);
    expect(index.refs.map((ref) => [ref.sourceRel, ref.repoRel])).toEqual([
      ['src/one.ts', 'README.md'],
    ]);
  });
});

describe('unusedDocs 的目录链接', () => {
  /** 入口文档链到 docs/index.md，index.md 的第一个链接指向 link；sub/ 下的文档都没有被直接链接。 */
  function writeLinkedDocs(link: string): void {
    write('README.md', '# 首页\n[索引](docs/index.md)\n');
    write('docs/index.md', `# 索引\n[目标](${link})\n[孤儿](./orphan.md)\n`);
    write('docs/sub/b.md', '# b\n');
    write('docs/sub/c.md', '# c\n');
    write('docs/sub/deep/d.md', '# d\n');
    write('docs/orphan.md', '# 孤儿\n');
    write('docs/lonely.md', '# 没有人链接到这里\n');
  }

  it('链接指向目录时，目录下的文档（含更深的子目录）都算被引用', () => {
    writeLinkedDocs('./sub/');

    // 只剩 lonely.md：sub/ 下的文档经目录链接被引用，orphan.md 被直接链接，
    // README.md 是入口文档，index.md 被 README.md 引用。
    expect(unusedDocs(buildIndex(root), root)).toEqual(['docs/lonely.md']);
  });

  it('链接指向目录里的一个文件时，只有那个文件算被引用，同目录的其它文档不算', () => {
    writeLinkedDocs('./sub/b.md');

    expect(unusedDocs(buildIndex(root), root)).toEqual([
      'docs/lonely.md',
      'docs/sub/c.md',
      'docs/sub/deep/d.md',
    ]);
  });

  it.each(['./', '.', '././', '/docs/', '../docs/'])(
    '链到文档自己所在的目录不算覆盖：%s 只是回到这一层',
    (link) => {
      write('README.md', '# 首页\n');
      write('docs/index.md', `# 索引\n[本层](${link})\n`);
      write('docs/lonely.md', '# 没有人链接到这里\n');
      write('docs/sub/b.md', '# b\n');
      expect(unusedDocs(buildIndex(root), root)).toEqual([
        'docs/index.md',
        'docs/lonely.md',
        'docs/sub/b.md',
      ]);
    },
  );

  it('链到上一级目录不是链到自己所在的目录：上一层的文档都算被引用，仓库根下的不算', () => {
    write('top.md', '# 根级的文档，没有人链接\n');
    write('docs/index.md', '# 索引\n[下层](sub/)\n');
    // docs/sub/index.md 不在 docs/ 这一层，它链到 ../ 就把 docs/ 下的文档都算作被引用。
    write('docs/sub/index.md', '# 下层\n[上一层](../)\n');
    write('docs/lonely.md', '# 没有人链接到这里\n');
    expect(unusedDocs(buildIndex(root), root)).toEqual(['top.md']);
  });

  it('目录链接带片段时不算覆盖：核对会把它报成「目录不能带片段」', () => {
    writeLinkedDocs('./sub/#b');

    // README.md 链到 index.md、index.md 链到 orphan.md，这两份有入链；sub/ 下的文档没有被有效引用。
    expect(unusedDocs(buildIndex(root), root)).toEqual([
      'docs/lonely.md',
      'docs/sub/b.md',
      'docs/sub/c.md',
      'docs/sub/deep/d.md',
    ]);
  });

  it('目录链接的片段是空的（sub/#）时核对不报错，仍按目录链接算', () => {
    writeLinkedDocs('./sub/#');

    expect(unusedDocs(buildIndex(root), root)).toEqual(['docs/lonely.md']);
  });
});
