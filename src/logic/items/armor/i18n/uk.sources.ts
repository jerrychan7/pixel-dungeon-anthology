// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Armor.equipCursed': {
    from: ['remixed', 'Armor_EquipCursed'],
    edits: [
      ['%s ', '{item}: '],
      ['твою шкіру', 'тебе'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Armor.identify': {
    own: '自译，未经母语者审校',
  },
  'Armor.broken': {
    own: '自译，未经母语者审校',
  },
  'Armor.incompatible': {
    from: ['shattered', 'items.armor.armor.incompatible'],
    edits: [
      ['Несумісність ', 'Взаємодія '],
      ['з цього ', 'на цьому '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Armor.enchanted': {
    own: '自译，未经母语者审校',
  },
  'Armor.absorb': {
    own: '自译，未经母语者审校',
  },
  'Armor.encumberedWorn': {
    own: '自译，未经母语者审校',
  },
  'Armor.encumberedUnworn': {
    own: '自译，未经母语者审校',
  },
  'Armor.typical': {
    own: '自译，未经母语者审校',
  },
  'Armor.tooHeavy': {
    from: ['shattered', 'items.armor.armor.probably_too_heavy'],
    edits: [['Здається, ', 'Мабуть, ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Armor.wearing': {
    own: '自译，未经母语者审校',
  },
  'Armor.wearingCursed': {
    own: '自译，未经母语者审校',
  },
  'Armor.lurking': {
    own: '自译，未经母语者审校',
  },
  'ClassArmor.lowHealth': {
    own: '自译，未经母语者审校',
  },
  'ClassArmor.notEquipped': {
    own: '自译，未经母语者审校',
  },
  'ClassArmor.info': ['remixed', 'ClassArmor_Desc'],
  'ClothArmor.name': {
    own: '自译，未经母语者审校',
  },
  'ClothArmor.info': {
    own: '自译，未经母语者审校',
  },
  'HuntressArmor.noEnemies': ['shattered', 'items.armor.huntressarmor.no_enemies'],
  'HuntressArmor.notHuntress': {
    own: '自译，未经母语者审校',
  },
  'HuntressArmor.name': ['remixed', 'HuntressArmor_Name'],
  'HuntressArmor.info': {
    own: '自译，未经母语者审校',
  },
  'LeatherArmor.name': ['shattered', 'items.armor.leatherarmor.name'],
  'LeatherArmor.info': {
    own: '自译，未经母语者审校',
  },
  'MageArmor.notMage': {
    own: '自译，未经母语者审校',
  },
  'MageArmor.name': {
    own: '自译，未经母语者审校',
  },
  'MageArmor.info': {
    own: '自译，未经母语者审校',
  },
  'MailArmor.name': ['shattered', 'items.armor.mailarmor.name'],
  'MailArmor.info': ['shattered', 'items.armor.mailarmor.desc'],
  'PlateArmor.name': {
    own: '自译，未经母语者审校',
  },
  'PlateArmor.info': ['shattered', 'items.armor.platearmor.desc'],
  'RogueArmor.fov': {
    own: '自译，未经母语者审校',
  },
  'RogueArmor.notRogue': {
    own: '自译，未经母语者审校',
  },
  'RogueArmor.name': {
    own: '自译，未经母语者审校',
  },
  'RogueArmor.prompt': {
    own: '自译，未经母语者审校',
  },
  'RogueArmor.info': {
    own: '自译，未经母语者审校',
  },
  'ScaleArmor.name': {
    own: '自译，未经母语者审校',
  },
  'ScaleArmor.info': ['shattered', 'items.armor.scalearmor.desc'],
  'WarriorArmor.notWarrior': {
    own: '自译，未经母语者审校',
  },
  'WarriorArmor.name': {
    own: '自译，未经母语者审校',
  },
  'WarriorArmor.prompt': {
    own: '自译，未经母语者审校',
  },
  'WarriorArmor.info': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
