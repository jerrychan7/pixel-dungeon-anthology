// 每条世界语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'ConfusionGas.tileDesc': ['shattered', 'actors.blobs.confusiongas.desc'],
  'Fire.tileDesc': ['shattered', 'actors.blobs.fire.desc'],
  'Foliage.tileDesc': ['shattered', 'actors.blobs.foliage.desc'],
  'ParalyticGas.tileDesc': ['shattered', 'actors.blobs.paralyticgas.desc'],
  'SacrificialFire.worthy': { own: '自译，未经母语者审校' },
  'SacrificialFire.unworthy': { own: '自译，未经母语者审校' },
  'SacrificialFire.reward': { own: '自译，未经母语者审校' },
  'SacrificialFire.tileDesc': { own: '自译，未经母语者审校' },
  'Marked.name': { own: '自译，未经母语者审校' },
  'ToxicGas.tileDesc': ['shattered', 'actors.blobs.toxicgas.desc'],
  'ToxicGas.died': ['shattered', 'actors.blobs.toxicgas.ondeath'],
  'WaterOfAwareness.procced': { own: '自译，未经母语者审校' },
  'WaterOfAwareness.tileDesc': { own: '自译，未经母语者审校' },
  'WaterOfHealth.procced': { own: '自译，未经母语者审校；旧译文不用：术语或语法' },
  'WaterOfHealth.tileDesc': { own: '自译，未经母语者审校' },
  'WaterOfTransmutation.procced': { own: '自译，未经母语者审校' },
  'WaterOfTransmutation.tileDesc': { own: '自译，未经母语者审校' },
  'Web.tileDesc': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
