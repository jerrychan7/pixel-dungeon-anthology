// 引用片段里的项：按逗号拆项，行号段与符号名各怎么解释，以及查询时锚点与片段怎么算匹配。
import { describe, expect, it } from 'vitest';
import {
  hasSymbolItems,
  itemName,
  itemRange,
  itemsMatch,
  lineItem,
  splitItems,
  symbolItem,
} from './items.ts';

describe('splitItems', () => {
  it('空片段返回空数组，只有空白也一样', () => {
    expect(splitItems('')).toEqual([]);
    expect(splitItems('   ')).toEqual([]);
  });

  it('按逗号拆成多项', () => {
    expect(splitItems('ready,actInteract')).toEqual(['ready', 'actInteract']);
  });

  it('去掉每一项两边的空白', () => {
    expect(splitItems('ready, actInteract')).toEqual(['ready', 'actInteract']);
    expect(splitItems('  ready , actInteract  ')).toEqual(['ready', 'actInteract']);
  });

  it('URL 编码的项解码', () => {
    expect(splitItems('a%20b,c')).toEqual(['a b', 'c']);
    expect(splitItems(encodeURIComponent('引用怎么写'))).toEqual(['引用怎么写']);
  });
});

describe('hasSymbolItems', () => {
  it('只有行号段的片段没有符号项', () => {
    expect(hasSymbolItems('L465-L470')).toBe(false);
    expect(hasSymbolItems('L1,L2-L3')).toBe(false);
  });

  it('有符号名的片段有符号项，带行段的符号名也算', () => {
    expect(hasSymbolItems('ready')).toBe(true);
    expect(hasSymbolItems('ready:466-470')).toBe(true);
  });

  it('行号段与符号名混写时有符号项', () => {
    expect(hasSymbolItems('L1-L2,ready')).toBe(true);
  });

  it('空片段没有符号项', () => {
    expect(hasSymbolItems('')).toBe(false);
  });
});

describe('lineItem', () => {
  it('单个行号：起止是同一行', () => {
    expect(lineItem('L12')).toEqual([12, 12]);
  });

  it('行号段：拆出起始行', () => {
    expect(lineItem('L12-L15')).toEqual([12, 15]);
  });

  it('不是行号段时返回 null', () => {
    expect(lineItem('ready')).toBeNull();
  });

  it('没有 L 前缀的数字不算行号段', () => {
    expect(lineItem('12')).toBeNull();
    expect(lineItem('12-15')).toBeNull();
  });
});

describe('symbolItem', () => {
  it('只写名字时行段是 null', () => {
    expect(symbolItem('ready')).toEqual({ name: 'ready', range: null });
  });

  it('名字带行段时拆出行段', () => {
    expect(symbolItem('ready:466-470')).toEqual({ name: 'ready', range: [466, 470] });
  });

  it('冒号后面不是「起-止」两个数字时返回 null', () => {
    expect(symbolItem('ready:466')).toBeNull();
  });

  it('空项返回 null', () => {
    expect(symbolItem('')).toBeNull();
  });
});

describe('itemName 与 itemRange', () => {
  it('带行段的符号项：名字与行段分开取', () => {
    expect(itemName('ready:466-470')).toBe('ready');
    expect(itemRange('ready:466-470')).toEqual([466, 470]);
  });

  it('行号段项的行段', () => {
    expect(itemRange('L12-L15')).toEqual([12, 15]);
  });

  it('没写行段的项没有行段，名字就是它自己', () => {
    expect(itemName('ready')).toBe('ready');
    expect(itemRange('ready')).toBeNull();
  });
});

describe('itemsMatch', () => {
  it('片段只写符号名时，命中锚点里带行段的同名项', () => {
    expect(itemsMatch('ready:466-470', 'ready')).toBe(true);
    expect(itemsMatch('ready:466-470', 'actInteract')).toBe(false);
  });

  it('片段写行号段时，与锚点里的行段有交集就命中', () => {
    expect(itemsMatch('ready:466-470', 'L466-L470')).toBe(true);
    expect(itemsMatch('ready:466-470', 'L468-L480')).toBe(true);
    expect(itemsMatch('ready:466-470', 'L471-L480')).toBe(false);
  });

  it('片段写带行段的符号名时，要与锚点里的项完全相同才命中', () => {
    expect(itemsMatch('ready:466-470', 'ready:100-200')).toBe(false);
  });

  it('锚点有多项时，命中其中一项就算命中', () => {
    expect(itemsMatch('ready,actInteract', 'actInteract')).toBe(true);
    expect(itemsMatch('ready,actInteract', 'ready')).toBe(true);
  });

  it('锚点里分开写的行号段与符号名互不绑定', () => {
    expect(itemsMatch('L465-L573,getName', 'L500-L510')).toBe(true);
    expect(itemsMatch('L465-L573', 'getName')).toBe(false);
  });

  it('片段是 URL 编码的，解码后再比', () => {
    expect(itemsMatch('引用怎么写', encodeURIComponent('引用怎么写'))).toBe(true);
  });
});
