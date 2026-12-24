// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ConfusionGas: { tileDesc: 'Burada sersemletici bir gaz bulutu dönüyor.' },
  Fire: { tileDesc: 'Burada bir ateş yanıyor.' },
  Foliage: { tileDesc: 'Işık demetleri yeraltı bahçesinin kasvetini delip geçiyor.' },
  ParalyticGas: { tileDesc: 'Burada felç edici bir gaz bulutu dönüyor.' },
  SacrificialFire: {
    worthy: '"Kurbanın değerli..." ',
    unworthy: '"Kurbanın değersiz..." ',
    reward: '"Kurbanın değerli, sen de öylesin!" ',
    tileDesc:
      'Burada bir kurban ateşi yanıyor. Bu ateşe değen her yaratık, zindan ruhlarına sunulacak bir adak olarak işaretlenir.',
  },
  Marked: { name: 'kurban olarak işaretli' },
  ToxicGas: {
    tileDesc: 'Burada yeşilimsi bir zehirli gaz bulutu dönüyor.',
    died: 'Zehirli gazdan öldün...',
  },
  WaterOfAwareness: {
    procced:
      'Bir yudum aldığında bilginin zihnine aktığını hissediyorsun. Artık kuşandığın eşyalar hakkında her şeyi biliyorsun. Ayrıca kattaki tüm eşyaları seziyor ve katın bütün sırlarını biliyorsun.',
    tileDesc:
      'Bu kuyunun suyundan bilginin gücü yayılıyor. Kuşandığın eşyaların tüm sırlarını açığa çıkarmak için bir yudum al.',
  },
  WaterOfHealth: {
    procced: 'Bir yudum aldığında yaralarının tamamen iyileştiğini hissediyorsun.',
    tileDesc:
      'Bu kuyunun suyundan sağlığın gücü yayılıyor. Yaralarını iyileştirmek ve açlığını gidermek için bir yudum al.',
  },
  WaterOfTransmutation: {
    procced: 'Bir yudum aldığında içinde bir şeylerin değiştiğini hissediyorsun.',
    tileDesc:
      'Bu kuyunun suyundan değişimin gücü yayılıyor. Kuyuya bir eşya atarak onu başka bir şeye dönüştür.',
  },
  Web: { tileDesc: 'Buradaki her şey kalın bir ağ tabakası ile kaplı.' },
} satisfies Translation<typeof en, 'tr'>;
