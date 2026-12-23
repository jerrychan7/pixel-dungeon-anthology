// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'AlarmTrap.trigger': {
    from: ['remixed', 'AlarmTrap_Desc'],
    edits: [
      [
        'Perangkap itu mengeluarkan suara menusuk yang bergema di seluruh dungeons ini!',
        'Jebakan itu mengeluarkan bunyi nyaring yang bergema di seluruh dungeon!',
      ],
    ],
    reason: '术语统一',
  },
  'LightningTrap.name': ['remixed', 'LightningTrap_Name'],
  'LightningTrap.onDeath': {
    from: ['remixed', 'LightningTrap_Desc'],
    edits: [['Anda tersambar hingga terbunuh oleh', 'Kamu terbunuh oleh sengatan']],
    reason: '称呼统一成 kamu、aku',
  },
} satisfies TranslationSources<typeof en>;
