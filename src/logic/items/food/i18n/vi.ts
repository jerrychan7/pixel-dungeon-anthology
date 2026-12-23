// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ChargrilledMeat: {
    name: 'thịt nướng cháy',
    info: 'Nó trông như một lát thịt nướng không tệ.',
  },
  Food: {
    eaten: 'Món đó ngon thật!',
    name: 'khẩu phần thức ăn',
    info: 'Không có gì xa hoa ở đây: thịt khô, một ít bánh quy - vài thứ như thế.',
  },
  FrozenCarpaccio: {
    name: 'thịt đông lạnh',
    invisible: 'Bạn thấy tay mình trở nên vô hình!',
    harden: 'Bạn cảm thấy da mình cứng lại!',
    refresh: 'Sảng khoái!',
    better: 'Bạn cảm thấy khá hơn!',
    info: 'Một miếng thịt sống đông lạnh. Chỉ có thể ăn bằng cách cắt thành lát mỏng. Ăn kiểu này thì lại ngon bất ngờ.',
  },
  MysteryMeat: {
    name: 'thịt bí ẩn',
    eaten: 'Món đó có vị... lạ thật.',
    hot: 'Ối nó nóng quá!',
    legs: 'Bạn không thể cảm nhận được đôi chân của mình!',
    notWell: 'Bạn cảm thấy không ổn lắm.',
    stuffed: 'Bạn đã ăn no.',
    info: 'Bạn tự chịu rủi ro khi ăn!',
  },
  OverpricedRation: {
    name: 'phần thực phẩm giá cao bất hợp lý',
    eaten: 'Món đó ăn tạm ổn.',
    info: 'Nó trông giống hệt khẩu phần thức ăn bình thường nhưng nhỏ hơn.',
  },
  Pasty: {
    name: 'bánh pasty',
    info: 'Đây là bánh pasty Cornwall chính hiệu với nhân thịt bò và khoai tây truyền thống.',
  },
} satisfies Translation<typeof en, 'vi'>;
