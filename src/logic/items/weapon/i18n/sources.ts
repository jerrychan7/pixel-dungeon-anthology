// 每个英文词条出自原版哪里，测试按它逐条核对。新写的。

import type { JavaSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'Weapon.identify': ['items/weapon/Weapon', 'TXT_IDENTIFY', 0, ['item', 'result']],
  'Weapon.incompatible': ['items/weapon/Weapon', 'TXT_INCOMPATIBLE'],
  'Weapon.broken': ['items/weapon/Weapon', 'TXT_BROKEN', 0, ['item', 'str']],
} satisfies JavaSources<typeof en>;
