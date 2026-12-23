// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Armor.equipCursed': ['remixed', 'Armor_EquipCursed'],
  'Armor.identify': ['remixed', 'Armor_Identify'],
  'Armor.incompatible': ['shattered', 'items.armor.armor.incompatible'],
  'Armor.enchanted': ['remixed', 'MeleeWeapon_Info5'],
  'Armor.absorb': { own: '由 remixed 的 Armor_Info1 拼成整句；句末补一个空格' },
  'Armor.encumberedWorn': {
    own: '取自 remixed:Armor_Info2，按安卓字符串的规则处理了引号、空白或占位',
  },
  'Armor.encumberedUnworn': {
    own: '取自 remixed:Armor_Info3，按安卓字符串的规则处理了引号、空白或占位',
  },
  'Armor.typical': { own: '由 remixed 的 Armor_Info4 拼成整句；句末补一个空格' },
  'Armor.tooHeavy': { own: '由 remixed 的 Armor_Info5 拼成整句；句末补一个空格' },
  'Armor.wearing': { own: '由 remixed 的 Armor_Info7a 拼成整句' },
  'Armor.wearingCursed': { own: '由 remixed 的 Armor_Info7a、Armor_Info7b 拼成整句' },
  'Armor.lurking': { own: '取自 remixed:Armor_Info8，按安卓字符串的规则处理了引号、空白或占位' },
  'ClassArmor.lowHealth': ['remixed', 'ClassArmor_LowHealt'],
  'ClassArmor.notEquipped': ['shattered', 'items.armor.classarmor.not_equipped'],
  'ClassArmor.info': ['remixed', 'ClassArmor_Desc'],
  'ClothArmor.name': ['shattered', 'items.armor.clotharmor.name'],
  'ClothArmor.info': ['shattered', 'items.armor.clotharmor.desc'],
  'HuntressArmor.noEnemies': ['shattered', 'items.armor.huntressarmor.no_enemies'],
  'HuntressArmor.notHuntress': ['remixed', 'HuntressArmor_NotHuntress'],
  'HuntressArmor.name': ['remixed', 'HuntressArmor_Name'],
  'HuntressArmor.info': {
    own: '取自 remixed:HuntressArmor_Desc，按安卓字符串的规则处理了引号、空白或占位',
  },
  'LeatherArmor.name': ['shattered', 'items.armor.leatherarmor.name'],
  'LeatherArmor.info': ['shattered', 'items.armor.leatherarmor.desc'],
  'MageArmor.notMage': ['remixed', 'MageArmor_NotMage'],
  'MageArmor.name': ['remixed', 'MageArmor_Name'],
  'MailArmor.name': ['shattered', 'items.armor.mailarmor.name'],
  'MailArmor.info': ['shattered', 'items.armor.mailarmor.desc'],
  'PlateArmor.name': ['shattered', 'items.armor.platearmor.name'],
  'PlateArmor.info': ['shattered', 'items.armor.platearmor.desc'],
  'RogueArmor.fov': {
    own: '取自 remixed:RogueArmor_Fov；更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'RogueArmor.notRogue': ['remixed', 'RogueArmor_NotRogue'],
  'RogueArmor.name': ['remixed', 'RogueArmor_Name'],
  'RogueArmor.prompt': {
    own: '取自 remixed:RogueArmor_Prompt；更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScaleArmor.name': ['shattered', 'items.armor.scalearmor.name'],
  'ScaleArmor.info': ['shattered', 'items.armor.scalearmor.desc'],
  'WarriorArmor.notWarrior': ['remixed', 'WarriorArmor_NotWarrior'],
  'WarriorArmor.name': ['remixed', 'WarriorArmor_Name'],
  'WarriorArmor.prompt': {
    own: '取自 remixed:WarriorArmor_Prompt；更高次序仓库里同一句英文用在别的东西上，不套用',
  },
} satisfies TranslationSources<typeof en>;
