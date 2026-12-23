// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Potion.harmfulTitle': {
    from: ['shattered', 'items.potions.potion.harmful'],
    edits: [['劑!', '劑！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Potion.beneficialTitle': ['shattered', 'items.potions.potion.beneficial'],
  'Potion.yes': ['shattered', 'items.potions.potion.yes'],
  'Potion.no': {
    from: ['shattered', 'items.potions.potion.no'],
    edits: [['變', '']],
    reason: '通用句全項目統一說法',
  },
  'Potion.sureDrink': {
    from: ['shattered', 'items.potions.potion.sure_drink'],
    edits: [
      ['飲用它', '飲用這瓶藥劑'],
      ['? ', '？'],
    ],
    reason: '按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
  },
  'Potion.sureThrow': {
    from: ['shattered', 'items.potions.potion.sure_throw'],
    edits: [['? ', '？']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Potion.shatter': ['remixed', 'Potion_Shatter'],
  'Potion.unknownName': {
    from: ['remixed', 'Potion_Name'],
    edits: [['%s藥水', '{color}藥劑']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Potion.unknownInfo': {
    from: ['remixed', 'Potion_Info'],
    edits: [
      [
        '這個瓶子裏裝著不斷旋轉的%s液體。誰知道飲用或投擲它時會怎麼樣呢？',
        '這個瓶子裡裝著不斷旋轉的{color}液體。誰知道飲用或投擲它時會怎麼樣呢？',
      ],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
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
  'PotionOfFrost.desc': ['remixed', 'PotionOfFrost_Info'],
  'PotionOfHealing.name': ['shattered', 'items.potions.potionofhealing.name'],
  'PotionOfHealing.desc': ['remixed', 'PotionOfHealing_Info'],
  'PotionOfHealing.apply': {
    from: ['remixed', 'PotionOfHealing_Apply'],
    edits: [['全愈', '全癒']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'PotionOfInvisibility.name': ['shattered', 'items.potions.potionofinvisibility.name'],
  'PotionOfInvisibility.desc': {
    from: ['remixed', 'PotionOfInvisibility_Info'],
    edits: [['藥水', '藥劑']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'PotionOfInvisibility.apply': {
    from: ['shattered', 'items.potions.potionofinvisibility.invisible'],
    edits: [
      ['到你的', '到自己的'],
      ['了!', '了！'],
    ],
    reason: '通用句全項目統一說法；对着英文复读后改正，统一用字、标点和术语',
  },
  'PotionOfLevitation.name': ['shattered', 'items.potions.potionoflevitation.name'],
  'PotionOfLevitation.desc': {
    from: ['remixed', 'PotionOfLevitation_Info'],
    edits: [['藥水', '藥劑']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'PotionOfLevitation.apply': {
    from: ['shattered', 'items.potions.potionoflevitation.float'],
    edits: [['中!', '中！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'PotionOfLiquidFlame.name': ['shattered', 'items.potions.potionofliquidflame.name'],
  'PotionOfLiquidFlame.desc': ['shattered', 'items.potions.potionofliquidflame.desc'],
  'PotionOfMight.name': {
    from: ['remixed', 'PotionOfMight_Name'],
    edits: [['藥水', '藥劑']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'PotionOfMight.apply': ['remixed', 'PotionOfMight_Apply'],
  'PotionOfMight.desc': {
    from: ['remixed', 'PotionOfMight_Info'],
    edits: [
      ['沖刷', '流遍'],
      ['根骨', '肌肉'],
      ['久性', '久'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'PotionOfMight.status': ['remixed', 'PotionOfMight_StaApply'],
  'PotionOfMindVision.name': ['shattered', 'items.potions.potionofmindvision.name'],
  'PotionOfMindVision.desc': ['shattered', 'items.potions.potionofmindvision.desc'],
  'PotionOfMindVision.others': {
    from: ['shattered', 'items.potions.potionofmindvision.see_mobs'],
    edits: [['在!', '在！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'PotionOfMindVision.alone': ['shattered', 'items.potions.potionofmindvision.see_none'],
  'PotionOfParalyticGas.name': {
    from: ['shattered', 'items.potions.potionofparalyticgas.name'],
    edits: [['麻痹', '麻痺']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'PotionOfParalyticGas.desc': {
    from: ['shattered', 'items.potions.potionofparalyticgas.desc'],
    edits: [['麻痹', '麻痺']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'PotionOfPurity.name': {
    from: ['remixed', 'PotionOfPurity_Name'],
    edits: [
      ['凈化', '淨化'],
      ['藥水', '藥劑'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'PotionOfPurity.desc': {
    from: ['remixed', 'PotionOfPurity_Info'],
    edits: [['藥水', '藥劑']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'PotionOfPurity.freshness': ['shattered', 'items.potions.potionofpurity.freshness'],
  'PotionOfPurity.noSmell': ['remixed', 'PotionOfPurity_NoSmell'],
  'PotionOfStrength.name': ['shattered', 'items.potions.potionofstrength.name'],
  'PotionOfStrength.desc': {
    from: ['shattered', 'items.potions.potionofstrength.desc'],
    edits: [
      ['洗刷', '流遍'],
      ['久性', '久'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'PotionOfStrength.apply': ['remixed', 'PotionOfMight_Apply'],
  'PotionOfStrength.status': ['remixed', 'PotionOfStrength_StaApply'],
  'PotionOfToxicGas.name': ['shattered', 'items.potions.potionoftoxicgas.name'],
  'PotionOfToxicGas.desc': ['shattered', 'items.potions.potionoftoxicgas.desc'],
} satisfies TranslationSources<typeof en>;
