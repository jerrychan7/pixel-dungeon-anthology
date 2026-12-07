// 引用核对工具用到的 Java 解析：声明名与行段，以及会误报成方法的写法。
import { describe, expect, it } from 'vitest';
import { javaSymbols } from './java-symbols.ts';

describe('javaSymbols', () => {
  it('找出类型、方法和字段的行段', () => {
    const text = [
      'public class A {',
      '  public int x = 1;',
      '  void m() {',
      '    return;',
      '  }',
      '}',
    ].join('\n');
    const symbols = javaSymbols(text);
    expect(symbols).toEqual(
      expect.arrayContaining([
        { name: 'A', startLine: 1, endLine: 6 },
        { name: 'x', startLine: 2, endLine: 2 },
        { name: 'm', startLine: 3, endLine: 5 },
      ]),
    );
  });

  it('不把 return 语句里的调用当成方法声明', () => {
    const text = ['class A {', '  Foo m() {', '    return actInteract( npc );', '  }', '}'].join(
      '\n',
    );
    expect(javaSymbols(text).map((symbol) => symbol.name)).not.toContain('actInteract');
  });
});
