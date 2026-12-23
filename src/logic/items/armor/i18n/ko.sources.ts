// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Armor.equipCursed': {
    from: ['remixed', 'Armor_EquipCursed'],
    edits: [
      ['%s 이/가', '%s이(가)'],
      ['조여온다', '조여옵니다'],
    ],
    reason: '统一韩语助词写法；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Armor.identify': {
    from: ['remixed', 'Armor_Identify'],
    edits: [
      ['%1$s 을 식별할', '%1$s을(를) 감정할'],
      ['%2$s 입니다.', '%2$s입니다.'],
    ],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Armor.broken': { own: '自译，未经母语者审校' },
  'Armor.incompatible': {
    from: ['shattered', 'items.armor.armor.incompatible'],
    edits: [['사라졌다!', '사라졌습니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Armor.enchanted': {
    from: ['remixed', 'MeleeWeapon_Info5'],
    edits: [['인챈트 되어 있음.', '마법이 부여되어 있습니다.']],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Armor.absorb': {
    from: ['remixed', 'Armor_Info1'],
    edits: [
      ['%1$s 은/는', '%1$s은(는)'],
      ['"%2$d" 데미지를', '%2$d 피해를'],
      ['있다', '있습니다.'],
    ],
    reason:
      '把 Armor_Info1 几段拼成整句；统一韩语助词写法；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Armor.encumberedWorn': { from: ['remixed', 'Armor_Info2'], reason: '只差引号和空白' },
  'Armor.encumberedUnworn': {
    from: ['remixed', 'Armor_Info3'],
    edits: [['것이다.', '것입니다.']],
    reason: '只差引号和空白；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Armor.typical': {
    from: ['remixed', 'Armor_Info4'],
    edits: [
      ['%1$s 은/는', '%1$s은(는)'],
      ['데미지를', '피해를'],
      ['%3$d을', '%3$d을(를)'],
      ['한다.', '합니다.'],
    ],
    reason:
      '把 Armor_Info4 几段拼成整句；统一韩语助词写法；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Armor.tooHeavy': {
    from: ['remixed', 'Armor_Info5'],
    edits: [['보인다.', '보입니다.']],
    reason: '把 Armor_Info5 几段拼成整句；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Armor.wearing': { own: '自译，未经母语者审校' },
  'Armor.wearingCursed': { own: '自译，未经母语者审校' },
  'Armor.lurking': {
    from: ['remixed', 'Armor_Info8'],
    edits: [
      ['%s안에 ', '%s 안에 '],
      ['숨어있음을 ', '숨어 있음을 '],
      ['있다.', '있습니다.'],
    ],
    reason: '只差引号和空白；对照英文复查后修改（术语、语体、人称或错误）',
  },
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
  'HuntressArmor.notHuntress': {
    from: ['remixed', 'HuntressArmor_NotHuntress'],
    edits: [['가능하다.', '가능합니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'HuntressArmor.name': ['remixed', 'HuntressArmor_Name'],
  'HuntressArmor.info': {
    from: ['remixed', 'HuntressArmor_Desc'],
    edits: [
      ['있다.각 ', '있습니다. 각 '],
      ['착용중인 ', '장착 중인 '],
      ['준다.', '줍니다.'],
    ],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'LeatherArmor.name': ['shattered', 'items.armor.leatherarmor.name'],
  'LeatherArmor.info': ['shattered', 'items.armor.leatherarmor.desc'],
  'MageArmor.notMage': {
    from: ['remixed', 'MageArmor_NotMage'],
    edits: [['가능하다', '가능합니다']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'MageArmor.name': ['remixed', 'MageArmor_Name'],
  'MageArmor.info': {
    from: ['remixed', 'MageArmor_Desc'],
    edits: [
      ['입고있는 ', '입고 있는 '],
      ['있다;', '있습니다.'],
      ['한다.', '합니다.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'MailArmor.name': ['shattered', 'items.armor.mailarmor.name'],
  'MailArmor.info': ['shattered', 'items.armor.mailarmor.desc'],
  'PlateArmor.name': ['shattered', 'items.armor.platearmor.name'],
  'PlateArmor.info': ['shattered', 'items.armor.platearmor.desc'],
  'RogueArmor.fov': {
    from: ['remixed', 'RogueArmor_Fov'],
    edits: [['있다.', '있습니다.']],
    reason:
      '更高次序仓库里同一句英文用在别的东西上，不套用；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'RogueArmor.notRogue': {
    from: ['remixed', 'RogueArmor_NotRogue'],
    edits: [['가능하다', '가능합니다']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'RogueArmor.name': ['remixed', 'RogueArmor_Name'],
  'RogueArmor.prompt': {
    from: ['remixed', 'RogueArmor_Prompt'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'RogueArmor.info': {
    from: ['remixed', 'RogueArmor_Desc'],
    edits: [
      ['입는다면, 로그는 "연막탄" 이라는 기술를', '입으면, 도적은 "연막탄"이라는 기술을'],
      ['된다 (폭발물을 사용하진 않지만):', '됩니다(폭발물을 사용하지는 않습니다).'],
      ['회피한다.', '회피합니다.'],
    ],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ScaleArmor.name': ['shattered', 'items.armor.scalearmor.name'],
  'ScaleArmor.info': ['shattered', 'items.armor.scalearmor.desc'],
  'WarriorArmor.notWarrior': {
    from: ['remixed', 'WarriorArmor_NotWarrior'],
    edits: [['가능하다.', '가능합니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'WarriorArmor.name': ['remixed', 'WarriorArmor_Name'],
  'WarriorArmor.prompt': {
    from: ['remixed', 'WarriorArmor_Prompt'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'WarriorArmor.info': {
    from: ['remixed', 'WarriorArmor_Desc'],
    edits: [
      ['한다.', '합니다.'],
      ['있다.', '있습니다.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
} satisfies TranslationSources<typeof en>;
