// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Keyring: {
    name: 'vòng chìa khóa',
    info: 'Đây là một vòng khóa đồng, cho phép bạn giữ tất cả chìa khóa riêng biệt khỏi những vật phẩm khác.',
  },
  ScrollHolder: {
    name: 'ống đựng cuộn giấy',
    info: 'Bạn có thể đặt bất kỳ số lượng cuộn giấy nào vào chiếc hộp hình ống này. Nó tiết kiệm chỗ trong ba lô của bạn và bảo vệ các cuộn giấy khỏi lửa.',
  },
  SeedPouch: {
    name: 'túi hạt giống',
    info: 'Chiếc túi nhung nhỏ này đựng được bao nhiêu hạt giống cũng được. Rất tiện.',
  },
  WandHolster: {
    name: 'bao đựng đũa phép',
    info: 'Chiếc bao thon gọn này làm bằng da một loài thú lạ. Nó cho phép mang gọn tối đa {size} đũa phép.',
  },
} satisfies Translation<typeof en, 'vi'>;
