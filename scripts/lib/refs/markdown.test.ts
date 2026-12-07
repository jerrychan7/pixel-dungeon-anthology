// 引用核对工具用到的 Markdown 解析：屏蔽规则、链接位置、标题锚点。
import { describe, expect, it } from 'vitest';
import { analyzeMarkdown, anchorList } from './markdown.ts';

describe('analyzeMarkdown', () => {
  it('围栏代码、行内代码、HTML 注释里的链接不算引用', () => {
    const text = [
      '[a](a.md)',
      '```',
      '[b](b.md)',
      '```',
      '`[c](c.md)`',
      '<!-- [d](d.md) -->',
      '[e](e.md)',
    ].join('\n');
    const info = analyzeMarkdown(text);
    expect(info.links.map((link) => link.target)).toEqual(['a.md', 'e.md']);
  });

  it('行号列号按原文计算', () => {
    const info = analyzeMarkdown('- 前 [x](a.md)\n');
    expect(info.links[0]).toMatchObject({ line: 1, col: 5, target: 'a.md' });
  });

  it('标题按 GitHub 规则取锚点，重名追加 -1', () => {
    const info = analyzeMarkdown('# 标题\n## 标题\n### Other Title\n');
    expect(anchorList(info.headings)).toEqual(['标题', '标题-1', 'other-title']);
  });

  it('接受引用式定义', () => {
    const info = analyzeMarkdown('[x][ref]\n\n[ref]: docs/x.md\n');
    expect(info.links.map((link) => link.target)).toEqual(['docs/x.md']);
  });
});
