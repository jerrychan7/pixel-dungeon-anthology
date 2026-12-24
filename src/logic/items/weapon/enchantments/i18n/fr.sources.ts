// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Death.name': ['shattered', 'items.weapon.enchantments.grim.name'],
  'Fire.name': {
    from: ['shattered', 'items.weapon.enchantments.blazing.name'],
    edits: [['%s ardent(e)', '{item} de feu']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Horror.name': ['shattered', 'items.weapon.enchantments.eldritch.name'],
  'Instability.name': ['shattered', 'items.weapon.enchantments.unstable.name'],
  'Leech.name': ['shattered', 'items.weapon.enchantments.vampiric.name'],
  'Luck.name': ['shattered', 'items.weapon.enchantments.lucky.name'],
  'Paralysis.name': {
    from: ['remixed', 'Paralysis_Name_0'],
    edits: [['%s Etourdissant', '{item} de paralysi']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Poison.name': {
    from: ['shattered', 'items.weapon.enchantments.venomous.name'],
    edits: [['%s venimeux/se', '{item} de venin']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Shock.name': {
    from: ['shattered', 'items.weapon.enchantments.shocking.name'],
    edits: [['%s foudroyant(e)', '{item} de foudre']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Slowness.name': {
    from: ['shattered', 'items.weapon.enchantments.chilling.name'],
    edits: [['%s glaçant(e)', '{item} de givre']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Tempering.name': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
