// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Plant: {
    info: 'Ném hạt giống này vào nơi bạn muốn trồng {plant}.\n\n{desc}',
    seedOf: 'hạt cây {plant}',
  },
  Dreamweed: {
    name: 'Cỏ Mơ',
    desc: 'Khi bị chạm vào, Cỏ Mơ tiết ra một đám mây khí lấp lánh gây choáng váng.',
  },
  Earthroot: {
    name: 'Rễ đất',
    desc: 'Khi một sinh vật chạm vào Rễ đất, rễ của nó tạo ra một loại giáp tự nhiên bao quanh sinh vật đó.',
  },
  EarthrootArmor: {
    name: 'áo giáp thảo mộc',
  },
  Fadeleaf: {
    name: 'Lá biến mất',
    desc: 'Chạm vào một cây lá biến mất sẽ dịch chuyển bất kỳ sinh vật nào tới một nơi ngẫu nhiên trên tầng hiện tại.',
  },
  Firebloom: {
    name: 'Hoa lửa',
    desc: 'Khi bất cứ thứ gì chạm vào nó, nó sẽ bốc cháy với đám lửa dữ dội.',
  },
  Icecap: {
    name: 'Chỏm băng',
    desc: 'Khi bị chạm vào, Chỏm băng phun ra phấn hoa làm đóng băng mọi thứ xung quanh.',
  },
  Rotberry: {
    name: 'Rotberry',
    desc: 'Quả mọng trên bụi này có vị ngọt ngào, ngọt ngào như cái chết.',
    roar: 'Hạt giống phát ra tiếng gầm vang khắp hầm ngục!',
  },
  Sorrowmoss: {
    name: 'Rêu đau buồn',
    desc: 'Một cây rêu đau buồn là một cây hoa (không phải một cây rêu) với những cánh hoa sắc như dao, được phủ bằng một nọc độc chết người.',
  },
  Sungrass: {
    name: 'Cỏ mặt trời',
    desc: 'Cỏ mặt trời nổi tiếng nhờ nhựa cây có tác dụng chữa lành.',
  },
  SungrassHealth: {
    name: 'hồi phục thảo mộc',
  },
} satisfies Translation<typeof en, 'vi'>;
