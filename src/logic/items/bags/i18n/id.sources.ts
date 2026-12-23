// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Keyring.name': ['remixed', 'Keyring_Name'],
  'Keyring.info': {
    from: ['remixed', 'Keyring_Info'],
    edits: [
      [
        'adalah gantungan kunci tembaga, yang memungkinkan Anda menyimpan semua kunci Anda secara terpisah dari barang-barang Anda yang',
        'gantungan kunci tembaga, untuk menyimpan semua kuncimu terpisah dari barang-barang',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'ScrollHolder.name': {
    from: ['shattered', 'items.bags.scrollholder.name'],
    edits: [['tempat', 'tabung']],
    reason: '道具名按 holder、suit 改顺',
  },
  'ScrollHolder.info': {
    from: ['remixed', 'ScrollHolder_Info'],
    edits: [
      [
        'Anda dapat menempatkan sejumlah gulungan ke dalam wadah tubular ini. Ini menghemat ruang di ransel Anda',
        'Kamu bisa memasukkan gulungan sebanyak apa pun ke wadah tabung ini. Wadah ini menghemat ruang tas punggung',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'SeedPouch.name': ['remixed', 'SeedPouch_Name'],
  'SeedPouch.info': {
    from: ['remixed', 'SeedPouch_Info'],
    edits: [
      [
        'memungkinkan Anda menyimpan sejumlah biji di dalamnya. Sangat mudah.',
        'bisa menyimpan benih sebanyak apa pun. Sangat praktis.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'WandHolster.name': ['remixed', 'WandHolster_Name'],
  'WandHolster.info': {
    from: ['remixed', 'WandHolster_Info'],
    edits: [
      [
        'Pemegang ramping ini terbuat dari kulit beberapa hewan eksotis. Ini memungkinkan untuk membawa hingga %d tongkat secara kompak.',
        'Sarung ramping ini terbuat dari kulit hewan eksotis. Bisa membawa hingga {size} tongkat dengan ringkas.',
      ],
    ],
    reason: '道具名按 holder、suit 改顺',
  },
} satisfies TranslationSources<typeof en>;
