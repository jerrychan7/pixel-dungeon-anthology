// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Potion.harmfulTitle': ['shattered', 'items.potions.potion.harmful'],
  'Potion.beneficialTitle': ['shattered', 'items.potions.potion.beneficial'],
  'Potion.yes': ['shattered', 'items.potions.potion.yes'],
  'Potion.no': ['shattered', 'items.potions.potion.no'],
  'Potion.sureDrink': ['shattered', 'items.potions.potion.sure_drink'],
  'Potion.sureThrow': ['shattered', 'items.potions.potion.sure_throw'],
  'Potion.shatter': {
    from: ['remixed', 'Potion_Shatter'],
    edits: [
      [
        'Ao quebrar o frasco o líquido %s espirrará',
        'O frasco se quebra e o líquido {color} se espalha',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Potion.unknownName': {
    from: ['remixed', 'Potion_Name'],
    edits: [['%s', 'de tom {color}']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Potion.unknownInfo': ['remixed', 'Potion_Info'],
  'Potion.colors.turquoise': ['remixed', 'Potion_Colors_0'],
  'Potion.colors.crimson': ['remixed', 'Potion_Colors_1'],
  'Potion.colors.azure': ['remixed', 'Potion_Colors_2'],
  'Potion.colors.jade': ['remixed', 'Potion_Colors_3'],
  'Potion.colors.golden': ['remixed', 'Potion_Colors_4'],
  'Potion.colors.magenta': ['remixed', 'Potion_Colors_5'],
  'Potion.colors.charcoal': ['remixed', 'Potion_Colors_6'],
  'Potion.colors.ivory': {
    from: ['remixed', 'Potion_Colors_7'],
    edits: [['marfin', 'marfim']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Potion.colors.amber': ['remixed', 'Potion_Colors_8'],
  'Potion.colors.bistre': {
    from: ['remixed', 'Potion_Colors_9'],
    edits: [['marron', 'marrom']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Potion.colors.indigo': ['remixed', 'Potion_Colors_10'],
  'Potion.colors.silver': ['remixed', 'Potion_Colors_11'],
  'PotionOfExperience.name': ['shattered', 'items.potions.potionofexperience.name'],
  'PotionOfExperience.desc': ['shattered', 'items.potions.potionofexperience.desc'],
  'PotionOfFrost.name': ['shattered', 'items.potions.potionoffrost.name'],
  'PotionOfFrost.desc': {
    from: ['remixed', 'PotionOfFrost_Info'],
    edits: [
      [
        'ar este produto químico vai evaporar em uma nuvem de congelamento, fazendo com que qualquer criatura em contato com ele seja congelado no lugar',
        'ar, este produto químico vai evaporar em uma nuvem congelante, fazendo com que qualquer criatura em contato com ela fique congelada no lugar,',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'PotionOfHealing.name': ['shattered', 'items.potions.potionofhealing.name'],
  'PotionOfHealing.desc': {
    from: ['remixed', 'PotionOfHealing_Info'],
    edits: [
      [
        'irá imediatamente te dar plena saúde e cura de venenos.',
        'vai restaurar imediatamente toda a sua vida e curar envenenamento.',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'PotionOfHealing.apply': ['remixed', 'PotionOfHealing_Apply'],
  'PotionOfInvisibility.name': ['shattered', 'items.potions.potionofinvisibility.name'],
  'PotionOfInvisibility.desc': {
    from: ['remixed', 'PotionOfInvisibility_Info'],
    edits: [
      [
        'irá torná-lo temporariamente invisível. Enquanto invisível, os inimigos não serão capazes de vê-lo.',
        'vai deixar você temporariamente invisível. Enquanto você estiver invisível, os inimigos não poderão ver você.',
      ],
    ],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'PotionOfInvisibility.apply': ['shattered', 'items.potions.potionofinvisibility.invisible'],
  'PotionOfLevitation.name': ['shattered', 'items.potions.potionoflevitation.name'],
  'PotionOfLevitation.desc': {
    from: ['remixed', 'PotionOfLevitation_Info'],
    edits: [['pode ser ignorados.', 'podem ser evitados.']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'PotionOfLevitation.apply': ['shattered', 'items.potions.potionoflevitation.float'],
  'PotionOfLiquidFlame.name': ['shattered', 'items.potions.potionofliquidflame.name'],
  'PotionOfLiquidFlame.desc': ['shattered', 'items.potions.potionofliquidflame.desc'],
  'PotionOfMight.name': ['remixed', 'PotionOfMight_Name'],
  'PotionOfMight.apply': ['remixed', 'PotionOfMight_Apply'],
  'PotionOfMight.desc': {
    from: ['remixed', 'PotionOfMight_Info'],
    edits: [['flui naturalmente através de', 'vai percorrer']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'PotionOfMight.status': {
    from: ['remixed', 'PotionOfMight_StaApply'],
    edits: [
      ['str', 'força'],
      ['ht', 'vida'],
    ],
    reason: '仓库译文没译 str、ht',
  },
  'PotionOfMindVision.name': ['shattered', 'items.potions.potionofmindvision.name'],
  'PotionOfMindVision.desc': ['shattered', 'items.potions.potionofmindvision.desc'],
  'PotionOfMindVision.others': ['shattered', 'items.potions.potionofmindvision.see_mobs'],
  'PotionOfMindVision.alone': {
    from: ['shattered', 'items.potions.potionofmindvision.see_none'],
    edits: [
      ['tem certeza de que está sozinho neste nível', 'sabe que não há mais ninguém neste andar'],
    ],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'PotionOfParalyticGas.name': ['shattered', 'items.potions.potionofparalyticgas.name'],
  'PotionOfParalyticGas.desc': ['shattered', 'items.potions.potionofparalyticgas.desc'],
  'PotionOfPurity.name': ['remixed', 'PotionOfPurity_Name'],
  'PotionOfPurity.desc': ['remixed', 'PotionOfPurity_Info'],
  'PotionOfPurity.freshness': ['shattered', 'items.potions.potionofpurity.freshness'],
  'PotionOfPurity.noSmell': ['remixed', 'PotionOfPurity_NoSmell'],
  'PotionOfStrength.name': ['shattered', 'items.potions.potionofstrength.name'],
  'PotionOfStrength.desc': ['shattered', 'items.potions.potionofstrength.desc'],
  'PotionOfStrength.apply': ['remixed', 'PotionOfMight_Apply'],
  'PotionOfStrength.status': {
    from: ['remixed', 'PotionOfStrength_StaApply'],
    edits: [['str', 'força']],
    reason: '仓库译文没译 str',
  },
  'PotionOfToxicGas.name': ['shattered', 'items.potions.potionoftoxicgas.name'],
  'PotionOfToxicGas.desc': {
    from: ['shattered', 'items.potions.potionoftoxicgas.desc'],
    edits: [
      [
        'Removendo a rolha ou quebrando este vidro pressurizado irá fazer com que seu conteúdo exploda numa nuvem mortal de gás tóxico esverdeado. Você pode optar por arremessar esta poção em inimigos distantes em vez de abri-la manualmente.',
        'Abrir ou quebrar este frasco pressurizado fará seu conteúdo explodir em uma nuvem mortal de gás tóxico esverdeado. Você pode preferir arremessar esta poção em inimigos distantes em vez de abri-la com as mãos.',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
} satisfies TranslationSources<typeof en>;
