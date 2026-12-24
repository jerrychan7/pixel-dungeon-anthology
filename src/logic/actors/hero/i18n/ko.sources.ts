// 每条 ko 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Hero.name': ['shattered', 'actors.hero.hero.name'],
  'Hero.levelUp': ['remixed', 'Hero_LevelUp'],
  'Hero.catchFire': {
    from: ['remixed', 'Hero_StaBurning'],
    edits: [['붙었다!', '붙었습니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.paralysed': {
    from: ['remixed', 'Hero_StaParalysis'],
    edits: [['마비되었다!', '마비되었습니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.poisoned': {
    from: ['remixed', 'Hero_StaPoison'],
    edits: [['중독되었다!', '중독되었습니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.ooze': {
    from: ['shattered', 'actors.buffs.ooze.heromsg'],
    edits: [
      ['삼킨다.', '삼킵니다.'],
      ['한다!', '합니다!'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.cantMove': {
    from: ['remixed', 'Hero_StaRoots'],
    edits: [['없다!', '없습니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.weakened': {
    from: ['shattered', 'actors.buffs.weakness.heromsg'],
    edits: [['든다!', '듭니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.blinded': {
    from: ['shattered', 'actors.buffs.blindness.heromsg'],
    edits: [['멀었다!', '멀었습니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.furious': {
    from: ['shattered', 'actors.buffs.fury.heromsg'],
    edits: [['휩싸였다!', '휩싸였습니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.furiousStatus': ['shattered', 'actors.buffs.amok.name'],
  'Hero.charmed': {
    from: ['shattered', 'actors.buffs.charm.heromsg'],
    edits: [['걸렸다!', '걸렸습니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.crippled': {
    from: ['remixed', 'Hero_StaCripple'],
    edits: [['되었다!', '되었습니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.bleeding': {
    from: ['shattered', 'actors.buffs.bleeding.heromsg'],
    edits: [['흘린다!', '흘립니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.spinning': {
    from: ['remixed', 'Hero_StaVertigo'],
    edits: [['돈다!', '돕니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.leave': {
    from: ['remixed', 'Hero_Leave'],
    edits: [
      ['리믹스드', '픽셀'],
      ['못한다.', '못합니다.'],
    ],
    reason: '游戏名按本项目改；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.somethingElse': {
    from: ['remixed', 'Hero_SomethingElse'],
    edits: [['있다.', '있습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.lockedChest': {
    from: ['remixed', 'Hero_LockedChest'],
    edits: [['없다.', '없습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.lockedDoor': {
    from: ['shattered', 'actors.hero.hero.locked_door'],
    edits: [['않다.', '않습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.noticed': {
    from: ['remixed', 'Hero_NoticedSmth'],
    edits: [['눈치챘다.', '눈치챘습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.search': { own: '自译，未经母语者审校' },
  'Hero.newLevel': { own: '自译，未经母语者审校' },
  'Hero.youNowHave': { own: '自译，未经母语者审校' },
  'WndResurrect.message': ['remixed', 'WndResurrect_Message'],
  'WndResurrect.yes': ['remixed', 'WndResurrect_Yes'],
  'WndResurrect.no': ['remixed', 'WndResurrect_No'],
  'HeroClass.warrior': ['shattered', 'actors.hero.heroclass.warrior'],
  'HeroClass.warriorPerk1': ['remixed', 'HeroClass_WarPerks_0'],
  'HeroClass.warriorPerk2': {
    from: ['remixed', 'HeroClass_WarPerks_1'],
    edits: [
      ['특별한 단검을', '특별한 숏 소드를'],
      ['업그레이드하는데', '강화하는 데'],
    ],
    reason: '按术语表统一用词',
  },
  'HeroClass.warriorPerk3': ['remixed', 'HeroClass_WarPerks_2'],
  'HeroClass.warriorPerk4': ['remixed', 'HeroClass_WarPerks_3'],
  'HeroClass.warriorPerk5': {
    from: ['remixed', 'HeroClass_WarPerks_4'],
    edits: [
      ['식별한', '감정한'],
      ['시작한다.', '시작합니다.'],
    ],
    reason:
      '去掉仓库译文首尾的空格；按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'HeroClass.mage': ['shattered', 'actors.hero.heroclass.mage'],
  'HeroClass.magePerk1': {
    from: ['remixed', 'HeroClass_MagPerks_0'],
    edits: [
      ['지팡이를 ', '마법 막대를 '],
      ['지팡이는 ', '마법 막대는 '],
      ['지팡이를 ', '마법 막대를 '],
      ['해체"를', '분해"를'],
    ],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'HeroClass.magePerk2': {
    from: ['remixed', 'HeroClass_MagPerks_1'],
    edits: [['지팡이가', '마법 막대가']],
    reason: '按术语表统一用词',
  },
  'HeroClass.magePerk3': {
    from: ['remixed', 'HeroClass_MagPerks_2'],
    edits: [['지팡이가', '마법 막대가']],
    reason: '按术语表统一用词',
  },
  'HeroClass.magePerk4': {
    from: ['remixed', 'HeroClass_MagPerks_3'],
    edits: [['지팡이를', '마법 막대를']],
    reason: '按术语表统一用词',
  },
  'HeroClass.magePerk5': {
    from: ['remixed', 'HeroClass_MagPerks_5'],
    edits: [
      ['식별한', '감정한'],
      ['식별의 주문서를', '감정의 주문서를'],
    ],
    reason: '按术语表统一用词',
  },
  'HeroClass.rogue': ['shattered', 'actors.hero.heroclass.rogue'],
  'HeroClass.roguePerk1': {
    from: ['remixed', 'HeroClass_RogPerks_0'],
    edits: [
      ['그림자의', '은신의'],
      ['시작한다.', '시작합니다.'],
    ],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'HeroClass.roguePerk2': {
    from: ['remixed', 'HeroClass_RogPerks_1'],
    edits: [['있다.', '있습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'HeroClass.roguePerk3': {
    from: ['remixed', 'HeroClass_RogPerks_2'],
    edits: [
      ['방어구에', '갑옷에'],
      ['상승한다.', '상승합니다.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'HeroClass.roguePerk4': {
    from: ['remixed', 'HeroClass_RogPerks_3'],
    edits: [
      ['도적은숨겨진 ', '도적은 숨겨진 '],
      ['높다.', '높습니다.'],
    ],
    reason: '补空格；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'HeroClass.roguePerk5': {
    from: ['remixed', 'HeroClass_RogPerks_4'],
    edits: [['있다.', '있습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'HeroClass.roguePerk6': {
    from: ['remixed', 'HeroClass_RogPerks_5'],
    edits: [
      ['지도', '지도의'],
      ['식별한', '감정한'],
      ['시작한다.', '시작합니다.'],
    ],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'HeroClass.huntress': ['shattered', 'actors.hero.heroclass.huntress'],
  'HeroClass.huntressPerk1': ['remixed', 'HeroClass_HunPerks_0'],
  'HeroClass.huntressPerk2': ['remixed', 'HeroClass_HunPerks_1'],
  'HeroClass.huntressPerk3': {
    from: ['remixed', 'HeroClass_HunPerks_2'],
    edits: [['데미지에', '피해에']],
    reason: '按术语表统一用词',
  },
  'HeroClass.huntressPerk4': ['remixed', 'HeroClass_HunPerks_3'],
  'HeroClass.huntressPerk5': {
    from: ['remixed', 'HeroClass_HunPerks_4'],
    edits: [['근처에 있는 적이', '근처의 몬스터가']],
    reason: '按术语表统一用词',
  },
  'HeroSubClass.gladiator': ['shattered', 'actors.hero.herosubclass.gladiator'],
  'HeroSubClass.gladiatorDesc': {
    from: ['remixed', 'HeroSubClass_DescGlad'],
    edits: [['데미지를 입힌다.', '피해를 입힙니다.']],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'HeroSubClass.berserker': ['shattered', 'actors.hero.herosubclass.berserker'],
  'HeroSubClass.berserkerDesc': {
    from: ['remixed', 'HeroSubClass_DescBers'],
    edits: [
      ['공격력이 ', '주는 피해가 '],
      ['상승한다.', '상승합니다.'],
      ['부상이 심하면,', '_광전사_를 둘러싼 적이 많을수록 공격 속도가 빨라집니다. 부상이 심하면,'],
    ],
    reason:
      '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）；1.9.2a 在前面加了一句，这一句自译，未经母语者审校',
  },
  'HeroSubClass.warlock': ['shattered', 'actors.hero.herosubclass.warlock'],
  'HeroSubClass.warlockDesc': {
    from: ['remixed', 'HeroSubClass_DescWarL'],
    edits: [['채운다.', '채웁니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'HeroSubClass.battlemage': ['shattered', 'actors.hero.herosubclass.battlemage'],
  'HeroSubClass.battlemageDesc': {
    from: ['remixed', 'HeroSubClass_DescBatM'],
    edits: [
      ['지팡이를 ', '마법 막대를 '],
      ['지팡이의 ', '마법 막대의 '],
      ['데미지를', '피해를'],
      ['때 마다', '때마다'],
      ['지팡이의 ', '마법 막대의 '],
    ],
    reason:
      '去掉仓库译文首尾的空格；按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'HeroSubClass.assassin': ['shattered', 'actors.hero.herosubclass.assassin'],
  'HeroSubClass.assassinDesc': {
    from: ['remixed', 'HeroSubClass_DescAssa'],
    edits: [['데미지를', '피해를']],
    reason: '按术语表统一用词',
  },
  'HeroSubClass.freerunner': ['shattered', 'actors.hero.herosubclass.freerunner'],
  'HeroSubClass.freerunnerDesc': ['remixed', 'HeroSubClass_DescFreR'],
  'HeroSubClass.sniper': ['shattered', 'actors.hero.herosubclass.sniper'],
  'HeroSubClass.sniperDesc': ['remixed', 'HeroSubClass_DescSnip'],
  'HeroSubClass.warden': ['shattered', 'actors.hero.herosubclass.warden'],
  'HeroSubClass.wardenDesc': {
    from: ['remixed', 'HeroSubClass_DescWard'],
    edits: [['방어력 버프를', '갑옷 효과를']],
    reason: '按术语表统一用词',
  },
  'Backpack.name': ['shattered', 'items.bags.bag.name'],
} satisfies TranslationSources<typeof en>;
