// 文档整篇规则：docs/ 下每份文档的一级标题数量，以及 docs/README.md 的索引表和 docs/ 下的文档列表是否一致。
import { describe, expect, it } from 'vitest';
import { headingProblems, indexProblems } from './doc-checks.ts';
import { analyzeMarkdown } from './markdown.ts';

const md = (lines: readonly string[]): string => `${lines.join('\n')}\n`;

describe('headingProblems', () => {
  it('恰好一个一级标题时不报错，二级及以下标题不算', () => {
    expect(headingProblems(analyzeMarkdown(md(['# 标题', '', '## 小节', '### 更小'])))).toEqual([]);
  });

  it('没有一级标题时报在文件开头', () => {
    expect(headingProblems(analyzeMarkdown(md(['## 小节', '正文'])))).toEqual([
      { line: 1, col: 1, message: '文档缺少一级标题' },
    ]);
  });

  it('多于一个一级标题时报在每一条多出来的标题所在行', () => {
    const info = analyzeMarkdown(md(['# 第一个', '正文', '## 小节', '# 第二个', '# 第三个']));
    expect(headingProblems(info)).toEqual([
      { line: 4, col: 1, message: '文档有多个一级标题：第二个' },
      { line: 5, col: 1, message: '文档有多个一级标题：第三个' },
    ]);
  });

  it('围栏代码和 HTML 注释里的 # 不算一级标题', () => {
    const text = md(['# 标题', '```', '# 围栏里', '```', '<!--', '# 注释里', '-->']);
    expect(headingProblems(analyzeMarkdown(text))).toEqual([]);
    const fencedOnly = md(['```', '# 只有围栏里', '```']);
    expect(headingProblems(analyzeMarkdown(fencedOnly))).toEqual([
      { line: 1, col: 1, message: '文档缺少一级标题' },
    ]);
  });
});

const README = md([
  '# 文档',
  '',
  '| 文件 | 一句话 |',
  '|---|---|',
  '| [a.md](a.md) | 甲 |',
  '| [b.md](./sub/b%20c.md#小节) | 乙 |',
]);

describe('indexProblems', () => {
  it('索引表列出 docsFiles 里的全部文档时通过，./、URL 编码和锚点都认', () => {
    expect(indexProblems(README, ['docs/a.md', 'docs/sub/b c.md'])).toEqual([]);
  });

  it('docs 下的文档没有在表里列出时报在表头所在行', () => {
    expect(indexProblems(README, ['docs/a.md', 'docs/sub/b c.md', 'docs/c.md'])).toEqual([
      { line: 3, col: 1, message: '索引表缺少：docs/c.md' },
    ]);
  });

  it('表行指向 docs/ 之外的文件或不是 .md 的文档时报在链接所在位置', () => {
    const text = md([
      '# 文档',
      '',
      '| 文件 | 一句话 |',
      '|---|---|',
      '| [a.md](../a.md) | 指向仓库根 |',
      '| [b.md](sub/b.txt) | 不是 md |',
      '| [c.md](https://example.com/c.md) | 外链 |',
    ]);
    expect(indexProblems(text, [])).toEqual([
      { line: 5, col: 3, message: '索引表的链接不是 docs/ 下的 .md 文档：../a.md' },
      { line: 6, col: 3, message: '索引表的链接不是 docs/ 下的 .md 文档：sub/b.txt' },
      {
        line: 7,
        col: 3,
        message: '索引表的链接不是 docs/ 下的 .md 文档：https://example.com/c.md',
      },
    ]);
  });

  it('只查索引表的第一列，说明列里的链接不算行目标', () => {
    const text = md([
      '# 文档',
      '',
      '| 文件 | 一句话 |',
      '|---|---|',
      '| [a.md](a.md) | 见 [别的](https://example.com/x) |',
    ]);
    expect(indexProblems(text, ['docs/a.md'])).toEqual([]);
  });

  it('表行第一列没有链接时报错', () => {
    const text = md(['# 文档', '', '| 文件 | 一句话 |', '|---|---|', '| a.md | 没有链接 |']);
    expect(indexProblems(text, [])).toEqual([
      { line: 5, col: 1, message: '索引表的这一行没有链接' },
    ]);
  });

  it('没有索引表时，docs 下的每份文档都按缺项报错', () => {
    const text = md(['# 文档', '', '正文']);
    expect(indexProblems(text, ['docs/a.md'])).toEqual([
      { line: 1, col: 1, message: '索引表缺少：docs/a.md' },
    ]);
    expect(indexProblems(text, [])).toEqual([]);
  });

  it('围栏代码里的索引表不算', () => {
    const text = md([
      '# 文档',
      '',
      '```md',
      '| 文件 | 一句话 |',
      '|---|---|',
      '| [a.md](a.md) | 甲 |',
      '```',
    ]);
    expect(indexProblems(text, ['docs/a.md'])).toEqual([
      { line: 1, col: 1, message: '索引表缺少：docs/a.md' },
    ]);
  });
});
