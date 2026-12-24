// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'ConfusionGas.tileDesc': {
    from: ['remixed', 'ConfusionGas_Info'],
    edits: [['kebingungan', 'pembingung']],
    reason: '气体叫法按药水和附魔订正',
  },
  'Fire.tileDesc': ['shattered', 'actors.blobs.fire.desc'],
  'Foliage.tileDesc': {
    from: ['remixed', 'Foliage_Info'],
    edits: [['Poros cahaya menembus kegelapan', 'Berkas-berkas cahaya menembus keremangan']],
    reason: 'poros cahaya 是把 shaft 直译成“轴”',
  },
  'ParalyticGas.tileDesc': {
    from: ['remixed', 'ParalyticGas_Info'],
    edits: [['lumpuh', 'pelumpuh']],
    reason: '气体叫法按药水和附魔订正',
  },
  'SacrificialFire.worthy': { own: '自译，未经母语者审校' },
  'SacrificialFire.unworthy': { own: '自译，未经母语者审校' },
  'SacrificialFire.reward': { own: '自译，未经母语者审校' },
  'SacrificialFire.tileDesc': { own: '自译，未经母语者审校' },
  'Marked.name': { own: '自译，未经母语者审校' },
  'ToxicGas.tileDesc': {
    from: ['remixed', 'ToxicGas_Info'],
    edits: [['beracun', 'gas beracun']],
    reason: '来源句子不通顺、重复或漏了意思，用自己的译文',
  },
  'ToxicGas.died': {
    from: ['shattered', 'actors.blobs.toxicgas.ondeath'],
    edits: [['beracun...', 'beracun..']],
    reason: '按英文保留两个点',
  },
  'WaterOfAwareness.procced': {
    from: ['remixed', 'WaterOfAwareness_Procced'],
    edits: [
      [
        'Anda menyesapnya, Anda merasakan pengetahuan mengalir ke dalam pikiran Anda. Anda sekarang tahu segalanya tentang item yang dilengkapi. Juga, Anda merasakan semua item pada level',
        'menyesapnya, kamu merasakan pengetahuan mengalir ke dalam pikiranmu. Kini kamu tahu segalanya tentang barang yang kamu pakai. Kamu juga merasakan semua barang di lantai ini',
      ],
    ],
    reason: '称呼统一成 kamu、aku；地城层叫 lantai，角色和物品的等级叫 level',
  },
  'WaterOfAwareness.tileDesc': { own: '自译，未经母语者审校' },
  'WaterOfHealth.procced': {
    from: ['shattered', 'actors.blobs.waterofhealth.procced'],
    edits: [['Ketika kamu meneguknya,', 'Saat menyesapnya,']],
    reason: '句子不通顺或有 di 分写错误',
  },
  'WaterOfHealth.tileDesc': {
    from: ['remixed', 'WaterOfHealth_Info'],
    edits: [
      [
        'kesehatan terpancar dari air sumur ini. Minumlah sedikit untuk menyembuhkan luka Anda dan memuaskan',
        'penyembuhan terpancar dari air sumur ini. Sesaplah airnya untuk menyembuhkan lukamu dan menghilangkan',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'WaterOfTransmutation.procced': { own: '自译，未经母语者审校' },
  'WaterOfTransmutation.tileDesc': {
    from: ['remixed', 'WaterOfTransmutation_Info'],
    edits: [
      [
        'Lempar item ke dalam sumur untuk mengubahnya menjadi sesuatu yang',
        'Lemparkan sebuah barang ke dalam sumur untuk mengubahnya menjadi barang',
      ],
    ],
    reason: '句子不通顺或有 di 分写错误',
  },
  'Web.tileDesc': {
    from: ['remixed', 'Web_Info'],
    edits: [
      [
        'Semua disini tertutup sarang laba-laba tebal',
        'Semuanya di sini tertutup sarang laba-laba tebal.',
      ],
    ],
    reason: '句子不通顺或有 di 分写错误',
  },
} satisfies TranslationSources<typeof en>;
