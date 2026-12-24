// 每条 de 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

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
    from: ['remixed', 'WaterOfAwareness_Procced'],
    edits: [
      [
        'dass Wissen in deinen Kopf fließt. Du weißt nun alles über deine ausgerüsteten Gegenstände. Außerdem spürst du alle Gegenstände auf diesem Level und kennst all',
        'wie Wissen in deinen Geist strömt. Du weißt nun alles über deine ausgerüsteten Gegenstände. Außerdem spürst du alle Gegenstände auf dieser Ebene und kennst all ihr',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'WaterOfAwareness.tileDesc': {
    from: ['remixed', 'WaterOfAwareness_Info'],
    edits: [
      [
        'ömt durch das Wasser dieses Brunnens. Nimm einen Schluck, um alle Geheimnisse über deine ausgerüsteten Gegenstände zu erfahr',
        'ahlt aus dem Wasser dieses Brunnens. Nimm einen Schluck, um alle Geheimnisse deiner ausgerüsteten Gegenstände zu enthüll',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'WaterOfHealth.procced': ['shattered', 'actors.blobs.waterofhealth.procced'],
  'WaterOfHealth.tileDesc': {
    from: ['remixed', 'WaterOfHealth_Info'],
    edits: [
      [
        's Heilens strömt durch das Wasser dieses Brunnens. Nimm einen Schluck um dich komplett',
        'r Gesundheit strahlt aus dem Wasser dieses Brunnens. Nimm einen Schluck, um deine Wunden',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'WaterOfTransmutation.procced': { own: '自译，未经母语者审校' },
  'WaterOfTransmutation.tileDesc': ['remixed', 'WaterOfTransmutation_Info'],
  'Web.tileDesc': ['remixed', 'Web_Info'],
} satisfies TranslationSources<typeof en>;
