// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Death.name': ['shattered', 'items.weapon.enchantments.grim.name'],
  'Fire.name': ['shattered', 'items.weapon.enchantments.blazing.name'],
  'Horror.name': ['shattered', 'items.weapon.enchantments.eldritch.name'],
  'Instability.name': ['shattered', 'items.weapon.enchantments.unstable.name'],
  'Leech.name': ['shattered', 'items.weapon.enchantments.vampiric.name'],
  'Luck.name': ['shattered', 'items.weapon.enchantments.lucky.name'],
  'Paralysis.name': {
    from: ['remixed', 'Paralysis_Name_0'],
    edits: [['衝撃の %s', '衝撃の{item}']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Poison.name': ['shattered', 'items.weapon.enchantments.venomous.name'],
  'Shock.name': ['shattered', 'items.weapon.enchantments.shocking.name'],
  'Slowness.name': ['shattered', 'items.weapon.enchantments.chilling.name'],
  'Tempering.name': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
