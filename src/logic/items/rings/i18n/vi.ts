// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Ring: {
    identify: 'giờ bạn đã đủ quen với {item} để nhận diện nó. Đó là {result}.',
    unequipTitle: 'Tháo một chiếc nhẫn',
    unequipMessage: 'Bạn chỉ có thể đeo hai chiếc nhẫn cùng lúc. Hãy tháo một chiếc đang đeo.',
    known: 'Đây là {item}',
    tightens: '{item} của bạn siết chặt ngón tay, đau điếng',
    broken: '{item} hỏng',
    unknownName: 'nhẫn {gem}',
    unknownInfo:
      'Chiếc vòng kim loại này gắn một viên {gem} lớn lấp lánh trong bóng tối. Ai biết đeo vào sẽ có tác dụng gì?',
    onFinger: '{desc}\n\nBạn đang đeo {name}.',
    onFingerCursed: '{desc}\n\nBạn đang đeo {name}, và vì nó bị nguyền nên bạn không thể tháo ra.',
    lurking: '{desc}\n\nBạn có thể cảm thấy một phép thuật độc ác ẩn mình bên trong {name}.',
    gems: {
      diamond: 'kim cương',
      opal: 'opal',
      garnet: 'ngọc hồng lựu',
      ruby: 'hồng ngọc',
      amethyst: 'thạch anh tím',
      topaz: 'hoàng ngọc',
      onyx: 'hắc ngọc',
      tourmaline: 'tourmaline',
      emerald: 'lục bảo',
      sapphire: 'lam bảo ngọc',
      quartz: 'thạch anh',
      agate: 'mã não',
    },
  },
  RingOfAccuracy: {
    name: 'Nhẫn Chính xác',
    info: 'Chiếc nhẫn này tăng khả năng đánh trúng kẻ địch của bạn.',
  },
  RingOfDetection: {
    name: 'Nhẫn Phát hiện',
    info: 'Đeo nhẫn này giúp nhận ra những bí mật ẩn giấu - bẫy và cửa bí mật - mà không cần mất thời gian tìm kiếm. Nhẫn Phát hiện xuống cấp sẽ làm cùn giác quan của bạn, khiến bạn khó nhận ra bí mật hơn ngay cả khi chủ động tìm.',
  },
  RingOfElements: {
    name: 'Nhẫn Nguyên tố',
    info: 'Chiếc nhẫn này giúp kháng lại các nguyên tố khác nhau, chẳng hạn như lửa, điện, khí độc, v.v. Nó cũng làm giảm thời gian chịu các hiệu ứng bất lợi.',
  },
  RingOfEvasion: {
    name: 'Nhẫn Né tránh',
    info: 'Nhẫn này tăng cơ hội né tránh tấn công của kẻ địch.',
  },
  RingOfHaggler: {
    name: 'Nhẫn Thương gia',
    info: 'Thực ra chiếc nhẫn này không cung cấp bất kỳ hiệu ứng ma thuật nào, nhưng nó cho các chủ cửa hàng và người bán thấy rằng người đeo là thành viên của Hội Đạo Chích. Thông thường họ sẵn sàng giảm giá để đổi lấy sự miễn trừ tạm thời. Nâng cấp nhẫn này sẽ không mang lại thêm bất kỳ lợi ích nào.',
  },
  RingOfHaste: {
    name: 'Nhẫn Nhanh nhẹn',
    info: 'Chiếc nhẫn này tăng tốc dòng thời gian của người đeo, giúp thực hiện mọi hành động nhanh hơn một chút.',
  },
  RingOfHerbalism: {
    name: 'Nhẫn Thảo dược',
    info: 'Nhẫn này tăng cơ hội thu thập sương mai và hạt giống từ cỏ bị giẫm đạp.',
  },
  RingOfMending: {
    name: 'Nhẫn Chữa lành',
    info: 'Nhẫn này tăng cường khả năng tái sinh của cơ thể, cho phép hồi phục sức khỏe đã mất ở tốc độ nhanh hơn. Nhẫn xuống cấp sẽ giảm hoặc thậm chí dừng lại quá trình tái sinh tự nhiên.',
  },
  RingOfPower: {
    name: 'Nhẫn Quyền năng',
    info: 'Đũa phép của bạn sẽ mạnh hơn trong trường năng lượng tỏa ra từ chiếc nhẫn này. Nhẫn Quyền năng xuống cấp thì ngược lại, làm đũa phép yếu đi.',
  },
  RingOfSatiety: {
    name: 'Nhẫn No đủ',
    info: 'Đeo nhẫn này, bạn có thể nhịn ăn lâu hơn. Nhẫn No đủ xuống cấp sẽ gây tác dụng ngược lại.',
  },
  RingOfShadows: {
    name: 'Nhẫn Bóng tối',
    info: 'Kẻ địch sẽ khó nhận ra bạn hơn khi bạn đeo nhẫn này. Nhẫn Bóng tối xuống cấp sẽ báo động cho kẻ địch mà lẽ ra chúng không hề để ý đến sự hiện diện của bạn.',
  },
  RingOfThorns: {
    name: 'Nhẫn Gai',
    info: 'Dù chiếc nhẫn này không cung cấp gai thật, kẻ địch tấn công bạn sẽ tự bị thương bởi một phần nhỏ của sát thương nó gây ra. Nâng cấp nhẫn này sẽ không mang lại thêm bất kỳ ưu đãi nào.',
  },
} satisfies Translation<typeof en, 'vi'>;
