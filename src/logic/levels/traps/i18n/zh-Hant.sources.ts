// 每条繁体中文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'AlarmTrap.trigger': {
    from: ['shattered', 'levels.traps.alarmtrap.alarm'],
    edits: [
      ['地下城', '地牢'],
      ['盪!', '盪！'],
    ],
    reason: '按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
  },
  'LightningTrap.name': ['remixed', 'LightningTrap_Name'],
  'LightningTrap.onDeath': ['remixed', 'LightningTrap_Desc'],
} satisfies TranslationSources<typeof en>;
