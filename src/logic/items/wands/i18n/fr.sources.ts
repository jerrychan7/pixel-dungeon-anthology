// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Wand.wood': {
    from: ['remixed', 'Wand_Wood'],
    edits: [
      [
        "%s est chaude au toucher. Qui sait ce qu'elle fera une fois utilisée ",
        "{wood} est chaude au toucher. Qui sait ce qu'elle fera une fois utilisée ",
      ],
    ],
    reason: '只差引号和空白；按评审意见订正拼写、标点、语法和误译',
  },
  'Wand.damage': ['remixed', 'Wand_Damage'],
  'Wand.weapon': ['remixed', 'Wand_Weapon'],
  'Wand.fizzles': {
    from: ['remixed', 'Wand_Fizzles'],
    edits: [['pétille, elle ne doit plus avoir assez', 'crépite, elle ne doit plus avoir']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Wand.selfTarget': {
    from: ['shattered', 'items.wands.wand.self_target'],
    edits: [['r ', 'r ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Wand.identify': {
    own: '自译，未经母语者审校',
  },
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
  'WandOfAmok.info': {
    own: '自译，未经母语者审校',
  },
  'WandOfAvalanche.name': ['remixed', 'WandOfAvalanche_Name'],
  'WandOfAvalanche.killed': {
    own: '自译，未经母语者审校',
  },
  'WandOfAvalanche.info': ['remixed', 'WandOfAvalanche_Info'],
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
        "blesseront et brûleront les créatures qu'elles touche",
        "infligeront des dommages aux créatures qu'elles touchent, en les brûla",
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'WandOfFlock.baa1': {
    from: ['shattered', 'actors.mobs.npcs.sheep.baa!'],
    edits: [[' ', ' ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'WandOfFlock.baa2': {
    from: ['shattered', 'actors.mobs.npcs.sheep.baa?'],
    edits: [[' ', ' ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'WandOfFlock.baa3': {
    from: ['shattered', 'actors.mobs.npcs.sheep.baa!'],
    edits: [[' ', ' ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'WandOfFlock.baa4': {
    own: '自译，未经母语者审校',
  },
  'WandOfFlock.name': ['remixed', 'WandOfFlock_Name'],
  'WandOfFlock.info': {
    from: ['remixed', 'WandOfFlock_Info'],
    edits: [['ainsi un obstacle temporaire impénétr', 'un obstacle temporaire et infranchiss']],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'WandOfFlock.sheep': ['shattered', 'actors.mobs.npcs.sheep.name'],
  'WandOfFlock.sheepInfo': {
    from: ['remixed', 'Sheep_Desc'],
    edits: [
      [
        'y a-t-il de si magique chez lui ? On ne peut pas le tuer. Il restera là, en mâchant du foin',
        'a-t-il de si magique ? Vous ne pouvez pas le tuer. Il restera là à ruminer',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一；按评审意见订正拼写、标点、语法和误译',
  },
  'WandOfLightning.name': ['shattered', 'items.wands.wandoflightning.name'],
  'WandOfLightning.killed': {
    from: ['shattered', 'items.wands.wandoflightning.ondeath'],
    edits: [['....', '...']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'WandOfLightning.info': {
    from: ['remixed', 'WandOfLightning_Info'],
    edits: [
      [
        'invoque des arcs électriques mortels, qui infligent des dommages à plusieurs créatures qui se tiennent les unes à côté',
        'fait jaillir des arcs électriques mortels, qui infligent des dégâts à plusieurs créatures proches les unes',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'WandOfMagicMissile.selectWand': ['remixed', 'WandOfMagicMissile_SelectWand'],
  'WandOfMagicMissile.disenchanted': {
    from: ['remixed', 'WandOfMagicMissile_Desinchanted'],
    edits: [
      [
        'missile magique et utilisé son essence magique pour améliorer votre %s',
        'projectile magique et utilisé son essence pour améliorer un objet : {item}.',
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'WandOfMagicMissile.name': ['shattered', 'items.wands.wandofmagicmissile.name'],
  'WandOfMagicMissile.killed': {
    own: '自译，未经母语者审校',
  },
  'WandOfMagicMissile.info': {
    from: ['remixed', 'WandOfMagicMissile_Info'],
    edits: [
      [
        "missiles d'énergie magique pure, infligeant des dommages moyens à une créature cibl",
        "projectiles d'énergie magique pure, infligeant des dégâts modérés à la créature vis",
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
        "vil souffle de ce morceau de bois tordu imprégnera sa cible avec un venin mortel. Une créature empoisonnée souffrira de dégâts périodiques jusqu'à la fin de l'effet. La durée de l'effet augmente avec le niveau du sceptr",
        "souffle infâme de ce bout de bois tordu inocule à sa cible un venin mortel. Une créature empoisonnée subit des dégâts périodiques jusqu'à la fin de l'effet. La durée de l'effet augmente avec le niveau de la baguett",
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'WandOfReach.transported': {
    from: ['remixed', 'WandOfTelekinesis_YouNowHave'],
    edits: [
      [
        'Vous avez transporté magiquement %s dans votre sac',
        'Transporté par magie dans votre sac : {item}',
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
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
    edits: [
      [
        "Lorsqu'une vie cesse, une nouvelle vie commence à grandir... Le cycle éternel pour toujours demeurera !\\",
        'Quand une vie cesse, une nouvelle vie commence toujours à grandir... Le cycle éternel demeure à jamais !"',
      ],
    ],
    reason: '改过字；按评审意见订正拼写、标点、语法和误译',
  },
  'WandOfSlowness.name': ['remixed', 'WandOfSlowness_Name'],
  'WandOfSlowness.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfSlowness.info': ['remixed', 'WandOfSlowness_Info'],
  'WandOfTeleportation.name': ['remixed', 'WandOfTeleportation_Name'],
  'WandOfTeleportation.teleported': {
    from: ['remixed', 'WandOfTeleportation_Info1'],
    edits: [['%1$s a téléporté %2$s quelque part', '{target} se retrouve ailleurs ({name})']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'WandOfTeleportation.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfTeleportation.info': ['remixed', 'WandOfTeleportation_Info'],
} satisfies TranslationSources<typeof en>;
