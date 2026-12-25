import { describe, expect, it } from 'vitest';
import { LANGUAGE_CODES, LANGUAGES } from '@shared/languages';
import { LANGUAGE_NAMES } from './language-names';
import { relativePath } from './languages';

const SITE = 'https://example.test/sub/';
const between = (from: string, to: string): string => relativePath(SITE + from, SITE + to);

describe('relativePath', () => {
  it.each([
    ['wiki/original/potions/', 'wiki/original/zh-Hans/potions/', '../zh-Hans/potions/'],
    ['wiki/original/zh-Hans/potions/', 'wiki/original/potions/', '../../potions/'],
    ['wiki/original/potions/', 'wiki/original/potions/', './'],
    [
      'wiki/original/mechanics/combat/',
      'wiki/original/ar/mechanics/combat/',
      '../../ar/mechanics/combat/',
    ],
    [
      'wiki/original/ar/mechanics/combat/',
      'wiki/original/mechanics/combat/',
      '../../../mechanics/combat/',
    ],
  ])('从 %s 到 %s 是 %s', (from, to, expected) => {
    expect(between(from, to)).toBe(expected);
    // 照这个相对地址真的走得到目标。
    expect(new URL(expected, SITE + from).href).toBe(SITE + to);
  });

  it('部署在域名根下、地址写着 index.html 时也一样', () => {
    expect(relativePath('https://a.test/wiki/x/', 'https://a.test/wiki/ja/x/')).toBe('../ja/x/');
    expect(new URL('../ja/x/', 'https://a.test/wiki/x/index.html').pathname).toBe('/wiki/ja/x/');
  });
});

it('语言名表和语言表里的名字逐项相同', () => {
  expect(LANGUAGE_NAMES).toEqual(
    Object.fromEntries(LANGUAGE_CODES.map((code) => [code, LANGUAGES[code].name])),
  );
});
