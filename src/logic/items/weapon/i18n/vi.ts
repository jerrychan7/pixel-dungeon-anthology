// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7），为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Weapon: {
    identify: 'Giờ bạn đã đủ quen với {item} để nhận diện nó. Đó là {result}.',
    incompatible:
      'Sự tương tác của các loại phép thuật khác nhau đã vô hiệu phù phép trên vũ khí này!',
    broken: '{item} hỏng :{str}',
  },
} satisfies Translation<typeof en, 'vi'>;
