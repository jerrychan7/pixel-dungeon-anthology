// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'ItemSlot.empty': ['shattered', 'items.kindofweapon.empty'],
  'ItemSlot.depth': { own: '本项目自写的文字' },
  'ItemSlot.strength': { own: '本项目自写的文字' },
  'ItemSlot.strengthTypical': { own: '本项目自写的文字' },
  'ItemSlot.tooHeavy': { own: '本项目自写的文字' },
  'ItemSlot.level': { own: '本项目自写的文字' },
  'ItemSlot.equipped': { own: '本项目自写的文字' },
  'ItemSlot.cursed': { own: '本项目自写的文字' },
  'ItemSlot.unidentified': { own: '本项目自写的文字' },
  'ItemSlot.durability': { own: '本项目自写的文字' },
  'ItemSlot.broken': { own: '本项目自写的文字' },
  'ItemSlot.separator': { own: '本项目自写的文字' },
} satisfies TranslationSources<typeof en>;
