// 每条Italiano出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'AlarmTrap.trigger': ['shattered', 'levels.traps.alarmtrap.alarm'],
  'LightningTrap.name': {
    from: ['remixed', 'LightningTrap_Name'],
    edits: [['Trappola', 'trappola']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'LightningTrap.onDeath': { own: '原译文不能直接用；自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
