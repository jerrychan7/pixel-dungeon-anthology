// 每条 uk 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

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
  'Hero.furiousStatus': {
    own: '自译，未经母语者审校',
  },
  'Hero.charmed': {
    own: '自译，未经母语者审校',
  },
  'Hero.crippled': {
    own: '自译，未经母语者审校',
  },
  'Hero.bleeding': {
    own: '自译，未经母语者审校',
  },
  'Hero.spinning': ['remixed', 'Hero_StaVertigo'],
  'Hero.leave': {
    own: '自译，未经母语者审校',
  },
  'Hero.somethingElse': ['remixed', 'Hero_SomethingElse'],
  'Hero.lockedChest': {
    from: ['remixed', 'Hero_LockedChest'],
    edits: [['є ', 'є відповідного ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Hero.lockedDoor': {
    from: ['shattered', 'actors.hero.hero.locked_door'],
    edits: [['вас ', 'тебе ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Hero.noticed': {
    own: '自译，未经母语者审校',
  },
  'Hero.search': ['shattered', 'actors.hero.hero.search'],
  'Hero.newLevel': {
    own: '自译，未经母语者审校',
  },
  'Hero.youNowHave': ['remixed', 'Hero_YouNowHave'],
  'WndResurrect.message': {
    own: '自译，未经母语者审校',
  },
  'WndResurrect.yes': ['remixed', 'WndResurrect_Yes'],
  'WndResurrect.no': ['remixed', 'WndResurrect_No'],
  'HeroClass.warrior': ['shattered', 'actors.hero.heroclass.warrior'],
  'HeroClass.warriorPerk1': {
    from: ['remixed', 'HeroClass_WarPerks_0'],
    edits: [['балами ', 'очками ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'HeroClass.warriorPerk2': {
    from: ['remixed', 'HeroClass_WarPerks_1'],
    edits: [
      ['Який, в майбутньому, ', 'Згодом його '],
      ['"перекувати" для покращення іншої зброї ', '«перекувати», щоб покращити іншу зброю '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'HeroClass.warriorPerk3': {
    own: '自译，未经母语者审校',
  },
  'HeroClass.warriorPerk4': {
    from: ['remixed', 'HeroClass_WarPerks_3'],
    edits: [['Під час їжі воїн ', "Будь-яка з'їдена їжа "]],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'HeroClass.warriorPerk5': ['remixed', 'HeroClass_WarPerks_4'],
  'HeroClass.mage': ['shattered', 'actors.hero.heroclass.mage'],
  'HeroClass.magePerk1': {
    own: '自译，未经母语者审校',
  },
  'HeroClass.magePerk2': ['remixed', 'HeroClass_MagPerks_1'],
  'HeroClass.magePerk3': {
    own: '自译，未经母语者审校',
  },
  'HeroClass.magePerk4': ['remixed', 'HeroClass_MagPerks_3'],
  'HeroClass.magePerk5': {
    from: ['remixed', 'HeroClass_MagPerks_5'],
    edits: [['"розпізнавання" ', 'розпізнавання ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'HeroClass.rogue': ['shattered', 'actors.hero.heroclass.rogue'],
  'HeroClass.roguePerk1': {
    from: ['remixed', 'HeroClass_RogPerks_0'],
    edits: [
      ['Крадії ', 'Розбійники '],
      ['кільцем ', 'перснем '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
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
  'HeroClass.huntressPerk1': ['remixed', 'HeroClass_HunPerks_0'],
  'HeroClass.huntressPerk2': ['remixed', 'HeroClass_HunPerks_1'],
  'HeroClass.huntressPerk3': {
    own: '自译，未经母语者审校',
  },
  'HeroClass.huntressPerk4': {
    from: ['remixed', 'HeroClass_HunPerks_3'],
    edits: [
      ['одиниць ', ''],
      ['краплин ', 'крапель '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'HeroClass.huntressPerk5': {
    from: ['remixed', 'HeroClass_HunPerks_4'],
    edits: [
      ['монстрів, що поряд, ', 'монстрів поблизу, '],
      ['вони ', 'ті '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'HeroSubClass.gladiator': ['shattered', 'actors.hero.herosubclass.gladiator'],
  'HeroSubClass.gladiatorDesc': {
    own: '自译，未经母语者审校',
  },
  'HeroSubClass.berserker': ['shattered', 'actors.hero.herosubclass.berserker'],
  'HeroSubClass.berserkerDesc': {
    own: '自译，未经母语者审校',
  },
  'HeroSubClass.warlock': ['shattered', 'actors.hero.herosubclass.warlock'],
  'HeroSubClass.warlockDesc': {
    from: ['remixed', 'HeroSubClass_DescWarL'],
    edits: [
      ['Після вбивства ', 'Убивши '],
      ['душу, лікуючи себе ', 'душу. Це гоїть його рани '],
      ['вгамовуючи ', 'вгамовує '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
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
