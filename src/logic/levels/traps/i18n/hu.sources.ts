// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'AlarmTrap.trigger': ['shattered', 'levels.traps.alarmtrap.alarm'],
  'LightningTrap.name': {
    from: ['remixed', 'LightningTrap_Name'],
    edits: [['Villámló csapda', 'villámcsapda']],
    reason: '对照英文改正，未经母语者审校',
  },
  'LightningTrap.onDeath': {
    from: ['remixed', 'LightningTrap_Desc'],
    edits: [['A villámló csapda halálra sokkolt...', 'A villámcsapda halálra sokkolt...']],
    reason: '对照英文改正，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
