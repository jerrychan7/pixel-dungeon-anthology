// 每条Italiano出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Keyring.name': ['remixed', 'Keyring_Name'],
  'Keyring.info': ['remixed', 'Keyring_Info'],
  'ScrollHolder.name': {
    from: ['shattered', 'items.bags.scrollholder.name'],
    edits: [['per pergamene', 'portapergamene']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'ScrollHolder.info': ['remixed', 'ScrollHolder_Info'],
  'SeedPouch.name': {
    from: ['remixed', 'SeedPouch_Name'],
    edits: [['sacca', 'sacchetto']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'SeedPouch.info': ['remixed', 'SeedPouch_Info'],
  'WandHolster.name': ['remixed', 'WandHolster_Name'],
  'WandHolster.info': { own: '原译文不能直接用；自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
