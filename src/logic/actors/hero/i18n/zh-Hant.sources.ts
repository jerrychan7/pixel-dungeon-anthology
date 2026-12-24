// 每条 zh-Hant 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Hero.name': ['shattered', 'actors.hero.hero.name'],
  'Hero.levelUp': {
    from: ['shattered', 'actors.hero.hero.level_up'],
    edits: [['級!', '級！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Hero.catchFire': {
    from: ['shattered', 'actors.buffs.burning.heromsg'],
    edits: [['了!', '了！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Hero.paralysed': {
    from: ['shattered', 'actors.buffs.paralysis.heromsg'],
    edits: [
      ['麻痹', '麻痺'],
      ['了!', '了！'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Hero.poisoned': {
    from: ['shattered', 'actors.buffs.poison.heromsg'],
    edits: [['了!', '了！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Hero.cantMove': {
    from: ['shattered', 'actors.buffs.roots.heromsg'],
    edits: [['了!', '了！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Hero.weakened': {
    from: ['shattered', 'actors.buffs.weakness.heromsg'],
    edits: [['失!', '失！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Hero.blinded': {
    from: ['shattered', 'actors.buffs.blindness.heromsg'],
    edits: [['了!', '了！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Hero.furious': {
    from: ['shattered', 'actors.buffs.fury.heromsg'],
    edits: [
      ['憤', '暴'],
      ['已!', '已！'],
    ],
    reason:
      '改自 shattered:actors.buffs.fury.heromsg：和状态名「暴怒」统一；对着英文复读后改正，统一用字、标点和术语',
  },
  'Hero.furiousStatus': { from: ['remixed', 'Hero_StaFurious'], reason: '和状态名「暴怒」统一' },
  'Hero.charmed': {
    from: ['shattered', 'actors.buffs.charm.heromsg'],
    edits: [['了!', '了！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Hero.crippled': {
    from: ['shattered', 'actors.buffs.cripple.heromsg'],
    edits: [['了!', '了！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Hero.bleeding': {
    from: ['shattered', 'actors.buffs.bleeding.heromsg'],
    edits: [['血!', '血！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Hero.spinning': {
    from: ['remixed', 'Hero_StaVertigo'],
    edits: [['您周', '你周']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Hero.somethingElse': {
    from: ['remixed', 'Hero_SomethingElse'],
    edits: [['這裏', '這裡']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Hero.lockedChest': {
    from: ['remixed', 'Hero_LockedChest'],
    edits: [
      ['箱已', '箱'],
      ['上鎖', '上了鎖'],
      ['，等', '，而'],
      ['你有', '你沒有'],
      ['有鑰', '有對應的鑰'],
      ['時再回來吧', '。'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Hero.lockedDoor': ['shattered', 'actors.hero.hero.locked_door'],
  'Hero.noticed': ['shattered', 'actors.hero.hero.noticed_smth'],
  'WndResurrect.yes': ['remixed', 'WndResurrect_Yes'],
  'WndResurrect.no': { from: ['remixed', 'WndResurrect_No'], reason: '去掉仓库译文首尾的空格' },
  'HeroClass.warrior': ['shattered', 'actors.hero.heroclass.warrior'],
  'HeroClass.warriorPerk1': ['remixed', 'HeroClass_WarPerks_0'],
  'HeroClass.warriorPerk2': {
    from: ['remixed', 'HeroClass_WarPerks_1'],
    edits: [
      ['起始擁', '開局持'],
      ['， ', '。'],
      ['劍能', '劍之後可以'],
      ['作其他', '，用來升級另一件'],
      ['升級用', ''],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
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
  'HeroClass.magePerk3': {
    from: ['remixed', 'HeroClass_MagPerks_2'],
    edits: [['裹裏', '裹裡']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'HeroClass.magePerk4': ['remixed', 'HeroClass_MagPerks_3'],
  'HeroClass.magePerk5': {
    from: ['remixed', 'HeroClass_MagPerks_5'],
    edits: [
      ['鑒定卷軸', '鑑定卷軸'],
      ['鑒定了', '鑑定了'],
      ['定了', '定了。'],
    ],
    reason: '按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
  },
  'HeroClass.rogue': ['shattered', 'actors.hero.heroclass.rogue'],
  'HeroClass.roguePerk1': {
    from: ['remixed', 'HeroClass_RogPerks_0'],
    edits: [['暗影指環', '暗影之戒']],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.roguePerk4': {
    from: ['remixed', 'HeroClass_RogPerks_3'],
    edits: [
      ['賊於', '賊擅長'],
      ['藏門', '藏的門'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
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
  'HeroSubClass.berserkerDesc': {
    from: ['remixed', 'HeroSubClass_DescBers'],
    edits: [
      ['提高', '提高。'],
      ['當_狂戰士_嚴重', '包圍_狂戰士_的敵人越多，他的攻擊速度就越快。當_狂戰士_嚴重'],
    ],
    reason:
      '对着英文复读后改正，统一用字、标点和术语；1.9.2a 在前面加了一句，这一句自译，未经母语者审校',
  },
  'HeroSubClass.warlock': ['shattered', 'actors.hero.herosubclass.warlock'],
  'HeroSubClass.warlockDesc': {
    from: ['remixed', 'HeroSubClass_DescWarL'],
    edits: [
      ['一個', ''],
      ['後，', '後'],
      ['吸取它們的', '吞噬其'],
      ['魂來', '魂，'],
      ['自己的', ''],
      ['和充饑', '並填飽肚子'],
      ['填飽肚子', '消除飢餓'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'HeroSubClass.battlemage': ['shattered', 'actors.hero.herosubclass.battlemage'],
  'HeroSubClass.battlemageDesc': {
    from: ['remixed', 'HeroSubClass_DescBatM'],
    edits: [
      ['鬥法家', '戰鬥法師'],
      [
        '當_戰鬥法師_揮動手中的法杖時，將造成等同於當前法杖充能數的額外傷害。每次魔法攻擊命中將會回復該法杖的1點充能。',
        '手持法杖近戰時，_戰鬥法師_會依法杖目前的充能數造成額外傷害。每次命中都會為該法杖恢復1點充能。',
      ],
    ],
    reason: '按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
  },
  'HeroSubClass.assassin': ['shattered', 'actors.hero.herosubclass.assassin'],
  'HeroSubClass.assassinDesc': ['remixed', 'HeroSubClass_DescAssa'],
  'HeroSubClass.freerunner': ['shattered', 'actors.hero.herosubclass.freerunner'],
  'HeroSubClass.freerunnerDesc': {
    from: ['remixed', 'HeroSubClass_DescFreR'],
    edits: [['不饑', '不飢']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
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
    edits: [
      ['復活的機會', '復活、征服這座地牢的機會'],
      ['您死', '你死'],
      ['，您', '，你'],
    ],
    reason: '按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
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
