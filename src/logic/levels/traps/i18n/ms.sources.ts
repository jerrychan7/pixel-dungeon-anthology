// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'AlarmTrap.trigger': ['remixed', 'AlarmTrap_Desc'],
  'LightningTrap.name': {
    from: ['remixed', 'LightningTrap_Name'],
    edits: [['panahan kilat', 'kilat']],
    reason: '对照英文订正并统一术语',
  },
  'LightningTrap.onDeath': {
    from: ['remixed', 'LightningTrap_Desc'],
    edits: [
      ['kerana ada nyahcas dari perangkap panahan kiliat...', 'oleh nyahcas perangkap kilat...'],
    ],
    reason: '对照英文订正并统一术语',
  },
} satisfies TranslationSources<typeof en>;
