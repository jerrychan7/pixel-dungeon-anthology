// 每个英文词条出自原版哪里，测试按它逐条核对。新写的。

import type { JavaSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'AlarmTrap.trigger': ['levels/traps/AlarmTrap', 'trigger()'],
  'LightningTrap.name': ['levels/traps/LightningTrap', 'name'],
  'LightningTrap.onDeath': ['levels/traps/LightningTrap', 'trigger()'],
} satisfies JavaSources<typeof en>;
