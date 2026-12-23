import { describe, expect, test } from 'vitest';
import { LANGUAGE_CODES } from '../../../src/shared/languages.ts';
import { compareBaseline } from './glossary-lines.ts';
import { glossaryOf, markdown, merge, type TermEntry, uses, violations } from './glossary.ts';

const entries: TermEntry[] = [
  { en: 'Scroll of Upgrade', category: '物品', tr: { 'zh-Hans': ['升级卷轴'] } },
  {
    en: 'upgrade',
    category: '机制用词',
    pattern: String.raw`\bupgrad\w*`,
    tr: { 'zh-Hans': ['升级'] },
  },
  { en: 'water', category: '地形', sentences: false, tr: { 'zh-Hans': ['水潭'] } },
];

function check(en: string, text: string, list = entries) {
  return violations('zh-Hans', [{ where: 'a:K.x', en, text }], list).map((one) => one.term);
}

test('长的术语认过的那段英文，不再给短的认', () => {
  expect(check('A Scroll of Upgrade.', '一张升级卷轴。')).toEqual([]);
  expect(check('Upgrade it.', '强化它。')).toEqual(['upgrade']);
});

test('常有别的意思的词只核对整条名字', () => {
  expect(check('Drink water.', '喝水。')).toEqual([]);
  expect(check('Water', '水')).toEqual(['water']);
  expect(check('{water} flows', '流动')).toEqual([]);
});

test('登记了原因的地方不报', () => {
  const list: TermEntry[] = [
    {
      en: 'upgrade',
      category: '机制用词',
      tr: { 'zh-Hans': ['升级'] },
      except: [{ lang: 'zh-Hans', where: 'a:*', reason: '台词' }],
    },
  ];
  expect(check('Upgrade', '强化', list)).toEqual([]);
});

test('有词形变化的语言按词干找', () => {
  expect(uses('ru', 'зелье силы', ['сила'])).toBe(false);
  expect(uses('ru', 'свитки улучшения', ['улучшение'])).toBe(true);
  expect(uses('zh-Hans', '卷', ['卷轴'])).toBe(false);
  expect(uses('fr', 'des perles de rosée', ['perle de rosée'])).toBe(true);
});

test('变体表按语言盖住基础表，新词追加', () => {
  const merged = merge(entries, [
    { en: 'water', category: '地形', tr: { ja: ['水'] } },
    { en: 'alchemy', category: '机制用词', tr: {} },
  ]);
  expect(merged.map((one) => one.en)).toEqual(['Scroll of Upgrade', 'upgrade', 'water', 'alchemy']);
  expect(merged[2]?.tr).toEqual({ 'zh-Hans': ['水潭'], ja: ['水'] });
});

test('记录里的不一致只许减少', () => {
  const lines = new Map([['zh-Hans', [{ where: 'a:K.x', en: 'Upgrade', text: '强化' }]]]);
  expect(compareBaseline([], lines, entries).more).toHaveLength(1);
  expect(compareBaseline(['zh-Hans a:K.x upgrade'], lines, entries)).toEqual({
    more: [],
    gone: [],
  });
  expect(compareBaseline(['zh-Hans a:K.y upgrade'], lines, entries).gone).toHaveLength(1);
});

describe('仓库里的表', () => {
  const table = glossaryOf();

  test('同类别同英文只有一条，语言代码都在语言表里，译法不为空', () => {
    const ids = table.map((one) => `${one.category} ${one.en.toLowerCase()}`);
    expect(new Set(ids).size).toBe(ids.length);
    const wrong = table.flatMap((one) =>
      Object.entries(one.tr)
        .filter(
          ([lang, forms]) =>
            !LANGUAGE_CODES.some((code) => code === lang) ||
            forms.length === 0 ||
            forms.some((form) => form.trim() === ''),
        )
        .map(([lang]) => `${one.en} ${lang}`),
    );
    expect(wrong).toEqual([]);
  });

  test('排成 Markdown 按类别分节', () => {
    expect(markdown(table, ['ja'])).toContain('## 机制用词');
  });
});

test('转小写按那种语言的规则，土耳其语的词形按词干找', () => {
  expect(uses('tr', 'İksir içtin.', ['iksir'])).toBe(true);
  expect(uses('tr', 'Yüzüğü aldın.', ['yüzük'])).toBe(true);
  expect(uses('hu', 'gyűrűt', ['gyűrű'])).toBe(true);
});
