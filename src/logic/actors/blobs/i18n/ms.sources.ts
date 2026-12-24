// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'ConfusionGas.tileDesc': {
    from: ['remixed', 'ConfusionGas_Info'],
    edits: [['berpusaran', 'berpusar']],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'Fire.tileDesc': {
    from: ['remixed', 'Fire_Info'],
    edits: [['semakin', 'sedang']],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'Foliage.tileDesc': ['remixed', 'Foliage_Info'],
  'ParalyticGas.tileDesc': {
    from: ['remixed', 'ParalyticGas_Info'],
    edits: [['berpusaran', 'berpusar']],
    reason: '和药水、陷阱的 kelumpuhan 统一',
  },
  'SacrificialFire.worthy': { own: '自译，未经母语者审校' },
  'SacrificialFire.unworthy': { own: '自译，未经母语者审校' },
  'SacrificialFire.reward': { own: '自译，未经母语者审校' },
  'SacrificialFire.tileDesc': { own: '自译，未经母语者审校' },
  'Marked.name': { own: '自译，未经母语者审校' },
  'ToxicGas.tileDesc': {
    from: ['remixed', 'ToxicGas_Info'],
    edits: [['toksid berpusaran', 'toksik berpusar']],
    reason: '有毒应写 toksik，toksid 指毒素',
  },
  'ToxicGas.died': {
    from: ['remixed', 'ToxicGas_Info1'],
    edits: [['kerana terhidu gas toksik.', 'akibat gas toksik..']],
    reason: '按英文保留“死于毒气”，末尾两个点照英文',
  },
  'WaterOfAwareness.procced': {
    from: ['remixed', 'WaterOfAwareness_Procced'],
    edits: [
      [
        'Anda menghirupnya, anda dapat rasai ada pengetahuan baharu masuk ke dalam minda anda. Kini anda tahu segala-gala berkenaan item yang anda pakai atau guna. Selain itu, anda dapat mengesan semua item yang ada dalam aras ini serta',
        'Sebaik anda menghirupnya, anda dapat rasakan pengetahuan mengalir ke dalam fikiran anda. Kini anda tahu segala-galanya tentang item yang anda pakai. Anda juga dapat mengesan semua item di aras ini dan mengetahui',
      ],
    ],
    reason: '来源用口语 minda、Minum ia、segala-gala，改成通顺的书面句',
  },
  'WaterOfAwareness.tileDesc': {
    from: ['remixed', 'WaterOfAwareness_Info'],
    edits: [
      [
        'keluar dari air perigi ini. Minum ia untuk dedahkan semua rahsia item yang anda pakai atau guna.',
        'dari air perigi ini. Hirup airnya untuk mendedahkan semua rahsia item yang anda pakai.',
      ],
    ],
    reason: '来源用口语 minda、Minum ia、segala-gala，改成通顺的书面句',
  },
  'WaterOfHealth.procced': {
    from: ['remixed', 'WaterOfHealth_Procced'],
    edits: [
      [
        'Bilamana anda menghirupnya, luka anda telah',
        'Sebaik anda menghirupnya, anda rasa luka anda',
      ],
    ],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'WaterOfHealth.tileDesc': {
    from: ['remixed', 'WaterOfHealth_Info'],
    edits: [
      [
        'hayat memancar keluar dari air perigi ini. Minum ia untuk menyembuhkan luka dan hilangkan lapar anda.',
        'kesihatan memancar dari air perigi ini. Hirup airnya untuk menyembuhkan luka anda dan menghilangkan rasa lapar.',
      ],
    ],
    reason: '来源把健康之力写成生命之力，Minum ia 不通',
  },
  'WaterOfTransmutation.procced': { own: '自译，未经母语者审校' },
  'WaterOfTransmutation.tileDesc': {
    from: ['remixed', 'WaterOfTransmutation_Info'],
    edits: [
      [
        'pertukaran memancar keluar dari air perigi ini. Lempar atau item ke dalam perigi untuk jelmakannya',
        'perubahan memancar dari air perigi ini. Lempar satu item ke dalam perigi untuk menjelmakannya',
      ],
    ],
    reason: 'Lempar atau item 应是 satu item',
  },
  'Web.tileDesc': ['remixed', 'Web_Info'],
} satisfies TranslationSources<typeof en>;
