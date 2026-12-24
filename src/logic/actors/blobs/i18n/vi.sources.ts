// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'ConfusionGas.tileDesc': {
    from: ['shattered', 'actors.blobs.confusiongas.desc'],
    edits: [
      [
        'Một làn khí gây ảo giác đang tỏa ra ở đây.',
        'Một làn khí gây choáng váng đang cuộn xoáy ở đây.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Fire.tileDesc': ['shattered', 'actors.blobs.fire.desc'],
  'Foliage.tileDesc': ['shattered', 'actors.blobs.foliage.desc'],
  'ParalyticGas.tileDesc': ['shattered', 'actors.blobs.paralyticgas.desc'],
  'SacrificialFire.worthy': { own: '自译，未经母语者审校' },
  'SacrificialFire.unworthy': { own: '自译，未经母语者审校' },
  'SacrificialFire.reward': { own: '自译，未经母语者审校' },
  'SacrificialFire.tileDesc': { own: '自译，未经母语者审校' },
  'Marked.name': { own: '自译，未经母语者审校' },
  'ToxicGas.tileDesc': ['shattered', 'actors.blobs.toxicgas.desc'],
  'ToxicGas.died': { own: '自译，未经母语者审校' },
  'WaterOfAwareness.procced': { own: '自译，未经母语者审校' },
  'WaterOfAwareness.tileDesc': { own: '自译，未经母语者审校' },
  'WaterOfHealth.procced': {
    from: ['shattered', 'actors.blobs.waterofhealth.procced'],
    edits: [
      [
        'Khi bạn nhấp một ngụm, bạn cảm thấy các vết thương của mình được chữa lành.',
        'Khi bạn nhấp một ngụm, bạn cảm thấy các vết thương của mình được chữa lành hoàn toàn.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WaterOfHealth.tileDesc': { own: '自译，未经母语者审校' },
  'WaterOfTransmutation.procced': { own: '自译，未经母语者审校' },
  'WaterOfTransmutation.tileDesc': ['remixed', 'WaterOfTransmutation_Info'],
  'Web.tileDesc': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
