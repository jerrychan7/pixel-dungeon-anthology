// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Armor.equipCursed': {
    from: ['remixed', 'Armor_EquipCursed'],
    edits: [['%s 이/가', '%s이(가)']],
    reason: '统一韩语助词写法',
  },
  'Armor.identify': {
    from: ['remixed', 'Armor_Identify'],
    edits: [['%1$s 을 식별할', '%1$s을(를) 감정할']],
    reason: '按术语表统一用词',
  },
  'Armor.broken': { own: '自译，未经母语者审校' },
  'Armor.incompatible': ['shattered', 'items.armor.armor.incompatible'],
  'Armor.enchanted': {
    from: ['remixed', 'MeleeWeapon_Info5'],
    edits: [['인챈트 되어 있음.', '마법이 부여되어 있음.']],
    reason: '按术语表统一用词',
  },
  'Armor.absorb': {
    from: ['remixed', 'Armor_Info1'],
    edits: [
      ['"', ''],
      ['"', ''],
      ['%1$s 은/는', '%1$s은(는)'],
      ['데미지를', '피해를'],
    ],
    reason: '把 Armor_Info1 几段拼成整句；统一韩语助词写法',
  },
  'Armor.encumberedWorn': { from: ['remixed', 'Armor_Info2'], reason: '只差引号和空白' },
  'Armor.encumberedUnworn': { from: ['remixed', 'Armor_Info3'], reason: '只差引号和空白' },
  'Armor.typical': {
    from: ['remixed', 'Armor_Info4'],
    reason: '把 Armor_Info4 几段拼成整句；统一韩语助词写法',
    edits: [
      ['%1$s 은/는', '%1$s은(는)'],
      ['데미지를', '피해를'],
      ['%3$d을', '%3$d을(를)'],
    ],
  },
  'Armor.tooHeavy': { from: ['remixed', 'Armor_Info5'], reason: '把 Armor_Info5 几段拼成整句' },
  'Armor.wearing': { own: '自译，未经母语者审校' },
  'Armor.wearingCursed': { own: '自译，未经母语者审校' },
  'Armor.lurking': { from: ['remixed', 'Armor_Info8'], reason: '只差引号和空白' },
  'ClassArmor.lowHealth': {
    from: ['remixed', 'ClassArmor_LowHealt'],
    edits: [['쓰러지기 일보 직전입니다!', '체력이 너무 낮습니다!']],
    reason: '按术语表统一用词',
  },
  'ClassArmor.notEquipped': ['shattered', 'items.armor.classarmor.not_equipped'],
  'ClassArmor.info': ['remixed', 'ClassArmor_Desc'],
  'ClothArmor.name': ['shattered', 'items.armor.clotharmor.name'],
  'ClothArmor.info': ['shattered', 'items.armor.clotharmor.desc'],
  'HuntressArmor.noEnemies': ['shattered', 'items.armor.huntressarmor.no_enemies'],
  'HuntressArmor.notHuntress': ['remixed', 'HuntressArmor_NotHuntress'],
  'HuntressArmor.name': ['remixed', 'HuntressArmor_Name'],
  'HuntressArmor.info': {
    from: ['remixed', 'HuntressArmor_Desc'],
    edits: [['착용중인', '장착 중인']],
    reason: '按术语表统一用词',
  },
  'LeatherArmor.name': ['shattered', 'items.armor.leatherarmor.name'],
  'LeatherArmor.info': ['shattered', 'items.armor.leatherarmor.desc'],
  'MageArmor.notMage': ['remixed', 'MageArmor_NotMage'],
  'MageArmor.name': ['remixed', 'MageArmor_Name'],
  'MageArmor.info': ['remixed', 'MageArmor_Desc'],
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
  'RogueArmor.info': {
    from: ['remixed', 'RogueArmor_Desc'],
    edits: [
      ['로그는', '도적은'],
      ['기술를', '기술을'],
    ],
    reason: '按术语表统一用词',
  },
  'ScaleArmor.name': ['shattered', 'items.armor.scalearmor.name'],
  'ScaleArmor.info': ['shattered', 'items.armor.scalearmor.desc'],
  'WarriorArmor.notWarrior': ['remixed', 'WarriorArmor_NotWarrior'],
  'WarriorArmor.name': ['remixed', 'WarriorArmor_Name'],
  'WarriorArmor.prompt': {
    from: ['remixed', 'WarriorArmor_Prompt'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'WarriorArmor.info': ['remixed', 'WarriorArmor_Desc'],
} satisfies TranslationSources<typeof en>;
