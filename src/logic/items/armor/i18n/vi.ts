// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Armor: {
    equipCursed: '{item} của bạn siết chặt quanh người, đau điếng',
    identify: 'giờ bạn đã đủ quen với {item} để nhận diện nó. Đó là {result}.',
    broken: '{item} hỏng :{str}',
    incompatible: 'Sự tương tác giữa các loại phép khác nhau đã xóa mất khắc ấn trên áo giáp này!',
    enchanted: 'Nó đã được phù phép.',
    absorb: '\n\nBộ giáp này ({name}) hấp thụ tối đa {absorb} điểm sát thương mỗi đòn. ',
    encumberedWorn:
      '\n\nDo không đủ sức mạnh, tốc độ di chuyển và khả năng phòng thủ của bạn bị giảm. ',
    encumberedUnworn:
      '\n\nDo không đủ sức mạnh, mặc bộ giáp này sẽ làm giảm tốc độ di chuyển và khả năng phòng thủ của bạn. ',
    typical:
      '\n\nThông thường, {name} hấp thụ tối đa {absorb} điểm sát thương mỗi đòn và cần {str} điểm sức mạnh. ',
    tooHeavy: 'Có lẽ bộ giáp này quá nặng đối với bạn. ',
    wearing: '\n\nBạn đang mặc {name}.',
    wearingCursed: '\n\nBạn đang mặc {name}, và vì nó bị nguyền nên bạn không thể cởi ra.',
    lurking: '\n\nBạn cảm thấy một thứ ma thuật hiểm ác đang ẩn trong {name}.',
  },
  ClassArmor: {
    lowHealth: 'Sức khỏe của bạn quá thấp!',
    notEquipped: 'Bạn cần phải mặc bộ giáp này để sử dụng được sức mạnh đặc biệt của nó!',
    info: 'Cái này trông tuyệt vời!',
  },
  ClothArmor: {
    name: 'áo giáp vải',
    info: 'Bộ giáp nhẹ này cung cấp sự bảo vệ cơ bản.',
  },
  HuntressArmor: {
    noEnemies: 'Không có kẻ địch trong tầm nhìn',
    notHuntress: 'Chỉ nữ thợ săn mới dùng được bộ giáp này!',
    name: 'áo choàng nữ thợ săn',
    info: 'Mặc áo choàng này, nữ thợ săn có thể tạo ra một loạt dao ma xòe hình quạt. Mỗi con dao nhắm vào một kẻ địch trong tầm nhìn, gây sát thương tùy theo vũ khí cận chiến đang trang bị.',
  },
  LeatherArmor: {
    name: 'áo giáp da',
    info: 'Áo giáp được làm từ da quái vật đã thuộc. Không nhẹ như áo giáp vải nhưng cung cấp sự bảo vệ tốt hơn.',
  },
  MageArmor: {
    notMage: 'Chỉ pháp sư mới dùng được bộ giáp này!',
    name: 'áo choàng pháp sư',
    info: 'Mặc chiếc áo choàng lộng lẫy này, pháp sư có thể niệm phép đất nóng chảy: mọi kẻ địch trong tầm nhìn sẽ bốc cháy và đồng thời không thể di chuyển.',
  },
  MailArmor: {
    name: 'áo giáp xích',
    info: 'Các dây xích bằng kim loại đan vào nhau, tạo nên một bộ áo giáp cứng cáp nhưng linh hoạt.',
  },
  PlateArmor: {
    name: 'áo giáp tấm',
    info: 'Những tấm kim loại to lớn được ghép lại với nhau thành một bộ giáp cung cấp sự bảo vệ vô đối cho bất cứ nhà thám hiểm nào đủ sức để trang bị sức nặng kinh khủng của nó.',
  },
  RogueArmor: {
    fov: 'Bạn chỉ có thể nhảy đến một vị trí trống trong tầm nhìn của bạn.',
    notRogue: 'Chỉ kẻ cướp mới dùng được bộ giáp này!',
    name: 'trang phục kẻ cướp',
    prompt: 'Chọn một vị trí để nhảy đến',
    info: 'Mặc bộ đồ tối màu này, kẻ cướp có thể thực hiện một mánh gọi là "bom khói" (tuy không dùng chất nổ thật): làm mù những kẻ địch đang nhìn thấy mình rồi nhảy sang chỗ khác.',
  },
  ScaleArmor: {
    name: 'áo giáp vảy',
    info: 'Những chiếc vảy kim loại được may lên một chiếc áo da, tạo ra một bộ giáp linh hoạt nhưng vẫn có tính bảo vệ.',
  },
  WarriorArmor: {
    notWarrior: 'Chỉ chiến binh mới dùng được giáp này!',
    name: 'bộ giáp chiến binh',
    prompt: 'Chọn vị trí để nhảy đến',
    info: 'Tuy trông nặng nề, bộ giáp này cho phép chiến binh thực hiện cú nhảy anh dũng đến vị trí đã chọn, giáng xuống làm choáng mọi kẻ địch xung quanh.',
  },
} satisfies Translation<typeof en, 'vi'>;
