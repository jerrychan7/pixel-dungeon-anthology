// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Potion.harmfulTitle': ['shattered', 'items.potions.potion.harmful'],
  'Potion.beneficialTitle': ['shattered', 'items.potions.potion.beneficial'],
  'Potion.yes': {
    from: ['shattered', 'items.potions.potion.yes'],
    edits: [['все правильно', 'я знаю, что делаю']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Potion.no': {
    from: ['shattered', 'items.potions.potion.no'],
    edits: [['я передумал', 'не стоит']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Potion.sureDrink': {
    from: ['shattered', 'items.potions.potion.sure_drink'],
    edits: [
      ['Вы уверены, что хотите', 'Точно хочешь'],
      [
        'Возможно, стоит кинуть им в кого-нибудь другого.',
        'Обычно такие зелья лучше бросать во врагов.',
      ],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Potion.sureThrow': {
    from: ['shattered', 'items.potions.potion.sure_throw'],
    edits: [
      ['Вы уверены, что хотите', 'Точно хочешь'],
      ['Возможно,', 'Обычно'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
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
    edits: [['ваш', 'твой']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PotionOfFrost.name': ['shattered', 'items.potions.potionoffrost.name'],
  'PotionOfFrost.desc': {
    from: ['remixed', 'PotionOfFrost_Info'],
    edits: [['пошевелится.', 'пошевелиться.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PotionOfHealing.name': ['shattered', 'items.potions.potionofhealing.name'],
  'PotionOfHealing.desc': ['remixed', 'PotionOfHealing_Info'],
  'PotionOfHealing.apply': ['remixed', 'PotionOfHealing_Apply'],
  'PotionOfInvisibility.name': ['shattered', 'items.potions.potionofinvisibility.name'],
  'PotionOfInvisibility.desc': { own: '原译文不能直接用；自译，未经母语者审校' },
  'PotionOfInvisibility.apply': {
    from: ['shattered', 'items.potions.potionofinvisibility.invisible'],
    edits: [
      ['Вы видите,', 'Ты видишь,'],
      ['ваши', 'твои'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PotionOfLevitation.name': ['shattered', 'items.potions.potionoflevitation.name'],
  'PotionOfLevitation.desc': ['remixed', 'PotionOfLevitation_Info'],
  'PotionOfLevitation.apply': {
    from: ['shattered', 'items.potions.potionoflevitation.float'],
    edits: [['Вы взмываете', 'Ты взмываешь']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PotionOfLiquidFlame.name': ['shattered', 'items.potions.potionofliquidflame.name'],
  'PotionOfLiquidFlame.desc': ['shattered', 'items.potions.potionofliquidflame.desc'],
  'PotionOfMight.name': ['remixed', 'PotionOfMight_Name'],
  'PotionOfMight.apply': ['remixed', 'PotionOfMight_Apply'],
  'PotionOfMight.desc': ['remixed', 'PotionOfMight_Info'],
  'PotionOfMight.status': {
    from: ['remixed', 'PotionOfMight_StaApply'],
    edits: [['здоровье', 'здоровья']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PotionOfMindVision.name': ['shattered', 'items.potions.potionofmindvision.name'],
  'PotionOfMindVision.desc': {
    from: ['shattered', 'items.potions.potionofmindvision.desc'],
    edits: [
      ['ваш', 'твой'],
      ['вам', 'тебе'],
      ['вы можете', 'ты можешь'],
      ['частоты других существ', 'частоты далёких существ'],
    ],
    reason: '原版这段说明不分段；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PotionOfMindVision.others': {
    from: ['shattered', 'items.potions.potionofmindvision.see_mobs'],
    edits: [
      ['Вы', 'Ты'],
      ['можете чувствовать', 'чувствуешь'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PotionOfMindVision.alone': {
    from: ['shattered', 'items.potions.potionofmindvision.see_none'],
    edits: [
      ['Вы', 'Ты'],
      ['понимаете,', 'понимаешь,'],
      ['подземелья ', 'подземелья сейчас '],
      ['вас.', 'тебя.'],
      ['этом уровне', 'этом этаже'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PotionOfParalyticGas.name': ['shattered', 'items.potions.potionofparalyticgas.name'],
  'PotionOfParalyticGas.desc': {
    from: ['shattered', 'items.potions.potionofparalyticgas.desc'],
    reason: '原版这段说明不分段',
  },
  'PotionOfPurity.name': ['remixed', 'PotionOfPurity_Name'],
  'PotionOfPurity.desc': ['remixed', 'PotionOfPurity_Info'],
  'PotionOfPurity.freshness': {
    from: ['shattered', 'items.potions.potionofpurity.freshness'],
    edits: [['Вы чувствуете, что на вас', 'На тебя']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PotionOfPurity.noSmell': {
    from: ['remixed', 'PotionOfPurity_NoSmell'],
    edits: [['потерял обоняние!', 'перестаёшь чувствовать запахи!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PotionOfStrength.name': ['shattered', 'items.potions.potionofstrength.name'],
  'PotionOfStrength.desc': {
    from: ['shattered', 'items.potions.potionofstrength.desc'],
    edits: [
      ['вашего', 'твоего'],
      ['вашу', 'твою'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PotionOfStrength.apply': ['remixed', 'PotionOfMight_Apply'],
  'PotionOfStrength.status': ['remixed', 'PotionOfStrength_StaApply'],
  'PotionOfToxicGas.name': ['shattered', 'items.potions.potionoftoxicgas.name'],
  'PotionOfToxicGas.desc': {
    from: ['shattered', 'items.potions.potionoftoxicgas.desc'],
    edits: [['самому.', 'в руках.']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
} satisfies TranslationSources<typeof en>;
