// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'AlarmTrap.trigger': ['remixed', 'AlarmTrap_Desc'],
  'LightningTrap.name': ['remixed', 'LightningTrap_Name'],
  'LightningTrap.onDeath': {
    from: ['remixed', 'LightningTrap_Desc'],
    edits: [
      [
        'kerana ada nyahcas dari perangkap panahan kiliat...',
        'oleh nyahcas perangkap panahan kilat...',
      ],
    ],
    reason: '来源漏了意思或句子不通',
  },
} satisfies TranslationSources<typeof en>;
