// 每条 ru 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Mob.died': {
    own: '自译，未经母语者审校',
  },
  'Mob.description': {
    from: ['remixed', 'Mob_Desc'],
    edits: [['буде пізніше!', "з'явиться згодом!"]],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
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
  'Fleeing.status': {
    own: '自译，未经母语者审校',
  },
  'Passive.status': ['remixed', 'Mob_StaPassiveStatus'],
  'Acidic.name': ['shattered', 'actors.mobs.acidic.name'],
  'Albino.name': ['shattered', 'actors.mobs.albino.name'],
  'Bandit.name': {
    from: ['shattered', 'actors.mobs.bandit.name'],
    edits: [['злодій', 'бандит']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Bat.name': ['shattered', 'actors.mobs.bat.name'],
  'Bat.defenseVerb': {
    own: '自译，未经母语者审校',
  },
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
  'Brute.enragedStatus': {
    own: '自译，未经母语者审校',
  },
  'Crab.name': ['shattered', 'actors.mobs.crab.name'],
  'Crab.defenseVerb': {
    own: '自译，未经母语者审校',
  },
  'Crab.desc': {
    own: '自译，未经母语者审校',
  },
  'CursePersonification.name': {
    own: '自译，未经母语者审校',
  },
  'CursePersonification.desc': {
    own: '自译，未经母语者审校',
  },
  'DM300.name': {
    own: '自译，未经母语者审校',
  },
  'DM300.desc': {
    own: '自译，未经母语者审校',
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
    own: '自译，未经母语者审校',
  },
  'Eye.name': ['shattered', 'actors.mobs.eye.name'],
  'Eye.desc': {
    own: '自译，未经母语者审校',
  },
  'Eye.deathgaze': ['remixed', 'Eye_Kill'],
  'FetidRat.name': {
    own: '自译，未经母语者审校',
  },
  'FetidRat.defenseVerb': {
    own: '自译，未经母语者审校',
  },
  'FetidRat.desc': ['remixed', 'FetidRat_Desc'],
  'Gnoll.name': ['shattered', 'actors.mobs.gnoll.name'],
  'Gnoll.desc': ['shattered', 'actors.mobs.gnoll.desc'],
  'Golem.name': ['shattered', 'actors.mobs.golem.name'],
  'Golem.defenseVerb': {
    own: '自译，未经母语者审校',
  },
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
  'Goo.pumping': {
    own: '自译，未经母语者审校',
  },
  'Goo.glurp': ['shattered', 'actors.mobs.goo.defeated'],
  'Goo.glurpGlurp': ['shattered', 'actors.mobs.goo.notice'],
  'King.name': {
    from: ['remixed', 'King_Name'],
    edits: [['Дворфів', 'Дварфів']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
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
    own: '自译，未经母语者审校',
  },
  'King.howDare': {
    own: '自译，未经母语者审校',
  },
  'Undead.name': ['remixed', 'Undead_Name'],
  'Undead.defenseVerb': {
    own: '自译，未经母语者审校',
  },
  'Undead.desc': {
    own: '自译，未经母语者审校',
  },
  'Mimic.name': ['shattered', 'actors.mobs.mimic.name'],
  'Mimic.desc': {
    own: '自译，未经母语者审校',
  },
  'Monk.name': {
    own: '自译，未经母语者审校',
  },
  'Monk.defenseVerb': {
    own: '自译，未经母语者审校',
  },
  'Monk.desc': {
    own: '自译，未经母语者审校',
  },
  'Monk.disarm': {
    own: '自译，未经母语者审校',
  },
  'Piranha.name': ['shattered', 'actors.mobs.piranha.name'],
  'Piranha.desc': {
    own: '自译，未经母语者审校',
  },
  'Rat.name': ['shattered', 'actors.mobs.rat.name'],
  'Rat.desc': {
    own: '自译，未经母语者审校',
  },
  'Scorpio.name': ['shattered', 'actors.mobs.scorpio.name'],
  'Scorpio.desc': {
    own: '自译，未经母语者审校',
  },
  'Senior.name': {
    from: ['shattered', 'actors.mobs.senior.name'],
    edits: [['монах', 'чернець']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Shaman.name': {
    own: '自译，未经母语者审校',
  },
  'Shaman.desc': {
    own: '自译，未经母语者审校',
  },
  'Shaman.lightning': ['remixed', 'Shaman_Killed'],
  'Shielded.name': {
    own: '自译，未经母语者审校',
  },
  'Shielded.defenseVerb': {
    own: '自译，未经母语者审校',
  },
  'Skeleton.name': ['shattered', 'actors.mobs.skeleton.name'],
  'Skeleton.defenseVerb': {
    own: '自译，未经母语者审校',
  },
  'Skeleton.desc': {
    own: '自译，未经母语者审校',
  },
  'Skeleton.explosion': {
    own: '自译，未经母语者审校',
  },
  'Spinner.name': ['shattered', 'actors.mobs.spinner.name'],
  'Spinner.desc': ['remixed', 'Spinner_Desc'],
  'Statue.name': ['shattered', 'actors.mobs.statue.name'],
  'Statue.desc': {
    own: '自译，未经母语者审校',
  },
  'Succubus.name': ['shattered', 'actors.mobs.succubus.name'],
  'Succubus.desc': {
    own: '自译，未经母语者审校',
  },
  'Swarm.name': ['shattered', 'actors.mobs.swarm.name'],
  'Swarm.defenseVerb': {
    own: '自译，未经母语者审校',
  },
  'Swarm.desc': {
    from: ['shattered', 'actors.mobs.swarm.desc'],
    edits: [
      ['розділить його на два дрібніші,але однаково', 'розділяє його на два менші, але не менш'],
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
  'Tengu.freeAtLast': ['shattered', 'actors.mobs.tengu.defeated'],
  'Tengu.gotcha': {
    own: '自译，未经母语者审校',
  },
  'Thief.name': {
    own: '自译，未经母语者审校',
  },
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
  'Wraith.defenseVerb': {
    own: '自译，未经母语者审校',
  },
  'Wraith.desc': {
    own: '自译，未经母语者审校',
  },
  'Yog.name': {
    own: '自译，未经母语者审校',
  },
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
