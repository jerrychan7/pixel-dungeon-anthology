// 每条 pt-BR 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Mob.died': ['shattered', 'actors.mobs.mob.died'],
  'Mob.description': ['remixed', 'Mob_Desc'],
  'Mob.yell': {
    own: '自译，未经母语者审校',
  },
  'Mob.exp': {
    own: '自译，未经母语者审校',
  },
  'Sleeping.status': ['remixed', 'Mob_StaSleepingStatus'],
  'Wandering.status': ['remixed', 'Mob_StaWanderingStatus'],
  'Hunting.status': ['remixed', 'Mob_StaHuntingStatus'],
  'Fleeing.status': ['remixed', 'Mob_StaFleeingStatus'],
  'Passive.status': ['remixed', 'Mob_StaPassiveStatus'],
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
  'Crab.defenseVerb': ['shattered', 'actors.mobs.monk.parried'],
  'Crab.desc': ['remixed', 'Crab_Desc'],
  'CursePersonification.name': {
    own: '自译，未经母语者审校',
  },
  'CursePersonification.desc': {
    own: '自译，未经母语者审校',
  },
  'DM300.name': ['shattered', 'actors.mobs.dm300.name'],
  'DM300.desc': ['remixed', 'DM300_Desc'],
  'DM300.otherName': {
    own: '自译，未经母语者审校',
  },
  'DM300.repairs': ['remixed', 'DM300_Info1'],
  'DM300.missionFailed': ['remixed', 'DM300_Info2'],
  'DM300.unauthorised': {
    own: '自译，未经母语者审校',
  },
  'Elemental.name': ['shattered', 'actors.mobs.elemental$fireelemental.name'],
  'Elemental.desc': {
    from: ['remixed', 'FireElemental_Desc'],
    edits: [
      [
        'Elementais do fogo errantes são conhecidas por convocar outras entidades. Eles são muito caóticos e são dificeis de serem controlados até pelo mais poderoso Demonologista.',
        'Os elementais de fogo errantes são um subproduto da invocação de entidades maiores. Sua natureza é caótica demais para ser controlada até pelo mais poderoso demonologista.',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Eye.name': ['shattered', 'actors.mobs.eye.name'],
  'Eye.desc': ['remixed', 'Eye_Desc'],
  'Eye.deathgaze': ['remixed', 'Eye_Kill'],
  'FetidRat.name': ['shattered', 'actors.mobs.fetidrat.name'],
  'FetidRat.defenseVerb': ['remixed', 'Bat_Defense'],
  'FetidRat.desc': ['remixed', 'FetidRat_Desc'],
  'Gnoll.name': ['shattered', 'actors.mobs.gnoll.name'],
  'Gnoll.desc': {
    from: ['shattered', 'actors.mobs.gnoll.desc'],
    edits: [
      [
        'Gnolls exploradores são membros comuns em seus grupos. Eles não são tão fortes como os brutos e não tão inteligentes quanto os xamãs.',
        'O Gnoll explorador é um membro comum do bando: não é tão forte quanto o bruto nem tão inteligente quanto o xamã.',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Golem.name': {
    own: '自译，未经母语者审校',
  },
  'Golem.defenseVerb': ['shattered', 'actors.mobs.golem.def_verb'],
  'Golem.desc': ['remixed', 'Golem_Desc'],
  'Goo.name': ['shattered', 'actors.mobs.goo.name'],
  'Goo.desc': {
    from: ['remixed', 'Goo_Desc'],
    edits: [
      [' De qualquer das formas, é óbvio que a magia negra está trabalhando aqui.', ''],
      ['Há pouco conhecimento', 'Pouco se sabe'],
    ],
    reason: '按术语表、上下文和原版意思改过',
  },
  'Goo.spawnName': {
    own: '自译，未经母语者审校',
  },
  'Goo.pumping': ['shattered', 'actors.mobs.goo.pumpup'],
  'Goo.glurp': ['shattered', 'actors.mobs.goo.defeated'],
  'Goo.glurpGlurp': {
    own: '自译，未经母语者审校',
  },
  'King.name': ['remixed', 'King_Name'],
  'King.defenseVerb': ['shattered', 'actors.mobs.monk.parried'],
  'King.desc': {
    from: ['remixed', 'King_Desc'],
    edits: [['zumbis', 'mortos-vivos']],
    reason: '按术语表、上下文和原版意思改过',
  },
  'King.otherName': {
    own: '自译，未经母语者审校',
  },
  'King.cannotKill': ['remixed', 'King_Info1'],
  'King.arise': ['remixed', 'King_Info2'],
  'King.howDare': ['remixed', 'King_Info3'],
  'Undead.name': ['remixed', 'Undead_Name'],
  'Undead.defenseVerb': ['shattered', 'actors.mobs.npcs.blacksmith.def_verb'],
  'Undead.desc': ['remixed', 'Undead_Desc'],
  'Mimic.name': ['shattered', 'actors.mobs.mimic.name'],
  'Mimic.desc': {
    own: '自译，未经母语者审校',
  },
  'Monk.name': ['shattered', 'actors.mobs.monk.name'],
  'Monk.defenseVerb': ['shattered', 'actors.mobs.monk.parried'],
  'Monk.desc': ['remixed', 'Monk_Desc'],
  'Monk.disarm': ['remixed', 'Monk_Disarm'],
  'Piranha.name': ['shattered', 'actors.mobs.piranha.name'],
  'Piranha.desc': ['remixed', 'Piranha_Desc'],
  'Rat.name': ['shattered', 'actors.mobs.rat.name'],
  'Rat.desc': {
    from: ['remixed', 'Rat_Desc'],
    edits: [
      [
        'Ratos marsupiais são habitantes agressivos, mas fracos de esgotos. Eles só podem ser perigosos',
        'O rato marsupial é um habitante agressivo, mas fraco, dos esgotos. Ele só pode ser perigoso',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Scorpio.name': ['shattered', 'actors.mobs.scorpio.name'],
  'Scorpio.desc': ['remixed', 'Scorpio_Desc'],
  'Senior.name': ['shattered', 'actors.mobs.senior.name'],
  'Shaman.name': ['shattered', 'actors.mobs.shaman.name'],
  'Shaman.desc': {
    from: ['remixed', 'Shaman_Desc'],
    edits: [
      [
        'magia Xamã. Gnolls Xamãs preferem uma batalha de feitiços para compensar a falta de coragem, não hesitando em usá-los sobre aqueles que questionam o',
        'a magia xamânica. O gnoll xamã prefere feitiços de batalha para compensar a falta de força, não hesitando em usá-los contra quem questiona',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Shaman.lightning': ['remixed', 'Shaman_Killed'],
  'Shielded.name': ['remixed', 'Shielded_Name'],
  'Shielded.defenseVerb': ['remixed', 'Shielded_Defense'],
  'Skeleton.name': ['shattered', 'actors.mobs.skeleton.name'],
  'Skeleton.defenseVerb': ['shattered', 'actors.mobs.skeleton.def_verb'],
  'Skeleton.desc': {
    from: ['remixed', 'Skeleton_Desc'],
    edits: [['terem sido danificados o', 'sofrerem dano']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Skeleton.explosion': ['shattered', 'actors.mobs.skeleton.explo_kill'],
  'Spinner.name': ['shattered', 'actors.mobs.spinner.name'],
  'Spinner.desc': ['remixed', 'Spinner_Desc'],
  'Statue.name': ['shattered', 'actors.mobs.statue.name'],
  'Statue.desc': ['remixed', 'Statue_Desc'],
  'Succubus.name': ['shattered', 'actors.mobs.succubus.name'],
  'Succubus.desc': ['remixed', 'Succubus_Desc'],
  'Swarm.name': ['shattered', 'actors.mobs.swarm.name'],
  'Swarm.defenseVerb': ['remixed', 'Swarm_Defense'],
  'Swarm.desc': {
    from: ['shattered', 'actors.mobs.swarm.desc'],
    edits: [
      [
        'enxame mortal de moscas zune furiosamente. Cada ataque não mágico irá dividi-lo em dois menores, porém, igualmente perigosos enxames.',
        'mortal enxame de moscas zune furiosamente. Cada ataque não mágico irá dividi-lo em dois menores, porém igualmente perigosos.',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Tengu.name': ['shattered', 'actors.mobs.tengu.name'],
  'Tengu.desc': ['remixed', 'Tengu_Desc'],
  'Tengu.otherName': {
    own: '自译，未经母语者审校',
  },
  'Tengu.freeAtLast': ['shattered', 'actors.mobs.tengu.defeated'],
  'Tengu.gotcha': ['shattered', 'actors.mobs.tengu.notice_gotcha'],
  'Thief.name': ['shattered', 'actors.mobs.thief.name'],
  'Thief.desc': {
    from: ['remixed', 'Thief_Desc'],
    edits: [
      ['masmorra sempre foram um esconderijo para', 'masmorra sempre foram um esconderijo para'],
      ['poderiam manter', 'conseguiram manter'],
    ],
    reason: '按术语表、上下文和原版意思改过',
  },
  'Thief.stole': ['remixed', 'Thief_Stole'],
  'Thief.carries': ['remixed', 'Thief_Carries'],
  'Warlock.name': ['shattered', 'actors.mobs.warlock.name'],
  'Warlock.desc': {
    from: ['remixed', 'Warlock_Desc'],
    edits: [
      ['mágicos chegaram', 'os bruxos chegaram'],
      ['logo mudou', 'logo mudaram'],
    ],
    reason: '按术语表、上下文和原版意思改过',
  },
  'Warlock.shadowBolt': ['remixed', 'Warlock_Killed'],
  'Wraith.name': ['shattered', 'actors.mobs.wraith.name'],
  'Wraith.defenseVerb': ['remixed', 'Wraith_Defense'],
  'Wraith.desc': ['shattered', 'actors.mobs.wraith.desc'],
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
