// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Potion.harmfulTitle': {
    from: ['shattered', 'items.potions.potion.harmful'],
    edits: [['e ', 'e ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Potion.beneficialTitle': ['shattered', 'items.potions.potion.beneficial'],
  'Potion.yes': ['shattered', 'items.potions.potion.yes'],
  'Potion.no': ['shattered', 'items.potions.potion.no'],
  'Potion.sureDrink': {
    from: ['shattered', 'items.potions.potion.sure_drink'],
    edits: [['Êtes-vous sûr de vouloir', 'Voulez-vous vraiment']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Potion.sureThrow': {
    from: ['shattered', 'items.potions.potion.sure_throw'],
    edits: [['Êtes-vous sûr de vouloir', 'Voulez-vous vraiment']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Potion.shatter': {
    from: ['remixed', 'Potion_Shatter'],
    edits: [
      [
        'du liquide %s éclabousse le sol, inoffensif',
        'un liquide de couleur {color} éclabousse le sol, sans danger',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Potion.unknownName': ['remixed', 'Potion_Name'],
  'Potion.unknownInfo': {
    from: ['remixed', 'Potion_Info'],
    edits: [
      [
        "%s. Qui sait ce qu'il fera quand il sera bu ou lancé ",
        "de couleur {color}. Qui sait ce qu'il fera quand il sera bu ou lancé ",
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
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
  'PotionOfExperience.name': ['shattered', 'items.potions.potionofexperience.name'],
  'PotionOfExperience.desc': ['shattered', 'items.potions.potionofexperience.desc'],
  'PotionOfFrost.name': ['shattered', 'items.potions.potionoffrost.name'],
  'PotionOfFrost.desc': {
    from: ['remixed', 'PotionOfFrost_Info'],
    edits: [['ble', 'bles']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'PotionOfHealing.name': ['shattered', 'items.potions.potionofhealing.name'],
  'PotionOfHealing.desc': ['remixed', 'PotionOfHealing_Info'],
  'PotionOfHealing.apply': ['remixed', 'PotionOfHealing_Apply'],
  'PotionOfInvisibility.name': ['shattered', 'items.potions.potionofinvisibility.name'],
  'PotionOfInvisibility.desc': {
    own: '自译，未经母语者审校',
  },
  'PotionOfInvisibility.apply': {
    from: ['shattered', 'items.potions.potionofinvisibility.invisible'],
    edits: [['es ', 'es ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'PotionOfLevitation.name': ['shattered', 'items.potions.potionoflevitation.name'],
  'PotionOfLevitation.desc': {
    from: ['remixed', 'PotionOfLevitation_Info'],
    edits: [['ts', 't']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'PotionOfLevitation.apply': {
    from: ['shattered', 'items.potions.potionoflevitation.float'],
    edits: [['rs ', 'rs ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'PotionOfLiquidFlame.name': ['shattered', 'items.potions.potionofliquidflame.name'],
  'PotionOfLiquidFlame.desc': ['shattered', 'items.potions.potionofliquidflame.desc'],
  'PotionOfMight.name': ['remixed', 'PotionOfMight_Name'],
  'PotionOfMight.apply': {
    from: ['remixed', 'PotionOfMight_Apply'],
    edits: [
      ['Votre corps acquiert une vigueur nouvelle', 'Une force nouvelle envahit votre corps'],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'PotionOfMight.desc': ['remixed', 'PotionOfMight_Info'],
  'PotionOfMight.status': ['remixed', 'PotionOfMight_StaApply'],
  'PotionOfMindVision.name': ['shattered', 'items.potions.potionofmindvision.name'],
  'PotionOfMindVision.desc': {
    from: ['shattered', 'items.potions.potionofmindvision.desc'],
    edits: [['des autres créatures', 'des créatures lointaines']],
    reason: '对照英文改错译、漏译',
  },
  'PotionOfMindVision.others': {
    from: ['shattered', 'items.potions.potionofmindvision.see_mobs'],
    edits: [['ures ', 'ures ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'PotionOfMindVision.alone': {
    from: ['shattered', 'items.potions.potionofmindvision.see_none'],
    edits: [['que vous êtes seul dans ce niveau', "qu'il n'y a personne d'autre à cet étage"]],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'PotionOfParalyticGas.name': ['shattered', 'items.potions.potionofparalyticgas.name'],
  'PotionOfParalyticGas.desc': {
    from: ['shattered', 'items.potions.potionofparalyticgas.desc'],
    edits: [['es', 'e']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'PotionOfPurity.name': ['remixed', 'PotionOfPurity_Name'],
  'PotionOfPurity.desc': ['remixed', 'PotionOfPurity_Info'],
  'PotionOfPurity.freshness': ['shattered', 'items.potions.potionofpurity.freshness'],
  'PotionOfPurity.noSmell': {
    from: ['remixed', 'PotionOfPurity_NoSmell'],
    edits: [['n ', 'n ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'PotionOfStrength.name': ['shattered', 'items.potions.potionofstrength.name'],
  'PotionOfStrength.desc': ['shattered', 'items.potions.potionofstrength.desc'],
  'PotionOfStrength.apply': {
    from: ['remixed', 'PotionOfMight_Apply'],
    edits: [
      ['Votre corps acquiert une vigueur nouvelle', 'Une force nouvelle envahit votre corps'],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'PotionOfStrength.status': ['remixed', 'PotionOfStrength_StaApply'],
  'PotionOfToxicGas.name': ['shattered', 'items.potions.potionoftoxicgas.name'],
  'PotionOfToxicGas.desc': ['shattered', 'items.potions.potionoftoxicgas.desc'],
} satisfies TranslationSources<typeof en>;
