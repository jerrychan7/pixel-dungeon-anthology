// 每条Беларуская出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Keyring.name': { own: '自译，未经母语者审校' },
  'Keyring.info': { own: '自译，未经母语者审校' },
  'ScrollHolder.name': ['shattered', 'items.bags.scrollholder.name'],
  'ScrollHolder.info': { own: '自译，未经母语者审校' },
  'SeedPouch.name': { own: '自译，未经母语者审校' },
  'SeedPouch.info': { own: '自译，未经母语者审校' },
  'WandHolster.name': { own: '自译，未经母语者审校' },
  'WandHolster.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
