// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Armor.equipCursed': {
    own: '自译，未经母语者审校',
  },
  'Armor.identify': {
    own: '自译，未经母语者审校',
  },
  'Armor.broken': {
    own: '自译，未经母语者审校',
  },
  'Armor.incompatible': ['shattered', 'items.armor.armor.incompatible'],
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
    edits: [],
    reason: '首尾空白照英文',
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
  'ClassArmor.lowHealth': ['remixed', 'ClassArmor_LowHealt'],
  'ClassArmor.notEquipped': ['shattered', 'items.armor.classarmor.not_equipped'],
  'ClassArmor.info': {
    own: '自译，未经母语者审校',
  },
  'ClothArmor.name': ['shattered', 'items.armor.clotharmor.name'],
  'ClothArmor.info': ['shattered', 'items.armor.clotharmor.desc'],
  'HuntressArmor.noEnemies': ['shattered', 'items.armor.huntressarmor.no_enemies'],
  'HuntressArmor.notHuntress': ['remixed', 'HuntressArmor_NotHuntress'],
  'HuntressArmor.name': ['remixed', 'HuntressArmor_Name'],
  'HuntressArmor.info': {
    own: '自译，未经母语者审校',
  },
  'LeatherArmor.name': ['shattered', 'items.armor.leatherarmor.name'],
  'LeatherArmor.info': ['shattered', 'items.armor.leatherarmor.desc'],
  'MageArmor.notMage': ['remixed', 'MageArmor_NotMage'],
  'MageArmor.name': ['remixed', 'MageArmor_Name'],
  'MageArmor.info': {
    own: '自译，未经母语者审校',
  },
  'MailArmor.name': ['shattered', 'items.armor.mailarmor.name'],
  'MailArmor.info': ['shattered', 'items.armor.mailarmor.desc'],
  'PlateArmor.name': ['shattered', 'items.armor.platearmor.name'],
  'PlateArmor.info': ['shattered', 'items.armor.platearmor.desc'],
  'RogueArmor.fov': ['shattered', 'actors.hero.abilities.rogue.smokebomb.fov'],
  'RogueArmor.notRogue': {
    from: ['remixed', 'RogueArmor_NotRogue'],
    edits: [['łotrzyki', 'łotrzykowie']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'RogueArmor.name': {
    own: '自译，未经母语者审校',
  },
  'RogueArmor.prompt': ['shattered', 'actors.hero.abilities.rogue.smokebomb.prompt'],
  'RogueArmor.info': {
    own: '自译，未经母语者审校',
  },
  'ScaleArmor.name': ['shattered', 'items.armor.scalearmor.name'],
  'ScaleArmor.info': ['shattered', 'items.armor.scalearmor.desc'],
  'WarriorArmor.notWarrior': {
    from: ['remixed', 'WarriorArmor_NotWarrior'],
    edits: [['użyć', 'używać']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'WarriorArmor.name': ['remixed', 'WarriorArmor_Name'],
  'WarriorArmor.prompt': ['shattered', 'actors.hero.abilities.warrior.heroicleap.prompt'],
  'WarriorArmor.info': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
