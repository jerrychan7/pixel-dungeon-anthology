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
    reason: '来源句子不通顺或漏意思',
  },
  'describeCell.unknown': ['remixed', 'Toolbar_Info1'],
  'describeCell.nothing': ['remixed', 'WndInfoCell_Nothing'],
  'describeCell.sale': ['remixed', 'WndTradeItem_Sale'],
  'describeCell.chest': ['remixed', 'WndInfoItem_Chest'],
  'describeCell.lockedChest': ['remixed', 'WndInfoItem_LockedChest'],
  'describeCell.tomb': ['remixed', 'WndInfoItem_Tomb'],
  'describeCell.skeleton': ['remixed', 'WndInfoItem_Skeleton'],
  'describeCell.wontKnow': {
    from: ['remixed', 'WndInfoItem_WontKnow'],
    edits: [['tahu apa-apa di dalamnya sehinggalah anda', 'akan tahu isinya sehingga']],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'describeCell.owner': {
    from: ['remixed', 'WndInfoItem_Owner'],
    edits: [
      [
        'mengandungi sesuatu yang berguna, tetapi pemiliknya pasti marah jika dicerobohi.',
        'mungkin mengandungi sesuatu yang berguna, tetapi pemiliknya pasti membantah jika diperiksa.',
      ],
    ],
    reason: '来源漏了“可能”',
  },
  'describeCell.remains': {
    from: ['remixed', 'WndInfoItem_Remains'],
    edits: [
      [
        'Ini sahaja yang masih tinggal dari salah seorang penggembara sebelum ini. Mungkin berbaloi jika memeriksa kalau ada barang yang bernilai.',
        'Inilah sahaja yang tinggal daripada salah seorang pendahulu anda. Mungkin berbaloi diperiksa kalau-kalau ada barang berharga.',
      ],
    ],
    reason: 'pengembara 拼成了 penggembara',
  },
  'describeCell.needKey': {
    from: ['remixed', 'WndInfoItem_NeedKey'],
    edits: [['Tetapi', 'Anda tidak akan tahu isinya sehingga membukanya! Tetapi']],
    reason: '来源只译了后半句',
  },
  'describeCell.mobStatus': { own: '自译，未经母语者审校' },
  'heroSheet.title': {
    from: ['remixed', 'WndHero_StaTitle'],
    edits: [['Aras %1$d %2$s', 'Tahap {level} {className}']],
    reason: '这里是角色等级用 tahap，语序也照英文',
  },
} satisfies TranslationSources<typeof en>;
