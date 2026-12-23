// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Potion.harmfulTitle': ['shattered', 'items.potions.potion.harmful'],
  'Potion.beneficialTitle': ['shattered', 'items.potions.potion.beneficial'],
  'Potion.yes': {
    own: '自译，未经母语者审校',
  },
  'Potion.no': {
    own: '自译，未经母语者审校',
  },
  'Potion.sureDrink': {
    own: '自译，未经母语者审校',
  },
  'Potion.sureThrow': {
    own: '自译，未经母语者审校',
  },
  'Potion.shatter': {
    own: '自译，未经母语者审校',
  },
  'Potion.unknownName': {
    own: '自译，未经母语者审校',
  },
  'Potion.unknownInfo': {
    from: ['remixed', 'Potion_Info'],
    edits: [
      ['Ta fiolka zawiera wirującą %s ', 'W tej fiolce wiruje {color} '],
      ['Któż wie ', 'Kto wie, '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Potion.colors.turquoise': {
    own: '自译，未经母语者审校',
  },
  'Potion.colors.crimson': {
    own: '自译，未经母语者审校',
  },
  'Potion.colors.azure': {
    own: '自译，未经母语者审校',
  },
  'Potion.colors.jade': {
    own: '自译，未经母语者审校',
  },
  'Potion.colors.golden': {
    own: '自译，未经母语者审校',
  },
  'Potion.colors.magenta': {
    own: '自译，未经母语者审校',
  },
  'Potion.colors.charcoal': {
    own: '自译，未经母语者审校',
  },
  'Potion.colors.ivory': {
    own: '自译，未经母语者审校',
  },
  'Potion.colors.amber': {
    own: '自译，未经母语者审校',
  },
  'Potion.colors.bistre': {
    own: '自译，未经母语者审校',
  },
  'Potion.colors.indigo': {
    own: '自译，未经母语者审校',
  },
  'Potion.colors.silver': {
    own: '自译，未经母语者审校',
  },
  'PotionOfExperience.name': ['shattered', 'items.potions.potionofexperience.name'],
  'PotionOfExperience.desc': {
    own: '自译，未经母语者审校',
  },
  'PotionOfFrost.name': ['shattered', 'items.potions.potionoffrost.name'],
  'PotionOfFrost.desc': {
    own: '自译，未经母语者审校',
  },
  'PotionOfHealing.name': ['shattered', 'items.potions.potionofhealing.name'],
  'PotionOfHealing.desc': {
    own: '自译，未经母语者审校',
  },
  'PotionOfHealing.apply': {
    own: '自译，未经母语者审校',
  },
  'PotionOfInvisibility.name': ['shattered', 'items.potions.potionofinvisibility.name'],
  'PotionOfInvisibility.desc': {
    own: '自译，未经母语者审校',
  },
  'PotionOfInvisibility.apply': ['shattered', 'items.potions.potionofinvisibility.invisible'],
  'PotionOfLevitation.name': ['shattered', 'items.potions.potionoflevitation.name'],
  'PotionOfLevitation.desc': {
    own: '自译，未经母语者审校',
  },
  'PotionOfLevitation.apply': ['shattered', 'items.potions.potionoflevitation.float'],
  'PotionOfLiquidFlame.name': ['shattered', 'items.potions.potionofliquidflame.name'],
  'PotionOfLiquidFlame.desc': ['shattered', 'items.potions.potionofliquidflame.desc'],
  'PotionOfMight.name': {
    own: '自译，未经母语者审校',
  },
  'PotionOfMight.apply': {
    own: '自译，未经母语者审校',
  },
  'PotionOfMight.desc': {
    from: ['remixed', 'PotionOfMight_Info'],
    edits: [
      ['przesyci twe ', 'przepłynie przez twoje '],
      ['permanentnie ', 'trwale '],
      ['twą Siłę ', 'siłę '],
      ['punkt i Życie ', 'punkt, a zdrowie '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'PotionOfMight.status': {
    from: ['remixed', 'PotionOfMight_StaApply'],
    edits: [['hp', 'PŻ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'PotionOfMindVision.name': ['shattered', 'items.potions.potionofmindvision.name'],
  'PotionOfMindVision.desc': {
    own: '自译，未经母语者审校',
  },
  'PotionOfMindVision.others': {
    own: '自译，未经母语者审校',
  },
  'PotionOfMindVision.alone': {
    own: '自译，未经母语者审校',
  },
  'PotionOfParalyticGas.name': ['shattered', 'items.potions.potionofparalyticgas.name'],
  'PotionOfParalyticGas.desc': {
    own: '自译，未经母语者审校',
  },
  'PotionOfPurity.name': {
    own: '自译，未经母语者审校',
  },
  'PotionOfPurity.desc': {
    own: '自译，未经母语者审校',
  },
  'PotionOfPurity.freshness': ['shattered', 'items.potions.potionofpurity.freshness'],
  'PotionOfPurity.noSmell': {
    from: ['remixed', 'PotionOfPurity_NoSmell'],
    edits: [['Przestałeś ', 'Przestajesz ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'PotionOfStrength.name': ['shattered', 'items.potions.potionofstrength.name'],
  'PotionOfStrength.desc': {
    own: '自译，未经母语者审校',
  },
  'PotionOfStrength.apply': {
    own: '自译，未经母语者审校',
  },
  'PotionOfStrength.status': {
    from: ['remixed', 'PotionOfStrength_StaApply'],
    edits: [['do ', '']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'PotionOfToxicGas.name': ['shattered', 'items.potions.potionoftoxicgas.name'],
  'PotionOfToxicGas.desc': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
