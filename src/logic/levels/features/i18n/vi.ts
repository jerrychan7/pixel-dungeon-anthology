// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Sign: {
    deadEnd: 'Bạn đang làm gì ở đây?!',
    tip1: 'Đừng đánh giá quá cao sức mình, hãy dùng vũ khí và áo giáp mà bạn kham nổi.',
    tip2: 'Không phải tất cả các cánh cửa trong hầm ngục đều có thể nhìn thấy ngay từ đầu. Nếu bạn bị kẹt, hãy tìm các cánh cửa ẩn.',
    tip3: 'Hãy nhớ, tăng sức mạnh không phải cách duy nhất để dùng được trang bị tốt hơn. Bạn có thể đi đường khác: hạ yêu cầu sức mạnh của nó bằng cuộn giấy Nâng cấp.',
    tip4: 'Bạn có thể tiêu vàng ở các cửa hàng tại những tầng sâu hơn của hầm ngục. Cửa hàng đầu tiên ở tầng 6.',
    tip5: 'Cẩn thận Goo!',
    tip6: 'Pixel-Mart - mọi thứ bạn cần cho chuyến phiêu lưu thành công!',
    tip7: 'Hãy nhận diện thuốc và cuộn giấy càng sớm càng tốt. Đừng để đến lúc thật sự cần dùng mới làm.',
    tip8: 'Đói không đau, nhưng đói cực độ thì đau.',
    tip9: 'Đánh bất ngờ dễ trúng hơn. Ví dụ, bạn có thể phục kích kẻ địch sau cánh cửa đóng khi biết nó đang đến gần.',
    tip10: 'Đừng để Tengu thoát ra!',
    tip11: 'Pixel-Mart. Tiêu tiền. Sống lâu hơn.',
    tip12: 'Khi bạn bị nhiều quái vật tấn công cùng lúc, hãy cố rút lui sau một cánh cửa.',
    tip13: 'Nếu đang cháy mà bạn đang lơ lửng thì không thể dập lửa dưới nước được.',
    tip14: 'Giữ nhiều hơn một Ankh cùng lúc chẳng ích gì, vì khi hồi sinh bạn sẽ mất chúng.',
    tip15: 'NGUY HIỂM! Máy móc nặng có thể gây thương tích, mất chi hoặc tử vong!',
    tip16: 'Pixel-Mart. Cuộc sống an toàn hơn trong hầm ngục.',
    tip17: 'Khi nâng cấp vũ khí đã phù phép, phù phép đó có thể bị phá hủy.',
    tip18:
      'Vũ khí và áo giáp xuống cấp nhanh hơn đũa phép và nhẫn, nhưng cũng có nhiều cách sửa chúng hơn.',
    tip19: 'Cách duy nhất để có cuộn giấy Quét sạch là được các linh hồn hầm ngục ban tặng.',
    tip20: 'Không được mang vũ khí trước mặt Đức Vua!',
    tip21: 'Pixel-Mart. Giá đặc biệt cho những người săn quỷ!',
    burn: 'Khi bạn thử đọc tấm biển, nó bùng lên ngọn lửa xanh lục.',
  },
  Chasm: {
    title: 'Hố sâu',
    yes: 'Có, tôi biết tôi đang làm gì',
    no: 'Không, tôi đổi ý rồi',
    jump: 'Bạn có thật sự muốn nhảy xuống hố sâu không? Rất có thể bạn sẽ chết.',
    onDeath: 'Bạn chết vì rơi...',
  },
  AlchemyPot: {
    selectSeed: 'Chọn một hạt giống để ném',
  },
} satisfies Translation<typeof en, 'vi'>;
