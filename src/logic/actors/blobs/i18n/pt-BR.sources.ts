// 每条 pt-BR 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'ConfusionGas.tileDesc': ['shattered', 'actors.blobs.confusiongas.desc'],
  'Fire.tileDesc': ['shattered', 'actors.blobs.fire.desc'],
  'Foliage.tileDesc': ['shattered', 'actors.blobs.foliage.desc'],
  'ParalyticGas.tileDesc': ['shattered', 'actors.blobs.paralyticgas.desc'],
  'SacrificialFire.worthy': {
    own: '自译，未经母语者审校',
  },
  'SacrificialFire.unworthy': {
    own: '自译，未经母语者审校',
  },
  'SacrificialFire.reward': {
    own: '自译，未经母语者审校',
  },
  'SacrificialFire.tileDesc': {
    own: '自译，未经母语者审校',
  },
  'Marked.name': {
    own: '自译，未经母语者审校',
  },
  'ToxicGas.tileDesc': ['shattered', 'actors.blobs.toxicgas.desc'],
  'ToxicGas.died': {
    own: '自译，未经母语者审校',
  },
  'WaterOfAwareness.procced': {
    own: '自译，未经母语者审校',
  },
  'WaterOfAwareness.tileDesc': {
    own: '自译，未经母语者审校',
  },
  'WaterOfHealth.procced': ['shattered', 'actors.blobs.waterofhealth.procced'],
  'WaterOfHealth.tileDesc': {
    from: ['remixed', 'WaterOfHealth_Info'],
    edits: [['O Poder', 'O poder']],
    reason: '按术语表、上下文和原版意思改过',
  },
  'WaterOfTransmutation.tileDesc': ['remixed', 'WaterOfTransmutation_Info'],
  'Web.tileDesc': ['remixed', 'Web_Info'],
} satisfies TranslationSources<typeof en>;
