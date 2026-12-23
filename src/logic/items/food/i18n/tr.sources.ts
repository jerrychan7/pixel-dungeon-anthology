// 每条Türkçe出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'ChargrilledMeat.name': {
    from: ['shattered', 'items.food.chargrilledmeat.name'],
    edits: [['ızartılmı', 'özlenmi']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ChargrilledMeat.info': {
    from: ['shattered', 'items.food.chargrilledmeat.desc'],
    edits: [['Normal pişmiş bir et gibi görün', 'Fena bir biftek gibi görünm']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Food.eaten': ['shattered', 'items.food.food.eat_msg'],
  'Food.name': {
    from: ['shattered', 'items.food.food.name'],
    edits: [['emek paketi', 'iyecek tayını']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Food.info': {
    from: ['shattered', 'items.food.food.desc'],
    edits: [
      [
        'Burada şık bir şey yok: kurumuş et, biraz bisküvi - bunun gibi',
        'Özel bir şey yok: kurutulmuş et, birkaç bisküvi, bu tür',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'FrozenCarpaccio.name': {
    from: ['shattered', 'items.food.frozencarpaccio.name'],
    edits: [['et', 'carpaccio']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'FrozenCarpaccio.invisible': ['shattered', 'items.food.frozencarpaccio.invis'],
  'FrozenCarpaccio.harden': { own: '自译，未经母语者审校' },
  'FrozenCarpaccio.refresh': {
    from: ['shattered', 'items.food.frozencarpaccio.refresh'],
    edits: [['Tazeleyici', 'Ferahlatıcı']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'FrozenCarpaccio.better': ['shattered', 'items.food.frozencarpaccio.better'],
  'FrozenCarpaccio.info': { own: '自译，未经母语者审校' },
  'MysteryMeat.name': ['shattered', 'items.food.mysterymeat.name'],
  'MysteryMeat.eaten': ['shattered', 'items.food.mysterymeat.eat_msg'],
  'MysteryMeat.hot': ['shattered', 'items.food.mysterymeat.hot'],
  'MysteryMeat.legs': ['shattered', 'items.food.mysterymeat.legs'],
  'MysteryMeat.notWell': ['shattered', 'items.food.mysterymeat.not_well'],
  'MysteryMeat.stuffed': {
    from: ['shattered', 'items.food.mysterymeat.stuffed'],
    edits: [['ndı', ' basa doydu']],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'MysteryMeat.info': {
    from: ['shattered', 'items.food.mysterymeat.desc'],
    edits: [['Kendi riskine ye', 'Yersen sorumluluk senin']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'OverpricedRation.name': {
    from: ['remixed', 'OverpricedRation_Name'],
    edits: [['kazık fiyatlı porsiyon', 'fahiş fiyatlı yiyecek tayını']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'OverpricedRation.eaten': ['shattered', 'items.food.pasty$fishleftover.eat_msg'],
  'OverpricedRation.info': {
    from: ['shattered', 'items.food.smallration.desc'],
    edits: [
      [
        'am olarak standart bir yemek paketi gibi görünüyor',
        'ıpkı sıradan bir yiyecek tayını gibi görünüyor,',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Pasty.name': ['shattered', 'items.food.pasty.name'],
  'Pasty.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
