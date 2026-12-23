// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Armor.equipCursed': ['remixed', 'Armor_EquipCursed'],
  'Armor.identify': ['remixed', 'Armor_Identify'],
  'Armor.incompatible': ['shattered', 'items.armor.armor.incompatible'],
  'Armor.enchanted': ['remixed', 'MeleeWeapon_Info5'],
  'Armor.absorb': { own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符' },
  'Armor.encumberedWorn': { from: ['remixed', 'Armor_Info2'], reason: '只差引号和空白' },
  'Armor.encumberedUnworn': { from: ['remixed', 'Armor_Info3'], reason: '只差引号和空白' },
  'Armor.typical': {
    from: ['remixed', 'Armor_Info4'],
    edits: [
      [
        ' %1$s 對於受到的物理攻擊提供平均 %2$d 點的減傷，並需要 %3$d 點力量才能正常使用',
        '，{name}對受到的每次攻擊最多抵擋{absorb}點傷害，需要{str}點力量',
      ],
    ],
    reason: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符',
  },
  'Armor.tooHeavy': { from: ['remixed', 'Armor_Info5'], reason: '把 Armor_Info5 几段拼成整句' },
  'Armor.wearing': { own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符' },
  'Armor.wearingCursed': { own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符' },
  'Armor.lurking': { from: ['remixed', 'Armor_Info8'], reason: '只差引号和空白' },
  'ClassArmor.lowHealth': ['remixed', 'ClassArmor_LowHealt'],
  'ClassArmor.notEquipped': ['shattered', 'items.armor.classarmor.not_equipped'],
  'ClassArmor.info': ['remixed', 'ClassArmor_Desc'],
  'ClothArmor.name': ['shattered', 'items.armor.clotharmor.name'],
  'ClothArmor.info': ['shattered', 'items.armor.clotharmor.desc'],
  'HuntressArmor.noEnemies': ['shattered', 'items.armor.huntressarmor.no_enemies'],
  'HuntressArmor.notHuntress': ['remixed', 'HuntressArmor_NotHuntress'],
  'HuntressArmor.name': ['remixed', 'HuntressArmor_Name'],
  'HuntressArmor.info': ['remixed', 'HuntressArmor_Desc'],
  'LeatherArmor.name': ['shattered', 'items.armor.leatherarmor.name'],
  'LeatherArmor.info': ['shattered', 'items.armor.leatherarmor.desc'],
  'MageArmor.notMage': ['remixed', 'MageArmor_NotMage'],
  'MageArmor.name': ['remixed', 'MageArmor_Name'],
  'MailArmor.name': ['shattered', 'items.armor.mailarmor.name'],
  'MailArmor.info': ['shattered', 'items.armor.mailarmor.desc'],
  'PlateArmor.name': ['shattered', 'items.armor.platearmor.name'],
  'PlateArmor.info': ['shattered', 'items.armor.platearmor.desc'],
  'RogueArmor.fov': {
    from: ['remixed', 'RogueArmor_Fov'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'RogueArmor.notRogue': ['remixed', 'RogueArmor_NotRogue'],
  'RogueArmor.name': ['remixed', 'RogueArmor_Name'],
  'RogueArmor.prompt': {
    from: ['remixed', 'RogueArmor_Prompt'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScaleArmor.name': ['shattered', 'items.armor.scalearmor.name'],
  'ScaleArmor.info': ['shattered', 'items.armor.scalearmor.desc'],
  'WarriorArmor.notWarrior': ['remixed', 'WarriorArmor_NotWarrior'],
  'WarriorArmor.name': ['remixed', 'WarriorArmor_Name'],
  'WarriorArmor.prompt': {
    from: ['remixed', 'WarriorArmor_Prompt'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
} satisfies TranslationSources<typeof en>;
