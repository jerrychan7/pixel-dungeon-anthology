// 每条土耳其语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'ConfusionGas.tileDesc': {
    from: ['shattered', 'actors.blobs.confusiongas.desc'],
    edits: [['baş döndürücü bir gaz bulutu süzül', 'sersemletici bir gaz bulutu dön']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Fire.tileDesc': ['shattered', 'actors.blobs.fire.desc'],
  'Foliage.tileDesc': ['shattered', 'actors.blobs.foliage.desc'],
  'ParalyticGas.tileDesc': {
    from: ['shattered', 'actors.blobs.paralyticgas.desc'],
    edits: [['süzül', 'dön']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'SacrificialFire.worthy': { own: '自译，未经母语者审校' },
  'SacrificialFire.unworthy': { own: '自译，未经母语者审校' },
  'SacrificialFire.reward': { own: '自译，未经母语者审校' },
  'SacrificialFire.tileDesc': { own: '自译，未经母语者审校' },
  'Marked.name': { own: '自译，未经母语者审校' },
  'ToxicGas.tileDesc': {
    from: ['shattered', 'actors.blobs.toxicgas.desc'],
    edits: [['süzül', 'dön']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ToxicGas.died': { own: '自译，未经母语者审校' },
  'WaterOfAwareness.procced': { own: '自译，未经母语者审校' },
  'WaterOfAwareness.tileDesc': { own: '自译，未经母语者审校' },
  'WaterOfHealth.procced': {
    from: ['shattered', 'actors.blobs.waterofhealth.procced'],
    edits: [['ırken', 'dığında']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WaterOfHealth.tileDesc': { own: '自译，未经母语者审校' },
  'WaterOfTransmutation.procced': { own: '自译，未经母语者审校' },
  'WaterOfTransmutation.tileDesc': {
    from: ['remixed', 'WaterOfTransmutation_Info'],
    edits: [
      [
        'Kuyudan Sanş ışıltıları yayılıyor , Kuyuya bir nesne at ve başka bir şeye dönüşsün',
        'Bu kuyunun suyundan değişimin gücü yayılıyor. Kuyuya bir eşya atarak onu başka bir şeye dönüştür',
      ],
    ],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'Web.tileDesc': ['remixed', 'Web_Info'],
} satisfies TranslationSources<typeof en>;
