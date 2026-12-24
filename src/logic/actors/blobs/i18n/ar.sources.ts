// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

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
  'ToxicGas.died': {
    from: ['shattered', 'actors.blobs.toxicgas.ondeath'],
    edits: [['لقيت حتفك بسبب الغاز السام...', 'لقيت حتفك بغاز سام..']],
    reason: '改成不分性别、通顺的说法',
  },
  'WaterOfAwareness.procced': { own: '自译，未经母语者审校' },
  'WaterOfAwareness.tileDesc': {
    from: ['remixed', 'WaterOfAwareness_Info'],
    edits: [
      [
        'تشع قوة المعرفة من ماء هذه البئر. خذ رشفة منه لكشف جميع أسرار معداتك.',
        'تشع قوة المعرفة من ماء هذه البئر. ارتشف منه لكشف كل أسرار الأغراض المجهّزة.',
      ],
    ],
    reason: '术语统一',
  },
  'WaterOfHealth.procced': {
    from: ['shattered', 'actors.blobs.waterofhealth.procced'],
    edits: [
      ['بمجرد أن تشرب رشفة, تشعر بجروحك تلتئم تماما.', 'ما إن ترتشف حتى تشعر بجروحك تلتئم تمامًا.'],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'WaterOfHealth.tileDesc': { own: '自译，未经母语者审校' },
  'WaterOfTransmutation.procced': { own: '自译，未经母语者审校' },
  'WaterOfTransmutation.tileDesc': { own: '自译，未经母语者审校' },
  'Web.tileDesc': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
