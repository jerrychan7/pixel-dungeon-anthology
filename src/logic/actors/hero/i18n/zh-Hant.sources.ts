// 每条 zh-Hant 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Hero.name': ['shattered', 'actors.hero.hero.name'],
  'Hero.levelUp': ['shattered', 'actors.hero.hero.level_up'],
  'Hero.catchFire': ['shattered', 'actors.buffs.burning.heromsg'],
  'Hero.paralysed': ['shattered', 'actors.buffs.paralysis.heromsg'],
  'Hero.poisoned': ['shattered', 'actors.buffs.poison.heromsg'],
  'Hero.cantMove': ['shattered', 'actors.buffs.roots.heromsg'],
  'Hero.weakened': ['shattered', 'actors.buffs.weakness.heromsg'],
  'Hero.blinded': ['shattered', 'actors.buffs.blindness.heromsg'],
  'Hero.furious': {
    from: ['shattered', 'actors.buffs.fury.heromsg'],
    edits: [['憤', '暴']],
    reason: '改自 shattered:actors.buffs.fury.heromsg：和状态名「暴怒」统一',
  },
  'Hero.furiousStatus': { from: ['remixed', 'Hero_StaFurious'], reason: '和状态名「暴怒」统一' },
  'Hero.charmed': ['shattered', 'actors.buffs.charm.heromsg'],
  'Hero.crippled': ['shattered', 'actors.buffs.cripple.heromsg'],
  'Hero.bleeding': ['shattered', 'actors.buffs.bleeding.heromsg'],
  'Hero.spinning': ['remixed', 'Hero_StaVertigo'],
  'Hero.somethingElse': ['remixed', 'Hero_SomethingElse'],
  'Hero.lockedChest': ['remixed', 'Hero_LockedChest'],
  'Hero.lockedDoor': ['shattered', 'actors.hero.hero.locked_door'],
  'Hero.noticed': ['shattered', 'actors.hero.hero.noticed_smth'],
  'WndResurrect.yes': ['remixed', 'WndResurrect_Yes'],
  'WndResurrect.no': { from: ['remixed', 'WndResurrect_No'], reason: '去掉仓库译文首尾的空格' },
  'HeroClass.warrior': ['shattered', 'actors.hero.heroclass.warrior'],
  'HeroClass.warriorPerk1': ['remixed', 'HeroClass_WarPerks_0'],
  'HeroClass.warriorPerk2': ['remixed', 'HeroClass_WarPerks_1'],
  'HeroClass.warriorPerk3': ['remixed', 'HeroClass_WarPerks_2'],
  'HeroClass.warriorPerk4': ['remixed', 'HeroClass_WarPerks_3'],
  'HeroClass.warriorPerk5': {
    from: ['remixed', 'HeroClass_WarPerks_4'],
    edits: [
      ['力量藥水', '力量藥劑'],
      ['鑒定', '鑑定'],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.mage': ['shattered', 'actors.hero.heroclass.mage'],
  'HeroClass.magePerk1': {
    from: ['remixed', 'HeroClass_MagPerks_0'],
    edits: [
      [
        '法師初始時擁有一把獨特的魔法飛彈法杖。這把法杖在之後能夠“祛魔”以升級其他法杖',
        '法師開局持有一把獨特的魔彈法杖。這把法杖之後可以「解除附魔」，用來升級另一把法杖。',
      ],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.magePerk2': ['remixed', 'HeroClass_MagPerks_1'],
  'HeroClass.magePerk3': ['remixed', 'HeroClass_MagPerks_2'],
  'HeroClass.magePerk4': ['remixed', 'HeroClass_MagPerks_3'],
  'HeroClass.magePerk5': {
    from: ['remixed', 'HeroClass_MagPerks_5'],
    edits: [
      ['鑒定卷軸', '鑑定卷軸'],
      ['鑒定了', '鑑定了'],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.rogue': ['shattered', 'actors.hero.heroclass.rogue'],
  'HeroClass.roguePerk1': {
    from: ['remixed', 'HeroClass_RogPerks_0'],
    edits: [['暗影指環', '暗影之戒']],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.roguePerk4': ['remixed', 'HeroClass_RogPerks_3'],
  'HeroClass.roguePerk5': ['remixed', 'HeroClass_RogPerks_4'],
  'HeroClass.roguePerk6': {
    from: ['remixed', 'HeroClass_RogPerks_5'],
    edits: [
      ['魔法地圖卷軸', '探地卷軸'],
      ['鑒定了', '鑑定了'],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.huntress': ['shattered', 'actors.hero.heroclass.huntress'],
  'HeroClass.huntressPerk1': {
    from: ['remixed', 'HeroClass_HunPerks_0'],
    edits: [['女獵手', '獵人']],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.huntressPerk2': {
    from: ['remixed', 'HeroClass_HunPerks_1'],
    edits: [
      ['獨等', '獨特'],
      ['回力鏢', '迴力鏢'],
      ['女獵手', '獵人'],
    ],
    reason: '按术语表统一称呼和写法；按术语表统一称呼和写法',
  },
  'HeroClass.huntressPerk3': {
    from: ['remixed', 'HeroClass_HunPerks_2'],
    edits: [
      ['女擅獵手', '獵人擅長使用遠程武器，'],
      ['獵人擅長使用遠程武器，精通遠程武器。', '獵人精通遠程武器。'],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.huntressPerk4': {
    from: ['remixed', 'HeroClass_HunPerks_3'],
    edits: [['女獵手', '獵人']],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.huntressPerk5': {
    from: ['remixed', 'HeroClass_HunPerks_4'],
    edits: [
      ['敵人', '怪物'],
      ['女獵手', '獵人'],
    ],
    reason: '按术语表统一称呼和写法；按术语表统一称呼和写法',
  },
  'HeroSubClass.gladiator': ['shattered', 'actors.hero.herosubclass.gladiator'],
  'HeroSubClass.gladiatorDesc': {
    from: ['remixed', 'HeroSubClass_DescGlad'],
    edits: [['近戰攻擊可以', '近戰武器攻擊可以']],
    reason: '按术语表统一称呼和写法',
  },
  'HeroSubClass.berserker': ['shattered', 'actors.hero.herosubclass.berserker'],
  'HeroSubClass.berserkerDesc': ['remixed', 'HeroSubClass_DescBers'],
  'HeroSubClass.warlock': ['shattered', 'actors.hero.herosubclass.warlock'],
  'HeroSubClass.warlockDesc': ['remixed', 'HeroSubClass_DescWarL'],
  'HeroSubClass.battlemage': ['shattered', 'actors.hero.herosubclass.battlemage'],
  'HeroSubClass.battlemageDesc': {
    from: ['remixed', 'HeroSubClass_DescBatM'],
    edits: [['鬥法家', '戰鬥法師']],
    reason: '按术语表统一称呼和写法',
  },
  'HeroSubClass.assassin': ['shattered', 'actors.hero.herosubclass.assassin'],
  'HeroSubClass.assassinDesc': ['remixed', 'HeroSubClass_DescAssa'],
  'HeroSubClass.freerunner': ['shattered', 'actors.hero.herosubclass.freerunner'],
  'HeroSubClass.freerunnerDesc': ['remixed', 'HeroSubClass_DescFreR'],
  'HeroSubClass.sniper': ['shattered', 'actors.hero.herosubclass.sniper'],
  'HeroSubClass.sniperDesc': ['remixed', 'HeroSubClass_DescSnip'],
  'HeroSubClass.warden': ['shattered', 'actors.hero.herosubclass.warden'],
  'HeroSubClass.wardenDesc': {
    from: ['remixed', 'HeroSubClass_DescWard'],
    edits: [
      ['根甲', '樹膚'],
      ['樹膚保護', '樹膚護甲'],
    ],
    reason: '改自 remixed:HeroSubClass_DescWard：踩高草得到的是树肤；按术语表统一称呼和写法',
  },
  'Backpack.name': ['shattered', 'items.bags.bag.name'],
  'Hero.ooze': { own: '自译，未经母语者审校' },
  'Hero.leave': { own: '自译，未经母语者审校' },
  'Hero.search': { own: '自译，未经母语者审校' },
  'Hero.newLevel': { own: '自译，未经母语者审校' },
  'Hero.youNowHave': { own: '自译，未经母语者审校' },
  'WndResurrect.message': {
    from: ['remixed', 'WndResurrect_Message'],
    edits: [['復活的機會', '復活、征服這座地牢的機會']],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.roguePerk2': {
    from: ['remixed', 'HeroClass_RogPerks_1'],
    edits: [
      ['指環', '戒指'],
      ['鑒定', '鑑定'],
    ],
    reason: '戒指和鑑定按术语表',
  },
  'HeroClass.roguePerk3': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
