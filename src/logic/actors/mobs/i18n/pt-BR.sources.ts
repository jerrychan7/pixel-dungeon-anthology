// 每条 pt-BR 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Mob.died': {
    from: ['shattered', 'actors.mobs.mob.died'],
    edits: [['morrer a', 'morrer à']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
  'Passive.status': {
    from: ['remixed', 'Mob_StaPassiveStatus'],
    edits: [['%s é', '{name} está']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Acidic.name': ['shattered', 'actors.mobs.acidic.name'],
  'Albino.name': ['shattered', 'actors.mobs.albino.name'],
  'Bandit.name': ['shattered', 'actors.mobs.bandit.name'],
  'Bat.name': ['shattered', 'actors.mobs.bat.name'],
  'Bat.defenseVerb': ['remixed', 'Bat_Defense'],
  'Bat.desc': {
    from: ['remixed', 'Bat_Desc'],
    edits: [
      [
        'habitantes vivos e tenazes de cavernas podem derrotar adversários muito maiores, repondo a sua vida a cada ataque bem sucedido.',
        'ágeis e tenazes habitantes das cúpulas das cavernas podem derrotar adversários muito maiores, recuperando vida a cada ataque bem-sucedido.',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
  'DM300.desc': {
    from: ['remixed', 'DM300_Desc'],
    edits: [
      ['foram', 'eram'],
      ['Eventualmente', 'Com o tempo'],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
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
  'Eye.deathgaze': {
    from: ['remixed', 'Eye_Kill'],
    edits: [['Olhar da Morte de %s', 'O Olhar da Morte de {name}']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'FetidRat.name': ['shattered', 'actors.mobs.fetidrat.name'],
  'FetidRat.defenseVerb': ['remixed', 'Bat_Defense'],
  'FetidRat.desc': {
    from: ['remixed', 'FetidRat_Desc'],
    edits: [
      [
        'O rato marsupial é muito maior que um normal. É cercado por uma nuvem poluída.',
        'Este rato marsupial é muito maior que um normal. Ele está cercado por uma nuvem fétida.',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
  'Golem.desc': {
    from: ['remixed', 'Golem_Desc'],
    edits: [
      [
        'uma "alma" dos órgãos mecânicos dos golems, que se acreditava ser mais controlável de todas.',
        'a "alma" dos corpos mecânicos dos golems, que se acreditava serem os mais controláveis de todos.',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
    edits: [
      ['zumbis', 'mortos-vivos'],
      ['para', 'a'],
    ],
    reason: '按术语表、上下文和原版意思改过；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'King.otherName': {
    own: '自译，未经母语者审校',
  },
  'King.cannotKill': ['remixed', 'King_Info1'],
  'King.arise': ['remixed', 'King_Info2'],
  'King.howDare': ['remixed', 'King_Info3'],
  'Undead.name': ['remixed', 'Undead_Name'],
  'Undead.defenseVerb': ['shattered', 'actors.mobs.npcs.blacksmith.def_verb'],
  'Undead.desc': {
    from: ['remixed', 'Undead_Desc'],
    edits: [
      [
        'zumbi, aumentados pela vontade do rei dos anões, eram membros de sua corte. Eles aparecem como esqueletos com uma quantidade impressionante de cabelo em sua face.',
        'mortos-vivos, erguidos pela vontade do rei dos anões, eram membros de sua corte. Eles aparecem como esqueletos com uma quantidade impressionante de pelos no rosto.',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Mimic.name': ['shattered', 'actors.mobs.mimic.name'],
  'Mimic.desc': {
    own: '自译，未经母语者审校',
  },
  'Monk.name': ['shattered', 'actors.mobs.monk.name'],
  'Monk.defenseVerb': ['shattered', 'actors.mobs.monk.parried'],
  'Monk.desc': {
    from: ['remixed', 'Monk_Desc'],
    edits: [
      [
        'fanáticos, que se dedicaram a proteger segredos de suas cidades de todos os estrangeiros. Eles não usam nenhum tipo de armadura ou armas, contando apenas com a arte de combate corpo-a-corpo.',
        'fanáticos que se dedicaram a proteger os segredos de sua cidade de todos os forasteiros. Eles não usam armaduras nem armas, contando apenas com a arte do combate corpo a corpo.',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Monk.disarm': ['remixed', 'Monk_Disarm'],
  'Piranha.name': ['shattered', 'actors.mobs.piranha.name'],
  'Piranha.desc': {
    from: ['remixed', 'Piranha_Desc'],
    edits: [['cofres do', 'câmaras de']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
  'Scorpio.desc': {
    from: ['remixed', 'Scorpio_Desc'],
    edits: [
      [
        'o combate de perto, disparando pontas serrilhadas de longas distâncias.',
        'a todo custo o combate de perto, disparando de longe espinhos serrilhados que aleijam.',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
  'Skeleton.explosion': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Spinner.name': ['shattered', 'actors.mobs.spinner.name'],
  'Spinner.desc': {
    from: ['remixed', 'Spinner_Desc'],
    edits: [
      [
        'na distância, enquanto a sua vítima fica presa na teia de aranha excretado e morre lentamente',
        'à distância enquanto a vítima, presa na teia expelida pela aranha, morre lentamente por causa',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Statue.name': ['shattered', 'actors.mobs.statue.name'],
  'Statue.desc': {
    from: ['remixed', 'Statue_Desc'],
    edits: [
      [
        'apenas uma outra estátua feia deste calabouço, mas os seus olhos vermelhos podem ser vistos à distância. Enquanto a estátua em si é feita de pedra, o _%s_ que está empunhando parece bem',
        'só mais uma estátua feia deste calabouço, mas seus olhos vermelhos brilhantes a denunciam. Embora a estátua em si seja de pedra, a arma que ela empunha, _{weapon}_, parece',
      ],
      ['deste calabouço', 'desta masmorra'],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Succubus.name': ['shattered', 'actors.mobs.succubus.name'],
  'Succubus.desc': {
    from: ['remixed', 'Succubus_Desc'],
    edits: [['meninas', 'moças']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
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
  'Tengu.desc': {
    from: ['remixed', 'Tengu_Desc'],
    edits: [['por', 'pelo']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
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
      ['masmorra sempre foram um esconderijo para', 'masmorra sempre foram um esconderijo para'],
      ['poderiam manter', 'conseguiram manter'],
      [
        'de luz do dia. Há muito tempo, esses ladrões loucos e bandidos se esqueceram',
        'da luz do dia. Há muito tempo, esses ladrões loucos e bandidos se esqueceram de',
      ],
      ['Níveis mais profundos', 'Andares mais profundos'],
    ],
    reason: '按术语表、上下文和原版意思改过；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Thief.stole': ['remixed', 'Thief_Stole'],
  'Thief.carries': {
    from: ['remixed', 'Thief_Carries'],
    edits: [
      [
        '%1$s é portador de _%2$s_. Roubado obviamente...',
        '{name} está carregando _{item}_. Roubado, obviamente.',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Warlock.name': ['shattered', 'actors.mobs.warlock.name'],
  'Warlock.desc': {
    from: ['remixed', 'Warlock_Desc'],
    edits: [
      ['mágicos chegaram', 'os bruxos chegaram'],
      ['logo mudou', 'logo mudaram'],
      ['elementar,', 'elemental,'],
    ],
    reason: '按术语表、上下文和原版意思改过；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Warlock.shadowBolt': {
    from: ['remixed', 'Warlock_Killed'],
    edits: [['Raio das sobras de %s', 'O raio das sombras de {name}']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Wraith.name': ['shattered', 'actors.mobs.wraith.name'],
  'Wraith.defenseVerb': ['remixed', 'Wraith_Defense'],
  'Wraith.desc': {
    from: ['shattered', 'actors.mobs.wraith.desc'],
    edits: [['atingi-los', 'atingi-lo']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Yog.name': ['remixed', 'Yog_Name'],
  'Yog.otherName': {
    own: '自译，未经母语者审校',
  },
  'Yog.desc': {
    from: ['remixed', 'Yog_Desc'],
    edits: [
      [
        'quase venceram a guerra contra o seu exército de demônios, mas foram incapazes de matar o próprio deus. Em vez disso, eles então o aprisionaram nos salões abaixo sua cidade, acreditando ser fraco demais para subir outra vez.',
        'mal conseguiram vencer a guerra contra o seu exército de demônios, mas foram incapazes de matar o próprio deus. Em vez disso, eles então o aprisionaram nos salões abaixo de sua cidade, acreditando ser fraco demais para se erguer novamente.',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Yog.hope': ['remixed', 'Yog_Info2'],
  'RottingFist.name': ['shattered', 'actors.mobs.yogfist$rottingfist.name'],
  'BurningFist.name': ['shattered', 'actors.mobs.yogfist$burningfist.name'],
  'Larva.name': ['shattered', 'actors.mobs.yogdzewa$larva.name'],
} satisfies TranslationSources<typeof en>;
