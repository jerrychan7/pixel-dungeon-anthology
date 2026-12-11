// md-graph 的小节模型：哪些行算标题、跨度与上级小节怎么算、锚点怎么来，以及一行落在哪一节、算不算这一节自己的。
import { describe, expect, it } from 'vitest';
import { inOwnLines, parseDoc, sectionAt, sectionByAnchor, type Doc } from './sections.ts';

// 行号写在每行末尾的注释里，下面的断言都按它写。
const LINES = [
  '# 引用怎么写', // 1
  '', // 2
  '开头一段，见 [a](a.md)。', // 3
  '', // 4
  '## 写法', // 5
  '', // 6
  '正文一，行内代码里的 `[c](c.md)` 不算链接。', // 7
  '', // 8
  '### 片段', // 9
  '', // 10
  '正文二，见 [b](b.md) 与 [c](c.md)。', // 11
  '', // 12
  '## 检查什么', // 13
  '', // 14
  '> ```', // 15
  '> [引用围栏里的链接](in-quote.md)', // 16
  '> ```', // 17
  '', // 18
  '    ```', // 19
  '    [缩进围栏里的链接](in-indent.md)', // 20
  '    ```', // 21
  '', // 22
  '<!--', // 23
  '## 注释里的标题，见 [注释里的链接](in-comment.md)', // 24
  '-->', // 25
  '', // 26
  '## 检查什么', // 27，与第 13 行重名
  '', // 28
  '#### 四级##', // 29，结尾的井号前面没有空白，是标题文字的一部分
  '', // 30
  '```', // 31
  '## 围栏里的标题', // 32
  '```', // 33
  '', // 34
  '## 收尾井号 ##', // 35，前面有空白，是闭合井号；锚点由 markdown.ts 算，带一个结尾的连字符
  '', // 36
  '## ???', // 37，锚点为空
  '', // 38
  '末尾一行。', // 39
];
const TEXT = `${LINES.join('\n')}\n`;

const parse = (text: string): Doc => parseDoc('docs/a.md', '/repo/docs/a.md', text);
const shape = (doc: Doc): (string | number | null)[][] =>
  doc.sections.map((s) => [s.anchor, s.line, s.span, s.depth, s.parent]);

describe('parseDoc 的小节', () => {
  const doc = parse(TEXT);

  it('只把正文里的标题算作小节，围栏、引用、HTML 注释里的都不算', () => {
    expect(doc.sections.map((s) => s.anchor)).toEqual([
      '引用怎么写',
      '写法',
      '片段',
      '检查什么',
      '检查什么-1',
      '四级',
      '收尾井号-',
    ]);
  });

  it('跨度数到下一个同级或更上级标题的前一行，末节数到文件末行', () => {
    expect(shape(doc)).toEqual([
      ['引用怎么写', 1, 39, 1, null],
      ['写法', 5, 8, 2, 'docs/a.md#引用怎么写'],
      ['片段', 9, 4, 3, 'docs/a.md#写法'],
      ['检查什么', 13, 14, 2, 'docs/a.md#引用怎么写'],
      ['检查什么-1', 27, 8, 2, 'docs/a.md#引用怎么写'],
      ['四级', 29, 6, 4, 'docs/a.md#检查什么-1'],
      ['收尾井号-', 35, 5, 2, 'docs/a.md#引用怎么写'],
    ]);
  });

  it('文件末尾的换行不算一行', () => {
    expect(doc.lines).toHaveLength(39);
    expect(doc.lines[38]).toBe('末尾一行。');
  });

  it('小节 id 是「文件路径#锚点」，标题路径从顶级标题起', () => {
    const fourth = doc.sections[5];
    expect(fourth?.id).toBe('docs/a.md#四级');
    expect(fourth?.title).toBe('四级##');
    expect(fourth?.crumb).toEqual(['引用怎么写', '检查什么', '四级##']);
    expect(doc.sections[6]?.title).toBe('收尾井号');
    expect(doc.sections[6]?.crumb).toEqual(['引用怎么写', '收尾井号']);
  });

  it('锚点为空的标题不算小节，但仍算作边界', () => {
    // 「收尾井号」的跨度到第 39 行：第 37 行那个锚点为空的标题没有把它截断。
    expect(doc.sections[6]?.span).toBe(5);
  });

  it('链接带上它在所在行里排第几条，屏蔽掉的写法不收', () => {
    expect(doc.links.map((l) => [l.line, l.col, l.nth, l.target])).toEqual([
      [3, 8, 0, 'a.md'],
      [11, 7, 0, 'b.md'],
      [11, 19, 1, 'c.md'],
    ]);
  });
});

describe('换行符与没有标题的文档', () => {
  it('CRLF 与 CR 都按行切开', () => {
    const crlf = parse('# 标题\r\n\r\n正文\r\n');
    expect(crlf.lines).toEqual(['# 标题', '', '正文']);
    expect(crlf.sections[0]?.span).toBe(3);
    const cr = parse('# 标题\r正文');
    expect(cr.lines).toEqual(['# 标题', '正文']);
    expect(cr.sections[0]?.span).toBe(2);
  });

  it('一个标题都没有的文档没有小节', () => {
    const flat = parse('只有正文，见 [a](a.md)。\n');
    expect(flat.sections).toEqual([]);
    expect(sectionAt(flat, 1)).toBeNull();
  });
});

describe('sectionAt 与 inOwnLines', () => {
  const doc = parse(TEXT);
  const byLine = (line: number): string | null => sectionAt(doc, line)?.anchor ?? null;

  it('一行落在包含它的最深的一节里', () => {
    expect(byLine(3)).toBe('引用怎么写');
    expect(byLine(11)).toBe('片段');
    expect(byLine(28)).toBe('检查什么-1');
    expect(byLine(39)).toBe('收尾井号-');
  });

  it('一行只算包含它的最深的那一节自己的', () => {
    const top = doc.sections[0];
    const second = doc.sections[1];
    const third = doc.sections[2];
    if (top === undefined || second === undefined || third === undefined) return;
    expect(inOwnLines(doc, top, 3)).toBe(true);
    expect(inOwnLines(doc, second, 3)).toBe(false);
    expect(inOwnLines(doc, second, 7)).toBe(true);
    expect(inOwnLines(doc, top, 7)).toBe(false);
    expect(inOwnLines(doc, third, 11)).toBe(true);
    expect(inOwnLines(doc, second, 11)).toBe(false);
  });
});

describe('sectionByAnchor', () => {
  const doc = parse(TEXT);

  it('先按锚点精确比', () => {
    expect(sectionByAnchor(doc, '检查什么-1')?.line).toBe(27);
    expect(sectionByAnchor(doc, '检查什么')?.line).toBe(13);
  });

  it('精确比不中时只比字母数字，重名的取第一个', () => {
    expect(sectionByAnchor(doc, '收尾井号')?.line).toBe(35);
    expect(sectionByAnchor(doc, '检查 什么')?.line).toBe(13);
  });

  it('找不到返回 undefined', () => {
    expect(sectionByAnchor(doc, '没有这个小节')).toBeUndefined();
    expect(sectionByAnchor(doc, '')).toBeUndefined();
  });
});
