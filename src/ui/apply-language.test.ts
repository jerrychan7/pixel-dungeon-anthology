import { afterEach, expect, test } from 'vitest';
import { messagesOf } from '@logic/testing/use-language';
import { language, textDirection } from '@shared/i18n';
import { createSettings } from '@platform/Settings';
import { actionLabel } from './action-label';
import { chooseLanguage, useLanguage } from './apply-language';
import { sentence } from './hud/log-lines';

const root = { lang: '', dir: '' };

afterEach(() => {
  useLanguage('en', {}, root);
});

const choose = (
  search: string,
  settings = createSettings(null, 'original'),
  preferred = ['en-US'],
) => chooseLanguage(search, settings, preferred, ['zh-Hans', 'ja']);

test('地址里的参数记进设置，下次不带参数也生效；原来的 zh 认成 zh-Hans', () => {
  const settings = createSettings(null, 'original');
  expect(choose('', settings)).toEqual({ language: 'en', search: null });
  expect(choose('?lang=zh&x=1', settings)).toEqual({ language: 'zh-Hans', search: '?x=1' });
  expect(settings.language()).toBe('zh-Hans');
  expect(choose('', settings)).toEqual({ language: 'zh-Hans', search: null });
  expect(choose('?lang=en', settings).language).toBe('en');
  settings.setLanguage('zh');
  expect(choose('', settings).language).toBe('zh-Hans');
});

test('没选过时按浏览器语言挑：中文浏览器默认简体，译全的语言才自动选', () => {
  const settings = createSettings(null, 'original');
  const auto = (...preferred: string[]) => choose('', settings, preferred).language;
  expect(auto('zh-CN')).toBe('zh-Hans');
  expect(auto('zh')).toBe('zh-Hans');
  expect(auto('ja-JP', 'zh')).toBe('ja');
  // 没有译全的语言跳过，取列表里下一个能自动选的。
  expect(auto('it-IT', 'zh')).toBe('zh-Hans');
  expect(auto('it-IT')).toBe('en');
  expect(auto('en-US', 'zh-CN')).toBe('en');
  // 列的是繁体时，后面只写 zh 的那一项不算简体。
  expect(auto('zh-TW', 'zh', 'en')).toBe('en');
  // 自动选的结果不记进设置。
  expect(settings.language()).toBeNull();
  expect(choose('?lang=zh_CN').language).toBe('zh-Hans');
});

test('选过以后记住选择，浏览器语言换了也不跟着换', () => {
  const stored = new Map<string, string>();
  const storage = {
    getItem: (key: string) => stored.get(key) ?? null,
    setItem: (key: string, value: string) => void stored.set(key, value),
  };
  // 语言列表里选中时只做这一步。
  createSettings(storage, 'original').setLanguage('ja');
  expect(choose('', createSettings(storage, 'original'), ['zh-CN']).language).toBe('ja');
  createSettings(storage, 'original').setLanguage('en');
  expect(choose('', createSettings(storage, 'original'), ['zh-CN']).language).toBe('en');
});

test('手动可以选未完成的语言；没有译文的语言不认、不记', () => {
  const settings = createSettings(null, 'original');
  expect(choose('?lang=ja', settings).language).toBe('ja');
  expect(choose('?lang=fr', settings).language).toBe('ja');
  expect(settings.language()).toBe('ja');
  expect(choose('?lang=test', settings)).toEqual({ language: 'test', search: null });
  expect(settings.language()).toBe('ja');
});

test('dir=rtl 只让测试语言从右往左', () => {
  choose('?lang=test&dir=rtl');
  useLanguage('test', {}, root);
  expect([root.lang, root.dir]).toEqual(['en', 'rtl']);
  useLanguage('zh-Hans', {}, root);
  expect(root.dir).toBe('ltr');
  choose('?lang=test');
  useLanguage('test', {}, root);
  expect(root.dir).toBe('ltr');
});

test('根元素标语言和书写方向', () => {
  useLanguage('zh-Hans', messagesOf('zh-Hans'), root);
  expect([
    language(),
    root.lang,
    textDirection(),
    actionLabel('DRINK'),
    actionLabel('WAVE'),
  ]).toEqual(['zh-Hans', 'zh-Hans', 'ltr', '饮用', 'WAVE']);
  expect(root.dir).toBe('ltr');
  useLanguage('he', {}, root);
  expect([root.lang, root.dir, actionLabel('DRINK')]).toEqual(['he', 'rtl', 'DRINK']);
});

test('按语言补句末标点，已经有标点的不补', () => {
  expect(sentence('You see 力量药水')).toBe('You see 力量药水.');
  useLanguage('zh-Hans', {}, root);
  expect(sentence('你获得了 gold')).toBe('你获得了 gold。');
  expect(sentence('New badge: hero')).toBe('New badge: hero.');
  expect(sentence('你现在有了力量药水')).toBe('你现在有了力量药水。');
  expect(sentence('你漂浮到了空中！')).toBe('你漂浮到了空中！');
  expect(sentence('You float into the air!')).toBe('You float into the air!');
  useLanguage('ar', {}, root);
  for (const ending of ['؟', '،', '؛', '۔', '.', '.\u2069', '؟\u2069\u2069']) {
    expect(sentence(`علاج${ending}`)).toBe(`علاج${ending}`);
  }
  expect(sentence('\u2068علاج\u2069')).toBe('\u2068علاج\u2069.');
});

test('希伯来语直引号前面有句末标点时算收尾，别的语言不认直引号', () => {
  useLanguage('he', {}, root);
  const quoted = '"הקורבן שלך ראוי, וראויה גם נשמתך!"';
  expect(sentence(quoted)).toBe(quoted);
  expect(sentence('"טוב.\u2069"')).toBe('"טוב.\u2069"');
  expect(sentence('קראת "שלום"')).toBe('קראת "שלום".');
  for (const code of ['en', 'ar', 'de'] as const) {
    useLanguage(code, {}, root);
    expect(sentence('He said "no!"')).toContain('He said "no!".');
  }
});

test('从右往左时整句是英文的日志两边加隔离符，句点留在英文右端', () => {
  useLanguage('he', {}, root);
  expect(sentence('you die')).toBe('\u2068You die.\u2069');
  expect(sentence('You die...')).toBe('\u2068You die...\u2069');
  // 已经加过的不再加；有本地文字的句子按页面方向排。
  expect(sentence('\u2068You die.\u2069')).toBe('\u2068You die.\u2069');
  expect(sentence('DM-300 מתקן את עצמו!')).toBe('DM-300 מתקן את עצמו!');
  expect(sentence('\u2068גיבור\u2069: "\u2068שלום\u2069" ')).toBe(
    '\u2068גיבור\u2069: "\u2068שלום\u2069" ',
  );
  useLanguage('de', {}, root);
  expect(sentence('you die')).toBe('You die.');
});
