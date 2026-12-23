// 每条 zh-Hant 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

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
  'WaterOfTransmutation.tileDesc': ['remixed', 'WaterOfTransmutation_Info'],
  'Web.tileDesc': ['remixed', 'Web_Info'],
  'SacrificialFire.worthy': { own: '自译，未经母语者审校' },
  'SacrificialFire.unworthy': { own: '自译，未经母语者审校' },
  'SacrificialFire.reward': { own: '自译，未经母语者审校' },
  'SacrificialFire.tileDesc': { own: '自译，未经母语者审校' },
  'Marked.name': { own: '自译，未经母语者审校' },
  'ToxicGas.died': ['shattered', 'actors.blobs.toxicgas.ondeath'],
  'WaterOfAwareness.procced': ['remixed', 'WaterOfAwareness_Procced'],
  'WaterOfAwareness.tileDesc': ['remixed', 'WaterOfAwareness_Info'],
  'WaterOfHealth.tileDesc': {
    from: ['remixed', 'WaterOfHealth_Info'],
    edits: [['填滿您的肚子', '消除您的飢餓']],
    reason: '按术语表统一称呼和写法',
  },
} satisfies TranslationSources<typeof en>;
