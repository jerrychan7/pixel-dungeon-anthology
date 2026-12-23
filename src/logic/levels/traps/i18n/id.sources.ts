// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'AlarmTrap.trigger': {
    from: ['shattered', 'levels.traps.alarmtrap.alarm'],
    edits: [
      [
        'menimbulkan suara kencang yang menggema di seluruh terungku!',
        'mengeluarkan bunyi nyaring yang bergema di seluruh dungeon!',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'LightningTrap.name': ['remixed', 'LightningTrap_Name'],
  'LightningTrap.onDeath': {
    from: ['remixed', 'LightningTrap_Desc'],
    edits: [['Anda tersambar hingga terbunuh oleh', 'Kamu terbunuh oleh sengatan']],
    reason: '对照英文订正并统一术语',
  },
} satisfies TranslationSources<typeof en>;
