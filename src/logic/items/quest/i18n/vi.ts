// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  CorpseDust: {
    name: 'bụi xác chết',
    info: 'Cục bụi xác chết bề ngoài không khác gì một cục bụi thường. Thế nhưng không hiểu sao bạn biết rằng nên vứt nó đi càng sớm càng tốt.',
  },
  DarkGold: {
    name: 'quặng vàng tối',
    info: 'Thứ kim loại này được gọi là tối không phải vì màu của nó (màu nó không khác với thứ vàng thường), mà là vì nó tan chảy dưới ánh mặt trời, khiến cho nó vô dụng trên mặt đất.',
  },
  DriedRose: {
    name: 'hoa hồng khô',
    info: 'Đóa hồng đã khô từ lâu, vậy mà không hiểu sao vẫn còn nguyên mọi cánh.',
  },
  DwarfToken: {
    name: 'thẻ người lùn',
    info: 'Nhiều người lùn và một số những tạo vật to lớn của họ mang theo những mảnh kim loại nhỏ bí ẩn này. Có lẽ chúng là đồ trang sức hoặc có lẽ là một dạng thẻ định danh. Người lùn thật là những kẻ kỳ lạ.',
  },
  PhantomFish: {
    name: 'cá ma',
    invisible: 'Bạn thấy tay mình trở nên vô hình!',
    info: 'Con cá nhỏ trong suốt này ở ngoài không khí đã khó thấy. Trong nước thì nó gần như vô hình.',
  },
  Pickaxe: {
    noVein: 'Không có mạch vàng tối gần bạn để khai thác',
    name: 'cuốc chim',
    info: 'Đây là một công cụ lớn và chắc chắn dùng để đập đá. Có lẽ cũng dùng làm vũ khí được.',
  },
  RatSkull: {
    name: 'hộp sọ chuột khổng lồ',
    info: 'Nó có thể là một chiến lợi phẩm săn bắn đẹp, nhưng mùi quá hôi nên không treo lên tường được.',
  },
} satisfies Translation<typeof en, 'vi'>;
