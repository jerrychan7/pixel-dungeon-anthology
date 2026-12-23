// 每条乌克兰语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'AlarmTrap.trigger': {
    from: ['shattered', 'levels.traps.alarmtrap.alarm'],
    edits: [['пронизуючий', 'пронизливий']],
    reason: '对照英文核对后改正',
  },
  'LightningTrap.name': ['remixed', 'LightningTrap_Name'],
  'LightningTrap.onDeath': {
    from: ['remixed', 'LightningTrap_Desc'],
    edits: [['прибило розрядом ', 'вбиває розряд ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
} satisfies TranslationSources<typeof en>;
