// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Wand.wood': {
    from: ['remixed', 'Wand_Wood'],
    edits: [
      [
        'この細い %s の杖は触れると温かい。使ったらどうなるかは誰にもわからない。',
        'この細い{wood}の杖は触れると温かい。使ったらどうなるかは誰にもわからない。',
      ],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Wand.damage': ['remixed', 'Wand_Damage'],
  'Wand.weapon': ['remixed', 'Wand_Weapon'],
  'Wand.fizzles': {
    from: ['remixed', 'Wand_Fizzles'],
    edits: [
      ['あなたの', ''],
      ['プシュー', 'プシュッ'],
      ['と鳴', 'と不発に終わ'],
      ['; ', '。'],
      ['充填しなけ', 'チャージ切'],
      ['ばならない', 'のようだ。'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Wand.selfTarget': ['shattered', 'items.wands.wand.self_target'],
  'Wand.merged': { own: '自译，未经母语者审校' },
  'Wand.selectToMerge': { own: '自译，未经母语者审校' },
  'Wand.prompt': ['remixed', 'Wand_Prompt'],
  'Wand.unknownName': {
    from: ['remixed', 'Wand_Name'],
    edits: [['%s の杖', '{wood}の杖']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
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
  'WandOfAvalanche.name': ['remixed', 'WandOfAvalanche_Name'],
  'WandOfAvalanche.info': ['remixed', 'WandOfAvalanche_Info'],
  'WandOfBlink.name': ['remixed', 'WandOfBlink_Name'],
  'WandOfBlink.info': ['remixed', 'WandOfBlink_Info'],
  'WandOfDisintegration.name': ['shattered', 'items.wands.wandofdisintegration.name'],
  'WandOfDisintegration.info': ['remixed', 'WandOfDisintegration_Info'],
  'WandOfFirebolt.name': ['remixed', 'WandOfFirebolt_Name'],
  'WandOfFirebolt.info': ['remixed', 'WandOfFirebolt_Info'],
  'WandOfFlock.baa1': ['shattered', 'actors.mobs.npcs.sheep.baa!'],
  'WandOfFlock.baa2': ['shattered', 'actors.mobs.npcs.sheep.baa?'],
  'WandOfFlock.baa3': {
    from: ['shattered', 'actors.mobs.npcs.sheep.baa!'],
    edits: [['～！', '。']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'WandOfFlock.name': ['remixed', 'WandOfFlock_Name'],
  'WandOfFlock.sheep': ['shattered', 'actors.mobs.npcs.sheep.name'],
  'WandOfLightning.name': ['shattered', 'items.wands.wandoflightning.name'],
  'WandOfLightning.killed': {
    from: ['shattered', 'items.wands.wandoflightning.ondeath'],
    edits: [
      [
        'あなたは自分の杖が放った電撃に巻き込まれて死んだ…',
        '自分の稲妻の杖の電撃で死んでしまった...',
      ],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'WandOfMagicMissile.selectWand': ['remixed', 'WandOfMagicMissile_SelectWand'],
  'WandOfMagicMissile.disenchanted': {
    from: ['remixed', 'WandOfMagicMissile_Desinchanted'],
    edits: [
      [
        'あなたは魔弾の杖の魔法を解き、そのエッセンスを使って%s を強化した。',
        '魔力の矢の杖のエンチャントを解き、そのエッセンスで{item}を強化した。',
      ],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'WandOfMagicMissile.name': ['shattered', 'items.wands.wandofmagicmissile.name'],
  'WandOfMagicMissile.killed': {
    from: ['remixed', 'WandOfMagicMissile_Info1'],
    edits: [['あなたは、あなたの魔弾の杖に殺された...', '自分の魔力の矢の杖で死んでしまった...']],
    reason: '按术语表统一称呼和写法',
  },
  'WandOfPoison.name': ['remixed', 'WandOfPoison_Name'],
  'WandOfPoison.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfReach.transported': {
    from: ['remixed', 'WandOfTelekinesis_YouNowHave'],
    edits: [
      [
        'あなたは %s を荷物の中に魔法のように運びこんだ。',
        '魔法の力で{item}を荷物の中に運び込んだ。',
      ],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'WandOfRegrowth.name': ['shattered', 'items.wands.wandofregrowth.name'],
  'WandOfRegrowth.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfRegrowth.info': {
    from: ['remixed', 'WandOfRegrowth_Info'],
    edits: [
      ['"生', '「生'],
      ['る"', 'る」'],
    ],
    reason: '只差引号和空白；对着英文复读后改正，统一用字、标点和术语',
  },
  'WandOfSlowness.name': ['remixed', 'WandOfSlowness_Name'],
  'WandOfSlowness.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfSlowness.info': ['remixed', 'WandOfSlowness_Info'],
  'WandOfTeleportation.name': ['remixed', 'WandOfTeleportation_Name'],
  'WandOfTeleportation.teleported': {
    from: ['remixed', 'WandOfTeleportation_Info1'],
    edits: [
      ['%1$s は %2$s をどこかへテレポートさせた', '{name}は{target}をどこかへテレポートさせた'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'WandOfTeleportation.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfTeleportation.info': {
    from: ['remixed', 'WandOfTeleportation_Info'],
    edits: [['現在の階層', '現在の階']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'Wand.identify': { own: '自译，未经母语者审校' },
  'Wand.broken': { own: '自译，未经母语者审校' },
  'WandOfAmok.info': ['remixed', 'WandOfAmok_Info'],
  'WandOfAvalanche.killed': { own: '自译，未经母语者审校' },
  'WandOfFirebolt.killed': { own: '自译，未经母语者审校' },
  'WandOfFlock.baa4': { own: '自译，未经母语者审校' },
  'WandOfFlock.info': ['remixed', 'WandOfFlock_Info'],
  'WandOfFlock.sheepInfo': ['shattered', 'actors.mobs.npcs.sheep.desc'],
  'WandOfLightning.info': ['remixed', 'WandOfLightning_Info'],
  'WandOfMagicMissile.info': ['remixed', 'WandOfMagicMissile_Info'],
  'WandOfPoison.info': ['remixed', 'WandOfPoison_Info'],
  'WandOfReach.name': { own: '自译，未经母语者审校' },
  'WandOfReach.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
