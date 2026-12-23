// 每条Türkçe出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'describeCell.crystalChest': ['shattered', 'items.heap.crystal_chest'],
  'describeCell.inside': {
    from: ['remixed', 'WndInfoItem_Inside'],
    edits: [
      [
        '%s. içerisini görebilirsin ama açmak için altın anahtar lazım',
        'İçinde {item} görünüyor, ama sandığı açmak için altın anahtar gerek',
      ],
    ],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'describeCell.unknown': {
    from: ['shattered', 'scenes.gamescene.dont_know'],
    edits: [['r', 'ra']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'describeCell.nothing': ['remixed', 'WndInfoCell_Nothing'],
  'describeCell.sale': {
    from: ['remixed', 'WndTradeItem_Sale'],
    edits: [['%1$s - %2$dg', '{item} - {price} altın']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'describeCell.chest': ['shattered', 'items.heap.chest'],
  'describeCell.lockedChest': ['shattered', 'items.heap.locked_chest'],
  'describeCell.tomb': ['shattered', 'items.heap.tomb'],
  'describeCell.skeleton': ['shattered', 'items.heap.skeleton'],
  'describeCell.wontKnow': ['shattered', 'items.heap.chest_desc'],
  'describeCell.owner': {
    from: ['shattered', 'items.heap.tomb_desc'],
    edits: [
      [
        'antik mezar kullanışlı bir şey içerebilir, ancak sahibi kesinlikle birinin bakmasına itiraz edecekti',
        'eski mezarda işe yarar bir şey olabilir, ama sahibi bakılmasına kesinlikle karşı çıkacaktı',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'describeCell.remains': {
    from: ['shattered', 'items.heap.remains_desc'],
    edits: [
      [
        'nden önceki birinden geriye kalanların hepsi bu. Belki içinde yararlı bir şey var mı diye bakmaya değe',
        'leflerinden birinden geriye bu kalmış. Değerli bir şey var mı diye bakmaya değer olabili',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'describeCell.needKey': {
    from: ['shattered', 'items.heap.locked_chest_desc'],
    edits: [
      [
        'madan içinde ne olduğunu bilemezsin! Ama onu açmak için bir altın anahtara ihtiyacın var',
        'ana kadar içinde ne olduğunu bilemezsin! Açmak için de altın anahtar gerek',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'describeCell.mobStatus': { own: '自译，未经母语者审校' },
  'heroSheet.title': {
    from: ['shattered', 'windows.wndgameinprogress.title'],
    edits: [['Seviye %1$d %2$s', '{level}. seviye {className}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
