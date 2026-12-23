import { afterEach, expect, test } from 'vitest';
import { language } from '@shared/i18n';
import { createSettings } from '@platform/Settings';
import { actionLabel } from './action-label';
import { applyLanguage } from './apply-language';
import { sentence } from './hud/log-lines';

const root = { lang: '' };

afterEach(() => {
  applyLanguage('?lang=en', createSettings(null), root);
});

test('没设过时是英文；地址里的参数记进设置，下次不带参数也生效', () => {
  const settings = createSettings(null);
  applyLanguage('', settings, root);
  expect([language(), root.lang, actionLabel('DRINK')]).toEqual(['en', 'en', 'DRINK']);
  expect(applyLanguage('?lang=zh&x=1', settings, root)).toBe('?x=1');
  applyLanguage('', settings, root);
  expect([language(), root.lang, actionLabel('DRINK'), actionLabel('ZAP')]).toEqual([
    'zh',
    'zh-CN',
    '饮用',
    'ZAP',
  ]);
});

test('按语言补句末标点，已经有标点的不补', () => {
  expect(sentence('You see 力量药水')).toBe('You see 力量药水.');
  applyLanguage('?lang=zh', createSettings(null), root);
  expect(sentence('你获得了 gold')).toBe('你获得了 gold。');
  expect(sentence('New badge: hero')).toBe('New badge: hero.');
  expect(sentence('你现在有了力量药水')).toBe('你现在有了力量药水。');
  expect(sentence('你漂浮到了空中！')).toBe('你漂浮到了空中！');
  expect(sentence('You float into the air!')).toBe('You float into the air!');
});
