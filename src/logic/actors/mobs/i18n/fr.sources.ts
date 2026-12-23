// 每条 fr 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Mob.died': ['remixed', 'Mob_Died'],
  'Mob.description': ['remixed', 'Mob_Desc'],
  'Mob.yell': {
    own: '自译，未经母语者审校',
  },
  'Mob.exp': {
    own: '自译，未经母语者审校',
  },
  'Sleeping.status': {
    from: ['remixed', 'Mob_StaSleepingStatus'],
    edits: [['Ce %s dort', '{name} : en train de dormir']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Wandering.status': {
    from: ['remixed', 'Mob_StaWanderingStatus'],
    edits: [['Ce %s vagabonde', '{name} : en train de vagabonder']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Hunting.status': {
    from: ['remixed', 'Mob_StaHuntingStatus'],
    edits: [['Ce %s', '{name} : en pleine']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Fleeing.status': {
    from: ['remixed', 'Mob_StaFleeingStatus'],
    edits: [['Ce %s prend la', '{name} : en']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Passive.status': {
    from: ['remixed', 'Mob_StaPassiveStatus'],
    edits: [['Ce %s est passif', '{name} : sans réaction']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Acidic.name': ['shattered', 'actors.mobs.acidic.name'],
  'Albino.name': ['shattered', 'actors.mobs.albino.name'],
  'Bandit.name': ['shattered', 'actors.mobs.bandit.name'],
  'Bat.name': ['shattered', 'actors.mobs.bat.name'],
  'Bat.defenseVerb': ['remixed', 'Bat_Defense'],
  'Bat.desc': ['remixed', 'Bat_Desc'],
  'Brute.name': ['shattered', 'actors.mobs.brute.name'],
  'Brute.desc': ['remixed', 'Brute_Desc'],
  'Brute.enraged': ['remixed', 'Brute_Enraged'],
  'Brute.enragedStatus': ['shattered', 'actors.mobs.brute.enraged'],
  'Crab.name': ['shattered', 'actors.mobs.crab.name'],
  'Crab.defenseVerb': ['remixed', 'Crab_Defense'],
  'Crab.desc': ['remixed', 'Crab_Desc'],
  'CursePersonification.name': {
    own: '自译，未经母语者审校',
  },
  'CursePersonification.desc': {
    own: '自译，未经母语者审校',
  },
  'DM300.name': ['shattered', 'actors.mobs.dm300.name'],
  'DM300.desc': {
    from: ['remixed', 'DM300_Desc'],
    reason: '去掉仓库译文首尾的空格',
  },
  'DM300.otherName': {
    own: '自译，未经母语者审校',
  },
  'DM300.repairs': ['remixed', 'DM300_Info1'],
  'DM300.missionFailed': ['remixed', 'DM300_Info2'],
  'DM300.unauthorised': {
    own: '自译，未经母语者审校',
  },
  'Elemental.name': ['shattered', 'actors.mobs.elemental$fireelemental.name'],
  'Elemental.desc': ['remixed', 'FireElemental_Desc'],
  'Eye.name': ['shattered', 'actors.mobs.eye.name'],
  'Eye.desc': ['remixed', 'Eye_Desc'],
  'Eye.deathgaze': {
    from: ['remixed', 'Eye_Kill'],
    edits: [["le regard perçant de l'%s", '{name} : son regard perçant']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'FetidRat.name': ['shattered', 'actors.mobs.fetidrat.name'],
  'FetidRat.defenseVerb': ['remixed', 'Bat_Defense'],
  'FetidRat.desc': {
    from: ['remixed', 'FetidRat_Desc'],
    edits: [['t ', 't marsupial ']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Gnoll.name': ['shattered', 'actors.mobs.gnoll.name'],
  'Gnoll.desc': {
    from: ['shattered', 'actors.mobs.gnoll.desc'],
    edits: [
      [
        'es éclaireurs gnolls sont les membres de base de la meute, pas aussi forts que les brutes et pas aussi intelligents que les s',
        "'éclaireur gnoll est un membre de base de la meute, moins fort que les brutes et moins intelligent que les c",
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Golem.name': ['shattered', 'actors.mobs.golem.name'],
  'Golem.defenseVerb': ['shattered', 'actors.mobs.golem.def_verb'],
  'Golem.desc': ['remixed', 'Golem_Desc'],
  'Goo.name': ['shattered', 'actors.mobs.goo.name'],
  'Goo.desc': {
    own: '自译，未经母语者审校',
  },
  'Goo.spawnName': {
    own: '自译，未经母语者审校',
  },
  'Goo.pumping': ['shattered', 'actors.mobs.goo.pumpup'],
  'Goo.glurp': ['shattered', 'actors.mobs.goo.defeated'],
  'Goo.glurpGlurp': {
    own: '自译，未经母语者审校',
  },
  'King.name': {
    from: ['remixed', 'King_Name'],
    reason: '按译名表（remixed:King_Name）',
  },
  'King.defenseVerb': ['remixed', 'King_Defense'],
  'King.desc': {
    from: ['remixed', 'King_Desc'],
    edits: [
      [
        "souverain nain était connu pour sa profonde connaissance des choses sur le processus de la vie et de la mort. Il a persuadé des membres de la cour de participer à un rituel qui aurait dû leur donner la jeunesse éternelle. Au final, il fut le seul à l'obtenir - avec une armée de morts-vivants en bonu",
        "roi des nains était connu pour sa profonde compréhension des processus de la vie et de la mort. Il persuada des membres de sa cour de participer à un rituel censé leur accorder la jeunesse éternelle. Au final, il fut le seul à l'obtenir, avec en prime une armée de morts-vivant",
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'King.otherName': {
    own: '自译，未经母语者审校',
  },
  'King.cannotKill': {
    from: ['remixed', 'King_Info1'],
    edits: [['Tu ne peux pas me tuer, %s', 'Vous ne pouvez pas me tuer, {hero}']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'King.arise': ['remixed', 'King_Info2'],
  'King.howDare': ['remixed', 'King_Info3'],
  'Undead.name': ['remixed', 'Undead_Name'],
  'Undead.defenseVerb': ['remixed', 'Undead_Defense'],
  'Undead.desc': ['remixed', 'Undead_Desc'],
  'Mimic.name': ['shattered', 'actors.mobs.mimic.name'],
  'Mimic.desc': {
    from: ['remixed', 'Mimic_Desc'],
    edits: [
      [
        "ophrys sont des créatures magiques qui peuvent prendre n'importe quelle forme selon leurs désirs. Dans les donjons, elles prennent très souvent la forme de coffres",
        "mimiques sont des créatures magiques qui peuvent prendre la forme qu'elles souhaitent. Dans les donjons, elles choisissent presque toujours celle d'un coffre au trésor",
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Monk.name': ['shattered', 'actors.mobs.monk.name'],
  'Monk.defenseVerb': ['shattered', 'actors.mobs.monk.parried'],
  'Monk.desc': ['remixed', 'Monk_Desc'],
  'Monk.disarm': {
    from: ['remixed', 'Monk_Disarm'],
    edits: [
      [
        '%1$s vous a arraché le %2$s des mains !',
        '{name} vous désarme ! Arme arrachée de vos mains : {weapon}.',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Piranha.name': ['shattered', 'actors.mobs.piranha.name'],
  'Piranha.desc': ['remixed', 'Piranha_Desc'],
  'Rat.name': ['shattered', 'actors.mobs.rat.name'],
  'Rat.desc': {
    from: ['remixed', 'Rat_Desc'],
    edits: [['géants', 'marsupiaux']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Scorpio.name': ['shattered', 'actors.mobs.scorpio.name'],
  'Scorpio.desc': ['remixed', 'Scorpio_Desc'],
  'Senior.name': ['shattered', 'actors.mobs.senior.name'],
  'Shaman.name': ['shattered', 'actors.mobs.shaman.name'],
  'Shaman.desc': {
    from: ['remixed', 'Shaman_Desc'],
    edits: [['shamanique. Les gnoll shaman', 'chamanique. Les chamans gnoll']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Shaman.lightning': {
    from: ['remixed', 'Shaman_Killed'],
    edits: [["L'éclair du %s", '{name} : son éclair']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Shielded.name': ['remixed', 'Shielded_Name'],
  'Shielded.defenseVerb': ['remixed', 'Shielded_Defense'],
  'Skeleton.name': ['shattered', 'actors.mobs.skeleton.name'],
  'Skeleton.defenseVerb': ['shattered', 'actors.mobs.skeleton.def_verb'],
  'Skeleton.desc': {
    from: ['remixed', 'Skeleton_Desc'],
    edits: [['En les blessant suffisamment', 'Quand ils subissent assez de dommages']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Skeleton.explosion': ['shattered', 'actors.mobs.skeleton.explo_kill'],
  'Spinner.name': ['shattered', 'actors.mobs.spinner.name'],
  'Spinner.desc': ['remixed', 'Spinner_Desc'],
  'Statue.name': ['shattered', 'actors.mobs.statue.name'],
  'Statue.desc': {
    own: '自译，未经母语者审校',
  },
  'Succubus.name': ['shattered', 'actors.mobs.succubus.name'],
  'Succubus.desc': ['remixed', 'Succubus_Desc'],
  'Swarm.name': ['shattered', 'actors.mobs.swarm.name'],
  'Swarm.defenseVerb': ['remixed', 'Swarm_Defense'],
  'Swarm.desc': ['shattered', 'actors.mobs.swarm.desc'],
  'Tengu.name': ['shattered', 'actors.mobs.tengu.name'],
  'Tengu.desc': {
    from: ['remixed', 'Tengu_Desc'],
    edits: [
      [
        'qui est aussi appelé Tengu. Ces assassins sont connus pour leur usage excessif de shurikens et de',
        'lui aussi appelé Tengu. Ces assassins sont réputés pour leur large usage des shurikens et des',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Tengu.otherName': {
    own: '自译，未经母语者审校',
  },
  'Tengu.freeAtLast': ['shattered', 'actors.mobs.tengu.defeated'],
  'Tengu.gotcha': ['shattered', 'actors.mobs.tengu.notice_gotcha'],
  'Thief.name': ['shattered', 'actors.mobs.thief.name'],
  'Thief.desc': {
    from: ['remixed', 'Thief_Desc'],
    edits: [
      [
        "une cachette pour les criminels en tous genres. Ils n'ont pas tous gardé la raison pendant ces excursions si loin de la lumière du jour. Cela fait longtemps que ces voleurs et bandits fous ont oublié qui ils étaient et pourquoi ils volai",
        "la cachette de criminels en tout genre. Tous n'ont pas su garder l'esprit clair pendant ces longues périodes loin de la lumière du jour. Il y a longtemps que ces voleurs et bandits fous ont oublié qui ils sont et pourquoi ils vol",
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Thief.stole': {
    from: ['remixed', 'Thief_Stole'],
    edits: [['%1$s vous a volé votre %2$s', '{name} vous a volé quelque chose : {item}']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Thief.carries': {
    own: '自译，未经母语者审校',
  },
  'Warlock.name': ['shattered', 'actors.mobs.warlock.name'],
  'Warlock.desc': {
    from: ['remixed', 'Warlock_Desc'],
    edits: [
      [
        "intérêts des nains sont passés de la mécanique à l'art des arcanes, les sorciers sont arrivés au pouvoir dans la ville. Ils ont commencé avec la magie élémentaire, mais ont vite préféré la démonologie et",
        'nains délaissèrent la mécanique pour les arts occultes, les sorciers prirent le pouvoir dans la ville. Ils commencèrent par la magie élémentaire, mais passèrent vite à la démonologie et à',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Warlock.shadowBolt': {
    from: ['remixed', 'Warlock_Killed'],
    edits: [['La flèche des ténèbres du %', '{name} : sa flèche des ténèbre']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Wraith.name': ['shattered', 'actors.mobs.wraith.name'],
  'Wraith.defenseVerb': ['remixed', 'Wraith_Defense'],
  'Wraith.desc': {
    from: ['shattered', 'actors.mobs.wraith.desc'],
    edits: [['elle', 'il']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Yog.name': ['remixed', 'Yog_Name'],
  'Yog.otherName': {
    own: '自译，未经母语者审校',
  },
  'Yog.desc': ['remixed', 'Yog_Desc'],
  'Yog.hope': ['remixed', 'Yog_Info2'],
  'RottingFist.name': ['shattered', 'actors.mobs.yogfist$rottingfist.name'],
  'BurningFist.name': ['shattered', 'actors.mobs.yogfist$burningfist.name'],
  'Larva.name': ['shattered', 'actors.mobs.yogdzewa$larva.name'],
} satisfies TranslationSources<typeof en>;
