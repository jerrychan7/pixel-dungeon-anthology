// 每个英文词条出自原版哪里，测试按它逐条核对。新写的。

import type { JavaSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'ConfusionGas.tileDesc': ['actors/blobs/ConfusionGas', 'tileDesc()'],
  'Fire.tileDesc': ['actors/blobs/Fire', 'tileDesc()'],
  'Foliage.tileDesc': ['actors/blobs/Foliage', 'tileDesc()'],
  'ParalyticGas.tileDesc': ['actors/blobs/ParalyticGas', 'tileDesc()'],
  'SacrificialFire.worthy': ['actors/blobs/SacrificialFire', 'TXT_WORTHY'],
  'SacrificialFire.unworthy': ['actors/blobs/SacrificialFire', 'TXT_UNWORTHY'],
  'SacrificialFire.reward': ['actors/blobs/SacrificialFire', 'TXT_REWARD'],
  'SacrificialFire.tileDesc': ['actors/blobs/SacrificialFire', 'tileDesc()'],
  'Marked.name': ['actors/blobs/SacrificialFire', 'toString()'],
  'ToxicGas.tileDesc': ['actors/blobs/ToxicGas', 'tileDesc()'],
  'ToxicGas.died': ['actors/blobs/ToxicGas', 'onDeath()'],
  'WaterOfAwareness.procced': ['actors/blobs/WaterOfAwareness', 'TXT_PROCCED'],
  'WaterOfAwareness.tileDesc': ['actors/blobs/WaterOfAwareness', 'tileDesc()'],
  'WaterOfHealth.procced': ['actors/blobs/WaterOfHealth', 'TXT_PROCCED'],
  'WaterOfHealth.tileDesc': ['actors/blobs/WaterOfHealth', 'tileDesc()'],
  'WaterOfTransmutation.procced': ['gdx:actors/blobs/WaterOfTransmutation', 'TXT_PROCCED'],
  'WaterOfTransmutation.tileDesc': ['actors/blobs/WaterOfTransmutation', 'tileDesc()'],
  'Web.tileDesc': ['actors/blobs/Web', 'tileDesc()'],
} satisfies JavaSources<typeof en>;
