// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Death.name': ['remixed', 'Death_Name_0'],
  'Fire.name': ['remixed', 'Fire_Name_0'],
  'Horror.name': {
    from: ['remixed', 'Horror_Name_0'],
    edits: [['Eldritch %s', '{item} ghaib dahsyat']],
    reason: '来源没有翻译',
  },
  'Instability.name': ['remixed', 'Instability_Name_0'],
  'Leech.name': ['remixed', 'Leech_Name_0'],
  'Luck.name': ['remixed', 'Luck_Name_0'],
  'Paralysis.name': ['remixed', 'Paralysis_Name_0'],
  'Poison.name': ['remixed', 'Poison_Name_0'],
  'Shock.name': { own: '自译，未经母语者审校' },
  'Slowness.name': ['remixed', 'Slow_Name_0'],
  'Tempering.name': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
