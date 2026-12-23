// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'describeCell.crystalChest': {
    from: ['shattered', 'items.heap.crystal_chest'],
    edits: [['peti', 'Peti']],
    reason: '对照英文订正并统一术语',
  },
  'describeCell.inside': {
    from: ['remixed', 'WndInfoItem_Inside'],
    edits: [
      [
        'Anda dapat melihat %s di dalamnya, tapi untuk membukanya Anda butuh',
        'Kamu bisa melihat {item} di dalamnya, tetapi untuk membuka peti ini kamu perlu',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'describeCell.unknown': {
    from: ['shattered', 'scenes.gamescene.dont_know'],
    edits: [['Kau', 'Kamu']],
    reason: '对照英文订正并统一术语',
  },
  'describeCell.nothing': {
    from: ['remixed', 'WndInfoCell_Nothing'],
    edits: [['Tak', 'Tidak']],
    reason: '对照英文订正并统一术语',
  },
  'describeCell.sale': { own: '自译，未经母语者审校' },
  'describeCell.chest': ['shattered', 'items.heap.chest'],
  'describeCell.lockedChest': ['shattered', 'items.heap.locked_chest'],
  'describeCell.tomb': { own: '自译，未经母语者审校' },
  'describeCell.skeleton': { own: '自译，未经母语者审校' },
  'describeCell.wontKnow': {
    from: ['shattered', 'items.heap.chest_desc'],
    edits: [
      [
        'Kau tidak akan tahu isinya sampai kau membukanya sendiri!',
        'Kamu tidak akan tahu isinya sampai membukanya!',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'describeCell.owner': {
    from: ['shattered', 'items.heap.tomb_desc'],
    edits: [
      [
        'Kuburan kuno ini mungkin memiliki sesuatu yang berguna, tapi si penghuni kuburan ini pasti akan mengetahuinya.',
        'Makam kuno ini mungkin berisi sesuatu yang berguna, tetapi pemiliknya pasti akan keberatan jika diperiksa.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'describeCell.remains': { own: '自译，未经母语者审校' },
  'describeCell.needKey': {
    from: ['shattered', 'items.heap.locked_chest_desc'],
    edits: [
      [
        'Kau tidak akan tahu apa yang ada di dalam sampai kau membukanya! Tapi untuk membukanya kau membutuhkan',
        'Kamu tidak akan tahu isinya sampai membukanya! Tetapi untuk membukanya kamu perlu',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'describeCell.mobStatus': { own: '自译，未经母语者审校' },
  'heroSheet.title': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
