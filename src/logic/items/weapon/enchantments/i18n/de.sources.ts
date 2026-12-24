// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Death.name': ['shattered', 'items.weapon.enchantments.grim.name'],
  'Fire.name': ['shattered', 'items.weapon.enchantments.blazing.name'],
  'Horror.name': {
    from: ['shattered', 'items.weapon.enchantments.eldritch.name'],
    edits: [['Eldritch-%s', '%s des Schreckens']],
    reason: '仓库译文没译 Eldritch',
  },
  'Instability.name': ['shattered', 'items.weapon.enchantments.unstable.name'],
  'Leech.name': ['shattered', 'items.weapon.enchantments.vampiric.name'],
  'Luck.name': ['shattered', 'items.weapon.enchantments.lucky.name'],
  'Paralysis.name': {
    from: ['remixed', 'Paralysis_Name_0'],
    edits: [['Lähmender %s', '{item} der Lähmung']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Poison.name': {
    from: ['shattered', 'items.weapon.enchantments.venomous.name'],
    edits: [['s', 's ']],
    reason: '原译漏了空格',
  },
  'Shock.name': ['shattered', 'items.weapon.enchantments.shocking.name'],
  'Slowness.name': ['shattered', 'items.weapon.enchantments.chilling.name'],
  'Tempering.name': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
