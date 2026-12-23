// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Armor.equipCursed': {
    from: ['remixed', 'Armor_EquipCursed'],
    edits: [['Votre %s', '{item}']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Armor.identify': {
    from: ['remixed', 'Armor_Identify'],
    edits: [
      [
        "vous êtes assez familiarisé avec votre %1$s pour l'identifier. C'est %2$s",
        "connaissez maintenant assez bien cette armure ({item}) pour l'identifier : {result}",
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Armor.broken': {
    own: '自译，未经母语者审校',
  },
  'Armor.incompatible': {
    from: ['shattered', 'items.armor.armor.incompatible'],
    edits: [['ure ', 'ure ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Armor.enchanted': ['remixed', 'MeleeWeapon_Info5'],
  'Armor.absorb': {
    from: ['remixed', 'Armor_Info1'],
    edits: [
      [
        'Cette %1$s procure jusqu\'à "%2$d" points d\'absorption de dégâts par attaque.',
        "\n\nAbsorption de dégâts ({name}) : jusqu'à {absorb} points par attaque. ",
      ],
    ],
    reason:
      '把 Armor_Info1 几段拼成整句；按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Armor.encumberedWorn': {
    from: ['remixed', 'Armor_Info2'],
    edits: [
      [
        'inadéquate, vous êtes ralenti et votre défense est diminuée.',
        'inadéquate : elle vous ralentit et diminue votre défense.',
      ],
    ],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Armor.encumberedUnworn': {
    from: ['remixed', 'Armor_Info3'],
    reason: '只差引号和空白',
  },
  'Armor.typical': {
    from: ['remixed', 'Armor_Info4'],
    edits: [
      [
        "Une %1$s typique procure jusqu'à %2$d points d'absorption de dégâts par attaque et requiert %3$d points de force.",
        "\n\nValeurs typiques ({name}) : absorbe jusqu'à {absorb} points de dégâts par attaque et requiert {str} points de force. ",
      ],
    ],
    reason:
      '把 Armor_Info4 几段拼成整句；按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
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
  'Armor.lurking': {
    own: '自译，未经母语者审校',
  },
  'ClassArmor.lowHealth': {
    from: ['remixed', 'ClassArmor_LowHealt'],
    edits: [['se ', 'se ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'ClassArmor.notEquipped': {
    from: ['shattered', 'items.armor.classarmor.not_equipped'],
    edits: [['l ', 'l ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'ClassArmor.info': {
    from: ['remixed', 'ClassArmor_Desc'],
    edits: [["Ca a l'air génial ", "Ça a l'air génial "]],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'ClothArmor.name': ['shattered', 'items.armor.clotharmor.name'],
  'ClothArmor.info': ['shattered', 'items.armor.clotharmor.desc'],
  'HuntressArmor.noEnemies': ['shattered', 'items.armor.huntressarmor.no_enemies'],
  'HuntressArmor.notHuntress': {
    from: ['remixed', 'HuntressArmor_NotHuntress'],
    edits: [['re ', 're ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'HuntressArmor.name': ['remixed', 'HuntressArmor_Name'],
  'HuntressArmor.info': ['remixed', 'HuntressArmor_Desc'],
  'LeatherArmor.name': ['shattered', 'items.armor.leatherarmor.name'],
  'LeatherArmor.info': {
    from: ['shattered', 'items.armor.leatherarmor.desc'],
    edits: [['tunique', 'armure en lin']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'MageArmor.notMage': {
    from: ['remixed', 'MageArmor_NotMage'],
    edits: [['re ', 're ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'MageArmor.name': ['remixed', 'MageArmor_Name'],
  'MageArmor.info': {
    from: ['remixed', 'MageArmor_Desc'],
    edits: [
      [
        'En portant cette magnifique robe, un mage peut lancer un sort de lave en fusion : tous les ennemis dans le champ de vision prendront feu et seront incapables de',
        'Vêtu de cette somptueuse robe, un mage peut lancer un sort de lave en fusion : tous les ennemis dans son champ de vision prennent feu et ne peuvent plus',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一；按评审意见订正拼写、标点、语法和误译',
  },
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
    edits: [['re ', 're ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'RogueArmor.name': ['remixed', 'RogueArmor_Name'],
  'RogueArmor.prompt': {
    from: ['remixed', 'RogueArmor_Prompt'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'RogueArmor.info': {
    from: ['remixed', 'RogueArmor_Desc'],
    edits: [
      [
        'En étant vêtu de ce sombre attirail, un voleur peut effectuer un mouvement appelé "La bombe de fumée" ( même si aucun explosif n\'est utilisé): il aveugle les ennemis qui peuvent le voir et saute sur l',
        'Vêtu de ce sombre costume, un voleur peut exécuter un tour appelé « bombe de fumée » (sans véritables explosifs) : il aveugle les ennemis qui pouvaient le voir et bondit d',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一；按评审意见订正拼写、标点、语法和误译',
  },
  'ScaleArmor.name': ['shattered', 'items.armor.scalearmor.name'],
  'ScaleArmor.info': ['shattered', 'items.armor.scalearmor.desc'],
  'WarriorArmor.notWarrior': {
    from: ['remixed', 'WarriorArmor_NotWarrior'],
    edits: [['re ', 're ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'WarriorArmor.name': ['remixed', 'WarriorArmor_Name'],
  'WarriorArmor.prompt': {
    from: ['remixed', 'WarriorArmor_Prompt'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'WarriorArmor.info': {
    from: ['remixed', 'WarriorArmor_Desc'],
    edits: [
      [
        'Même si elle semble lourde, cette armure permet à un guerrier de faire un bond héroïque vers un endroit ciblé, écrasant et sonnant tous les ennemis alentour',
        "Bien qu'elle semble lourde, cette armure permet à un guerrier d'effectuer un bond héroïque vers un endroit visé et de s'y abattre en étourdissant tous les ennemis voisins",
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
} satisfies TranslationSources<typeof en>;
