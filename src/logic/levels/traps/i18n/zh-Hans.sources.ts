// 每条简体中文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'AlarmTrap.trigger': ['shattered', 'levels.traps.alarmtrap.alarm'],
  'LightningTrap.name': ['espd', 'levels.traps.lightningtrap.name'],
  'LightningTrap.onDeath': {
    from: ['espd', 'levels.traps.lightningtrap.ondeath'],
    edits: [['...', '……']],
    reason: '标点统一成中文写法',
  },
} satisfies TranslationSources<typeof en>;
