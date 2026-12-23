// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Armor.equipCursed': { from: ['remixed', 'Armor_EquipCursed'], reason: '只差引号和空白' },
  'Armor.identify': ['remixed', 'Armor_Identify'],
  'Armor.incompatible': ['shattered', 'items.armor.armor.incompatible'],
  'Armor.enchanted': {
    from: ['remixed', 'MeleeWeapon_Info5'],
    edits: [['これは魔術がかかっている。', 'これはエンチャントされている。']],
    reason: '按术语表统一称呼和写法',
  },
  'Armor.absorb': {
    from: ['remixed', 'Armor_Info1'],
    edits: [
      ['"', ''],
      ['"', ''],
    ],
    reason: '把 Armor_Info1 几段拼成整句',
  },
  'Armor.encumberedWorn': { from: ['remixed', 'Armor_Info2'], reason: '只差引号和空白' },
  'Armor.encumberedUnworn': { from: ['remixed', 'Armor_Info3'], reason: '只差引号和空白' },
  'Armor.typical': { from: ['remixed', 'Armor_Info4'], reason: '把 Armor_Info4 几段拼成整句' },
  'Armor.tooHeavy': { from: ['remixed', 'Armor_Info5'], reason: '把 Armor_Info5 几段拼成整句' },
  'Armor.lurking': { from: ['remixed', 'Armor_Info8'], reason: '只差引号和空白' },
  'ClassArmor.lowHealth': {
    from: ['remixed', 'ClassArmor_LowHealt'],
    edits: [['あなたは不健康だ！', '体力が足りない！']],
    reason: '按术语表统一称呼和写法',
  },
  'ClassArmor.notEquipped': ['shattered', 'items.armor.classarmor.not_equipped'],
  'ClassArmor.info': {
    from: ['remixed', 'ClassArmor_Desc'],
    edits: [
      ['アイテムがよく', 'これは実にすごい'],
      ['える', 'た目だ'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'ClothArmor.name': ['shattered', 'items.armor.clotharmor.name'],
  'ClothArmor.info': ['shattered', 'items.armor.clotharmor.desc'],
  'HuntressArmor.noEnemies': ['shattered', 'items.armor.huntressarmor.no_enemies'],
  'HuntressArmor.notHuntress': {
    from: ['remixed', 'HuntressArmor_NotHuntress'],
    edits: [['ハントレス', '女猟師']],
    reason: '按术语表统一称呼和写法',
  },
  'HuntressArmor.name': {
    from: ['remixed', 'HuntressArmor_Name'],
    edits: [['ハントレス', '女猟師']],
    reason: '按术语表统一称呼和写法',
  },
  'HuntressArmor.info': {
    from: ['remixed', 'HuntressArmor_Desc'],
    edits: [
      ['ハントレス', '女猟師'],
      ['スペクトラルブレード', 'スペクトルブレード'],
    ],
    reason: '按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
  },
  'LeatherArmor.name': ['shattered', 'items.armor.leatherarmor.name'],
  'LeatherArmor.info': ['shattered', 'items.armor.leatherarmor.desc'],
  'MageArmor.notMage': {
    from: ['remixed', 'MageArmor_NotMage'],
    edits: [['メイジ', '魔術師']],
    reason: '按术语表统一称呼和写法',
  },
  'MageArmor.name': ['remixed', 'MageArmor_Name'],
  'MailArmor.name': ['shattered', 'items.armor.mailarmor.name'],
  'MailArmor.info': ['shattered', 'items.armor.mailarmor.desc'],
  'PlateArmor.name': ['shattered', 'items.armor.platearmor.name'],
  'PlateArmor.info': ['shattered', 'items.armor.platearmor.desc'],
  'RogueArmor.fov': ['shattered', 'actors.hero.abilities.rogue.smokebomb.fov'],
  'RogueArmor.notRogue': {
    from: ['remixed', 'RogueArmor_NotRogue'],
    edits: [
      ['ローグ', '盗賊'],
      ['盗賊だけが', ''],
      ['うことができます', 'えるのは盗賊だけだ'],
    ],
    reason: '按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
  },
  'RogueArmor.name': {
    from: ['remixed', 'RogueArmor_Name'],
    edits: [['ローグ', '盗賊']],
    reason: '按术语表统一称呼和写法',
  },
  'RogueArmor.prompt': {
    from: ['remixed', 'RogueArmor_Prompt'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScaleArmor.name': ['shattered', 'items.armor.scalearmor.name'],
  'ScaleArmor.info': ['shattered', 'items.armor.scalearmor.desc'],
  'WarriorArmor.notWarrior': {
    from: ['remixed', 'WarriorArmor_NotWarrior'],
    edits: [['ウォリアー', '戦士']],
    reason: '按术语表统一称呼和写法',
  },
  'WarriorArmor.name': {
    from: ['remixed', 'WarriorArmor_Name'],
    edits: [['ウォリアー', '戦士']],
    reason: '按术语表统一称呼和写法',
  },
  'WarriorArmor.prompt': {
    from: ['remixed', 'WarriorArmor_Prompt'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'Armor.broken': { own: '自译，未经母语者审校' },
  'MageArmor.info': { own: '自译，未经母语者审校' },
  'RogueArmor.info': { own: '自译，未经母语者审校' },
  'WarriorArmor.info': {
    from: ['remixed', 'WarriorArmor_Desc'],
    edits: [['に向かって勇壮なる', 'へ英雄の']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Armor.wearing': { own: '自译，未经母语者审校' },
  'Armor.wearingCursed': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
