// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Boomerang: {
    name: 'bumerang',
    info: 'Ném vào kẻ địch, món vũ khí bằng gỗ dẹt và cong này sẽ quay về tay người ném.',
  },
  CurareDart: {
    name: 'phi tiêu tẩm curare',
    info: 'Những mũi phi tiêu nhỏ hiểm ác này không gây nhiều sát thương, nhưng có thể làm mục tiêu tê liệt, bất lực và bất động trong một lúc.',
  },
  Dart: {
    name: 'phi tiêu',
    info: 'Những mũi nhọn kim loại đơn giản này được cân để bay thẳng, chỉ cần vẩy cổ tay là cắm vào con mồi.',
  },
  IncendiaryDart: {
    name: 'phi tiêu gây cháy',
    info: 'Đầu nhọn của mỗi phi tiêu này được thiết kế để ghim vào mục tiêu trong khi các hợp chất không ổn định buộc dọc theo chiều dài của nó bùng nổ thành những ngọn lửa rực rỡ.',
  },
  Javelin: {
    name: 'lao',
    info: 'Thanh kim loại này được cân sao cho mũi nhọn ở đầu luôn hướng về trước khi bay trong không khí.',
  },
  MissileWeapon: {
    title: 'Vũ khí ném',
    yes: 'Có, tôi biết mình đang làm gì',
    no: 'Không, tôi đổi ý rồi',
    sure: 'Bạn có thực sự muốn trang bị nó như vũ khí cận chiến không?',
    average: '\n\nSát thương trung bình của vũ khí này bằng {damage} điểm mỗi lần đánh. ',
    encumbered: 'Do không đủ sức mạnh, độ chính xác và tốc độ tấn công của bạn với {name} bị giảm.',
    strong: 'Nhờ sức mạnh dư thừa, sát thương đòn đánh của bạn với {name} được tăng lên.',
    held: '\n\nBạn giữ {name} sẵn sàng.',
  },
  Shuriken: {
    name: 'shuriken',
    info: 'Những miếng kim loại hình ngôi sao với lưỡi sắc như dao cạo, gây sát thương đáng kể khi trúng đích. Có thể ném chúng với tốc độ rất nhanh.',
  },
  Tamahawk: {
    name: 'rìu tomahawk',
    info: 'Chiếc rìu ném này không nặng lắm, nhưng vẫn cần sức mạnh đáng kể mới dùng hiệu quả được.',
  },
} satisfies Translation<typeof en, 'vi'>;
