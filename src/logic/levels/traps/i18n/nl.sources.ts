// 每条Nederlands出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'AlarmTrap.trigger': ['shattered', 'levels.traps.alarmtrap.alarm'],
  'LightningTrap.name': {
    from: ['remixed', 'LightningTrap_Name'],
    edits: [['Bliksemval', 'bliksemval']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'LightningTrap.onDeath': ['remixed', 'LightningTrap_Desc'],
} satisfies TranslationSources<typeof en>;
