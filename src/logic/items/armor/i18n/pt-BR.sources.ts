// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Armor.equipCursed': ['remixed', 'Armor_EquipCursed'],
  'Armor.identify': ['remixed', 'Armor_Identify'],
  'Armor.broken': {
    own: '自译，未经母语者审校',
  },
  'Armor.incompatible': ['shattered', 'items.armor.armor.incompatible'],
  'Armor.enchanted': ['remixed', 'MeleeWeapon_Info5'],
  'Armor.absorb': {
    from: ['remixed', 'Armor_Info1'],
    edits: [
      ['"', ''],
      ['"', ''],
    ],
    reason: '把 Armor_Info1 几段拼成整句',
  },
  'Armor.encumberedWorn': {
    from: ['remixed', 'Armor_Info2'],
    reason: '只差引号和空白',
  },
  'Armor.encumberedUnworn': {
    from: ['remixed', 'Armor_Info3'],
    reason: '只差引号和空白',
  },
  'Armor.typical': ['remixed', 'Armor_Info4'],
  'Armor.tooHeavy': {
    from: ['remixed', 'Armor_Info5'],
    reason: '把 Armor_Info5 几段拼成整句',
  },
  'Armor.wearing': {
    own: '自译，未经母语者审校',
  },
  'Armor.wearingCursed': {
    own: '自译，未经母语者审校',
  },
  'Armor.lurking': ['remixed', 'Armor_Info8'],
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
  'MageArmor.info': ['remixed', 'MageArmor_Desc'],
  'MailArmor.name': ['shattered', 'items.armor.mailarmor.name'],
  'MailArmor.info': ['shattered', 'items.armor.mailarmor.desc'],
  'PlateArmor.name': ['shattered', 'items.armor.platearmor.name'],
  'PlateArmor.info': ['shattered', 'items.armor.platearmor.desc'],
  'RogueArmor.fov': {
    from: ['remixed', 'RogueArmor_Fov'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'RogueArmor.notRogue': {
    from: ['remixed', 'RogueArmor_NotRogue'],
    edits: [['ladrões pode', 'ladinos podem']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'RogueArmor.name': ['remixed', 'RogueArmor_Name'],
  'RogueArmor.prompt': {
    from: ['remixed', 'RogueArmor_Prompt'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'RogueArmor.info': {
    from: ['remixed', 'RogueArmor_Desc'],
    edits: [
      ['farda', 'traje'],
      ['um ladrão', 'um ladino'],
      ['"(mesmo', '" (mesmo'],
      ['pula para o lado', 'salta para o lado'],
    ],
    reason: '按术语表、上下文和原版意思改过',
  },
  'ScaleArmor.name': ['shattered', 'items.armor.scalearmor.name'],
  'ScaleArmor.info': ['shattered', 'items.armor.scalearmor.desc'],
  'WarriorArmor.notWarrior': ['remixed', 'WarriorArmor_NotWarrior'],
  'WarriorArmor.name': ['remixed', 'WarriorArmor_Name'],
  'WarriorArmor.prompt': {
    from: ['remixed', 'WarriorArmor_Prompt'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'WarriorArmor.info': {
    from: ['remixed', 'WarriorArmor_Desc'],
    edits: [
      [
        'mas permite que a um guerreiro realizar salto heroico para um local batendo para baixo para atordoar',
        'mas permite que um guerreiro realize um salto heroico até um local, golpeando o chão e atordoando',
      ],
    ],
    reason: '按术语表、上下文和原版意思改过',
  },
} satisfies TranslationSources<typeof en>;
