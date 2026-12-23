// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Potion.harmfulTitle': ['shattered', 'items.potions.potion.harmful'],
  'Potion.beneficialTitle': ['shattered', 'items.potions.potion.beneficial'],
  'Potion.yes': {
    from: ['shattered', 'items.potions.potion.yes'],
    edits: [
      ['розумію, ', 'знаю, '],
      ['о я ', 'о '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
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
    from: ['remixed', 'Potion_Shatter'],
    edits: [
      ['розбилася ', 'розбивається, '],
      ['%s ', '{color} '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Potion.unknownName': ['remixed', 'Potion_Name'],
  'Potion.unknownInfo': {
    own: '自译，未经母语者审校',
  },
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
  'PotionOfExperience.name': {
    own: '自译，未经母语者审校',
  },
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
  'PotionOfHealing.apply': ['remixed', 'PotionOfHealing_Apply'],
  'PotionOfInvisibility.name': ['shattered', 'items.potions.potionofinvisibility.name'],
  'PotionOfInvisibility.desc': {
    own: '自译，未经母语者审校',
  },
  'PotionOfInvisibility.apply': {
    from: ['shattered', 'items.potions.potionofinvisibility.invisible'],
    edits: [['Ви бачите, як ваші ', 'Твої ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'PotionOfLevitation.name': ['shattered', 'items.potions.potionoflevitation.name'],
  'PotionOfLevitation.desc': {
    own: '自译，未经母语者审校',
  },
  'PotionOfLevitation.apply': {
    own: '自译，未经母语者审校',
  },
  'PotionOfLiquidFlame.name': {
    from: ['shattered', 'items.potions.potionofliquidflame.name'],
    edits: [['полум’я', "полум'я"]],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'PotionOfLiquidFlame.desc': {
    from: ['shattered', 'items.potions.potionofliquidflame.desc'],
    edits: [['полум’ям ', "полум'ям "]],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'PotionOfMight.name': {
    own: '自译，未经母语者审校',
  },
  'PotionOfMight.apply': ['remixed', 'PotionOfMight_Apply'],
  'PotionOfMight.desc': {
    own: '自译，未经母语者审校',
  },
  'PotionOfMight.status': ['remixed', 'PotionOfMight_StaApply'],
  'PotionOfMindVision.name': ['shattered', 'items.potions.potionofmindvision.name'],
  'PotionOfMindVision.desc': {
    from: ['shattered', 'items.potions.potionofmindvision.desc'],
    edits: [
      ['ваш ', 'ти налаштуєш свій '],
      ['налаштується ', ''],
      ['сигнали віддалених істот, що дозволить вам ', 'сліди далеких істот і зможеш '],
      ['біологічну присутність ', 'живих '],
      ['дозволить вам ', 'дозволяє '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'PotionOfMindVision.others': ['shattered', 'items.potions.potionofmindvision.see_mobs'],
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
    from: ['remixed', 'PotionOfPurity_Info'],
    edits: [
      ['миттєво нейтралізує ', 'швидко знешкоджує '],
      ['приміщенні. ', 'зоні дії. '],
      ['подібних ', 'таких '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'PotionOfPurity.freshness': {
    own: '自译，未经母语者审校',
  },
  'PotionOfPurity.noSmell': {
    own: '自译，未经母语者审校',
  },
  'PotionOfStrength.name': ['shattered', 'items.potions.potionofstrength.name'],
  'PotionOfStrength.desc': {
    own: '自译，未经母语者审校',
  },
  'PotionOfStrength.apply': {
    own: '自译，未经母语者审校',
  },
  'PotionOfStrength.status': ['remixed', 'PotionOfStrength_StaApply'],
  'PotionOfToxicGas.name': ['shattered', 'items.potions.potionoftoxicgas.name'],
  'PotionOfToxicGas.desc': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
