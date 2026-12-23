// 每条 pl 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Mob.died': {
    own: '自译，未经母语者审校',
  },
  'Mob.description': {
    own: '自译，未经母语者审校',
  },
  'Mob.yell': {
    own: '自译，未经母语者审校',
  },
  'Mob.exp': {
    own: '自译，未经母语者审校',
  },
  'Sleeping.status': {
    from: ['remixed', 'Mob_StaSleepingStatus'],
    edits: [['%s ', '{name}: ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Wandering.status': {
    from: ['remixed', 'Mob_StaWanderingStatus'],
    edits: [['%s ', '{name}: ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Hunting.status': {
    from: ['remixed', 'Mob_StaHuntingStatus'],
    edits: [['%s ', '{name}: ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Fleeing.status': {
    own: '自译，未经母语者审校',
  },
  'Passive.status': {
    own: '自译，未经母语者审校',
  },
  'Acidic.name': {
    own: '自译，未经母语者审校',
  },
  'Albino.name': ['shattered', 'actors.mobs.albino.name'],
  'Bandit.name': ['shattered', 'actors.mobs.bandit.name'],
  'Bat.name': ['shattered', 'actors.mobs.bat.name'],
  'Bat.defenseVerb': ['remixed', 'Bat_Defense'],
  'Bat.desc': {
    own: '自译，未经母语者审校',
  },
  'Brute.name': ['shattered', 'actors.mobs.brute.name'],
  'Brute.desc': {
    own: '自译，未经母语者审校',
  },
  'Brute.enraged': {
    own: '自译，未经母语者审校',
  },
  'Brute.enragedStatus': ['shattered', 'actors.mobs.brute.enraged'],
  'Crab.name': ['shattered', 'actors.mobs.crab.name'],
  'Crab.defenseVerb': {
    own: '自译，未经母语者审校',
  },
  'Crab.desc': {
    from: ['remixed', 'Crab_Desc'],
    edits: [
      ['olbrzymie ', 'ogromne '],
      ['są ', 'stoją '],
      ['górze ', 'szczycie '],
      ['egzoszkielet potrafi wytrzymać nawet potężne ', 'pancerz wytrzymuje ciężkie '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'CursePersonification.name': {
    own: '自译，未经母语者审校',
  },
  'CursePersonification.desc': {
    own: '自译，未经母语者审校',
  },
  'DM300.name': ['shattered', 'actors.mobs.dm300.name'],
  'DM300.desc': {
    own: '自译，未经母语者审校',
  },
  'DM300.otherName': {
    own: '自译，未经母语者审校',
  },
  'DM300.repairs': {
    own: '自译，未经母语者审校',
  },
  'DM300.missionFailed': {
    own: '自译，未经母语者审校',
  },
  'DM300.unauthorised': {
    own: '自译，未经母语者审校',
  },
  'Elemental.name': ['shattered', 'actors.mobs.elemental$fireelemental.name'],
  'Elemental.desc': {
    own: '自译，未经母语者审校',
  },
  'Eye.name': ['shattered', 'actors.mobs.eye.name'],
  'Eye.desc': {
    own: '自译，未经母语者审校',
  },
  'Eye.deathgaze': {
    own: '自译，未经母语者审校',
  },
  'FetidRat.name': ['shattered', 'actors.mobs.fetidrat.name'],
  'FetidRat.defenseVerb': ['remixed', 'Bat_Defense'],
  'FetidRat.desc': {
    own: '自译，未经母语者审校',
  },
  'Gnoll.name': ['shattered', 'actors.mobs.gnoll.name'],
  'Gnoll.desc': {
    from: ['shattered', 'actors.mobs.gnoll.desc'],
    edits: [
      ['hienopodobne ', 'podobne do hien '],
      ['Żyją ', 'Mieszkają '],
      ['wyruszając ', 'wyprawiając się '],
      ['rabunek ', 'łupieżcze wypady '],
      [
        'powierzchni. Gnolle zwiadowcy są stałymi członkami ich bandy, ',
        'powierzchnię. Zwiadowcy to szeregowi członkowie stada, ',
      ],
      ['są ', ''],
      ['inteligentni ', 'bystrzy '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Golem.name': ['shattered', 'actors.mobs.golem.name'],
  'Golem.defenseVerb': ['shattered', 'actors.mobs.golem.def_verb'],
  'Golem.desc': {
    own: '自译，未经母语者审校',
  },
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
  'King.name': ['remixed', 'King_Name'],
  'King.defenseVerb': {
    own: '自译，未经母语者审校',
  },
  'King.desc': {
    own: '自译，未经母语者审校',
  },
  'King.otherName': {
    own: '自译，未经母语者审校',
  },
  'King.cannotKill': {
    own: '自译，未经母语者审校',
  },
  'King.arise': {
    from: ['remixed', 'King_Info2'],
    edits: [['Niewolnicy!', 'niewolnicy!']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'King.howDare': ['remixed', 'King_Info3'],
  'Undead.name': ['remixed', 'Undead_Name'],
  'Undead.defenseVerb': ['shattered', 'actors.mobs.npcs.blacksmith.def_verb'],
  'Undead.desc': ['remixed', 'Undead_Desc'],
  'Mimic.name': ['shattered', 'actors.mobs.mimic.name'],
  'Mimic.desc': {
    own: '自译，未经母语者审校',
  },
  'Monk.name': ['shattered', 'actors.mobs.monk.name'],
  'Monk.defenseVerb': {
    own: '自译，未经母语者审校',
  },
  'Monk.desc': {
    from: ['remixed', 'Monk_Desc'],
    edits: [
      ['fanatycy ', 'fanatycy, '],
      ['zobowiązali ', 'poświęcili '],
      ['chronić sekrety ich ', 'strzeżeniu sekretów swojego '],
      ['obcymi z zewnątrz. ', 'obcymi. '],
      ['żadnego ', ''],
      ['tradycyjnej ', ''],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Monk.disarm': {
    own: '自译，未经母语者审校',
  },
  'Piranha.name': ['shattered', 'actors.mobs.piranha.name'],
  'Piranha.desc': {
    own: '自译，未经母语者审校',
  },
  'Rat.name': {
    own: '自译，未经母语者审校',
  },
  'Rat.desc': {
    own: '自译，未经母语者审校',
  },
  'Scorpio.name': ['shattered', 'actors.mobs.scorpio.name'],
  'Scorpio.desc': {
    own: '自译，未经母语者审校',
  },
  'Senior.name': {
    own: '自译，未经母语者审校',
  },
  'Shaman.name': ['shattered', 'actors.mobs.shaman.name'],
  'Shaman.desc': {
    own: '自译，未经母语者审校',
  },
  'Shaman.lightning': {
    own: '自译，未经母语者审校',
  },
  'Shielded.name': {
    own: '自译，未经母语者审校',
  },
  'Shielded.defenseVerb': ['shattered', 'actors.mobs.npcs.blacksmith.def_verb'],
  'Skeleton.name': ['shattered', 'actors.mobs.skeleton.name'],
  'Skeleton.defenseVerb': ['shattered', 'actors.mobs.skeleton.def_verb'],
  'Skeleton.desc': {
    own: '自译，未经母语者审校',
  },
  'Skeleton.explosion': {
    own: '自译，未经母语者审校',
  },
  'Spinner.name': ['shattered', 'actors.mobs.spinner.name'],
  'Spinner.desc': {
    own: '自译，未经母语者审校',
  },
  'Statue.name': ['shattered', 'actors.mobs.statue.name'],
  'Statue.desc': {
    own: '自译，未经母语者审校',
  },
  'Succubus.name': ['shattered', 'actors.mobs.succubus.name'],
  'Succubus.desc': {
    own: '自译，未经母语者审校',
  },
  'Swarm.name': ['shattered', 'actors.mobs.swarm.name'],
  'Swarm.defenseVerb': ['remixed', 'Swarm_Defense'],
  'Swarm.desc': {
    from: ['shattered', 'actors.mobs.swarm.desc'],
    edits: [
      ['gniewnie brzęczy. ', 'bzyczy gniewnie. '],
      ['nie-magiczny ', 'niemagiczny '],
      ['rozdzieli ', 'rozdziela '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Tengu.name': ['shattered', 'actors.mobs.tengu.name'],
  'Tengu.desc': {
    own: '自译，未经母语者审校',
  },
  'Tengu.otherName': {
    own: '自译，未经母语者审校',
  },
  'Tengu.freeAtLast': {
    from: ['shattered', 'actors.mobs.tengu.defeated'],
    edits: [['wolny...', 'wolność...']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Tengu.gotcha': ['shattered', 'actors.mobs.tengu.notice_gotcha'],
  'Thief.name': ['shattered', 'actors.mobs.thief.name'],
  'Thief.desc': {
    own: '自译，未经母语者审校',
  },
  'Thief.stole': {
    own: '自译，未经母语者审校',
  },
  'Thief.carries': {
    own: '自译，未经母语者审校',
  },
  'Warlock.name': ['shattered', 'actors.mobs.warlock.name'],
  'Warlock.desc': {
    own: '自译，未经母语者审校',
  },
  'Warlock.shadowBolt': {
    own: '自译，未经母语者审校',
  },
  'Wraith.name': ['shattered', 'actors.mobs.wraith.name'],
  'Wraith.defenseVerb': ['remixed', 'Wraith_Defense'],
  'Wraith.desc': {
    own: '自译，未经母语者审校',
  },
  'Yog.name': ['shattered', 'actors.mobs.yogdzewa.name'],
  'Yog.otherName': {
    own: '自译，未经母语者审校',
  },
  'Yog.desc': {
    own: '自译，未经母语者审校',
  },
  'Yog.hope': {
    own: '自译，未经母语者审校',
  },
  'RottingFist.name': ['shattered', 'actors.mobs.yogfist$rottingfist.name'],
  'BurningFist.name': ['shattered', 'actors.mobs.yogfist$burningfist.name'],
  'Larva.name': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
