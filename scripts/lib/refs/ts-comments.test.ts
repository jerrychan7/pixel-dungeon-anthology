// 引用核对工具用到的 TS 解析：只取注释，收集声明名与行段。
import { describe, expect, it } from 'vitest';
import { analyzeTs } from './ts-comments.ts';

describe('analyzeTs', () => {
  it('只取注释，不取字符串、模板字符串和正则里的链接', () => {
    const text = [
      '// 见 [a](a.md)',
      "const s = '[b](b.md)';",
      'const t = `[c](c.md)`;',
      'const r = /[d](d.md)/;',
      'export const done = 1;',
    ].join('\n');
    const info = analyzeTs('x.ts', text);
    expect(info.comments.map((comment) => comment.text)).toEqual(['// 见 [a](a.md)']);
  });

  it('记录声明名与行段，函数内部的声明不算', () => {
    const text = [
      'export const top = 1;',
      'export function f() {',
      '  const inner = 2;',
      '}',
      'export class C {}',
    ].join('\n');
    const info = analyzeTs('x.ts', text);
    expect([...info.declarations.keys()]).toEqual(expect.arrayContaining(['top', 'f', 'C']));
    expect(info.declarations.has('inner')).toBe(false);
  });
});
