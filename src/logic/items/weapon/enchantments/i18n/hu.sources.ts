// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Death.name': {
    from: ['shattered', 'items.weapon.enchantments.grim.name'],
    edits: [['ádáz %s', 'könyörtelen {item}']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Fire.name': ['shattered', 'items.weapon.enchantments.blazing.name'],
  'Horror.name': ['shattered', 'items.weapon.enchantments.eldritch.name'],
  'Instability.name': ['shattered', 'items.weapon.enchantments.unstable.name'],
  'Leech.name': ['shattered', 'items.weapon.enchantments.vampiric.name'],
  'Luck.name': ['shattered', 'items.weapon.enchantments.lucky.name'],
  'Paralysis.name': { own: '自译，未经母语者审校' },
  'Poison.name': ['shattered', 'items.weapon.enchantments.venomous.name'],
  'Shock.name': ['shattered', 'items.weapon.enchantments.shocking.name'],
  'Slowness.name': ['shattered', 'items.weapon.enchantments.chilling.name'],
  'Tempering.name': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
