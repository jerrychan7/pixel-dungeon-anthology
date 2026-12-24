// 每条עברית出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'ConfusionGas.tileDesc': ['remixed', 'ConfusionGas_Info'],
  'Fire.tileDesc': ['remixed', 'Fire_Info'],
  'Foliage.tileDesc': {
    from: ['remixed', 'Foliage_Info'],
    edits: [
      ['קרני אור חודרות את אפלוליות הגן התת-קרקעי.', 'קרני אור חודרות את אפלוליות הגן התת־קרקעי.'],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'ParalyticGas.tileDesc': { own: '自译，未经母语者审校' },
  'SacrificialFire.worthy': { own: '自译，未经母语者审校' },
  'SacrificialFire.unworthy': { own: '自译，未经母语者审校' },
  'SacrificialFire.reward': { own: '自译，未经母语者审校' },
  'SacrificialFire.tileDesc': { own: '自译，未经母语者审校' },
  'Marked.name': { own: '自译，未经母语者审校' },
  'ToxicGas.tileDesc': { own: '自译，未经母语者审校' },
  'ToxicGas.died': { own: '自译，未经母语者审校' },
  'WaterOfAwareness.procced': { own: '自译，未经母语者审校' },
  'WaterOfAwareness.tileDesc': { own: '自译，未经母语者审校' },
  'WaterOfHealth.procced': { own: '自译，未经母语者审校' },
  'WaterOfHealth.tileDesc': { own: '自译，未经母语者审校' },
  'WaterOfTransmutation.procced': { own: '自译，未经母语者审校' },
  'WaterOfTransmutation.tileDesc': {
    from: ['remixed', 'WaterOfTransmutation_Info'],
    edits: [
      [
        'כוח השינוי קורן ממי הבאר הזו. זרוק פריט לתוך הבאר כדי להפוך אותו למשהו אחר.',
        'כוח השינוי קורן ממי הבאר הזו. השלכת פריט לבאר תהפוך אותו למשהו אחר.',
      ],
    ],
    reason: '改成不分性别、通顺的说法',
  },
  'Web.tileDesc': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
