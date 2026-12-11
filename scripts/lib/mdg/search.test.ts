// find 与 explore 共用的筛选：多个词按 AND，有更小的节命中时只留小的节，命中数只算本节自己的文字，以及零命中时的提示。
import { describe, expect, it } from 'vitest';
import { type Doc, parseDoc } from './sections.ts';
import { type SearchOpts, noHitHint, search } from './search.ts';

const parse = (file: string, text: string): Doc => parseDoc(file, `/repo/${file}`, text);
const WORDS: SearchOpts = { re: false, all: false };
const RE: SearchOpts = { re: true, all: false };
const ALL: SearchOpts = { re: false, all: true };
const ids = (hits: readonly { section: { id: string } }[]): string[] =>
  hits.map((h) => h.section.id);

const doc = parse(
  'docs/a.md',
  [
    '# 甲',
    '',
    '锚点 锚点',
    '',
    '## 乙',
    '',
    '锚点 归一化 锚点',
    '',
    '### 丙',
    '',
    '归一化',
    '',
  ].join('\n'),
);

describe('search', () => {
  it('多个词按 AND：同一小节里每个词都出现才算命中', () => {
    const hits = search([doc], ['锚点', '归一化'], WORDS);
    expect(ids(hits)).toEqual(['docs/a.md#乙']);
    expect(hits[0]?.count).toBe(3);
  });

  it('有更小的节命中时只留小的节，父节不出现', () => {
    expect(ids(search([doc], ['锚点'], WORDS))).toEqual(['docs/a.md#乙']);
    // 甲 自己那几行里也有「锚点」，但乙 命中了，甲 整节不出现
    expect(ids(search([doc], ['归一化'], WORDS))).toEqual(['docs/a.md#丙']);
  });

  it('命中数只算本节自己的文字，后代里的不重复计', () => {
    // 乙 自己的文字里「归一化」只在 丙 里出现，所以乙 不命中；丙 自己算 1 次
    const hits = search([doc], ['归一化'], WORDS);
    expect(hits[0]?.count).toBe(1);
    // 锚点在乙里出现2次（丙里没有）：整棵子树数也是2，甲自己那几行是2
    const byOne = search([doc], ['锚点'], WORDS);
    expect(byOne[0]?.count).toBe(2);
  });

  it('按命中次数降序，次数相同跨度小的在前', () => {
    const d = parse(
      'docs/b.md',
      ['# b', '', '## 甲', '词', '词', '## 乙', '词', '词', '', ''].join('\n'),
    );
    // 两节都命中 2 次；甲 跨 3 行，乙 跨 5 行
    expect(ids(search([d], ['词'], WORDS))).toEqual(['docs/b.md#甲', 'docs/b.md#乙']);
  });

  it('标题里的字也算在命中数里', () => {
    const d = parse('docs/c.md', '# c\n\n## 锚点怎么算\n\n正文\n');
    expect(search([d], ['锚点'], WORDS)).toMatchObject([
      { section: { id: 'docs/c.md#锚点怎么算' }, count: 1, file: 'docs/c.md' },
    ]);
  });

  it('不区分大小写', () => {
    const d = parse('docs/d.md', '# d\n\n## 节\n\nHero 类。\n');
    expect(ids(search([d], ['hero'], WORDS))).toEqual(['docs/d.md#节']);
  });

  it('不按正则时逐字匹配', () => {
    const d = parse('docs/e.md', '# e\n\n## 甲\n\naxb\n\n## 乙\n\na.b\n');
    expect(ids(search([d], ['a.b'], WORDS))).toEqual(['docs/e.md#乙']);
  });

  it('--re 把参数拼成一条正则', () => {
    const hits = search([doc], ['锚点.{0,6}归一化'], RE);
    expect(ids(hits)).toEqual(['docs/a.md#乙']);
    expect(hits[0]?.count).toBe(1);
  });

  it('只用来指路的小节默认跳过，--all 才算进来', () => {
    const index = parse('docs/README.md', '# 文档\n\n锚点\n\n## 甲\n\n正文\n');
    expect(search([index], ['锚点'], WORDS)).toEqual([]);
    expect(ids(search([index], ['锚点'], ALL))).toEqual(['docs/README.md#文档']);
  });
});

describe('noHitHint', () => {
  it('--re 时提示放松正则', () => {
    expect(noHitHint('find', ['没有的'], RE, [doc])).toEqual([
      '--re 是整条正则去撞 —— 放松写法(`.{0,6}` 这类跨词窗口),或去掉 --re 改按词拆',
    ]);
  });

  it('多个词里有一个单独查也零命中时，点出那一个', () => {
    expect(noHitHint('find', ['没有的', '归一化'], WORDS, [doc])).toEqual([
      '多词是 AND,逐个单独查:没有的 0 节 · 归一化 1 节。零命中的那个(没有的)换近义词或拆开再试',
    ]);
  });

  it('多个词各自都写过时，提示分开查', () => {
    const d = parse('docs/f.md', '# D\n\n开头\n\n## E\n\n锚点\n\n## F\n\n归一化\n');
    expect(noHitHint('find', ['锚点', '归一化'], WORDS, [d])).toEqual([
      '多词是 AND,逐个单独查:锚点 1 节 · 归一化 1 节。都写过,只是没有一节同时提到 —— 分几次单独查,或用 explore 看各自的标题路径',
    ]);
    expect(noHitHint('explore', ['锚点', '归一化'], WORDS, [d])).toEqual([
      '多词是 AND,逐个单独查:锚点 1 节 · 归一化 1 节。都写过,只是没有一节同时提到 —— 分几次单独查',
    ]);
  });

  it('单个中文词落空时给出拆开的写法，拆法都先跑过一遍', () => {
    expect(noHitHint('find', ['锚点归一化'], WORDS, [doc])).toEqual([
      '按字面量匹配,中文复合词常常这样落空 —— 拆开就有:',
      '    pnpm md-graph find 锚点 归一化  1 节',
    ]);
  });

  it('拆不出有命中的写法时退回泛泛的提示', () => {
    expect(noHitHint('find', ['xyz'], WORDS, [doc])).toEqual([
      '按字面量匹配 —— 换个近义词,或拆成几个词(AND,不要求连着、不管顺序)',
    ]);
  });
});
