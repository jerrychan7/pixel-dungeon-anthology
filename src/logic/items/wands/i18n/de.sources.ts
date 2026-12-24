// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Wand.wood': {
    from: ['remixed', 'Wand_Wood'],
    edits: [
      [
        '%s Zauberstab fühlt sich warm an. Was wohl passiert',
        '{wood}-Zauberstab fühlt sich warm an. Was wohl passiert,',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Wand.damage': {
    from: ['remixed', 'Wand_Damage'],
    edits: [
      [
        'beträgt der durchschnittliche Schaden %d Punkte',
        'macht diese Waffe im Durchschnitt {damage} Punkte Schaden',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Wand.weapon': ['remixed', 'Wand_Weapon'],
  'Wand.fizzles': ['remixed', 'Wand_Fizzles'],
  'Wand.selfTarget': {
    from: ['shattered', 'items.wands.wand.self_target'],
    edits: [['er', 'st']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Wand.identify': {
    own: '自译，未经母语者审校',
  },
  'Wand.merged': { own: '自译，未经母语者审校' },
  'Wand.selectToMerge': { own: '自译，未经母语者审校' },
  'Wand.prompt': {
    from: ['remixed', 'Wand_Prompt'],
    edits: [['Entscheide wohin du schießen möchtest', 'Wähle die Schussrichtung']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Wand.broken': {
    own: '自译，未经母语者审校',
  },
  'Wand.unknownName': {
    from: ['remixed', 'Wand_Name'],
    edits: [['%s ', '{wood}-']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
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
    own: '自译，未经母语者审校',
  },
  'WandOfAvalanche.name': ['remixed', 'WandOfAvalanche_Name'],
  'WandOfAvalanche.killed': {
    own: '自译，未经母语者审校',
  },
  'WandOfAvalanche.info': {
    from: ['remixed', 'WandOfAvalanche_Info'],
    edits: [
      [
        's), entsteht eine Felslawine die allen Kreaturen im Effektbereich Schaden zufügt und',
        '), entsteht eine Felslawine, die allen Kreaturen im Effektbereich Schaden zufügt und sie',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'WandOfBlink.name': ['remixed', 'WandOfBlink_Name'],
  'WandOfBlink.info': ['remixed', 'WandOfBlink_Info'],
  'WandOfDisintegration.name': ['shattered', 'items.wands.wandofdisintegration.name'],
  'WandOfDisintegration.info': ['remixed', 'WandOfDisintegration_Info'],
  'WandOfFirebolt.name': ['remixed', 'WandOfFirebolt_Name'],
  'WandOfFirebolt.killed': {
    own: '自译，未经母语者审校',
  },
  'WandOfFirebolt.info': {
    from: ['remixed', 'WandOfFirebolt_Info'],
    edits: [
      [
        'verletzt und verbrennt getroffene Kreaturen',
        'fügt getroffenen Kreaturen Schaden zu und verbrennt sie',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'WandOfFlock.baa1': ['shattered', 'actors.mobs.npcs.sheep.baa!'],
  'WandOfFlock.baa2': ['shattered', 'actors.mobs.npcs.sheep.baa?'],
  'WandOfFlock.baa3': ['shattered', 'actors.mobs.npcs.sheep.baa.'],
  'WandOfFlock.baa4': {
    own: '自译，未经母语者审校',
  },
  'WandOfFlock.name': ['remixed', 'WandOfFlock_Name'],
  'WandOfFlock.info': {
    from: ['remixed', 'WandOfFlock_Info'],
    edits: [
      [
        'ser dieses Zauberstabes beschwört eine Herde magischer Schafe, und erschafft somit ein temporäres undurchdringliches Hindernis',
        'pen mit diesem Zauberstab beschwört eine Herde magischer Schafe, die ein vorübergehendes, unüberwindbares Hindernis bilden',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'WandOfFlock.sheep': ['shattered', 'actors.mobs.npcs.sheep.name'],
  'WandOfFlock.sheepInfo': {
    from: ['remixed', 'Sheep_Desc'],
    edits: [
      [
        'daran so magisch ist? Du kannst es nicht töten. Es wird dort stehen, bis es auf magische Weise verschwindet, stets wiederkäuend mit leerem Blick',
        'ist daran so magisch? Du kannst es nicht töten. Es steht da, bis es auf magische Weise verschwindet, und kaut die ganze Zeit mit leerem Blick wieder',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'WandOfLightning.name': ['shattered', 'items.wands.wandoflightning.name'],
  'WandOfLightning.killed': {
    from: ['shattered', 'items.wands.wandoflightning.ondeath'],
    edits: [
      [
        'hilfe deines Zauberstab des Blitzschlags selbst',
        ' deinem eigenen Zauberstab des Blitzschlags',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'WandOfLightning.info': {
    from: ['remixed', 'WandOfLightning_Info'],
    edits: [
      [
        'Stab projiziert tödliche Blitze, die mehreren Gegnern Schaden zufügen, wenn diese nah beieinander steh',
        'Zauberstab beschwört tödliche Lichtbögen, die mehreren nah beieinander stehenden Wesen Schaden zufüg',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'WandOfMagicMissile.selectWand': {
    from: ['remixed', 'WandOfMagicMissile_SelectWand'],
    edits: [['v', 'V']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'WandOfMagicMissile.disenchanted': {
    from: ['remixed', 'WandOfMagicMissile_Desinchanted'],
    edits: [
      [
        'entzauberst deinen Stab des Magischen Projektils und nutzt dessen Essenz um deinen %s zu verbessern',
        'hast die Verzauberung deines Zauberstabs der magischen Geschosse gelöst und seine Essenz genutzt, um einen Gegenstand zu verbessern: {item}',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'WandOfMagicMissile.name': ['shattered', 'items.wands.wandofmagicmissile.name'],
  'WandOfMagicMissile.killed': {
    from: ['remixed', 'WandOfMagicMissile_Info1'],
    edits: [
      ['Stab des Magischen Geschosses umgebrach', 'Zauberstab der magischen Geschosse getöte'],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'WandOfMagicMissile.info': {
    from: ['remixed', 'WandOfMagicMissile_Info'],
    edits: [
      [
        'Stab schießt Projektile aus purer Magie, die Gegner',
        'Zauberstab verschießt Geschosse aus reiner magischer Energie, die dem getroffenen Wese',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'WandOfPoison.name': ['remixed', 'WandOfPoison_Name'],
  'WandOfPoison.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfPoison.info': {
    from: ['remixed', 'WandOfPoison_Info'],
    edits: [
      [
        'Ein Schuss dieses verdrehten Stück Holzes wird das Ziel mit einem tödlichen Gift vergiften. Eine Kreatur, die vergiftet ist erhält durchgehend Schaden bis der Effekt endet. Die Dauer des Effektes erhöht sich mit dem Level des Stabe',
        'Der heimtückische Stoß dieses verdrehten Stücks Holz flößt seinem Ziel ein tödliches Gift ein. Ein vergiftetes Wesen erleidet immer wieder Schaden, bis die Wirkung endet. Die Wirkungsdauer steigt mit der Stufe des Zauberstab',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一；按评审意见订正拼写、标点、语法和误译',
  },
  'WandOfReach.transported': {
    from: ['remixed', 'WandOfTelekinesis_YouNowHave'],
    edits: [
      [
        'Du hast auf magische Weise %s in deinen Rucksack befördert',
        'Auf magische Weise in deinen Rucksack befördert: {item}',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'WandOfReach.name': {
    own: '自译，未经母语者审校',
  },
  'WandOfReach.info': {
    own: '自译，未经母语者审校',
  },
  'WandOfRegrowth.name': ['shattered', 'items.wands.wandofregrowth.name'],
  'WandOfRegrowth.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfRegrowth.info': ['remixed', 'WandOfRegrowth_Info'],
  'WandOfSlowness.name': ['remixed', 'WandOfSlowness_Name'],
  'WandOfSlowness.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfSlowness.info': {
    from: ['remixed', 'WandOfSlowness_Info'],
    edits: [['Bewegen und zu Attackier', 'bewegen und anzugreif']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'WandOfTeleportation.name': ['remixed', 'WandOfTeleportation_Name'],
  'WandOfTeleportation.teleported': {
    from: ['remixed', 'WandOfTeleportation_Info1'],
    edits: [
      ['%1$s hat %2$s irgedwohin Teleportiert', '{target} wurde irgendwohin teleportiert ({name})'],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'WandOfTeleportation.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfTeleportation.info': {
    from: ['remixed', 'WandOfTeleportation_Info'],
    edits: [
      [
        'von diesem Stab wird eine Kreatur gegen ihren Willen an einen zufälligen Platz auf dem momentanen Level Teleportieren',
        'dieses Zauberstabs teleportiert eine Kreatur gegen ihren Willen an einen zufälligen Ort auf der aktuellen Ebene',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
} satisfies TranslationSources<typeof en>;
