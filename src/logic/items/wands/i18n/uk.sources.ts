// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Wand.wood': {
    from: ['remixed', 'Wand_Wood'],
    edits: [
      ['тоненька ', 'тонка '],
      ['%s ', '{wood} '],
      ['трапиться, ', 'станеться, '],
      ['махнути нею.', 'нею скористатися?'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Wand.damage': {
    own: '自译，未经母语者审校',
  },
  'Wand.weapon': {
    from: ['remixed', 'Wand_Weapon'],
    edits: [
      ['Ти не можеш ', 'Цю паличку можна '],
      ['цю паличку ', ''],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Wand.fizzles': {
    own: '自译，未经母语者审校',
  },
  'Wand.selfTarget': {
    own: '自译，未经母语者审校',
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
    own: '自译，未经母语者审校',
  },
  'Wand.woods.holly': ['remixed', 'Wand_Wood_Types_0'],
  'Wand.woods.yew': ['remixed', 'Wand_Wood_Types_1'],
  'Wand.woods.ebony': {
    own: '自译，未经母语者审校',
  },
  'Wand.woods.cherry': ['remixed', 'Wand_Wood_Types_3'],
  'Wand.woods.teak': ['remixed', 'Wand_Wood_Types_4'],
  'Wand.woods.rowan': ['remixed', 'Wand_Wood_Types_5'],
  'Wand.woods.willow': ['remixed', 'Wand_Wood_Types_6'],
  'Wand.woods.mahogany': ['remixed', 'Wand_Wood_Types_7'],
  'Wand.woods.bamboo': ['remixed', 'Wand_Wood_Types_8'],
  'Wand.woods.purpleheart': ['remixed', 'Wand_Wood_Types_9'],
  'Wand.woods.oak': ['remixed', 'Wand_Wood_Types_10'],
  'Wand.woods.birch': ['remixed', 'Wand_Wood_Types_11'],
  'WandOfAmok.name': {
    own: '自译，未经母语者审校',
  },
  'WandOfAmok.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfAmok.info': {
    own: '自译，未经母语者审校',
  },
  'WandOfAvalanche.name': {
    own: '自译，未经母语者审校',
  },
  'WandOfAvalanche.killed': {
    own: '自译，未经母语者审校',
  },
  'WandOfAvalanche.info': {
    own: '自译，未经母语者审校',
  },
  'WandOfBlink.name': {
    own: '自译，未经母语者审校',
  },
  'WandOfBlink.info': {
    own: '自译，未经母语者审校',
  },
  'WandOfDisintegration.name': {
    from: ['shattered', 'items.wands.wandofdisintegration.name'],
    edits: [['жезл ', 'паличка ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'WandOfDisintegration.info': {
    from: ['remixed', 'WandOfDisintegration_Info'],
    edits: [
      ['генерує руйнівний ', 'випромінює '],
      ['ь ', 'ь руйнівної '],
      ['який проникає крізь ', 'що пронизує '],
      ['Чим ', 'Що '],
      ['пройде, тим більше ', 'вразить, то більшої '],
      ['кожній з них.', 'кожній.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'WandOfFirebolt.name': {
    own: '自译，未经母语者审校',
  },
  'WandOfFirebolt.killed': {
    own: '自译，未经母语者审校',
  },
  'WandOfFirebolt.info': {
    own: '自译，未经母语者审校',
  },
  'WandOfFlock.baa1': ['shattered', 'actors.mobs.npcs.sheep.baa!'],
  'WandOfFlock.baa2': ['shattered', 'actors.mobs.npcs.sheep.baa?'],
  'WandOfFlock.baa3': ['shattered', 'actors.mobs.npcs.sheep.baa.'],
  'WandOfFlock.baa4': ['shattered', 'actors.mobs.npcs.sheep.baa...'],
  'WandOfFlock.name': {
    own: '自译，未经母语者审校',
  },
  'WandOfFlock.info': {
    own: '自译，未经母语者审校',
  },
  'WandOfFlock.sheep': ['shattered', 'actors.mobs.npcs.sheep.name'],
  'WandOfFlock.sheepInfo': {
    own: '自译，未经母语者审校',
  },
  'WandOfLightning.name': {
    from: ['shattered', 'items.wands.wandoflightning.name'],
    edits: [['жезл ', 'паличка ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'WandOfLightning.killed': {
    own: '自译，未经母语者审校',
  },
  'WandOfLightning.info': {
    own: '自译，未经母语者审校',
  },
  'WandOfMagicMissile.selectWand': ['remixed', 'WandOfMagicMissile_SelectWand'],
  'WandOfMagicMissile.disenchanted': {
    own: '自译，未经母语者审校',
  },
  'WandOfMagicMissile.name': {
    from: ['shattered', 'items.wands.wandofmagicmissile.name'],
    edits: [['жезл ', 'паличка ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'WandOfMagicMissile.killed': {
    own: '自译，未经母语者审校',
  },
  'WandOfMagicMissile.info': {
    own: '自译，未经母语者审校',
  },
  'WandOfPoison.name': {
    own: '自译，未经母语者审校',
  },
  'WandOfPoison.nothing': ['remixed', 'WandOfPoison_Info1'],
  'WandOfPoison.info': {
    own: '自译，未经母语者审校',
  },
  'WandOfReach.transported': {
    own: '自译，未经母语者审校',
  },
  'WandOfReach.name': {
    own: '自译，未经母语者审校',
  },
  'WandOfReach.info': {
    own: '自译，未经母语者审校',
  },
  'WandOfRegrowth.name': {
    from: ['shattered', 'items.wands.wandofregrowth.name'],
    edits: [['жезл ', 'паличка ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'WandOfRegrowth.nothing': ['remixed', 'WandOfRegrowth_Info1'],
  'WandOfRegrowth.info': {
    from: ['remixed', 'WandOfRegrowth_Info'],
    edits: [
      ['"Коли ', '«Коли '],
      ['перервати!"', 'перервати!»'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'WandOfSlowness.name': {
    from: ['remixed', 'WandOfSlowness_Name'],
    edits: [['Паличка ', 'паличка ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'WandOfSlowness.nothing': ['remixed', 'WandOfSlowness_Info1'],
  'WandOfSlowness.info': {
    own: '自译，未经母语者审校',
  },
  'WandOfTeleportation.name': {
    own: '自译，未经母语者审校',
  },
  'WandOfTeleportation.teleported': {
    own: '自译，未经母语者审校',
  },
  'WandOfTeleportation.nothing': ['remixed', 'WandOfTeleportation_Info2'],
  'WandOfTeleportation.info': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
