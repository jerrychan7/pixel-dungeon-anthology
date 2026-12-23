// 每条波兰语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'AlarmTrap.trigger': ['shattered', 'levels.traps.alarmtrap.alarm'],
  'LightningTrap.name': {
    own: '自译，未经母语者审校',
  },
  'LightningTrap.onDeath': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
