import { LANGUAGE_CODES, languageInfo } from '@shared/languages';
import { expect, test } from 'vitest';
import { isUnreviewed, languageLabel } from './language-label';

test('未完成的标出比例，完整的只写名字', () => {
  // 自己给一项资料：语言表里哪些语言还没译完会变。
  expect(languageLabel('it', 42, { name: 'Italiano', complete: false, direction: 'ltr' })).toBe(
    'Italiano (42%)',
  );
  expect(languageLabel('zh-Hans', 100)).toBe('简体中文');
});

test('除英文和简体中文以外，有译文的语言都标着未经母语者审校', () => {
  // 名单从语言表读：新语言标了 complete 却漏写 unreviewed 时这里失败。
  const unmarked = LANGUAGE_CODES.filter(
    (code) =>
      languageInfo(code).complete && code !== 'en' && code !== 'zh-Hans' && !isUnreviewed(code),
  );
  expect(unmarked).toEqual([]);
  expect([isUnreviewed('en'), isUnreviewed('zh-Hans')]).toEqual([false, false]);
});

test('从右往左的语言名后面的百分比固定从左往右', () => {
  expect(languageLabel('ar', 80, { name: 'العربية', complete: false, direction: 'rtl' })).toBe(
    'العربية (\u206680%\u2069)',
  );
});
