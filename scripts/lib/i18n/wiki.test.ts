import { describe, expect, test } from 'vitest';
import { entryProblems, seoProblems, textWidth, unusedWikiKeys } from './wiki.ts';

test('占位符、复数形式、数字和空白的问题认得出来', () => {
  const turns = { one: '{n} turn', other: '{n} turns' };
  const ru = { one: '{n} ход', few: '{n} хода', many: '{n} ходов', other: '{n} хода' };
  expect(entryProblems(turns, ru, 'ru')).toEqual([]);
  expect(entryProblems('{n} turns left', ru, 'ru')).toEqual([]);
  expect(entryProblems(turns, '{n} 回合', 'zh-Hans')).toEqual([]);
  expect(entryProblems(turns, '{n}', 'ru')).toEqual([
    '要按数量写这几种形式：one、few、many、other',
  ]);
  expect(entryProblems(turns, { other: '{n}' }, 'de')).toEqual(['缺复数形式 one']);
  expect(entryProblems('Floor {depth}', 'Этаж {floor}', 'ru')).toEqual([
    '占位符和英文不一样：英文是 {depth}',
  ]);
  expect(entryProblems('Hits', { one: 'a', other: 'b' }, 'de')).toEqual([
    '句子里没有 {n} 或 {count}，不能按数量分形式',
  ]);
  expect(entryProblems('Twice', '2 mal', 'de')).toEqual(['句子里不直接写数字，数字由占位符填']);
  expect(entryProblems('Gold', ' ', 'de')).toEqual(['译文是空的']);
});

describe('页面标题和描述', () => {
  test('宽度按中文字算 2、字母算 1', () => {
    expect(textWidth('地牢 ab：')).toBe(9);
  });

  test('太长、太短和重复的报出来', () => {
    const description = 'x'.repeat(80);
    const seo = {
      anthology: { short: 'A' },
      armor: { title: 'Armor', description },
      rings: { title: 'Armor', description: 'short' },
      food: { title: 'y'.repeat(70), description: `${description}.` },
    };
    const found = seoProblems(seo, { page: { home: 'Wiki' } }, 'de');
    expect(found.map((one) => one.split(' ')[0])).toEqual([
      'rings.description',
      'rings.title',
      'food.title',
    ]);
  });

  test('标题不以页面名开头的报出来', () => {
    const seo = { armor: { title: 'All the armor', description: 'x'.repeat(80) } };
    const found = seoProblems(seo, { page: { home: 'Wiki', armor: 'Armor' } }, 'de');
    expect(found).toEqual(['armor.title 要以页面名「Armor」开头：All the armor']);
  });
});

test('没人用的键找得出来，拼出来的键算用到', () => {
  const code = "text('a'); draft.b; text(`page.${page}`); seo(`${page}.title`);";
  const keys = ['a', 'b', 'page.food', 'food.title', 'accuracyNote', 'c'];
  expect(unusedWikiKeys(keys, [code, 'text(`${head}Note`)'])).toEqual(['c']);
});
