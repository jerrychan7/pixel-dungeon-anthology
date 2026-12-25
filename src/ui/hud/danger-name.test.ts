// 敌人数标签的读屏名称分单数和复数。新写的。

import { setLanguage } from '@shared/i18n';
import { t } from '@ui/hud/i18n';
import { expect, test } from 'vitest';

test('英文里一个敌人用单数', () => {
  setLanguage('en');
  expect(t('DangerIndicator.visibleEnemies', { count: 1 })).toBe('1 visible enemy');
  expect(t('DangerIndicator.visibleEnemies', { count: 3 })).toBe('3 visible enemies');
});
