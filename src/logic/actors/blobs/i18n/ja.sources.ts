// 每条 ja 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'ConfusionGas.tileDesc': ['shattered', 'actors.blobs.confusiongas.desc'],
  'Fire.tileDesc': ['shattered', 'actors.blobs.fire.desc'],
  'Foliage.tileDesc': ['shattered', 'actors.blobs.foliage.desc'],
  'ParalyticGas.tileDesc': ['shattered', 'actors.blobs.paralyticgas.desc'],
  'ToxicGas.tileDesc': ['shattered', 'actors.blobs.toxicgas.desc'],
  'WaterOfHealth.procced': ['shattered', 'actors.blobs.waterofhealth.procced'],
  'WaterOfTransmutation.procced': { own: '自译，未经母语者审校' },
  'WaterOfTransmutation.tileDesc': ['remixed', 'WaterOfTransmutation_Info'],
  'Web.tileDesc': ['remixed', 'Web_Info'],
  'SacrificialFire.worthy': { own: '自译，未经母语者审校' },
  'SacrificialFire.unworthy': { own: '自译，未经母语者审校' },
  'SacrificialFire.reward': { own: '自译，未经母语者审校' },
  'SacrificialFire.tileDesc': { own: '自译，未经母语者审校' },
  'Marked.name': { own: '自译，未经母语者审校' },
  'ToxicGas.died': ['shattered', 'actors.blobs.toxicgas.ondeath'],
  'WaterOfAwareness.procced': {
    from: ['remixed', 'WaterOfAwareness_Procced'],
    edits: [['階層', '階']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'WaterOfAwareness.tileDesc': ['remixed', 'WaterOfAwareness_Info'],
  'WaterOfHealth.tileDesc': ['remixed', 'WaterOfHealth_Info'],
} satisfies TranslationSources<typeof en>;
