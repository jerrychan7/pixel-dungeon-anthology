// md-graph 的终端显示：按显示宽度对齐与截断，以及把一行正文压成一句摘录。
import { describe, expect, it } from 'vitest';
import { clip, excerpt, padEnd, padStart, width } from './display.ts';

/** 一条行内链接在它所在行里的列号，与 markdown.ts 给链接记的列号同一个算法。 */
const colOf = (raw: string, label: string): number => raw.indexOf(`[${label}](`) + 1;

describe('显示宽度', () => {
  it('中日韩文字与全角标点算两列，其余算一列', () => {
    expect(width('ab 中文')).toBe(7);
    expect(width('，。')).toBe(4);
    expect(width('')).toBe(0);
  });

  it('按显示宽度补齐', () => {
    expect(padStart('x', 3)).toBe('  x');
    expect(padStart('中文', 3)).toBe('中文');
    expect(padEnd('中文', 5)).toBe('中文 ');
  });

  it('按显示宽度截断，末尾留一个省略号', () => {
    expect(clip('abcdef', 4)).toBe('abc…');
    expect(clip('中文字符', 5)).toBe('中文…');
    expect(clip('短', 10)).toBe('短');
    // 全角字符一次占两列：截到 18 列就停，留一列给省略号，不会超出上限
    expect(width(clip('前'.repeat(30), 20))).toBe(19);
  });
});

describe('excerpt', () => {
  it('别的链接只留可见文字，被报告的那一条留一对方括号', () => {
    const raw = '前文 [甲](a.md) 中间 [丙](c.md) 后文 [乙](b.md) 结尾';
    expect(excerpt(raw, colOf(raw, '丙'))).toBe('前文 甲 中间 [丙] 后文 乙 结尾');
  });

  it('行内代码里示范写法的链接不压缩', () => {
    const raw = '见 `代码 [乙](b.md)` 与 [丙](c.md)。';
    expect(excerpt(raw, colOf(raw, '丙'))).toBe('见 `代码 [乙](b.md)` 与 [丙]。');
  });

  it('图片的感叹号不进摘录', () => {
    const raw = '![图](x.png) 与 [链接](y.md)';
    expect(excerpt(raw, colOf(raw, '链接'))).toBe('图 与 [链接]');
  });

  it('行太长时以被报告的那一条为中心截断，它前面留三分之一的窗口', () => {
    const prefix = '前'.repeat(120);
    const raw = `${prefix}[目标](x.md)${'后'.repeat(20)}`;
    expect(excerpt(raw, prefix.length + 1)).toBe(`…${'前'.repeat(16)}[目标]${'后'.repeat(20)}`);
  });

  it('被报告的那一条落在很后面时整段都还在，从它前面三分之一处起', () => {
    const prefix = '前'.repeat(60);
    const raw = `${prefix}[目标](x.md)${'后'.repeat(80)}`;
    const shown = excerpt(raw, prefix.length + 1);
    expect(shown.startsWith(`…${'前'.repeat(16)}[目标]`)).toBe(true);
    expect(shown.startsWith(`…${'前'.repeat(17)}`)).toBe(false);
    expect(width(shown)).toBeLessThanOrEqual(96);
    expect(shown.endsWith('…')).toBe(true);
  });

  it('列号对不上任何一条链接时不加标记，只截断', () => {
    const raw = `${'前'.repeat(150)}[目标](x.md)`;
    expect(excerpt(raw, 1)).toBe(`${'前'.repeat(47)}…`);
    expect(excerpt('', 1)).toBe('');
  });
});
