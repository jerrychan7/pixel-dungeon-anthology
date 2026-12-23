// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'ConfusionGas.tileDesc': {
    from: ['shattered', 'actors.blobs.confusiongas.desc'],
    edits: [['memabukkan berterbangan', 'pembingung berputar-putar']],
    reason: '对照英文订正并统一术语',
  },
  'Fire.tileDesc': ['shattered', 'actors.blobs.fire.desc'],
  'Foliage.tileDesc': {
    from: ['shattered', 'actors.blobs.foliage.desc'],
    edits: [
      [
        'Berkas cahaya menyinari taman bawah tanah yang suram.',
        'Berkas-berkas cahaya menembus keremangan taman bawah tanah.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ParalyticGas.tileDesc': {
    from: ['shattered', 'actors.blobs.paralyticgas.desc'],
    edits: [['berterbangan', 'berputar-putar']],
    reason: '对照英文订正并统一术语',
  },
  'SacrificialFire.worthy': { own: '自译，未经母语者审校' },
  'SacrificialFire.unworthy': { own: '自译，未经母语者审校' },
  'SacrificialFire.reward': { own: '自译，未经母语者审校' },
  'SacrificialFire.tileDesc': { own: '自译，未经母语者审校' },
  'Marked.name': { own: '自译，未经母语者审校' },
  'ToxicGas.tileDesc': {
    from: ['shattered', 'actors.blobs.toxicgas.desc'],
    edits: [['racun kehijauan berterbangan', 'gas beracun kehijauan berputar-putar']],
    reason: '对照英文订正并统一术语',
  },
  'ToxicGas.died': {
    from: ['shattered', 'actors.blobs.toxicgas.ondeath'],
    edits: [['beracun...', 'beracun..']],
    reason: '对照英文订正并统一术语',
  },
  'WaterOfAwareness.procced': {
    from: ['remixed', 'WaterOfAwareness_Procced'],
    edits: [
      [
        'Anda menyesapnya, Anda merasakan pengetahuan mengalir ke dalam pikiran Anda. Anda sekarang tahu segalanya tentang item yang dilengkapi. Juga, Anda merasakan semua item pada level',
        'menyesapnya, kamu merasakan pengetahuan mengalir ke dalam pikiranmu. Kini kamu tahu segalanya tentang barang yang kamu pakai. Kamu juga merasakan semua barang di lantai ini',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'WaterOfAwareness.tileDesc': { own: '自译，未经母语者审校' },
  'WaterOfHealth.procced': {
    from: ['shattered', 'actors.blobs.waterofhealth.procced'],
    edits: [['Ketika kamu meneguknya,', 'Saat menyesapnya,']],
    reason: '对照英文订正并统一术语',
  },
  'WaterOfHealth.tileDesc': {
    from: ['remixed', 'WaterOfHealth_Info'],
    edits: [
      [
        'kesehatan terpancar dari air sumur ini. Minumlah sedikit untuk menyembuhkan luka Anda dan memuaskan',
        'penyembuhan terpancar dari air sumur ini. Sesaplah airnya untuk menyembuhkan lukamu dan menghilangkan',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'WaterOfTransmutation.tileDesc': {
    from: ['remixed', 'WaterOfTransmutation_Info'],
    edits: [
      [
        'Lempar item ke dalam sumur untuk mengubahnya menjadi sesuatu yang',
        'Lemparkan sebuah barang ke dalam sumur untuk mengubahnya menjadi barang',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Web.tileDesc': {
    from: ['remixed', 'Web_Info'],
    edits: [
      [
        'Semua disini tertutup sarang laba-laba tebal',
        'Semuanya di sini tertutup sarang laba-laba tebal.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
} satisfies TranslationSources<typeof en>;
