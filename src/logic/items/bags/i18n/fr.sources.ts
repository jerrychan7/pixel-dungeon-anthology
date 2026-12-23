// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Keyring.name': ['remixed', 'Keyring_Name'],
  'Keyring.info': ['remixed', 'Keyring_Info'],
  'ScrollHolder.name': ['shattered', 'items.bags.scrollholder.name'],
  'ScrollHolder.info': ['remixed', 'ScrollHolder_Info'],
  'SeedPouch.name': ['remixed', 'SeedPouch_Name'],
  'SeedPouch.info': ['remixed', 'SeedPouch_Info'],
  'WandHolster.name': {
    from: ['remixed', 'WandHolster_Name'],
    edits: [['sceptr', 'baguett']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'WandHolster.info': {
    from: ['remixed', 'WandHolster_Info'],
    edits: [['%d sceptr', '{size} baguett']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
} satisfies TranslationSources<typeof en>;
