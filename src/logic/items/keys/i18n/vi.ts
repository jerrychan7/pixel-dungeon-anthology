// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  GoldenKey: {
    name: 'chìa khoá vàng',
    info: 'Những khía trên chiếc chìa khóa vàng này rất nhỏ và tinh xảo. Có lẽ nó có thể mở ổ khóa của một chiếc rương nào đó?',
  },
  IronKey: {
    fromDepth: 'chìa khóa sắt ở tầng {depth}',
    name: 'chìa khoá sắt',
    info: 'Các vết khía trên chiếc chìa khóa sắt cổ này đã bị mòn nhiều; dây móc da của nó đã mòn theo thời gian. Liệu nó sẽ mở cánh cửa nào?',
  },
  SkeletonKey: {
    name: 'chìa khoá xương',
    info: 'Cái chìa khóa này trông rất nghiêm trọng: đầu nó được đúc hình cái sọ. Có lẽ nó có thể mở được cánh cửa quan trọng nào đó.',
  },
} satisfies Translation<typeof en, 'vi'>;
