// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Armor.equipCursed': ['remixed', 'Armor_EquipCursed'],
  'Armor.identify': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Armor.broken': { own: '自译，未经母语者审校' },
  'Armor.incompatible': {
    from: ['shattered', 'items.armor.armor.incompatible'],
    edits: [['стерло', 'стёрло']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Armor.enchanted': { own: '自译，未经母语者审校' },
  'Armor.absorb': {
    from: ['remixed', 'Armor_Info1'],
    edits: [
      [
        '%1$s обеспечивает поглощение урона вплоть до %2$d очков за удар.',
        'Поглощение урона ({name}): вплоть до {absorb} очков за удар.',
      ],
    ],
    reason: '原来护甲名开头是小写，改成不以名字开头',
  },
  'Armor.encumberedWorn': ['remixed', 'Armor_Info2'],
  'Armor.encumberedUnworn': { from: ['remixed', 'Armor_Info3'], reason: '只差引号和空白' },
  'Armor.typical': { from: ['remixed', 'Armor_Info4'], reason: '把 Armor_Info4 几段拼成整句' },
  'Armor.tooHeavy': { from: ['remixed', 'Armor_Info5'], reason: '把 Armor_Info5 几段拼成整句' },
  'Armor.wearing': { own: '自译，未经母语者审校' },
  'Armor.wearingCursed': { own: '自译，未经母语者审校' },
  'Armor.lurking': ['remixed', 'Armor_Info8'],
  'ClassArmor.lowHealth': ['remixed', 'ClassArmor_LowHealt'],
  'ClassArmor.notEquipped': {
    from: ['shattered', 'items.armor.classarmor.not_equipped'],
    edits: [['Вам', 'Тебе']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ClassArmor.info': ['remixed', 'ClassArmor_Desc'],
  'ClothArmor.name': ['shattered', 'items.armor.clotharmor.name'],
  'ClothArmor.info': {
    from: ['shattered', 'items.armor.clotharmor.desc'],
    edits: [
      ['легкая', 'лёгкая'],
      [' Лучше, чем ничего.', ''],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'HuntressArmor.noEnemies': ['shattered', 'items.armor.huntressarmor.no_enemies'],
  'HuntressArmor.notHuntress': ['remixed', 'HuntressArmor_NotHuntress'],
  'HuntressArmor.name': ['remixed', 'HuntressArmor_Name'],
  'HuntressArmor.info': {
    from: ['remixed', 'HuntressArmor_Desc'],
    edits: [['используемого оружия', 'экипированного оружия']],
    reason: '按术语表统一用词',
  },
  'LeatherArmor.name': ['shattered', 'items.armor.leatherarmor.name'],
  'LeatherArmor.info': {
    from: ['shattered', 'items.armor.leatherarmor.desc'],
    edits: [
      ['какого-то животного', 'какого-то монстра'],
      ['как тканевая', 'как тканая'],
    ],
    reason: '按术语表统一用词',
  },
  'MageArmor.notMage': ['remixed', 'MageArmor_NotMage'],
  'MageArmor.name': ['remixed', 'MageArmor_Name'],
  'MageArmor.info': ['remixed', 'MageArmor_Desc'],
  'MailArmor.name': ['shattered', 'items.armor.mailarmor.name'],
  'MailArmor.info': {
    from: ['shattered', 'items.armor.mailarmor.desc'],
    edits: [
      ['Переплетенные', 'Переплетённые'],
      [
        'позволяют сочетать хорошую защиту с достаточной гибкостью.',
        'образуют прочную, но гибкую броню.',
      ],
    ],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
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
    edits: [['"дымовой шашкой":', '«дымовой шашкой»:']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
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
