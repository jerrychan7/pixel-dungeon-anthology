// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  MeleeWeapon: {
    intro: {
      plain: 'Vũ khí này ({name}) thuộc loại cận chiến bậc {tier}. ',
      upgraded: 'Vũ khí này ({name}) thuộc loại cận chiến bậc {tier} đã nâng cấp. ',
      degraded: 'Vũ khí này ({name}) thuộc loại cận chiến bậc {tier} đã xuống cấp. ',
      broken: 'Vũ khí này ({name}) thuộc loại cận chiến bậc {tier} đã hỏng. ',
    },
    damage: 'Sát thương trung bình là {damage} điểm mỗi lần đánh. ',
    typicalDamage:
      'Sát thương trung bình thông thường là {damage} điểm mỗi đòn và thường cần {str} điểm sức mạnh. ',
    tooHeavy: 'Có lẽ vũ khí này quá nặng với bạn. ',
    balance: {
      fast: 'Đây là một vũ khí khá nhanh. ',
      slow: 'Đây là một vũ khí khá chậm. ',
      accurate: 'Đây là một vũ khí khá chính xác. ',
      inaccurate: 'Đây là một vũ khí khá thiếu chính xác. ',
      fastAccurate: 'Đây là một vũ khí khá nhanh và chính xác. ',
      fastInaccurate: 'Đây là một vũ khí khá nhanh nhưng thiếu chính xác. ',
      slowAccurate: 'Đây là một vũ khí khá chậm nhưng chính xác. ',
      slowInaccurate: 'Đây là một vũ khí khá chậm và thiếu chính xác. ',
    },
    balancedSpeed: 'Nó đã được cân chỉnh để nhanh hơn. ',
    balancedAccuracy: 'Nó đã được cân chỉnh để chính xác hơn. ',
    enchanted: 'Nó đã được phù phép.',
    encumbered:
      '\n\nVì sức mạnh không đủ, độ chính xác và tốc độ tấn công của bạn với {name} này bị giảm.',
    strong: '\n\nDo sức mạnh dư thừa, sát thương tấn công của bạn với {name} này được tăng lên.',
    held: '\n\nBạn giữ {name} sẵn sàng.',
    heldCursed: '\n\nBạn cầm sẵn {name}, và vì nó bị nguyền, bạn không sao buông ra được.',
    lurking: '\n\nBạn có thể cảm thấy một thứ phép hiểm ác đang ẩn nấp trong {name}.',
  },
  BattleAxe: {
    name: 'rìu chiến',
    info: 'Lưỡi rìu thép khổng lồ của chiếc rìu chiến này dồn sức nặng đáng kể vào mỗi cú bổ.',
  },
  Dagger: {
    name: 'dao găm',
    info: 'Một con dao găm sắt đơn giản với cán gỗ đã mòn nhẵn.',
  },
  Glaive: {
    name: 'đại đao',
    info: 'Một món binh khí cán dài có lưỡi kiếm gắn ở đầu cán.',
  },
  Knuckles: {
    name: 'tay gấu sắt',
    info: 'Một miếng sắt được uốn cho vừa khít quanh các khớp ngón tay.',
  },
  Longsword: {
    name: 'kiếm dài',
    info: 'Lưỡi kiếm đồ sộ này gây sát thương nặng nề bằng cách dồn hết sức nặng vào mỗi nhát chém.',
  },
  Mace: {
    name: 'chùy',
    info: 'Phần đầu sắt của vũ khí này gây sát thương đáng kể.',
  },
  Quarterstaff: {
    name: 'trường côn',
    info: 'Một cây gậy gỗ cứng, hai đầu của nó được bọc bằng sắt.',
  },
  ShortSword: {
    selectWeapon: 'Chọn một vũ khí để nâng cấp',
    reforged: 'bạn đã rèn lại thanh kiếm ngắn để nâng cấp {item}',
    notBoomerang: 'bạn không thể nâng cấp bumerang theo cách này',
    name: 'kiếm ngắn',
    info: 'Nó quả thật khá ngắn, chỉ dài hơn dao găm vài inch.',
  },
  Spear: {
    name: 'giáo',
    info: 'Một cán gỗ mảnh có đầu bịt sắt nhọn.',
  },
  Sword: {
    name: 'kiếm',
    info: 'Lưỡi thép sắc như dao cạo sáng loáng đầy vững dạ.',
  },
  WarHammer: {
    name: 'búa chiến',
    info: 'Ít sinh vật nào chịu nổi đòn giáng nghiền nát của khối chì và thép đồ sộ này, nhưng chỉ những nhà thám hiểm mạnh nhất mới dùng nó hiệu quả được.',
  },
} satisfies Translation<typeof en, 'vi'>;
