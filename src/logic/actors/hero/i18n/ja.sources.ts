// 每条 ja 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Hero.name': ['shattered', 'actors.hero.hero.name'],
  'Hero.levelUp': ['remixed', 'Hero_LevelUp'],
  'Hero.catchFire': ['shattered', 'actors.buffs.burning.heromsg'],
  'Hero.paralysed': ['shattered', 'actors.buffs.paralysis.heromsg'],
  'Hero.poisoned': ['shattered', 'actors.buffs.poison.heromsg'],
  'Hero.cantMove': ['remixed', 'Hero_StaRoots'],
  'Hero.weakened': ['shattered', 'actors.buffs.weakness.heromsg'],
  'Hero.blinded': ['shattered', 'actors.buffs.blindness.heromsg'],
  'Hero.furious': ['shattered', 'actors.buffs.fury.heromsg'],
  'Hero.furiousStatus': ['remixed', 'Hero_StaFurious'],
  'Hero.charmed': ['shattered', 'actors.buffs.charm.heromsg'],
  'Hero.crippled': ['shattered', 'actors.buffs.cripple.heromsg'],
  'Hero.bleeding': ['shattered', 'actors.buffs.bleeding.heromsg'],
  'Hero.spinning': ['remixed', 'Hero_StaVertigo'],
  'Hero.somethingElse': ['remixed', 'Hero_SomethingElse'],
  'Hero.lockedChest': ['remixed', 'Hero_LockedChest'],
  'Hero.lockedDoor': ['shattered', 'actors.hero.hero.locked_door'],
  'Hero.noticed': ['shattered', 'actors.hero.hero.noticed_smth'],
  'WndResurrect.yes': ['remixed', 'WndResurrect_Yes'],
  'WndResurrect.no': ['remixed', 'WndResurrect_No'],
  'HeroClass.warrior': ['shattered', 'actors.hero.heroclass.warrior'],
  'HeroClass.warriorPerk1': {
    from: ['remixed', 'HeroClass_WarPerks_0'],
    edits: [['ウォリアー', '戦士']],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.warriorPerk2': {
    from: ['remixed', 'HeroClass_WarPerks_1'],
    edits: [['ウォリアー', '戦士']],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.warriorPerk3': {
    from: ['remixed', 'HeroClass_WarPerks_2'],
    edits: [['ウォリアー', '戦士']],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.warriorPerk4': ['remixed', 'HeroClass_WarPerks_3'],
  'HeroClass.warriorPerk5': {
    from: ['remixed', 'HeroClass_WarPerks_4'],
    edits: [
      ['力のポーションは最初から特定されている。', '筋力のポーションは最初から識別されている。'],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.mage': ['shattered', 'actors.hero.heroclass.mage'],
  'HeroClass.magePerk1': {
    from: ['remixed', 'HeroClass_MagPerks_0'],
    edits: [
      [
        'メイジは、後で「魔法解除」して別の杖をアップグレードすることができるユニークな魔弾の杖を持ってスタートする。',
        '魔術師は固有の魔力の矢の杖を持って開始する。この杖は後で「エンチャント解除」して、別の杖の強化に使える。',
      ],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.magePerk2': {
    from: ['remixed', 'HeroClass_MagPerks_1'],
    edits: [['メイジ', '魔術師']],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.magePerk3': ['remixed', 'HeroClass_MagPerks_2'],
  'HeroClass.magePerk4': {
    from: ['remixed', 'HeroClass_MagPerks_3'],
    edits: [['メイジ', '魔術師']],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.magePerk5': {
    from: ['remixed', 'HeroClass_MagPerks_5'],
    edits: [['識別のスクロールは最初から特定されている。', '識別の巻物は最初から識別されている。']],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.rogue': ['shattered', 'actors.hero.heroclass.rogue'],
  'HeroClass.roguePerk1': {
    from: ['remixed', 'HeroClass_RogPerks_0'],
    edits: [
      ['ローグはスタート時に影のリング+1を持っている。', '盗賊は影の指輪+1を持って開始する。'],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.roguePerk4': {
    from: ['remixed', 'HeroClass_RogPerks_3'],
    edits: [['ローグ', '盗賊']],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.roguePerk5': {
    from: ['remixed', 'HeroClass_RogPerks_4'],
    edits: [['ローグ', '盗賊']],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.roguePerk6': {
    from: ['remixed', 'HeroClass_RogPerks_5'],
    edits: [
      [
        '魔法の地図のスクロールは最初から特定されている。',
        '魔法の地図の巻物は最初から識別されている。',
      ],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.huntress': ['shattered', 'actors.hero.heroclass.huntress'],
  'HeroClass.huntressPerk1': {
    from: ['remixed', 'HeroClass_HunPerks_0'],
    edits: [['ハントレス', '女猟師']],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.huntressPerk2': {
    from: ['remixed', 'HeroClass_HunPerks_1'],
    edits: [['ハントレス', '女猟師']],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.huntressPerk3': {
    from: ['remixed', 'HeroClass_HunPerks_2'],
    edits: [['ハントレス', '女猟師']],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.huntressPerk4': {
    from: ['remixed', 'HeroClass_HunPerks_3'],
    edits: [['ハントレス', '女猟師']],
    reason: '按术语表统一称呼和写法',
  },
  'HeroClass.huntressPerk5': {
    from: ['remixed', 'HeroClass_HunPerks_4'],
    edits: [['ハントレス', '女猟師']],
    reason: '按术语表统一称呼和写法',
  },
  'HeroSubClass.gladiator': ['shattered', 'actors.hero.herosubclass.gladiator'],
  'HeroSubClass.berserker': ['shattered', 'actors.hero.herosubclass.berserker'],
  'HeroSubClass.warlock': ['shattered', 'actors.hero.herosubclass.warlock'],
  'HeroSubClass.battlemage': ['shattered', 'actors.hero.herosubclass.battlemage'],
  'HeroSubClass.assassin': ['shattered', 'actors.hero.herosubclass.assassin'],
  'HeroSubClass.freerunner': {
    from: ['shattered', 'actors.hero.herosubclass.freerunner'],
    edits: [['忍者', 'フリーランナー']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'HeroSubClass.sniper': ['shattered', 'actors.hero.herosubclass.sniper'],
  'HeroSubClass.warden': ['shattered', 'actors.hero.herosubclass.warden'],
  'Backpack.name': ['shattered', 'items.bags.bag.name'],
  'Hero.ooze': { own: '自译，未经母语者审校' },
  'Hero.leave': { own: '自译，未经母语者审校' },
  'Hero.search': { own: '自译，未经母语者审校' },
  'Hero.newLevel': { own: '自译，未经母语者审校' },
  'Hero.youNowHave': { own: '自译，未经母语者审校' },
  'WndResurrect.message': ['remixed', 'WndResurrect_Message'],
  'HeroClass.roguePerk2': { own: '自译，未经母语者审校' },
  'HeroClass.roguePerk3': { own: '自译，未经母语者审校' },
  'HeroSubClass.gladiatorDesc': { own: '自译，未经母语者审校' },
  'HeroSubClass.berserkerDesc': { own: '自译，未经母语者审校' },
  'HeroSubClass.warlockDesc': { own: '自译，未经母语者审校' },
  'HeroSubClass.battlemageDesc': { own: '自译，未经母语者审校' },
  'HeroSubClass.assassinDesc': { own: '自译，未经母语者审校' },
  'HeroSubClass.freerunnerDesc': { own: '自译，未经母语者审校' },
  'HeroSubClass.sniperDesc': { own: '自译，未经母语者审校' },
  'HeroSubClass.wardenDesc': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
