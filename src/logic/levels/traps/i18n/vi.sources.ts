// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'AlarmTrap.trigger': ['shattered', 'levels.traps.alarmtrap.alarm'],
  'LightningTrap.name': ['remixed', 'LightningTrap_Name'],
  'LightningTrap.onDeath': {
    from: ['remixed', 'LightningTrap_Desc'],
    edits: [
      [
        'Bạn đã bị giết bởi một vụ phóng điện từ bẫy sấm...',
        'Bạn đã chết vì luồng điện phóng ra từ bẫy sét...',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
