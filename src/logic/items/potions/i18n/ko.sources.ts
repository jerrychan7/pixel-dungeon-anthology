// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Potion.harmfulTitle': ['shattered', 'items.potions.potion.harmful'],
  'Potion.beneficialTitle': ['shattered', 'items.potions.potion.beneficial'],
  'Potion.yes': ['shattered', 'items.potions.potion.yes'],
  'Potion.no': {
    from: ['shattered', 'items.potions.potion.no'],
    edits: [],
    reason: '去掉原译文里多打的空格',
  },
  'Potion.sureDrink': ['shattered', 'items.potions.potion.sure_drink'],
  'Potion.sureThrow': ['shattered', 'items.potions.potion.sure_throw'],
  'Potion.shatter': {
    from: ['remixed', 'Potion_Shatter'],
    edits: [['산산조각나고 ', '산산조각 나고 ']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Potion.unknownName': ['remixed', 'Potion_Name'],
  'Potion.unknownInfo': ['remixed', 'Potion_Info'],
  'Potion.colors.turquoise': ['remixed', 'Potion_Colors_0'],
  'Potion.colors.crimson': ['remixed', 'Potion_Colors_1'],
  'Potion.colors.azure': ['remixed', 'Potion_Colors_2'],
  'Potion.colors.jade': ['remixed', 'Potion_Colors_3'],
  'Potion.colors.golden': ['remixed', 'Potion_Colors_4'],
  'Potion.colors.magenta': ['remixed', 'Potion_Colors_5'],
  'Potion.colors.charcoal': ['remixed', 'Potion_Colors_6'],
  'Potion.colors.ivory': ['remixed', 'Potion_Colors_7'],
  'Potion.colors.amber': ['remixed', 'Potion_Colors_8'],
  'Potion.colors.bistre': ['remixed', 'Potion_Colors_9'],
  'Potion.colors.indigo': ['remixed', 'Potion_Colors_10'],
  'Potion.colors.silver': ['remixed', 'Potion_Colors_11'],
  'PotionOfExperience.name': ['shattered', 'items.potions.potionofexperience.name'],
  'PotionOfExperience.desc': ['shattered', 'items.potions.potionofexperience.desc'],
  'PotionOfFrost.name': ['shattered', 'items.potions.potionoffrost.name'],
  'PotionOfFrost.desc': ['remixed', 'PotionOfFrost_Info'],
  'PotionOfHealing.name': ['shattered', 'items.potions.potionofhealing.name'],
  'PotionOfHealing.desc': {
    from: ['remixed', 'PotionOfHealing_Info'],
    edits: [['묘약이다.', '묘약입니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PotionOfHealing.apply': {
    from: ['remixed', 'PotionOfHealing_Apply'],
    edits: [['회복되었다.', '회복되었습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PotionOfInvisibility.name': ['shattered', 'items.potions.potionofinvisibility.name'],
  'PotionOfInvisibility.desc': {
    from: ['remixed', 'PotionOfInvisibility_Info'],
    edits: [
      ['것입니다.적의 ', '것입니다. 적의 '],
      ['마법봉 ', '마법 막대 '],
      ['두루마리를', '주문서를'],
    ],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PotionOfInvisibility.apply': {
    from: ['shattered', 'items.potions.potionofinvisibility.invisible'],
    edits: [['보았다!', '보았습니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PotionOfLevitation.name': ['shattered', 'items.potions.potionoflevitation.name'],
  'PotionOfLevitation.desc': ['remixed', 'PotionOfLevitation_Info'],
  'PotionOfLevitation.apply': {
    from: ['shattered', 'items.potions.potionoflevitation.float'],
    edits: [['떠올랐다!', '떠올랐습니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PotionOfLiquidFlame.name': ['shattered', 'items.potions.potionofliquidflame.name'],
  'PotionOfLiquidFlame.desc': ['shattered', 'items.potions.potionofliquidflame.desc'],
  'PotionOfMight.name': ['remixed', 'PotionOfMight_Name'],
  'PotionOfMight.apply': {
    from: ['remixed', 'PotionOfMight_Apply'],
    edits: [['밀려든다.', '밀려듭니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PotionOfMight.desc': ['remixed', 'PotionOfMight_Info'],
  'PotionOfMight.status': ['remixed', 'PotionOfMight_StaApply'],
  'PotionOfMindVision.name': ['shattered', 'items.potions.potionofmindvision.name'],
  'PotionOfMindVision.desc': {
    from: ['shattered', 'items.potions.potionofmindvision.desc'],
    edits: [
      ['이 용액을', '이 물약을'],
      ['근처의 생물체', '멀리 있는 생물체'],
    ],
    reason: '按术语表统一用词',
  },
  'PotionOfMindVision.others': {
    from: ['shattered', 'items.potions.potionofmindvision.see_mobs'],
    edits: [['되었다!', '되었습니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PotionOfMindVision.alone': {
    from: ['shattered', 'items.potions.potionofmindvision.see_none'],
    edits: [['되었다.', '되었습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PotionOfParalyticGas.name': ['shattered', 'items.potions.potionofparalyticgas.name'],
  'PotionOfParalyticGas.desc': ['shattered', 'items.potions.potionofparalyticgas.desc'],
  'PotionOfPurity.name': ['remixed', 'PotionOfPurity_Name'],
  'PotionOfPurity.desc': {
    from: ['remixed', 'PotionOfPurity_Info'],
    edits: [
      ['정화한다.', '정화합니다.'],
      ['생긴다.', '생깁니다.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PotionOfPurity.freshness': {
    from: ['shattered', 'items.potions.potionofpurity.freshness'],
    edits: [['느꼈다.', '느꼈습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PotionOfPurity.noSmell': {
    from: ['remixed', 'PotionOfPurity_NoSmell'],
    edits: [['되었다!', '되었습니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PotionOfStrength.name': ['shattered', 'items.potions.potionofstrength.name'],
  'PotionOfStrength.desc': ['shattered', 'items.potions.potionofstrength.desc'],
  'PotionOfStrength.apply': {
    from: ['remixed', 'PotionOfMight_Apply'],
    edits: [['밀려든다.', '밀려듭니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PotionOfStrength.status': ['remixed', 'PotionOfStrength_StaApply'],
  'PotionOfToxicGas.name': ['shattered', 'items.potions.potionoftoxicgas.name'],
  'PotionOfToxicGas.desc': {
    from: ['shattered', 'items.potions.potionoftoxicgas.desc'],
    edits: [['이 유리병을', '이 물약 병을']],
    reason: '按术语表统一用词',
  },
} satisfies TranslationSources<typeof en>;
