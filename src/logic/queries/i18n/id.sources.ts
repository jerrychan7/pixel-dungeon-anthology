// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'describeCell.crystalChest': {
    from: ['shattered', 'items.heap.crystal_chest'],
    edits: [['peti', 'Peti']],
    reason: '大小写、标点照英文',
  },
  'describeCell.inside': {
    from: ['remixed', 'WndInfoItem_Inside'],
    edits: [
      [
        'Anda dapat melihat %s di dalamnya, tapi untuk membukanya Anda butuh',
        'Kamu bisa melihat {item} di dalamnya, tetapi untuk membuka peti ini kamu perlu',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'describeCell.unknown': {
    from: ['shattered', 'scenes.gamescene.dont_know'],
    edits: [['Kau', 'Kamu']],
    reason: '称呼统一成 kamu',
  },
  'describeCell.nothing': {
    from: ['remixed', 'WndInfoCell_Nothing'],
    edits: [['Tak', 'Tidak']],
    reason: '短句改顺',
  },
  'describeCell.sale': {
    from: ['remixed', 'WndTradeItem_Sale'],
    edits: [['%1$s - %2$de', '{item} - {price}g']],
    reason: '来源的 de 不是货币写法，跟按钮一样用 g',
  },
  'describeCell.chest': ['shattered', 'items.heap.chest'],
  'describeCell.lockedChest': ['shattered', 'items.heap.locked_chest'],
  'describeCell.tomb': ['shattered', 'items.heap.tomb'],
  'describeCell.skeleton': ['shattered', 'items.heap.skeleton'],
  'describeCell.wontKnow': {
    from: ['shattered', 'items.heap.chest_desc'],
    edits: [
      [
        'Kau tidak akan tahu isinya sampai kau membukanya sendiri!',
        'Kamu tidak akan tahu isinya sampai membukanya!',
      ],
    ],
    reason: '称呼统一成 kamu',
  },
  'describeCell.owner': {
    from: ['remixed', 'WndInfoItem_Owner'],
    edits: [
      [
        'Kuburan kuno ini mungkin menyimpan sesuatu yang berguna, tapi penunggunya adalah sesuatu yang harus',
        'Makam kuno ini mungkin berisi sesuatu yang berguna, tetapi pemiliknya pasti akan keberatan jika',
      ],
    ],
    reason: '短句改顺',
  },
  'describeCell.remains': {
    from: ['remixed', 'WndInfoItem_Remains'],
    edits: [
      [
        'Inilah yang tersisa dari salah satu pendahulu Anda. Mungkin layak diperiksa untuk barang berharga.',
        'Hanya ini yang tersisa dari salah satu pendahulumu. Mungkin ada barang berharga yang layak diperiksa.',
      ],
    ],
    reason: '来源句子不通顺、重复或漏了意思，用自己的译文',
  },
  'describeCell.needKey': {
    from: ['shattered', 'items.heap.locked_chest_desc'],
    edits: [
      [
        'Kau tidak akan tahu apa yang ada di dalam sampai kau membukanya! Tapi untuk membukanya kau membutuhkan',
        'Kamu tidak akan tahu isinya sampai membukanya! Tetapi untuk membukanya kamu perlu',
      ],
    ],
    reason: '称呼统一成 kamu',
  },
  'describeCell.mobStatus': { own: '自译，未经母语者审校' },
  'heroSheet.title': ['shattered', 'windows.wndgameinprogress.title'],
} satisfies TranslationSources<typeof en>;
