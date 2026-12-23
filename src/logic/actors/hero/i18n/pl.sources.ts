// 每条 ru 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Hero.name': {
    own: '自译，未经母语者审校',
  },
  'Hero.levelUp': ['shattered', 'actors.hero.hero.level_up'],
  'Hero.catchFire': {
    own: '自译，未经母语者审校',
  },
  'Hero.paralysed': {
    own: '自译，未经母语者审校',
  },
  'Hero.poisoned': {
    own: '自译，未经母语者审校',
  },
  'Hero.ooze': {
    own: '自译，未经母语者审校',
  },
  'Hero.cantMove': ['shattered', 'actors.buffs.roots.heromsg'],
  'Hero.weakened': {
    own: '自译，未经母语者审校',
  },
  'Hero.blinded': {
    own: '自译，未经母语者审校',
  },
  'Hero.furious': {
    own: '自译，未经母语者审校',
  },
  'Hero.furiousStatus': ['shattered', 'actors.buffs.fury.name'],
  'Hero.charmed': {
    own: '自译，未经母语者审校',
  },
  'Hero.crippled': {
    from: ['shattered', 'actors.buffs.cripple.heromsg'],
    edits: [['Jesteś', 'Zostajesz']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Hero.bleeding': ['shattered', 'actors.buffs.bleeding.heromsg'],
  'Hero.spinning': ['remixed', 'Hero_StaVertigo'],
  'Hero.leave': {
    own: '自译，未经母语者审校',
  },
  'Hero.somethingElse': ['remixed', 'Hero_SomethingElse'],
  'Hero.lockedChest': {
    from: ['remixed', 'Hero_LockedChest'],
    edits: [['ty nie posiadasz', 'nie masz']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Hero.lockedDoor': ['shattered', 'actors.hero.hero.locked_door'],
  'Hero.noticed': {
    own: '自译，未经母语者审校',
  },
  'Hero.search': ['shattered', 'actors.hero.hero.search'],
  'Hero.newLevel': {
    own: '自译，未经母语者审校',
  },
  'Hero.youNowHave': {
    own: '自译，未经母语者审校',
  },
  'WndResurrect.message': {
    own: '自译，未经母语者审校',
  },
  'WndResurrect.yes': ['remixed', 'WndResurrect_Yes'],
  'WndResurrect.no': ['remixed', 'WndResurrect_No'],
  'HeroClass.warrior': ['shattered', 'actors.hero.heroclass.warrior'],
  'HeroClass.warriorPerk1': ['remixed', 'HeroClass_WarPerks_0'],
  'HeroClass.warriorPerk2': {
    own: '自译，未经母语者审校',
  },
  'HeroClass.warriorPerk3': {
    own: '自译，未经母语者审校',
  },
  'HeroClass.warriorPerk4': {
    own: '自译，未经母语者审校',
  },
  'HeroClass.warriorPerk5': {
    own: '自译，未经母语者审校',
  },
  'HeroClass.mage': ['shattered', 'actors.hero.heroclass.mage'],
  'HeroClass.magePerk1': {
    own: '自译，未经母语者审校',
  },
  'HeroClass.magePerk2': ['remixed', 'HeroClass_MagPerks_1'],
  'HeroClass.magePerk3': {
    own: '自译，未经母语者审校',
  },
  'HeroClass.magePerk4': {
    own: '自译，未经母语者审校',
  },
  'HeroClass.magePerk5': {
    own: '自译，未经母语者审校',
  },
  'HeroClass.rogue': ['shattered', 'actors.hero.heroclass.rogue'],
  'HeroClass.roguePerk1': {
    own: '自译，未经母语者审校',
  },
  'HeroClass.roguePerk2': {
    own: '自译，未经母语者审校',
  },
  'HeroClass.roguePerk3': {
    own: '自译，未经母语者审校',
  },
  'HeroClass.roguePerk4': {
    own: '自译，未经母语者审校',
  },
  'HeroClass.roguePerk5': {
    own: '自译，未经母语者审校',
  },
  'HeroClass.roguePerk6': {
    own: '自译，未经母语者审校',
  },
  'HeroClass.huntress': ['shattered', 'actors.hero.heroclass.huntress'],
  'HeroClass.huntressPerk1': {
    own: '自译，未经母语者审校',
  },
  'HeroClass.huntressPerk2': {
    from: ['remixed', 'HeroClass_HunPerks_1'],
    edits: [['unikatowym', 'wyjątkowym']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'HeroClass.huntressPerk3': {
    own: '自译，未经母语者审校',
  },
  'HeroClass.huntressPerk4': {
    from: ['remixed', 'HeroClass_HunPerks_3'],
    edits: [['otrzymują więcej życia', 'zyskują więcej zdrowia']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'HeroClass.huntressPerk5': {
    own: '自译，未经母语者审校',
  },
  'HeroSubClass.gladiator': ['shattered', 'actors.hero.herosubclass.gladiator'],
  'HeroSubClass.gladiatorDesc': {
    own: '自译，未经母语者审校',
  },
  'HeroSubClass.berserker': {
    from: ['remixed', 'HeroSubClass_NameBers'],
    edits: [],
    reason: '次序更高的译文不能用：和英文相同；次序更高的仓库里同一句英文用在别的东西上，不套用',
  },
  'HeroSubClass.berserkerDesc': {
    own: '自译，未经母语者审校',
  },
  'HeroSubClass.warlock': ['shattered', 'actors.hero.herosubclass.warlock'],
  'HeroSubClass.warlockDesc': {
    own: '自译，未经母语者审校',
  },
  'HeroSubClass.battlemage': ['shattered', 'actors.hero.herosubclass.battlemage'],
  'HeroSubClass.battlemageDesc': {
    own: '自译，未经母语者审校',
  },
  'HeroSubClass.assassin': ['shattered', 'actors.hero.herosubclass.assassin'],
  'HeroSubClass.assassinDesc': {
    own: '自译，未经母语者审校',
  },
  'HeroSubClass.freerunner': ['shattered', 'actors.hero.herosubclass.freerunner'],
  'HeroSubClass.freerunnerDesc': {
    own: '自译，未经母语者审校',
  },
  'HeroSubClass.sniper': ['shattered', 'actors.hero.herosubclass.sniper'],
  'HeroSubClass.sniperDesc': {
    own: '自译，未经母语者审校',
  },
  'HeroSubClass.warden': ['shattered', 'actors.hero.herosubclass.warden'],
  'HeroSubClass.wardenDesc': {
    own: '自译，未经母语者审校',
  },
  'Backpack.name': ['shattered', 'items.bags.bag.name'],
} satisfies TranslationSources<typeof en>;
