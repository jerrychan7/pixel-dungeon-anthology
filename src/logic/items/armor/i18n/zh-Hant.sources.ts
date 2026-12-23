// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Armor.equipCursed': ['remixed', 'Armor_EquipCursed'],
  'Armor.identify': {
    from: ['remixed', 'Armor_Identify'],
    edits: [
      [
        '你現在已經熟悉了%1$s的性質，以致能夠自行鑒定它。這件裝備是%2$s',
        '你現在已經熟悉了{item}的性質，以致能夠自行鑑定它。這件裝備是{result}',
      ],
      ['t}', 't}。'],
    ],
    reason: '按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
  },
  'Armor.incompatible': {
    from: ['shattered', 'items.armor.armor.incompatible'],
    edits: [['印!', '印！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Armor.enchanted': ['remixed', 'MeleeWeapon_Info5'],
  'Armor.absorb': {
    own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符，未经母语者审校',
  },
  'Armor.encumberedWorn': { from: ['remixed', 'Armor_Info2'], reason: '只差引号和空白' },
  'Armor.encumberedUnworn': {
    from: ['remixed', 'Armor_Info3'],
    edits: [['為您', '為你']],
    reason: '只差引号和空白；对着英文复读后改正，统一用字、标点和术语',
  },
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
  'Armor.tooHeavy': {
    from: ['remixed', 'Armor_Info5'],
    edits: [['對您', '對你']],
    reason: '把 Armor_Info5 几段拼成整句；对着英文复读后改正，统一用字、标点和术语',
  },
  'Armor.wearing': {
    own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符，未经母语者审校',
  },
  'Armor.wearingCursed': {
    own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符，未经母语者审校',
  },
  'Armor.lurking': {
    from: ['remixed', 'Armor_Info8'],
    edits: [
      ['您能感受到 %s 中潛伏著一股惡意的魔力。', '\n\n你能感受到 {name} 中潛伏著一股惡意的魔力。'],
    ],
    reason: '只差引号和空白；对着英文复读后改正，统一用字、标点和术语',
  },
  'ClassArmor.lowHealth': ['remixed', 'ClassArmor_LowHealt'],
  'ClassArmor.notEquipped': {
    from: ['shattered', 'items.armor.classarmor.not_equipped'],
    edits: [['量!', '量！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'ClassArmor.info': ['remixed', 'ClassArmor_Desc'],
  'ClothArmor.name': ['shattered', 'items.armor.clotharmor.name'],
  'ClothArmor.info': ['shattered', 'items.armor.clotharmor.desc'],
  'HuntressArmor.noEnemies': ['shattered', 'items.armor.huntressarmor.no_enemies'],
  'HuntressArmor.notHuntress': {
    from: ['remixed', 'HuntressArmor_NotHuntress'],
    edits: [['女獵手', '獵人']],
    reason: '按术语表统一称呼和写法',
  },
  'HuntressArmor.name': ['remixed', 'HuntressArmor_Name'],
  'HuntressArmor.info': {
    from: ['remixed', 'HuntressArmor_Desc'],
    edits: [
      ['女獵手', '獵人'],
      ['女獵手', '獵人'],
      ['野中', '野'],
    ],
    reason: '按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
  },
  'LeatherArmor.name': ['shattered', 'items.armor.leatherarmor.name'],
  'LeatherArmor.info': {
    from: ['shattered', 'items.armor.leatherarmor.desc'],
    edits: [['獸皮', '怪物皮']],
    reason: '按术语表统一称呼和写法',
  },
  'MageArmor.notMage': ['remixed', 'MageArmor_NotMage'],
  'MageArmor.name': ['remixed', 'MageArmor_Name'],
  'MailArmor.name': ['shattered', 'items.armor.mailarmor.name'],
  'MailArmor.info': ['shattered', 'items.armor.mailarmor.desc'],
  'PlateArmor.name': ['shattered', 'items.armor.platearmor.name'],
  'PlateArmor.info': {
    from: ['shattered', 'items.armor.platearmor.desc'],
    edits: [['屬版', '屬板']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'RogueArmor.fov': {
    from: ['remixed', 'RogueArmor_Fov'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'RogueArmor.notRogue': {
    from: ['remixed', 'RogueArmor_NotRogue'],
    edits: [['用賊', '用']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'RogueArmor.name': ['remixed', 'RogueArmor_Name'],
  'RogueArmor.prompt': {
    from: ['remixed', 'RogueArmor_Prompt'],
    edits: [['擇您', '擇你']],
    reason:
      '更高次序仓库里同一句英文用在别的东西上，不套用；对着英文复读后改正，统一用字、标点和术语',
  },
  'ScaleArmor.name': ['shattered', 'items.armor.scalearmor.name'],
  'ScaleArmor.info': ['shattered', 'items.armor.scalearmor.desc'],
  'WarriorArmor.notWarrior': ['remixed', 'WarriorArmor_NotWarrior'],
  'WarriorArmor.name': ['remixed', 'WarriorArmor_Name'],
  'WarriorArmor.prompt': {
    from: ['remixed', 'WarriorArmor_Prompt'],
    edits: [['擇您', '擇你']],
    reason:
      '更高次序仓库里同一句英文用在别的东西上，不套用；对着英文复读后改正，统一用字、标点和术语',
  },
  'Armor.broken': { own: '自译，未经母语者审校' },
  'MageArmor.info': { own: '自译，未经母语者审校' },
  'RogueArmor.info': { own: '自译，未经母语者审校' },
  'WarriorArmor.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
