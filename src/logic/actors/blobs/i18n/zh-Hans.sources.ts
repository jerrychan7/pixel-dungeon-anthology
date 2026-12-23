// 每条 zh-Hans 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'ConfusionGas.tileDesc': ['shattered', 'actors.blobs.confusiongas.desc'],
  'Fire.tileDesc': ['shattered', 'actors.blobs.fire.desc'],
  'Foliage.tileDesc': ['shattered', 'actors.blobs.foliage.desc'],
  'ParalyticGas.tileDesc': ['shattered', 'actors.blobs.paralyticgas.desc'],
  'SacrificialFire.worthy': { own: '三家仓库没有对得上的中文，自译' },
  'SacrificialFire.unworthy': { own: '三家仓库没有对得上的中文，自译' },
  'SacrificialFire.reward': { own: '三家仓库没有对得上的中文，自译' },
  'SacrificialFire.tileDesc': { own: '三家仓库没有对得上的中文，自译' },
  'Marked.name': { own: '三家仓库没有对得上的中文，自译' },
  'ToxicGas.tileDesc': ['shattered', 'actors.blobs.toxicgas.desc'],
  'ToxicGas.died': ['espd', 'actors.blobs.toxicgas.die'],
  'WaterOfAwareness.procced': ['espd', 'actors.blobs.waterofawareness.proc'],
  'WaterOfAwareness.tileDesc': { own: '要人看：espd 多了换行；这一条意思相符' },
  'WaterOfHealth.procced': ['shattered', 'actors.blobs.waterofhealth.procced'],
  'WaterOfHealth.tileDesc': { own: '要人看：espd 多了换行；这一条意思相符' },
  'WaterOfTransmutation.tileDesc': { own: 'espd 多了换行' },
  'Web.tileDesc': ['espd', 'actors.blobs.web.desc'],
} satisfies TranslationSources<typeof en>;
