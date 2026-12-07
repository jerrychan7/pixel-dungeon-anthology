// 把 CodeGraph 的节点折成符号表：只收符号种类，跳过 Lombok 合成的方法。
import { describe, expect, it } from 'vitest';
import { toSymbolMap, type SymbolNode } from './codegraph.ts';

const node = (
  kind: string,
  name: string,
  startLine: number,
  endLine: number,
  docstring?: string,
): SymbolNode => ({ kind, name, startLine, endLine, docstring });

describe('toSymbolMap', () => {
  it('只收符号种类的节点', () => {
    const map = toSymbolMap([
      node('class', 'C', 1, 10),
      node('variable', 'v', 2, 2),
      node('constructor', 'C', 3, 5),
    ]);
    expect([...map.keys()]).toEqual(['C']);
  });

  it('跳过 Lombok 合成的方法', () => {
    const map = toSymbolMap([node('method', 'getInput', 11, 13, 'Lombok-generated getter')]);
    expect(map.size).toBe(0);
  });

  it('同名重载保留多个行段', () => {
    const map = toSymbolMap([node('method', 'm', 1, 2), node('method', 'm', 4, 5)]);
    expect(map.get('m')).toEqual([
      { startLine: 1, endLine: 2 },
      { startLine: 4, endLine: 5 },
    ]);
  });
});
