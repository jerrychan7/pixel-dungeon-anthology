// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Keyring.name': ['remixed', 'Keyring_Name'],
  'Keyring.info': {
    from: ['remixed', 'Keyring_Info'],
    edits: [['鑰匙圈', '鑰匙環']],
    reason: '按术语表统一称呼和写法',
  },
  'ScrollHolder.name': ['shattered', 'items.bags.scrollholder.name'],
  'ScrollHolder.info': ['remixed', 'ScrollHolder_Info'],
  'SeedPouch.name': ['remixed', 'SeedPouch_Name'],
  'SeedPouch.info': ['remixed', 'SeedPouch_Info'],
  'WandHolster.name': ['remixed', 'WandHolster_Name'],
  'WandHolster.info': ['remixed', 'WandHolster_Info'],
} satisfies TranslationSources<typeof en>;
