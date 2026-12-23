import { LANGUAGE_CODES, LANGUAGES } from '@shared/languages';
import { expect, test } from 'vitest';
import { isUnreviewed, languageLabel } from './language-label';

test('未完成的标出比例，完整的只写名字', () => {
  // 没标为完整的语言还没有译文，用意大利语代表。
  expect(languageLabel('it', 42)).toBe('Italiano (42%)');
  expect(languageLabel('zh-Hans', 100)).toBe('简体中文');
});

test('除英文和简体中文以外，有译文的语言都标着未经母语者审校', () => {
  const marked = LANGUAGE_CODES.filter((code) => LANGUAGES[code].complete && isUnreviewed(code));
  expect(marked).toEqual(['zh-Hant', 'ja', 'ko', 'ru', 'de', 'fr', 'es', 'pt-BR']);
  expect([isUnreviewed('en'), isUnreviewed('zh-Hans')]).toEqual([false, false]);
});
