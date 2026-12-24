// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Wand.wood': {
    from: ['remixed', 'Wand_Wood'],
    edits: [['%s é quente ao seu', '{wood} é morna ao']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Wand.damage': ['remixed', 'Wand_Damage'],
  'Wand.weapon': ['remixed', 'Wand_Weapon'],
  'Wand.fizzles': {
    from: ['remixed', 'Wand_Fizzles'],
    edits: [['ele', 'ela']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Wand.selfTarget': {
    from: ['shattered', 'items.wands.wand.self_target'],
    edits: [['consegue mirar em si mesmo!', 'pode ser o alvo!']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Wand.identify': {
    own: '自译，未经母语者审校',
  },
  'Wand.merged': { own: '自译，未经母语者审校' },
  'Wand.selectToMerge': { own: '自译，未经母语者审校' },
  'Wand.prompt': ['remixed', 'Wand_Prompt'],
  'Wand.broken': {
    own: '自译，未经母语者审校',
  },
  'Wand.unknownName': ['remixed', 'Wand_Name'],
  'Wand.woods.holly': ['remixed', 'Wand_Wood_Types_0'],
  'Wand.woods.yew': ['remixed', 'Wand_Wood_Types_1'],
  'Wand.woods.ebony': ['remixed', 'Wand_Wood_Types_2'],
  'Wand.woods.cherry': ['remixed', 'Wand_Wood_Types_3'],
  'Wand.woods.teak': ['remixed', 'Wand_Wood_Types_4'],
  'Wand.woods.rowan': ['remixed', 'Wand_Wood_Types_5'],
  'Wand.woods.willow': ['remixed', 'Wand_Wood_Types_6'],
  'Wand.woods.mahogany': ['remixed', 'Wand_Wood_Types_7'],
  'Wand.woods.bamboo': ['remixed', 'Wand_Wood_Types_8'],
  'Wand.woods.purpleheart': ['remixed', 'Wand_Wood_Types_9'],
  'Wand.woods.oak': ['remixed', 'Wand_Wood_Types_10'],
  'Wand.woods.birch': ['remixed', 'Wand_Wood_Types_11'],
  'WandOfAmok.name': ['remixed', 'WandOfAmok_Name'],
  'WandOfAmok.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfAmok.info': ['remixed', 'WandOfAmok_Info'],
  'WandOfAvalanche.name': ['remixed', 'WandOfAvalanche_Name'],
  'WandOfAvalanche.killed': {
    from: ['remixed', 'WandOfAvalanche_Info1'],
    edits: [['matou a si mesmo com a', 'se matou com sua própria']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'WandOfAvalanche.info': {
    from: ['remixed', 'WandOfAvalanche_Info'],
    edits: [
      [
        'parede(ou qualquer outro obstáculo sólido) provoca uma avalanche de pedras, causando danos e atordoando de',
        'parede (ou qualquer outro obstáculo sólido) provoca uma avalanche de pedras, causando danos e atordoando',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'WandOfBlink.name': ['remixed', 'WandOfBlink_Name'],
  'WandOfBlink.info': ['remixed', 'WandOfBlink_Info'],
  'WandOfDisintegration.name': ['shattered', 'items.wands.wandofdisintegration.name'],
  'WandOfDisintegration.info': {
    from: ['remixed', 'WandOfDisintegration_Info'],
    edits: [['penetra em', 'atravessa']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'WandOfFirebolt.name': ['remixed', 'WandOfFirebolt_Name'],
  'WandOfFirebolt.killed': {
    from: ['remixed', 'WandOfFirebolt_Info1'],
    edits: [['matou a si mesmo com a', 'se matou com sua própria']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'WandOfFirebolt.info': {
    from: ['remixed', 'WandOfFirebolt_Info'],
    edits: [
      [
        'pode incendiar terrenos inflamáveis, e causar danos ou queimar uma criatura.',
        'incendeia terrenos inflamáveis e causa dano e queimaduras à criatura que atingir.',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'WandOfFlock.baa1': ['shattered', 'actors.mobs.npcs.sheep.baa!'],
  'WandOfFlock.baa2': ['shattered', 'actors.mobs.npcs.sheep.baa?'],
  'WandOfFlock.baa3': {
    from: ['shattered', 'actors.mobs.npcs.sheep.baa!'],
    edits: [['Bééé!', 'Béé.']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'WandOfFlock.baa4': {
    own: '自译，未经母语者审校',
  },
  'WandOfFlock.name': ['remixed', 'WandOfFlock_Name'],
  'WandOfFlock.info': {
    from: ['remixed', 'WandOfFlock_Info'],
    edits: [
      ['impenetráveis', 'impenetráveis.'],
      ['obstáculos temporariamente impenetráveis.', 'um obstáculo temporário e impenetrável.'],
    ],
    reason: '按术语表、上下文和原版意思改过；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'WandOfFlock.sheep': ['shattered', 'actors.mobs.npcs.sheep.name'],
  'WandOfFlock.sheepInfo': {
    from: ['remixed', 'Sheep_Desc'],
    edits: [['matá-las', 'matá-la']],
    reason: '按术语表、上下文和原版意思改过',
  },
  'WandOfLightning.name': ['shattered', 'items.wands.wandoflightning.name'],
  'WandOfLightning.killed': ['shattered', 'items.wands.wandoflightning.ondeath'],
  'WandOfLightning.info': ['remixed', 'WandOfLightning_Info'],
  'WandOfMagicMissile.selectWand': {
    from: ['remixed', 'WandOfMagicMissile_SelectWand'],
    edits: [['atualizar', 'aprimorar']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'WandOfMagicMissile.disenchanted': {
    from: ['remixed', 'WandOfMagicMissile_Desinchanted'],
    edits: [
      [
        'Varinha de Mísseis Mágicos e usou a sua essência para atualizar %s',
        'varinha de míssil mágico e usou a sua essência para atualizar {item}',
      ],
      ['atualizar', 'aprimorar'],
    ],
    reason:
      '按术语对照表统一，顺带改错字和语法；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'WandOfMagicMissile.name': ['shattered', 'items.wands.wandofmagicmissile.name'],
  'WandOfMagicMissile.killed': {
    from: ['remixed', 'WandOfMagicMissile_Info1'],
    edits: [
      [
        'matou a si mesmo com a Varinha de Mísseis Mágicos...',
        'se matou com sua própria varinha de míssil mágico...',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'WandOfMagicMissile.info': ['remixed', 'WandOfMagicMissile_Info'],
  'WandOfPoison.name': ['remixed', 'WandOfPoison_Name'],
  'WandOfPoison.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfPoison.info': {
    from: ['remixed', 'WandOfPoison_Info'],
    edits: [
      ['desta pequena madeira torcida', 'deste pedaço torcido de madeira'],
      ['que está envenenada', 'envenenada'],
      ['conforme seu level', 'com o nível da varinha'],
    ],
    reason: '按术语表、上下文和原版意思改过',
  },
  'WandOfReach.transported': ['remixed', 'WandOfTelekinesis_YouNowHave'],
  'WandOfReach.name': {
    own: '自译，未经母语者审校',
  },
  'WandOfReach.info': {
    own: '自译，未经母语者审校',
  },
  'WandOfRegrowth.name': ['shattered', 'items.wands.wandofregrowth.name'],
  'WandOfRegrowth.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfRegrowth.info': {
    from: ['remixed', 'WandOfRegrowth_Info'],
    reason: '只差引号和空白',
  },
  'WandOfSlowness.name': ['remixed', 'WandOfSlowness_Name'],
  'WandOfSlowness.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfSlowness.info': ['remixed', 'WandOfSlowness_Info'],
  'WandOfTeleportation.name': ['remixed', 'WandOfTeleportation_Name'],
  'WandOfTeleportation.teleported': ['remixed', 'WandOfTeleportation_Info1'],
  'WandOfTeleportation.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfTeleportation.info': {
    from: ['remixed', 'WandOfTeleportation_Info'],
    edits: [['no nível atual', 'no andar atual']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
} satisfies TranslationSources<typeof en>;
