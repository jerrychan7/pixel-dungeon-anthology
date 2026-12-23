// 每条Nederlands出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Keyring.name': ['remixed', 'Keyring_Name'],
  'Keyring.info': ['remixed', 'Keyring_Info'],
  'ScrollHolder.name': { own: '原译文不能直接用；自译，未经母语者审校' },
  'ScrollHolder.info': { own: '原译文不能直接用；自译，未经母语者审校' },
  'SeedPouch.name': { own: '原译文不能直接用；自译，未经母语者审校' },
  'SeedPouch.info': { own: '原译文不能直接用；自译，未经母语者审校' },
  'WandHolster.name': { own: '原译文不能直接用；自译，未经母语者审校' },
  'WandHolster.info': ['remixed', 'WandHolster_Info'],
} satisfies TranslationSources<typeof en>;
