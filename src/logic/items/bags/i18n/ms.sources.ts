// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Keyring.name': ['remixed', 'Keyring_Name'],
  'Keyring.info': {
    from: ['remixed', 'Keyring_Info'],
    edits: [
      [
        'Gelang kunci tembaga ini, membolehkan anda himpunkan semua kunci sekaligus dari bercampur dengan item',
        'Ini gelang kunci tembaga, untuk menyimpan semua kunci anda secara berasingan daripada barang-barang',
      ],
    ],
    reason: '来源句子不通顺',
  },
  'ScrollHolder.name': ['remixed', 'ScrollHolder_Name'],
  'ScrollHolder.info': {
    from: ['remixed', 'ScrollHolder_Info'],
    edits: [
      [
        'simpan sejumlah skrol ke dalam bekas tiub ini. Ia dapat menjimatkan beg galas anda dan lindunginya dari bencana',
        'memuatkan sebarang bilangan skrol ke dalam bekas tiub ini. Ia menjimatkan ruang beg galas anda dan melindungi skrol daripada',
      ],
    ],
    reason: '来源句子不通顺',
  },
  'SeedPouch.name': ['remixed', 'SeedPouch_Name'],
  'SeedPouch.info': {
    from: ['remixed', 'SeedPouch_Info'],
    edits: [
      [
        'membolehkan anda simpan sejumlah benih di dalamnya. Sangat menyenangkan.',
        'boleh menyimpan sebarang bilangan benih. Sangat memudahkan.',
      ],
    ],
    reason: '来源漏了意思或句子不通',
  },
  'WandHolster.name': ['remixed', 'WandHolster_Name'],
  'WandHolster.info': {
    from: ['remixed', 'WandHolster_Info'],
    edits: [
      [
        'tongkat sakti nipis ini diperbuat daripada kulit haiwan eksotik. Ia dapat membawa sehingga %d batang tongkat sakti.',
        'nipis ini diperbuat daripada kulit sejenis haiwan eksotik. Ia boleh membawa sehingga {size} tongkat sakti dengan padat.',
      ],
    ],
    reason: '来源句子漏意思，按英文补齐',
  },
} satisfies TranslationSources<typeof en>;
