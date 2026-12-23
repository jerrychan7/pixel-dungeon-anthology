// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'describeCell.crystalChest': ['remixed', 'WndInfoItem_CrystalChest'],
  'describeCell.inside': {
    from: ['remixed', 'WndInfoItem_Inside'],
    edits: [
      [
        'isi kandungan %s, tetapi perlukan kunci emas untuk membukanya.',
        '{item} di dalamnya, tetapi untuk membuka peti ini anda perlukan kunci emas.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'describeCell.unknown': ['remixed', 'Toolbar_Info1'],
  'describeCell.nothing': ['remixed', 'WndInfoCell_Nothing'],
  'describeCell.sale': { own: '自译，未经母语者审校' },
  'describeCell.chest': ['remixed', 'WndInfoItem_Chest'],
  'describeCell.lockedChest': ['remixed', 'WndInfoItem_LockedChest'],
  'describeCell.tomb': ['remixed', 'WndInfoItem_Tomb'],
  'describeCell.skeleton': { own: '自译，未经母语者审校' },
  'describeCell.wontKnow': {
    from: ['remixed', 'WndInfoItem_WontKnow'],
    edits: [['tahu apa-apa di dalamnya sehinggalah anda', 'akan tahu isinya sehingga']],
    reason: '对照英文订正并统一术语',
  },
  'describeCell.owner': {
    from: ['remixed', 'WndInfoItem_Owner'],
    edits: [
      [
        'mengandungi sesuatu yang berguna, tetapi pemiliknya pasti marah jika dicerobohi.',
        'mungkin mengandungi sesuatu yang berguna, tetapi pemiliknya pasti membantah jika diperiksa.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'describeCell.remains': {
    from: ['remixed', 'WndInfoItem_Remains'],
    edits: [
      [
        'Ini sahaja yang masih tinggal dari salah seorang penggembara sebelum ini. Mungkin berbaloi jika memeriksa kalau ada barang yang bernilai.',
        'Inilah sahaja yang tinggal daripada salah seorang pendahulu anda. Mungkin berbaloi diperiksa kalau-kalau ada barang berharga.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'describeCell.needKey': {
    from: ['remixed', 'WndInfoItem_NeedKey'],
    edits: [['Tetapi', 'Anda tidak akan tahu isinya sehingga membukanya! Tetapi']],
    reason: '对照英文订正并统一术语',
  },
  'describeCell.mobStatus': { own: '自译，未经母语者审校' },
  'heroSheet.title': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
