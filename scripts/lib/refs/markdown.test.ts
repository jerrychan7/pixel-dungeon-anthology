// 引用核对工具用到的 Markdown 解析：屏蔽规则、链接位置、标题锚点。
import { describe, expect, it } from 'vitest';
import { analyzeMarkdown, anchorList } from './markdown.ts';

const targets = (text: string): string[] => analyzeMarkdown(text).links.map((link) => link.target);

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
    expect(targets(text)).toEqual(['a.md', 'e.md']);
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

  it('脚注定义不算引用式定义', () => {
    expect(targets('[^1]: 脚注正文\n\n[y](y.md)\n')).toEqual(['y.md']);
  });

  it('角括号里的外链和带标题的链接都去掉包裹', () => {
    expect(targets('[a](<https://example.com/a.md>)')).toEqual(['https://example.com/a.md']);
    expect(targets('[b](a.md "标题")')).toEqual(['a.md']);
    expect(targets("[c](a.md '标题')")).toEqual(['a.md']);
    expect(targets('[d](a.md (标题))')).toEqual(['a.md']);
    expect(targets('[r]: <a b.md>\n')).toEqual(['a b.md']);
  });

  it('HTML 注释里的 ``` 不翻转围栏状态', () => {
    const text = ['<!--', '```', '-->', '[a](a.md)', '```', '[b](b.md)', '```', '[c](c.md)'].join(
      '\n',
    );
    expect(targets(text)).toEqual(['a.md', 'c.md']);
  });

  it('跨行 HTML 注释屏蔽后行号不变', () => {
    const text = ['<!--', '[x](x.md)', '-->', '[y](y.md)'].join('\n');
    const info = analyzeMarkdown(text);
    expect(info.links).toMatchObject([{ line: 4, target: 'y.md' }]);
  });

  it('引用前缀和缩进的围栏也屏蔽', () => {
    const quoted = ['> ```md', '> [a](a.md)', '> ```', '[b](b.md)'].join('\n');
    const indented = ['    ```', '    [c](c.md)', '    ```', '[d](d.md)'].join('\n');
    expect(targets(quoted)).toEqual(['b.md']);
    expect(targets(indented)).toEqual(['d.md']);
  });

  it('已开围栏里的带信息串的 ``` 不闭栏', () => {
    const text = ['```', '```js', '[a](a.md)', '```', '[b](b.md)'].join('\n');
    expect(targets(text)).toEqual(['b.md']);
  });
});
