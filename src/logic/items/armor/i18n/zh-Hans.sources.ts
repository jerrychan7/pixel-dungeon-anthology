// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Armor.equipCursed': ['remixed', 'Armor_EquipCursed'],
  'Armor.identify': ['espd', 'items.armor.armor.identify'],
  'Armor.broken': { own: '自译：三家没有这句英文的现成译文' },
  'Armor.incompatible': ['shattered', 'items.armor.armor.incompatible'],
  'Armor.enchanted': ['espd', 'items.weapon.melee.relic.relicmeleeweapon.enchanted'],
  'Armor.absorb': { own: '自译：三家没有这句英文的现成译文' },
  'Armor.encumberedWorn': ['remixed', 'Armor_Info2', '\\s+'],
  'Armor.encumberedUnworn': ['espd', 'items.armor.armor.too_heavy', '\\s+'],
  'Armor.typical': { own: '自译：三家没有这句英文的现成译文' },
  'Armor.tooHeavy': { own: '自译：三家没有这句英文的现成译文' },
  'Armor.wearing': {
    from: ['remixed', 'Armor_Info7a'],
    edits: [['%2$s', '']],
    reason: '把 Armor_Info7a 几段拼成整句',
  },
  'Armor.wearingCursed': {
    from: ['remixed', 'Armor_Info7a'],
    edits: [['%2$s', '，并且因为它被诅咒了，你无力将其脱下']],
    reason: '把 Armor_Info7a、Armor_Info7b 几段拼成整句',
  },
  'Armor.lurking': {
    from: ['remixed', 'Armor_Info8'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ClassArmor.lowHealth': ['espd', 'items.armor.classarmor.low_hp'],
  'ClassArmor.notEquipped': ['shattered', 'items.armor.classarmor.not_equipped'],
  'ClassArmor.info': ['remixed', 'ClassArmor_Desc'],
  'ClothArmor.name': ['shattered', 'items.armor.clotharmor.name'],
  'ClothArmor.info': ['shattered', 'items.armor.clotharmor.desc'],
  'HuntressArmor.noEnemies': ['shattered', 'items.armor.huntressarmor.no_enemies'],
  'HuntressArmor.notHuntress': ['espd', 'items.armor.huntressarmor.not_huntress'],
  'HuntressArmor.name': ['espd', 'items.armor.huntressarmor.name'],
  'HuntressArmor.info': {
    from: ['espd', 'items.armor.huntressarmor.desc'],
    edits: [
      ['幻影之', '灵魂飞'],
      ['刀', '刃'],
    ],
    reason: '和技能名「灵魂飞刃」一致',
  },
  'LeatherArmor.name': ['shattered', 'items.armor.leatherarmor.name'],
  'LeatherArmor.info': ['shattered', 'items.armor.leatherarmor.desc'],
  'MageArmor.notMage': ['espd', 'items.armor.magearmor.not_mage'],
  'MageArmor.name': ['espd', 'items.armor.magearmor.name'],
  'MageArmor.info': ['espd', 'items.armor.magearmor.desc'],
  'MailArmor.name': ['shattered', 'items.armor.mailarmor.name'],
  'MailArmor.info': ['shattered', 'items.armor.mailarmor.desc'],
  'PlateArmor.name': ['shattered', 'items.armor.platearmor.name'],
  'PlateArmor.info': ['shattered', 'items.armor.platearmor.desc'],
  'RogueArmor.fov': {
    from: ['espd', 'items.armor.roguearmor.fov'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'RogueArmor.notRogue': ['espd', 'items.armor.roguearmor.not_rogue'],
  'RogueArmor.name': ['espd', 'items.armor.roguearmor.name'],
  'RogueArmor.prompt': ['espd', 'items.armor.roguearmor.prompt'],
  'RogueArmor.info': ['remixed', 'RogueArmor_Desc'],
  'ScaleArmor.name': ['shattered', 'items.armor.scalearmor.name'],
  'ScaleArmor.info': ['shattered', 'items.armor.scalearmor.desc'],
  'WarriorArmor.notWarrior': ['espd', 'items.armor.warriorarmor.not_warrior'],
  'WarriorArmor.name': ['espd', 'items.armor.warriorarmor.name'],
  'WarriorArmor.prompt': ['espd', 'items.armor.warriorarmor.prompt'],
  'WarriorArmor.info': {
    from: ['espd', 'items.armor.warriorarmor.desc'],
    edits: [
      ['份装', '身护'],
      ['却能使得战士能够使用"英勇跳跃"', '能让战士使用“英勇之跃”'],
      ['所有周围', '周围所有'],
    ],
    reason: '原译语句重复，引号改成全角',
  },
} satisfies TranslationSources<typeof en>;
