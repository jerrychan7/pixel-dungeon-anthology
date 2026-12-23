// 每条 es 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Mob.died': ['remixed', 'Mob_Died'],
  'Mob.description': {
    from: ['remixed', 'Mob_Desc'],
    edits: [
      [
        '¡Pronto tendremos una descripción más fiable!',
        '¡La descripción de verdad llegará pronto!',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
  'Bat.defenseVerb': {
    from: ['remixed', 'Bat_Defense'],
    edits: [['esquivado', 'esquivó']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Bat.desc': {
    from: ['remixed', 'Bat_Desc'],
    edits: [['ataque consecutivo', 'ataque que acierta']],
    reason: '对照英文改错译、漏译',
  },
  'Brute.name': ['shattered', 'actors.mobs.brute.name'],
  'Brute.desc': {
    from: ['remixed', 'Brute_Desc'],
    edits: [['brutos', 'gnolls fieros']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Brute.enraged': {
    from: ['remixed', 'Brute_Enraged'],
    edits: [['¡ %s', '¡{name}']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Brute.enragedStatus': ['shattered', 'actors.mobs.brute.enraged'],
  'Crab.name': ['shattered', 'actors.mobs.crab.name'],
  'Crab.defenseVerb': {
    from: ['shattered', 'actors.mobs.monk.parried'],
    edits: [['desviado', 'desvió']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Crab.desc': {
    from: ['remixed', 'Crab_Desc'],
    edits: [['flechas', 'golpes']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'CursePersonification.name': {
    own: '自译，未经母语者审校',
  },
  'CursePersonification.desc': {
    own: '自译，未经母语者审校',
  },
  'DM300.name': ['shattered', 'actors.mobs.dm300.name'],
  'DM300.desc': {
    from: ['remixed', 'DM300_Desc'],
    edits: [['llevo', 'llevó']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
  'Eye.desc': {
    from: ['remixed', 'Eye_Desc'],
    edits: [['estos demonios', 'este demonio']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Eye.deathgaze': {
    from: ['remixed', 'Eye_Kill'],
    edits: [['La mirada mortal del %s', '{name}: su mirada mortal']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'FetidRat.name': ['shattered', 'actors.mobs.fetidrat.name'],
  'FetidRat.defenseVerb': {
    from: ['remixed', 'Bat_Defense'],
    edits: [['esquivado', 'esquivó']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
  'Golem.defenseVerb': {
    from: ['shattered', 'actors.mobs.golem.def_verb'],
    edits: [['bloqueado', 'bloqueó']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
  'King.defenseVerb': {
    from: ['shattered', 'actors.mobs.monk.parried'],
    edits: [['desviado', 'desvió']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
  'Undead.defenseVerb': {
    from: ['remixed', 'Undead_Defense'],
    edits: [['bloqueado', 'bloqueó']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
  'Monk.defenseVerb': {
    from: ['shattered', 'actors.mobs.monk.parried'],
    edits: [['desviado', 'desvió']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
  'Piranha.desc': {
    from: ['remixed', 'Piranha_Desc'],
    edits: [['criadas', 'criados']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
  'Scorpio.desc': {
    from: ['remixed', 'Scorpio_Desc'],
    edits: [
      ['proyectiles paralizantes desde lejos.', 'desde lejos púas dentadas que dejan lisiado.'],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
  'Shaman.lightning': {
    from: ['remixed', 'Shaman_Killed'],
    edits: [['El rayo del %s', '{name}: su rayo']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Shielded.name': {
    from: ['remixed', 'Shielded_Name'],
    edits: [['bruto', 'gnoll fiero']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Shielded.defenseVerb': {
    from: ['remixed', 'Shielded_Defense'],
    edits: [['bloqueado', 'bloqueó']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Skeleton.name': ['shattered', 'actors.mobs.skeleton.name'],
  'Skeleton.defenseVerb': {
    from: ['shattered', 'actors.mobs.skeleton.def_verb'],
    edits: [['bloqueado', 'bloqueó']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Skeleton.desc': {
    from: ['remixed', 'Skeleton_Desc'],
    reason: '去掉仓库译文首尾的空格',
  },
  'Skeleton.explosion': { own: '原译文不能直接用；自译，未经母语者审校' },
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
  'Statue.desc': {
    from: ['remixed', 'Statue_Desc'],
    edits: [['_%s_ que tiene entre sus manos', 'arma que tiene entre sus manos, _{weapon}_,']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Succubus.name': ['shattered', 'actors.mobs.succubus.name'],
  'Succubus.desc': ['remixed', 'Succubus_Desc'],
  'Swarm.name': ['shattered', 'actors.mobs.swarm.name'],
  'Swarm.defenseVerb': {
    from: ['remixed', 'Swarm_Defense'],
    edits: [['esquivado', 'esquivó']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
      ['Los niveles más bajos', 'Los pisos más bajos'],
    ],
    reason: '按术语表、上下文和原版意思改过',
  },
  'Thief.stole': {
    from: ['remixed', 'Thief_Stole'],
    edits: [['¡ %1$s te ha robado %2$s !', '¡{name} te ha robado {item}!']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Thief.carries': {
    from: ['remixed', 'Thief_Carries'],
    edits: [
      ['%1$s', '{name}'],
      ['%2$s', '{item}'],
      ['un', 'algo encima:'],
    ],
    reason:
      '更高次序仓库的这一条换行数和英文不同；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Warlock.name': ['shattered', 'actors.mobs.warlock.name'],
  'Warlock.desc': {
    from: ['remixed', 'Warlock_Desc'],
    edits: [['las ciudades', 'la ciudad']],
    reason: '按术语表、上下文和原版意思改过',
  },
  'Warlock.shadowBolt': ['remixed', 'Warlock_Killed'],
  'Wraith.name': ['shattered', 'actors.mobs.wraith.name'],
  'Wraith.defenseVerb': {
    from: ['remixed', 'Wraith_Defense'],
    edits: [['esquivado', 'esquivó']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
