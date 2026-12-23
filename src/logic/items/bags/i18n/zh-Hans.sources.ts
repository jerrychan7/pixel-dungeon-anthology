// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Keyring.name': ['espd', 'items.bags.keyring.name'],
  'Keyring.info': ['remixed', 'Keyring_Info'],
  'ScrollHolder.name': ['shattered', 'items.bags.scrollholder.name'],
  'ScrollHolder.info': ['remixed', 'ScrollHolder_Info'],
  'SeedPouch.name': ['espd', 'items.bags.seedpouch.name'],
  'SeedPouch.info': ['espd', 'items.bags.seedpouch.desc'],
  'WandHolster.name': ['espd', 'items.bags.wandholster.name'],
  'WandHolster.info': {
    from: ['remixed', 'WandHolster_Info'],
    edits: [['支法杖', '支法杖。']],
    reason: '原译句末缺句号',
  },
} satisfies TranslationSources<typeof en>;
