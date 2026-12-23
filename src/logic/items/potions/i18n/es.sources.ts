// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Potion.harmfulTitle': ['shattered', 'items.potions.potion.harmful'],
  'Potion.beneficialTitle': ['shattered', 'items.potions.potion.beneficial'],
  'Potion.yes': {
    from: ['shattered', 'items.potions.potion.yes'],
    edits: [['Si,', 'Sí,']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Potion.no': ['shattered', 'items.potions.potion.no'],
  'Potion.sureDrink': ['shattered', 'items.potions.potion.sure_drink'],
  'Potion.sureThrow': ['shattered', 'items.potions.potion.sure_throw'],
  'Potion.shatter': ['remixed', 'Potion_Shatter'],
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
  'PotionOfExperience.desc': {
    from: ['shattered', 'items.potions.potionofexperience.desc'],
    edits: [
      [
        'experiencias legendarias de multitudes de batallas reducidas a forma líquida,',
        'legendarias experiencias de multitud de batallas reducidas a forma líquida:',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'PotionOfFrost.name': ['shattered', 'items.potions.potionoffrost.name'],
  'PotionOfFrost.desc': {
    from: ['remixed', 'PotionOfFrost_Info'],
    edits: [['evaporara', 'evaporará']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'PotionOfHealing.name': ['shattered', 'items.potions.potionofhealing.name'],
  'PotionOfHealing.desc': ['remixed', 'PotionOfHealing_Info'],
  'PotionOfHealing.apply': {
    own: '自译，未经母语者审校',
  },
  'PotionOfInvisibility.name': ['shattered', 'items.potions.potionofinvisibility.name'],
  'PotionOfInvisibility.desc': {
    from: ['remixed', 'PotionOfInvisibility_Info'],
    edits: [
      [
        'un enemigo, así como usar una varita o un pergamino ante los ojos de un enemigo, disipara',
        'a un enemigo, así como usar una varita o un pergamino ante los ojos de un enemigo, disipará',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'PotionOfInvisibility.apply': ['shattered', 'items.potions.potionofinvisibility.invisible'],
  'PotionOfLevitation.name': ['shattered', 'items.potions.potionoflevitation.name'],
  'PotionOfLevitation.desc': {
    from: ['remixed', 'PotionOfLevitation_Info'],
    edits: [['liquido', 'líquido']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'PotionOfLevitation.apply': ['shattered', 'items.potions.potionoflevitation.float'],
  'PotionOfLiquidFlame.name': ['shattered', 'items.potions.potionofliquidflame.name'],
  'PotionOfLiquidFlame.desc': ['shattered', 'items.potions.potionofliquidflame.desc'],
  'PotionOfMight.name': ['remixed', 'PotionOfMight_Name'],
  'PotionOfMight.apply': ['remixed', 'PotionOfMight_Apply'],
  'PotionOfMight.desc': {
    from: ['remixed', 'PotionOfMight_Info'],
    edits: [['puntos', 'puntos.']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'PotionOfMight.status': ['remixed', 'PotionOfMight_StaApply'],
  'PotionOfMindVision.name': ['shattered', 'items.potions.potionofmindvision.name'],
  'PotionOfMindVision.desc': ['shattered', 'items.potions.potionofmindvision.desc'],
  'PotionOfMindVision.others': ['shattered', 'items.potions.potionofmindvision.see_mobs'],
  'PotionOfMindVision.alone': {
    from: ['shattered', 'items.potions.potionofmindvision.see_none'],
    edits: [
      [
        'puedes decir que estás solo en este nivel por el momento.',
        'sabes que ahora mismo estás solo en este nivel.',
      ],
      ['este nivel', 'este piso'],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'PotionOfParalyticGas.name': ['shattered', 'items.potions.potionofparalyticgas.name'],
  'PotionOfParalyticGas.desc': ['shattered', 'items.potions.potionofparalyticgas.desc'],
  'PotionOfPurity.name': ['remixed', 'PotionOfPurity_Name'],
  'PotionOfPurity.desc': {
    from: ['remixed', 'PotionOfPurity_Info'],
    edits: [['neutralizara', 'neutralizará']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'PotionOfPurity.freshness': ['shattered', 'items.potions.potionofpurity.freshness'],
  'PotionOfPurity.noSmell': {
    from: ['remixed', 'PotionOfPurity_NoSmell'],
    edits: [['¡Dejaste de sentir ningún', '¡Has dejado de percibir cualquier']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'PotionOfStrength.name': ['shattered', 'items.potions.potionofstrength.name'],
  'PotionOfStrength.desc': ['shattered', 'items.potions.potionofstrength.desc'],
  'PotionOfStrength.apply': ['remixed', 'PotionOfMight_Apply'],
  'PotionOfStrength.status': ['remixed', 'PotionOfStrength_StaApply'],
  'PotionOfToxicGas.name': ['shattered', 'items.potions.potionoftoxicgas.name'],
  'PotionOfToxicGas.desc': ['shattered', 'items.potions.potionoftoxicgas.desc'],
} satisfies TranslationSources<typeof en>;
