// 每条 fr 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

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
  'ToxicGas.died': { own: '自译，未经母语者审校' },
  'WaterOfAwareness.procced': {
    from: ['remixed', 'WaterOfAwareness_Procced'],
    edits: [
      [
        "cette eau, vous sentez la connaissance s'épanouir dans votre esprit. Vous connaissez tout des objets équipés maintenant. Vous ressentez également tous les objets et tous les secrets de l'étage",
        "une gorgée, vous sentez le savoir affluer dans votre esprit. Vous savez maintenant tout de vos objets équipés. Vous percevez aussi tous les objets de l'étage et connaissez tous ses secrets",
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'WaterOfAwareness.tileDesc': {
    from: ['remixed', 'WaterOfAwareness_Info'],
    edits: [['z ', 'z-']],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'WaterOfHealth.procced': {
    from: ['shattered', 'actors.blobs.waterofhealth.procced'],
    edits: [
      [
        'Alors que vous buvez une gorgée, vos blessures guérissent',
        'En buvant une gorgée, vous sentez vos blessures guérir',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'WaterOfHealth.tileDesc': {
    from: ['remixed', 'WaterOfHealth_Info'],
    edits: [['z ', 'z-']],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'WaterOfTransmutation.procced': { own: '自译，未经母语者审校' },
  'WaterOfTransmutation.tileDesc': {
    from: ['remixed', 'WaterOfTransmutation_Info'],
    edits: [['z ', 'z-']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Web.tileDesc': {
    from: ['remixed', 'Web_Info'],
    edits: [['ci', 'ci.']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
} satisfies TranslationSources<typeof en>;
