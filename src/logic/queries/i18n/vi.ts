// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    crystalChest: 'Rương pha lê',
    inside: 'Bạn có thể thấy {item} bên trong, nhưng để mở rương bạn cần một chìa khóa vàng.',
    unknown: 'Bạn không biết có gì ở đó.',
    nothing: 'Không có gì ở đây.',
    sale: 'BÁN: {item} - {price} vàng',
    chest: 'Rương',
    lockedChest: 'Rương bị khóa',
    tomb: 'Mộ',
    skeleton: 'Hài cốt',
    wontKnow: 'Bạn sẽ không biết cái gì ở trong cho đến khi bạn mở nó!',
    owner:
      'Ngôi mộ cổ này có thể chứa thứ gì đó hữu ích, nhưng chủ nhân của nó chắc chắn sẽ phản đối việc kiểm tra.',
    remains:
      'Đây là tất cả những gì còn lại từ một trong những người tiền nhiệm của bạn. Có lẽ nó đáng để kiểm tra xem có bất kỳ vật có giá trị nào không.',
    needKey:
      'Bạn sẽ không biết cái gì ở trong cho đến khi bạn mở nó! Nhưng để mở nó bạn cần một chiếc chìa khóa vàng.',
    mobStatus: '{status}.',
  },
  heroSheet: {
    title: 'Cấp {level} {className}',
  },
} satisfies Translation<typeof en, 'vi'>;
