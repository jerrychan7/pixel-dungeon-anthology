// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Wand.wood': {
    from: ['remixed', 'Wand_Wood'],
    edits: [
      [
        '%s está caliente al tacto. ¿Quién sabe que',
        '{wood} está caliente al tacto. ¿Quién sabe qué',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Wand.damage': ['remixed', 'Wand_Damage'],
  'Wand.weapon': {
    from: ['remixed', 'Wand_Weapon'],
    edits: [['vara', 'varita']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Wand.fizzles': ['remixed', 'Wand_Fizzles'],
  'Wand.selfTarget': {
    from: ['shattered', 'items.wands.wand.self_target'],
    edits: [['apuntarte a ti mismo!', 'elegirte como objetivo!']],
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
  'Wand.unknownName': {
    from: ['remixed', 'Wand_Name'],
    edits: [['varita %s', 'varita de %s']],
    reason: '对照英文改语法：填进去的词要接得通',
  },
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
  'WandOfAmok.info': {
    from: ['remixed', 'WandOfAmok_Info'],
    edits: [['corra fuera de control atacando aleatoriamente a', 'enloquezca y ataque al azar a']],
    reason: '按术语表、上下文和原版意思改过',
  },
  'WandOfAvalanche.name': ['remixed', 'WandOfAvalanche_Name'],
  'WandOfAvalanche.killed': ['remixed', 'WandOfAvalanche_Info1'],
  'WandOfAvalanche.info': ['remixed', 'WandOfAvalanche_Info'],
  'WandOfBlink.name': ['remixed', 'WandOfBlink_Name'],
  'WandOfBlink.info': ['remixed', 'WandOfBlink_Info'],
  'WandOfDisintegration.name': ['shattered', 'items.wands.wandofdisintegration.name'],
  'WandOfDisintegration.info': {
    from: ['remixed', 'WandOfDisintegration_Info'],
    edits: [['Cuantas', 'Cuantos']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'WandOfFirebolt.name': ['remixed', 'WandOfFirebolt_Name'],
  'WandOfFirebolt.killed': ['remixed', 'WandOfFirebolt_Info1'],
  'WandOfFirebolt.info': {
    from: ['remixed', 'WandOfFirebolt_Info'],
    edits: [
      [
        'Se prenderá el terreno inflamable y dañará y quemará',
        'Prenderá el terreno inflamable, y hará daño y quemará a',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'WandOfFlock.baa1': {
    from: ['remixed', 'WandOfFlock_SheepBaa_0'],
    edits: [['¡Baa!', '¡Beee!']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'WandOfFlock.baa2': {
    from: ['remixed', 'WandOfFlock_SheepBaa_1'],
    edits: [['¿Baa?', '¿Beee?']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'WandOfFlock.baa3': {
    from: ['remixed', 'WandOfFlock_SheepBaa_2'],
    edits: [['Baa.', 'Beee.']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'WandOfFlock.baa4': {
    own: '自译，未经母语者审校',
  },
  'WandOfFlock.name': ['remixed', 'WandOfFlock_Name'],
  'WandOfFlock.info': ['remixed', 'WandOfFlock_Info'],
  'WandOfFlock.sheep': ['shattered', 'actors.mobs.npcs.sheep.name'],
  'WandOfFlock.sheepInfo': {
    from: ['remixed', 'Sheep_Desc'],
    edits: [['desvanezca. Mientras tanto rumia', 'desvanezca, rumiando todo el rato']],
    reason: '按术语表、上下文和原版意思改过',
  },
  'WandOfLightning.name': ['shattered', 'items.wands.wandoflightning.name'],
  'WandOfLightning.killed': ['shattered', 'items.wands.wandoflightning.ondeath'],
  'WandOfLightning.info': ['remixed', 'WandOfLightning_Info'],
  'WandOfMagicMissile.selectWand': ['remixed', 'WandOfMagicMissile_SelectWand'],
  'WandOfMagicMissile.disenchanted': {
    from: ['remixed', 'WandOfMagicMissile_Desinchanted'],
    edits: [
      [
        'Varita de Misil Mágico y usaste su esencia para mejorar tu %s',
        'varita de proyectiles mágicos y usaste su esencia para mejorar tu {item}',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'WandOfMagicMissile.name': ['shattered', 'items.wands.wandofmagicmissile.name'],
  'WandOfMagicMissile.killed': {
    from: ['remixed', 'WandOfMagicMissile_Info1'],
    edits: [['Varita de Misil Mágico...', 'varita de proyectiles mágicos...']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'WandOfMagicMissile.info': ['remixed', 'WandOfMagicMissile_Info'],
  'WandOfPoison.name': ['remixed', 'WandOfPoison_Name'],
  'WandOfPoison.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfPoison.info': {
    from: ['remixed', 'WandOfPoison_Info'],
    edits: [['del bastón', 'de la varita']],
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
  'WandOfSlowness.info': {
    from: ['remixed', 'WandOfSlowness_Info'],
    edits: [['vara provocará', 'varita hará']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'WandOfTeleportation.name': ['remixed', 'WandOfTeleportation_Name'],
  'WandOfTeleportation.teleported': {
    from: ['remixed', 'WandOfTeleportation_Info1'],
    edits: [
      [' ', ' ha '],
      ['%1$s ha teletransportado %2$s', '{name} ha teletransportado a {target}'],
    ],
    reason: '原译漏了 ha；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'WandOfTeleportation.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfTeleportation.info': {
    from: ['remixed', 'WandOfTeleportation_Info'],
    edits: [['mismo nivel', 'mismo piso']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
} satisfies TranslationSources<typeof en>;
