// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Armor.equipCursed': {
    from: ['remixed', 'Armor_EquipCursed'],
    edits: [
      [
        'seu %s se contrai em torno de você dolorosamente',
        'este item se contrai em torno de você dolorosamente: {item}',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Armor.identify': {
    from: ['remixed', 'Armor_Identify'],
    edits: [
      [
        'agora você está bastante familiarizado com seu %1$s e pode identificá-lo como %2$s.',
        'você já conhece bem este item e o identificou: {result}.',
      ],
      ['item e', 'item ({item}) e'],
    ],
    reason:
      '按术语对照表、对照英文核对意思，改错译、错字和语法；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Armor.broken': {
    own: '自译，未经母语者审校',
  },
  'Armor.incompatible': {
    from: ['shattered', 'items.armor.armor.incompatible'],
    edits: [['anularam', 'apagou']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Armor.enchanted': {
    from: ['remixed', 'MeleeWeapon_Info5'],
    edits: [['Encantada', 'encantada.']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Armor.absorb': {
    from: ['remixed', 'Armor_Info1'],
    edits: [
      ['"', ''],
      ['"', ''],
      [
        '%1$s concede até %2$d pontos de absorção de danos',
        'peça ({name}) absorve até {absorb} pontos de dano',
      ],
    ],
    reason: '把 Armor_Info1 几段拼成整句；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Armor.encumberedWorn': {
    from: ['remixed', 'Armor_Info2'],
    edits: [
      [
        'causa de sua força inadequada, sua velocidade de movimento e habilidade de defesa será diminuída.',
        'falta de força, sua velocidade de movimento e sua defesa estão reduzidas.',
      ],
    ],
    reason: '只差引号和空白；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Armor.encumberedUnworn': {
    from: ['remixed', 'Armor_Info3'],
    edits: [
      [
        'causa de sua força inadequada, vestindo esta armadura irá diminuir a sua velocidade de movimento e habilidade de',
        'falta de força, vestir esta armadura reduzirá sua velocidade de movimento e sua',
      ],
    ],
    reason: '只差引号和空白；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Armor.typical': {
    from: ['remixed', 'Armor_Info4'],
    edits: [
      [
        'Um típico %1$s fornece absorção de danos de até %2$d pontos por ataque e precisa de %3$d',
        'Normalmente, {name} absorve até {absorb} pontos de dano por ataque e requer {str}',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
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
    from: ['remixed', 'Armor_Info8'],
    edits: [
      [
        'a magia maléfica escondida dentro do %s.',
        'uma magia maléfica à espreita nesta peça: {name}.',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ClassArmor.lowHealth': ['remixed', 'ClassArmor_LowHealt'],
  'ClassArmor.notEquipped': ['shattered', 'items.armor.classarmor.not_equipped'],
  'ClassArmor.info': ['remixed', 'ClassArmor_Desc'],
  'ClothArmor.name': ['shattered', 'items.armor.clotharmor.name'],
  'ClothArmor.info': ['shattered', 'items.armor.clotharmor.desc'],
  'HuntressArmor.noEnemies': ['shattered', 'items.armor.huntressarmor.no_enemies'],
  'HuntressArmor.notHuntress': ['remixed', 'HuntressArmor_NotHuntress'],
  'HuntressArmor.name': ['remixed', 'HuntressArmor_Name'],
  'HuntressArmor.info': {
    from: ['remixed', 'HuntressArmor_Desc'],
    edits: [
      [
        'vista da caçadora, causando dano dependendo sua arma atualmente equipada.',
        'visão da caçadora, causando dano dependendo da arma corpo a corpo que ela estiver usando.',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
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
      ['esta traje escura,', 'este traje escuro,'],
    ],
    reason: '按术语表、上下文和原版意思改过；按术语对照表、对照英文核对意思，改错译、错字和语法',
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
