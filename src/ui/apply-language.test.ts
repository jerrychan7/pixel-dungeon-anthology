import { afterEach, expect, test } from 'vitest';
import { messagesOf } from '@logic/testing/use-language';
import { language, textDirection } from '@shared/i18n';
import { createSettings } from '@platform/Settings';
import { actionLabel } from './action-label';
import { chooseLanguage, useLanguage } from './apply-language';
import { sentence } from './hud/log-lines';

const root = { lang: '' };

afterEach(() => {
  useLanguage('en', {}, root);
});

const choose = (search: string, settings = createSettings(null), preferred = ['en-US']) =>
  chooseLanguage(search, settings, preferred, ['zh-Hans', 'ja']);

test('地址里的参数记进设置，下次不带参数也生效；原来的 zh 认成 zh-Hans', () => {
  const settings = createSettings(null);
  expect(choose('', settings)).toEqual({ language: 'en', search: null });
  expect(choose('?lang=zh&x=1', settings)).toEqual({ language: 'zh-Hans', search: '?x=1' });
  expect(settings.language()).toBe('zh-Hans');
  expect(choose('', settings)).toEqual({ language: 'zh-Hans', search: null });
  expect(choose('?lang=en', settings).language).toBe('en');
  settings.setLanguage('zh');
  expect(choose('', settings).language).toBe('zh-Hans');
});

test('没选过时按浏览器语言挑；文字还没迁完，现在简体也不自动选', () => {
  const auto = (...preferred: string[]) => choose('', createSettings(null), preferred).language;
  expect(auto('zh-CN')).toBe('en');
  expect(auto('ja-JP', 'zh')).toBe('en');
  expect(choose('?lang=zh_CN').language).toBe('zh-Hans');
});

test('手动可以选未完成的语言；没有译文的语言不认、不记', () => {
  const settings = createSettings(null);
  expect(choose('?lang=ja', settings).language).toBe('ja');
  expect(choose('?lang=fr', settings).language).toBe('ja');
  expect(settings.language()).toBe('ja');
  expect(choose('?lang=test', settings)).toEqual({ language: 'test', search: null });
  expect(settings.language()).toBe('ja');
});

test('根元素标语言；书写方向由 textDirection 给', () => {
  useLanguage('zh-Hans', messagesOf('zh-Hans'), root);
  expect([
    language(),
    root.lang,
    textDirection(),
    actionLabel('DRINK'),
    actionLabel('PLANT'),
  ]).toEqual(['zh-Hans', 'zh-Hans', 'ltr', '饮用', 'PLANT']);
  useLanguage('he', {}, root);
  expect([root.lang, textDirection(), actionLabel('DRINK')]).toEqual(['he', 'rtl', 'DRINK']);
});

test('按语言补句末标点，已经有标点的不补', () => {
  expect(sentence('You see 力量药水')).toBe('You see 力量药水.');
  useLanguage('zh-Hans', {}, root);
  expect(sentence('你获得了 gold')).toBe('你获得了 gold。');
  expect(sentence('New badge: hero')).toBe('New badge: hero.');
  expect(sentence('你现在有了力量药水')).toBe('你现在有了力量药水。');
  expect(sentence('你漂浮到了空中！')).toBe('你漂浮到了空中！');
  expect(sentence('You float into the air!')).toBe('You float into the air!');
});
