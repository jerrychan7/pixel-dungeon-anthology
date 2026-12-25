// 三种外观的颜色：样式表里写成变量，这里按哪种字压在哪种底上逐对算对比度。
// 压在原版图片上的字（页首画面里的标题、石板地上的页面列表）不在这里算。

import { describe, expect, it } from 'vitest';
import { LOOKS } from '../looks';
import { TEST_ATLAS } from '../../core/testing';
import { readStyle, stylesheet } from '.';
import { spriteStyle } from './sprites';

type Colors = ReadonlyMap<string, string>;

/** selector 后面那对花括号里直接写着的变量，不含里面再套的。 */
function variables(css: string, selector: string): Map<string, string> {
  const start = css.indexOf(`${selector} {`);
  if (start < 0) {
    throw new Error(`样式表里没有 ${selector}。`);
  }
  let depth = 0;
  let own = '';
  for (const char of css.slice(start + selector.length + 1)) {
    depth += char === '{' ? 1 : char === '}' ? -1 : 0;
    if (depth === 0) {
      break;
    }
    own += depth === 1 ? char : ' ';
  }
  return new Map(
    [...own.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, name = '', value = '']) => [name, value]),
  );
}

/** 一种颜色的红、绿、蓝。值是另一个变量时跟着找。 */
function channels(colors: Colors, name: string): number[] {
  const value = colors.get(name) ?? '';
  const other = /^var\((--[\w-]+)\)$/.exec(value)?.[1];
  if (other !== undefined) {
    return channels(colors, other);
  }
  if (!/^#[0-9a-f]{6}$/.test(value)) {
    throw new Error(`${name} 是“${value}”，颜色要写成六位的 #rrggbb。`);
  }
  return [1, 3, 5].map((at) => Number.parseInt(value.slice(at, at + 2), 16) / 255);
}

/** WCAG 2 的对比度。 */
function contrast(colors: Colors, one: string, other: string): number {
  const [high = 0, low = 0] = [one, other]
    .map((name) => {
      const [r = 0, g = 0, b = 0] = channels(colors, name).map((c) =>
        c <= 0.040_45 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
      );
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    })
    .toSorted((a, b) => b - a);
  return (high + 0.05) / (low + 0.05);
}

const base = variables(readStyle('base'), ':root');
const dungeon = new Map([...base, ...variables(readStyle('dungeon'), "[data-look='dungeon']")]);
const night = new Map([...base, ...variables(readStyle('night'), "[data-look='night']")]);
const parchment = new Map([
  ...base,
  ...variables(readStyle('parchment'), "[data-look='parchment']"),
]);

const SCHEMES: Readonly<Record<string, { colors: Colors; surfaces: readonly string[] }>> = {
  // 走进地牢每个区域换一种链接的颜色。
  ...Object.fromEntries(
    [0, 1, 2, 3, 4].map((region) => [
      `走进地牢，区域 ${region}`,
      {
        colors: new Map([
          ...dungeon,
          ...variables(readStyle('dungeon'), `&[data-region='${region}']`),
        ]),
        surfaces: ['--page', '--sheet', '--raised'],
      },
    ]),
  ),
  夜读: { colors: night, surfaces: ['--page', '--raised'] },
  羊皮纸: { colors: parchment, surfaces: ['--sheet', '--raised', '--note'] },
  打印: {
    colors: new Map([
      ...base,
      ...variables(readStyle('base').split('@media print')[1] ?? '', ':root'),
    ]),
    surfaces: ['--page', '--raised'],
  },
};

describe.each(Object.entries(SCHEMES))('%s 的颜色', (name, { colors, surfaces }) => {
  const low = (pairs: readonly (readonly [string, string])[], limit: number): string[] =>
    pairs
      .map(([text, behind]) => ({ text, behind, ratio: contrast(colors, text, behind) }))
      .filter(({ ratio }) => ratio < limit)
      .map(({ text, behind, ratio }) => `${text} 压在 ${behind} 上只有 ${ratio.toFixed(2)}`);

  it('正文、小字、标题、链接和底色的对比度不低于 4.5', () => {
    const texts = ['--text', '--muted', '--strong', '--link', '--advice'];
    if (colors.has('--rubric')) {
      texts.push('--rubric');
    }
    const pairs = surfaces.flatMap((behind) => texts.map((text) => [text, behind] as const));
    expect(low([...pairs, ['--button-text', '--button']], 4.5)).toEqual([]);
  });

  it.skipIf(name === '打印')('页首、菜单、搜索框和页脚的字不低于 4.5', () => {
    const bars = ['--bar', '--menu', '--field'].flatMap((behind) => [
      ['--bar-text', behind] as const,
      ['--bar-muted', behind] as const,
    ]);
    // 页脚写在页面的底色上。
    expect(low([...bars, ['--bar-muted', '--page']], 4.5)).toEqual([]);
  });

  it.skipIf(name === '打印')('搜索框的边和焦点框不低于 3', () => {
    const focus = surfaces.map((behind) => ['--focus', behind] as const);
    expect(low([['--field-line', '--bar'], ...focus], 3)).toEqual([]);
  });
});

describe('拼出的样式表', () => {
  it('浏览器工具栏的颜色和页首的底色相同', () => {
    const bars = { dungeon, night, parchment };
    for (const { name, color } of LOOKS) {
      expect(bars[name].get('--bar'), name).toBe(color);
    }
  });

  it('没有注释，每种外观只管屏幕', () => {
    const css = stylesheet(TEST_ATLAS, []);
    expect(css).not.toContain('/*');
    for (const { name } of LOOKS) {
      expect(css).toContain(`@media screen {\n[data-look='${name}'] {`);
    }
  });
});

describe('图块的规则', () => {
  const atlas = { ...TEST_ATLAS, images: { 'items.png': [100, 200, 128, 112] as const } };
  const ref = { name: 'item-a', sheet: 'items.png', x: 32, y: 16, width: 16, height: 16 };

  it('大图地址和尺寸写一次，原图的位置每张一条，图块只写原图里的位置和不是 16 的宽高', () => {
    const lines = spriteStyle(atlas, [{ ...ref, name: 'item-b', height: 15 }, ref]).split('\n');
    expect(lines[0]).toContain(`background-image:url(../${atlas.path})!important`);
    expect(lines[0]).toContain(`calc(${atlas.width}px*var(--s))`);
    expect(lines.slice(1)).toEqual([
      '.sprite.x1{--s:1}',
      '.sprite.x3{--s:3}',
      '.sprite.x4{--s:4}',
      '.a-items,.item-a,.item-b{--l:100;--t:200}',
      '.item-a{--x:32;--y:16}',
      '.item-b{--x:32;--y:16;--h:15}',
    ]);
  });

  it('大图里没有的原图抛错', () => {
    expect(() => spriteStyle(atlas, [{ ...ref, sheet: 'x.png' }])).toThrow('大图里没有 x.png');
  });
});
