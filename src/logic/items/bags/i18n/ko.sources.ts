// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Keyring.name': ['remixed', 'Keyring_Name'],
  'Keyring.info': ['remixed', 'Keyring_Info'],
  'ScrollHolder.name': ['shattered', 'items.bags.scrollholder.name'],
  'ScrollHolder.info': {
    from: ['remixed', 'ScrollHolder_Info'],
    edits: [
      ['두루마리를 보관할', '주문서를 보관할'],
      ['두루마리를 보호', '주문서를 보호'],
    ],
    reason: '按术语表统一用词',
  },
  'SeedPouch.name': ['remixed', 'SeedPouch_Name'],
  'SeedPouch.info': ['remixed', 'SeedPouch_Info'],
  'WandHolster.name': ['remixed', 'WandHolster_Name'],
  'WandHolster.info': ['remixed', 'WandHolster_Info'],
} satisfies TranslationSources<typeof en>;
