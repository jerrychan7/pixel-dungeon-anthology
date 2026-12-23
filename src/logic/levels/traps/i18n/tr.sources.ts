// 每条Türkçe出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'AlarmTrap.trigger': {
    from: ['shattered', 'levels.traps.alarmtrap.alarm'],
    edits: [
      [
        ' bütün zindanda yankılanan güçlü bir ses çıkardı',
        ', zindanın her yanında yankılanan tiz bir ses çıkarıyor',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'LightningTrap.name': ['remixed', 'LightningTrap_Name'],
  'LightningTrap.onDeath': {
    from: ['remixed', 'LightningTrap_Desc'],
    edits: [['Şimşek tuzağının çakmasıyla', 'Bir yıldırım tuzağına çarpılıp']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
