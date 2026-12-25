// 首页的小字体和跳过清单。新写的。

import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';
import { hubFontFile, hubPixelLanguage } from '../../../src/shared/hub-font.ts';
import { LANGUAGE_CODES } from '../../../src/shared/languages.ts';
import { insertVersions } from '../../hub-page.plugin.ts';
import { buildLanguages, translationModules } from '../i18n/bundle.ts';
import { isSeparate } from '../i18n/separate-dirs.ts';
import { translationFiles } from './generator.ts';
import { hubFontGenerators, hubTexts, planHubSubset } from './hub.ts';
import { missingProblems } from './subsets.ts';

const root = fileURLToPath(new URL('../../..', import.meta.url)).replace(/[/\\]$/, '');
const languages = LANGUAGE_CODES.flatMap((code) => hubPixelLanguage(code) ?? []);

test('每种用像素字体的语言一个字号，文件名以 hub- 开头', () => {
  expect(languages).toHaveLength(LANGUAGE_CODES.length - 1);
  for (const language of languages) {
    expect(language.sizes).toHaveLength(1);
    expect(hubFontFile(language)).toMatch(/^fonts\/hub-[\w-]+-(9|10)\.woff2$/);
  }
  expect(hubFontGenerators().flatMap((generator) => generator.hashed?.() ?? [])).toEqual(
    languages.map(hubFontFile),
  );
});

test.each(languages)('$id 首页要的字源字体里都有', async (language) => {
  const texts = await hubTexts(root, language);
  const subset = planHubSubset(root, language, texts);
  expect(missingProblems([subset])).toEqual([]);
  for (const char of texts.join('').replaceAll(/[\s\u2066-\u2069]/g, '')) {
    expect(subset.chars).toContain(char);
  }
  // 语言列表最后那一句开头的星号写在页面里，不在词条里。
  expect(subset.chars).toContain('*');
});

describe('首页的词条单独打包', () => {
  test('不进游戏的语言 JSON 和游戏的像素字体', async () => {
    const [built] = await buildLanguages(root);
    expect(built?.json).toBeDefined();
    expect(built?.json).not.toContain('"ui/site"');
    const [first] = languages;
    expect(first === undefined ? [] : translationFiles(first).filter(isSeparate)).toEqual([]);
  });

  test('打进脚本不算泄漏，别的目录照旧', () => {
    const own = '/r/src/ui/site/i18n/de.ts';
    const windows = 'C:\\r\\src\\ui\\site\\i18n\\ja.ts';
    const game = '/r/src/ui/windows/i18n/de.ts';
    expect(translationModules([own, windows, game])).toEqual([game]);
    expect(isSeparate('src/ui/sitemap/i18n')).toBe(false);
  });
});

test('两个版本号写进首页', () => {
  expect(
    insertVersions('__PORTED_VERSION__ v __PROJECT_VERSION__', { ported: '1', project: '2' }),
  ).toBe('1 v 2');
});
