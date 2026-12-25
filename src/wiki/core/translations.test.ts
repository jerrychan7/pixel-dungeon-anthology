import { expect, test } from 'vitest';
import { LANGUAGE_CODES } from '@shared/languages';
import { common } from './draft';
import { draftText } from './draft-format';
import { wikiComplete, wikiTexts } from './translations';

test('英文和简体中文是译全的，没有任何译文的语言不是', () => {
  expect(wikiComplete('en')).toBe(true);
  expect(wikiComplete('zh-Hans')).toBe(true);
  for (const code of LANGUAGE_CODES.filter((one) => common.home[one] === undefined)) {
    expect([code, wikiComplete(code)]).toEqual([code, false]);
  }
});

test('没有译文时用英文，按数量选形式', () => {
  const entry = { en: { one: 'turn', other: 'turns' }, 'zh-Hans': '回合' };
  expect(draftText(entry, 'zh-Hans', 1)).toBe('回合');
  expect(draftText(entry, 'ru', 1)).toBe('turn');
  expect(draftText(entry, 'ru', 2)).toBe('turns');
  const ru = { ...entry, ru: { one: 'ход', few: 'хода', many: 'ходов', other: 'хода' } };
  expect([1, 2, 5].map((n) => draftText(ru, 'ru', n))).toEqual(['ход', 'хода', 'ходов']);
});

test('text-rules.ts 里写了不存在的键时抛错', () => {
  const rules = [{ files: [], digest: '', keys: ['b'] }];
  expect(() => wikiTexts('wiki/none', { a: 'x' }, rules)).toThrow('b');
});
