// 每条 ru 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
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
  'ToxicGas.died': {
    from: ['shattered', 'actors.blobs.toxicgas.ondeath'],
    edits: [['Вы умерли', 'Ты умираешь']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'WaterOfAwareness.procced': ['remixed', 'WaterOfAwareness_Procced'],
  'WaterOfAwareness.tileDesc': ['remixed', 'WaterOfAwareness_Info'],
  'WaterOfHealth.procced': {
    from: ['shattered', 'actors.blobs.waterofhealth.procced'],
    edits: [
      ['Едва вы сделали', 'Стоит тебе сделать'],
      ['ваши ', 'и твои '],
      ['затянулись.', 'затягиваются.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'WaterOfHealth.tileDesc': ['remixed', 'WaterOfHealth_Info'],
  'WaterOfTransmutation.tileDesc': ['remixed', 'WaterOfTransmutation_Info'],
  'Web.tileDesc': ['remixed', 'Web_Info'],
} satisfies TranslationSources<typeof en>;
