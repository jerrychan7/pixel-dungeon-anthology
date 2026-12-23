import { expect, test } from 'vitest';
import { autoLanguage, LANGUAGE_CODES, LANGUAGES, matchLanguage } from './languages';

test('地区和文字变体归到语言表里的代码', () => {
  const cases = {
    zh: 'zh-Hans',
    'zh-CN': 'zh-Hans',
    'zh-SG': 'zh-Hans',
    'zh-TW': 'zh-Hant',
    'zh-HK': 'zh-Hant',
    'zh-MO': 'zh-Hant',
    'zh-Hant': 'zh-Hant',
    'zh-Hans-TW': 'zh-Hans',
    pt: 'pt-BR',
    'pt-PT': 'pt-BR',
    'de-AT': 'de',
    'en-GB': 'en',
    iw: 'he',
    in: 'id',
    'fr-CA': 'fr',
    zh_CN: 'zh-Hans',
    zh_TW: 'zh-Hant',
    pt_BR: 'pt-BR',
  };
  for (const [tag, code] of Object.entries(cases)) {
    expect([tag, matchLanguage(tag)]).toEqual([tag, code]);
  }
  expect([matchLanguage('th'), matchLanguage('yue'), matchLanguage('')]).toEqual([
    null,
    null,
    null,
  ]);
});

test('英文以外 25 种，每个代码归到它自己', () => {
  expect(LANGUAGE_CODES).toHaveLength(26);
  for (const code of LANGUAGE_CODES) {
    expect(matchLanguage(code)).toBe(code);
  }
});

test('要求写的复数形式是 Intl.PluralRules 有的，整数用得到的都在内', () => {
  for (const code of LANGUAGE_CODES) {
    const listed: readonly string[] = LANGUAGES[code].plurals;
    const rules = new Intl.PluralRules(code);
    expect(rules.resolvedOptions().pluralCategories).toEqual(expect.arrayContaining([...listed]));
    for (let count = 0; count <= 200; count += 1) {
      expect([code, listed]).toEqual([code, expect.arrayContaining([rules.select(count)])]);
    }
  }
});

test('按浏览器语言自动选', () => {
  const auto = (...preferred: string[]) => autoLanguage(preferred, ['zh-Hans', 'ja']);
  expect(auto('zh-CN')).toBe('zh-Hans');
  expect(auto('zh')).toBe('zh-Hans');
  expect(auto('zh-SG')).toBe('zh-Hans');
  expect(auto('ja-JP', 'zh')).toBe('ja');
  expect(auto('en-GB', 'zh-CN')).toBe('en');
  expect(auto('xx', '!!', 'fr', 'ja')).toBe('ja');
  // 繁体没有译文时不退到简体。
  expect(auto('zh-TW', 'zh', 'en')).toBe('en');
  expect(auto('zh-HK', 'zh-TW', 'zh')).toBe('en');
  expect(auto('zh-TW', 'zh-CN')).toBe('zh-Hans');
  expect(autoLanguage(['zh-TW', 'zh'], ['zh-Hans', 'zh-Hant'])).toBe('zh-Hant');
  expect(autoLanguage(['zh-CN'], [])).toBe('en');
});
