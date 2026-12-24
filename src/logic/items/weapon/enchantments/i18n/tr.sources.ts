// 每条土耳其语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Death.name': ['shattered', 'items.weapon.enchantments.grim.name'],
  'Fire.name': {
    from: ['shattered', 'items.weapon.enchantments.blazing.name'],
    edits: [['yakıcı %s', 'alevli {item}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Horror.name': {
    from: ['shattered', 'items.weapon.enchantments.eldritch.name'],
    edits: [['korkunç %s', 'ürkünç {item}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Instability.name': ['shattered', 'items.weapon.enchantments.unstable.name'],
  'Leech.name': ['shattered', 'items.weapon.enchantments.vampiric.name'],
  'Luck.name': ['shattered', 'items.weapon.enchantments.lucky.name'],
  'Paralysis.name': { own: '自译，未经母语者审校' },
  'Poison.name': ['shattered', 'items.weapon.enchantments.venomous.name'],
  'Shock.name': ['shattered', 'items.weapon.enchantments.shocking.name'],
  'Slowness.name': {
    from: ['shattered', 'items.weapon.enchantments.chilling.name'],
    edits: [['üşütücü %s', 'buz gibi {item}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Tempering.name': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
