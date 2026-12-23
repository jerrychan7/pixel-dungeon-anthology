// 每条 es 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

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
  'DM300.missionFailed': {
    from: ['remixed', 'DM300_Info2'],
    reason: '去掉仓库译文首尾的空格',
  },
  'DM300.unauthorised': {
    own: '自译，未经母语者审校',
  },
  'Elemental.name': ['shattered', 'actors.mobs.elemental$fireelemental.name'],
  'Elemental.desc': {
    from: ['remixed', 'FireElemental_Desc'],
    edits: [['son la consecuencia', 'errantes son un subproducto']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Eye.name': ['shattered', 'actors.mobs.eye.name'],
  'Eye.desc': ['remixed', 'Eye_Desc'],
  'Eye.deathgaze': ['remixed', 'Eye_Kill'],
  'FetidRat.name': ['shattered', 'actors.mobs.fetidrat.name'],
  'FetidRat.defenseVerb': ['remixed', 'Bat_Defense'],
  'FetidRat.desc': {
    from: ['remixed', 'FetidRat_Desc'],
    edits: [['mas', 'más']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Gnoll.name': ['shattered', 'actors.mobs.gnoll.name'],
  'Gnoll.desc': {
    from: ['shattered', 'actors.mobs.gnoll.desc'],
    edits: [
      [
        'Los exploradores gnoll son miembros regulares de su manada, no son tan fuertes como los fieros ni tan inteligentes como los chamanes.',
        'El gnoll explorador es un miembro regular de su manada: no es tan fuerte como el fiero ni tan inteligente como el chamán.',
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
      [' De cualquier manera, es obvio que la magia oscura está funcionando aquí.', ''],
      ['el Goo', 'Gú'],
    ],
    reason: '按术语表、上下文和原版意思改过',
  },
  'Goo.spawnName': {
    own: '自译，未经母语者审校',
  },
  'Goo.pumping': ['shattered', 'actors.mobs.goo.pumpup'],
  'Goo.glurp': {
    own: '自译，未经母语者审校',
  },
  'Goo.glurpGlurp': {
    own: '自译，未经母语者审校',
  },
  'King.name': ['remixed', 'King_Name'],
  'King.defenseVerb': ['shattered', 'actors.mobs.monk.parried'],
  'King.desc': {
    from: ['remixed', 'King_Desc'],
    edits: [
      ['conocido por su amplio conocimiento', 'conocido por su profundo conocimiento'],
      ['debía garantizarles', 'debía haberles concedido'],
      ['la consiguió... Con', 'la consiguió... y además'],
    ],
    reason: '按术语表、上下文和原版意思改过',
  },
  'King.otherName': {
    own: '自译，未经母语者审校',
  },
  'King.cannotKill': ['remixed', 'King_Info1'],
  'King.arise': ['remixed', 'King_Info2'],
  'King.howDare': ['remixed', 'King_Info3'],
  'Undead.name': ['remixed', 'Undead_Name'],
  'Undead.defenseVerb': ['remixed', 'Undead_Defense'],
  'Undead.desc': ['remixed', 'Undead_Desc'],
  'Mimic.name': ['shattered', 'actors.mobs.mimic.name'],
  'Mimic.desc': {
    from: ['remixed', 'Mimic_Desc'],
    edits: [
      [' ";', ''],
      ['saben como', 'saben cómo'],
    ],
    reason: '按术语表、上下文和原版意思改过',
  },
  'Monk.name': ['shattered', 'actors.mobs.monk.name'],
  'Monk.defenseVerb': ['shattered', 'actors.mobs.monk.parried'],
  'Monk.desc': ['remixed', 'Monk_Desc'],
  'Monk.disarm': {
    from: ['remixed', 'Monk_Disarm'],
    edits: [
      [' %1$s', '{name}'],
      ['%2$s ', ' {weapon} '],
    ],
    reason: '改自 remixed:Monk_Disarm：补上缺的空格',
  },
  'Piranha.name': ['shattered', 'actors.mobs.piranha.name'],
  'Piranha.desc': ['remixed', 'Piranha_Desc'],
  'Rat.name': ['shattered', 'actors.mobs.rat.name'],
  'Rat.desc': {
    from: ['remixed', 'Rat_Desc'],
    edits: [
      [
        'Las ratas marsupiales son agresivas, pero son los habitantes más debiles de las alcantarillas. Solo son un problema cuando son muchas.',
        'La rata marsupial es un habitante agresivo, pero bastante débil, de las alcantarillas. Solo es peligrosa cuando ataca en gran número.',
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
        'Los chamanes gnoll prefieren luchar con hechizos para compensar su falta de fuerza, y no dudan en usarlos contra aquellos que',
        'El gnoll chamán prefiere luchar con hechizos para compensar su falta de fuerza, y no duda en usarlos contra quienes',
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
    reason: '去掉仓库译文首尾的空格',
  },
  'Skeleton.explosion': ['shattered', 'actors.mobs.skeleton.explo_kill'],
  'Spinner.name': {
    from: ['shattered', 'actors.mobs.spinner.name'],
    edits: [['rueda cuevas', 'araña de cueva']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Spinner.desc': {
    from: ['remixed', 'Spinner_Desc'],
    edits: [['victima,', 'víctima,']],
    reason: '去掉仓库译文首尾的空格；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
        'enjambre mortal de moscas zumba enojado. Cada ataque no mágico lo dividirá en dos enjambres',
        'mortal enjambre de moscas zumba enojado. Cada ataque no mágico lo dividirá en dos',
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
      ['siempre tienen un sitio oculto para', 'siempre han sido escondite de'],
      ['quienes son', 'quiénes son'],
    ],
    reason: '按术语表、上下文和原版意思改过',
  },
  'Thief.stole': ['remixed', 'Thief_Stole'],
  'Thief.carries': {
    from: ['remixed', 'Thief_Carries'],
    edits: [
      ['%1$s', '{name}'],
      ['%2$s', '{item}'],
    ],
    reason: '更高次序仓库的这一条换行数和英文不同',
  },
  'Warlock.name': ['shattered', 'actors.mobs.warlock.name'],
  'Warlock.desc': {
    from: ['remixed', 'Warlock_Desc'],
    edits: [['las ciudades', 'la ciudad']],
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
