// 每条עברית出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Death.name': { own: '自译，未经母语者审校' },
  'Fire.name': { own: '自译，未经母语者审校' },
  'Horror.name': { own: '自译，未经母语者审校' },
  'Instability.name': { own: '自译，未经母语者审校' },
  'Leech.name': { own: '自译，未经母语者审校' },
  'Luck.name': { own: '自译，未经母语者审校' },
  'Paralysis.name': { own: '自译，未经母语者审校' },
  'Poison.name': { own: '自译，未经母语者审校' },
  'Shock.name': { own: '自译，未经母语者审校' },
  'Slowness.name': { own: '自译，未经母语者审校' },
  'Tempering.name': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
