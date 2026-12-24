// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Wand.wood': ['remixed', 'Wand_Wood'],
  'Wand.damage': {
    from: ['remixed', 'Wand_Damage'],
    edits: [
      [
        '當這根法杖用於近戰時，它的平均傷害是%d點。',
        '當這根法杖當作近戰武器使用時，它的平均傷害是{damage}點。',
      ],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'Wand.weapon': ['remixed', 'Wand_Weapon'],
  'Wand.fizzles': {
    from: ['remixed', 'Wand_Fizzles'],
    edits: [['您的', '你的']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Wand.selfTarget': {
    from: ['shattered', 'items.wands.wand.self_target'],
    edits: [['己!', '己！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Wand.merged': { own: '自译，未经母语者审校' },
  'Wand.selectToMerge': { own: '自译，未经母语者审校' },
  'Wand.prompt': ['remixed', 'Wand_Prompt'],
  'Wand.unknownName': ['remixed', 'Wand_Name'],
  'Wand.woods.holly': {
    from: ['remixed', 'Wand_Wood_Types_0'],
    edits: [['"冬青"', '冬青']],
    reason: '改过字',
  },
  'Wand.woods.yew': {
    from: ['remixed', 'Wand_Wood_Types_1'],
    edits: [['"紅豆杉"', '紅豆杉']],
    reason: '改过字',
  },
  'Wand.woods.ebony': {
    from: ['remixed', 'Wand_Wood_Types_2'],
    edits: [['"烏木"', '烏木']],
    reason: '改过字',
  },
  'Wand.woods.cherry': {
    from: ['remixed', 'Wand_Wood_Types_3'],
    edits: [['"櫻桃"', '櫻桃']],
    reason: '改过字',
  },
  'Wand.woods.teak': {
    from: ['remixed', 'Wand_Wood_Types_4'],
    edits: [['"柚木"', '柚木']],
    reason: '改过字',
  },
  'Wand.woods.rowan': ['remixed', 'Wand_Wood_Types_5'],
  'Wand.woods.willow': {
    from: ['remixed', 'Wand_Wood_Types_6'],
    edits: [['"柳"', '柳']],
    reason: '改过字',
  },
  'Wand.woods.mahogany': {
    from: ['remixed', 'Wand_Wood_Types_7'],
    edits: [
      ['"', ''],
      ['"', ''],
    ],
    reason: '改过字',
  },
  'Wand.woods.bamboo': {
    from: ['remixed', 'Wand_Wood_Types_8'],
    edits: [['"竹"', '竹']],
    reason: '改过字',
  },
  'Wand.woods.purpleheart': {
    from: ['remixed', 'Wand_Wood_Types_9'],
    edits: [['"紫心"', '紫心']],
    reason: '改过字',
  },
  'Wand.woods.oak': {
    from: ['remixed', 'Wand_Wood_Types_10'],
    edits: [['"橡木"', '橡木']],
    reason: '改过字',
  },
  'Wand.woods.birch': {
    from: ['remixed', 'Wand_Wood_Types_11'],
    edits: [['"樺木"', '樺木']],
    reason: '改过字',
  },
  'WandOfAmok.name': ['remixed', 'WandOfAmok_Name'],
  'WandOfAmok.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfAvalanche.name': ['remixed', 'WandOfAvalanche_Name'],
  'WandOfAvalanche.info': {
    from: ['remixed', 'WandOfAvalanche_Info'],
    edits: [
      [
        '當這根法杖釋放的能量擊中了牆壁 ( 或者其他堅固的障礙物 ) 時，它會造成巖石下塌，對那片區域的生物造成麻痺及傷害。',
        '當這根法杖釋放的能量擊中牆壁（或其他堅固的障礙物）時，會引發落石，傷害並震昏受影響區域內的所有生物。',
      ],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'WandOfBlink.name': ['remixed', 'WandOfBlink_Name'],
  'WandOfBlink.info': {
    from: ['remixed', 'WandOfBlink_Info'],
    edits: [
      [
        '這根法杖會讓你傳送至目標地點，碰到生物和非生物障礙皆會令傳送中止。',
        '這根法杖能讓你朝選定的方向傳送。生物和無生命的障礙物會阻擋傳送。',
      ],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'WandOfDisintegration.name': ['shattered', 'items.wands.wandofdisintegration.name'],
  'WandOfDisintegration.info': {
    from: ['remixed', 'WandOfDisintegration_Info'],
    edits: [
      ['數愈', '數癒'],
      ['則愈', '則癒'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'WandOfFirebolt.name': ['remixed', 'WandOfFirebolt_Name'],
  'WandOfFirebolt.info': ['remixed', 'WandOfFirebolt_Info'],
  'WandOfFlock.baa1': {
    from: ['shattered', 'actors.mobs.npcs.sheep.baa!'],
    edits: [['咩!', '咩！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'WandOfFlock.baa2': {
    from: ['shattered', 'actors.mobs.npcs.sheep.baa?'],
    edits: [['咩?', '咩？']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'WandOfFlock.baa3': ['remixed', 'WandOfFlock_SheepBaa_2'],
  'WandOfFlock.name': ['remixed', 'WandOfFlock_Name'],
  'WandOfFlock.sheep': ['shattered', 'actors.mobs.npcs.sheep.name'],
  'WandOfLightning.name': ['shattered', 'items.wands.wandoflightning.name'],
  'WandOfLightning.killed': ['shattered', 'items.wands.wandoflightning.ondeath'],
  'WandOfMagicMissile.selectWand': {
    from: ['remixed', 'WandOfMagicMissile_SelectWand'],
    edits: [['強化', '升級']],
    reason: '按术语表统一称呼和写法',
  },
  'WandOfMagicMissile.disenchanted': {
    from: ['remixed', 'WandOfMagicMissile_Desinchanted'],
    edits: [
      [
        '您抽取了魔彈法杖的強化，並將其轉移到了您的%s上',
        '你解除了魔彈法杖的附魔，用它的精華升級了你的{item}',
      ],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'WandOfMagicMissile.name': ['shattered', 'items.wands.wandofmagicmissile.name'],
  'WandOfPoison.name': ['remixed', 'WandOfPoison_Name'],
  'WandOfPoison.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfReach.transported': {
    from: ['remixed', 'WandOfTelekinesis_YouNowHave'],
    edits: [['您用念動魔法將%s收入了您的背包', '你用念動魔法將{item}收入了你的背包']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'WandOfRegrowth.name': ['shattered', 'items.wands.wandofregrowth.name'],
  'WandOfRegrowth.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfRegrowth.info': {
    from: ['remixed', 'WandOfRegrowth_Info'],
    edits: [
      [
        '“枯木逢春，始渡終，終啟始，永生永存！”',
        '「當生命消逝，新生命總會開始萌芽……永恆的循環永遠存在！」',
      ],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'WandOfSlowness.name': ['remixed', 'WandOfSlowness_Name'],
  'WandOfSlowness.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfSlowness.info': ['remixed', 'WandOfSlowness_Info'],
  'WandOfTeleportation.name': ['remixed', 'WandOfTeleportation_Name'],
  'WandOfTeleportation.teleported': ['remixed', 'WandOfTeleportation_Info1'],
  'WandOfTeleportation.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfTeleportation.info': ['remixed', 'WandOfTeleportation_Info'],
  'Wand.identify': { own: '自译，未经母语者审校' },
  'Wand.broken': { own: '自译，未经母语者审校' },
  'WandOfAmok.info': ['remixed', 'WandOfAmok_Info'],
  'WandOfAvalanche.killed': { own: '自译，未经母语者审校' },
  'WandOfFirebolt.killed': { own: '自译，未经母语者审校' },
  'WandOfFlock.baa4': { own: '自译，未经母语者审校' },
  'WandOfFlock.info': ['remixed', 'WandOfFlock_Info'],
  'WandOfFlock.sheepInfo': {
    from: ['shattered', 'actors.mobs.npcs.sheep.desc'],
    edits: [
      ['羊?', '羊？'],
      ['對你翻白', ''],
      ['眼。', '眼神空洞地望著前方。'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'WandOfLightning.info': {
    from: ['remixed', 'WandOfLightning_Info'],
    edits: [['的的', '的']],
    reason: '去掉衍字',
  },
  'WandOfMagicMissile.killed': { own: '自译，未经母语者审校' },
  'WandOfMagicMissile.info': ['remixed', 'WandOfMagicMissile_Info'],
  'WandOfPoison.info': {
    from: ['remixed', 'WandOfPoison_Info'],
    edits: [['灌註', '灌注']],
    reason: '改错别字',
  },
  'WandOfReach.name': { own: '自译，未经母语者审校' },
  'WandOfReach.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
