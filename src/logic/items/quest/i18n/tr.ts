// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  CorpseDust: {
    name: 'ceset tozu',
    info: 'Ceset tozu topağı görünüşte sıradan bir toz topağından farksız. Yine de ondan bir an önce kurtulmanın iyi olacağını bir şekilde biliyorsun.',
  },
  DarkGold: {
    name: 'kara altın cevheri',
    info: 'Bu metale renginden dolayı değil (normal altından farkı yoktur), gün ışığında eridiği ve bu yüzden yeryüzünde işe yaramadığı için kara denir.',
  },
  DriedRose: {
    name: 'kurumuş gül',
    info: 'Gül çoktan kurumuş, ama bir şekilde bütün yapraklarını korumuş.',
  },
  DwarfToken: {
    name: 'cüce nişanı',
    info: 'Pek çok cüce ve onların bazı büyük yapıtları, amacı bilinmeyen bu küçük metal parçalarını taşır. Belki takıdır, belki de bir tür kimlik. Cüceler tuhaf bir halktır.',
  },
  PhantomFish: {
    name: 'hayalet balık',
    invisible: 'Ellerinin görünmez olduğunu görüyorsun!',
    info: 'Bu minik saydam balığı havada güçlükle görebiliyorsun. Suda ise neredeyse tamamen görünmez olur.',
  },
  Pickaxe: {
    noVein: 'Yakınında kazılacak kara altın damarı yok',
    name: 'kazma',
    info: 'Kaya kırmak için büyük ve sağlam bir alet. Silah olarak da kullanılabilir gibi.',
  },
  RatSkull: {
    name: 'dev sıçan kafatası',
    info: 'Güzel bir av ganimeti olabilir ama duvara asmak için çok kötü kokuyor.',
  },
} satisfies Translation<typeof en, 'tr'>;
