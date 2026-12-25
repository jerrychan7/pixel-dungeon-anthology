// 敌人数标签的读屏名称分单数和复数。新写的。

import { setLanguage } from '@shared/i18n';
import { t } from '@ui/hud/i18n';
import { expect, test } from 'vitest';
import { loadTestLanguage } from '../testing/messages';

const named = (count: number): string => t('DangerIndicator.visibleEnemies', { count });

test('英文里一个敌人用单数', () => {
  setLanguage('en');
  expect([1, 3].map(named)).toEqual(['1 visible enemy', '3 visible enemies']);
});

test.each([
  ['be', ['1 бачны вораг', '2 бачныя ворагі', '5 бачных ворагаў']],
  ['eo', ['1 videbla malamiko', '2 videblaj malamikoj', '5 videblaj malamikoj']],
] as const)('%s 按数量选形式', async (code, expected) => {
  await loadTestLanguage(code);
  expect([1, 2, 5].map(named)).toEqual(expected);
  setLanguage('en');
});
