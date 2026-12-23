// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Potion: {
    harmfulTitle: 'Lọ thuốc có hại!',
    beneficialTitle: 'Lọ thuốc có lợi',
    yes: 'Có, tôi biết mình đang làm gì',
    no: 'Không, tôi đổi ý rồi',
    sureDrink:
      'Bạn có chắc bạn muốn uống nó không? Trong đa số trường hợp bạn nên ném các lọ thuốc như thế này vào kẻ địch.',
    sureThrow: 'Bạn có chắc bạn muốn ném nó không? Trong đa số trường hợp việc uống nó là hợp lý.',
    shatter: 'Lọ vỡ tan, chất lỏng màu {color} văng ra vô hại',
    unknownName: 'thuốc màu {color}',
    unknownInfo:
      'Bình này chứa chất lỏng xoáy màu {color}. Ai biết nó sẽ làm gì khi uống hoặc ném?',
    colors: {
      turquoise: 'ngọc lam',
      crimson: 'đỏ thẫm',
      azure: 'xanh da trời',
      jade: 'ngọc bích',
      golden: 'vàng kim',
      magenta: 'hồng cánh sen',
      charcoal: 'than chì',
      ivory: 'ngà',
      amber: 'hổ phách',
      bistre: 'nâu đen',
      indigo: 'chàm',
      silver: 'bạc',
    },
  },
  PotionOfExperience: {
    name: 'thuốc kinh nghiệm',
    desc: 'Kinh nghiệm được tích lũy từ vô số trận chiến được cô đọng thành dạng lỏng, thứ thuốc này sẽ ngay lập tức tăng cấp độ kinh nghiệm của bạn.',
  },
  PotionOfFrost: {
    name: 'thuốc băng giá',
    desc: 'Khi tiếp xúc với không khí, hóa chất này sẽ bay hơi thành một đám mây băng giá, khiến mọi sinh vật chạm vào bị đóng băng tại chỗ, không thể hành động hay di chuyển.',
  },
  PotionOfHealing: {
    name: 'thuốc hồi phục',
    desc: 'Một loại thần dược hồi đầy máu ngay lập tức và giải độc.',
    apply: 'Vết thương của bạn đã hồi phục hoàn toàn.',
  },
  PotionOfInvisibility: {
    name: 'thuốc tàng hình',
    desc: 'Uống thuốc này sẽ khiến bạn tạm thời tàng hình. Khi đang tàng hình, kẻ địch không nhìn thấy bạn. Tấn công kẻ địch, cũng như dùng đũa phép hay cuộn giấy ngay trước mắt chúng, sẽ làm mất hiệu ứng.',
    apply: 'Bạn thấy tay mình trở nên vô hình!',
  },
  PotionOfLevitation: {
    name: 'thuốc bay',
    desc: 'Uống chất lỏng kỳ lạ này sẽ khiến bạn lơ lửng trên không, có thể trôi nhẹ nhàng qua các bẫy. Tuy nhiên, lửa và khí độc lấp đầy không khí và không thể tránh được khi đang bay.',
    apply: 'Bạn bay lên không trung!',
  },
  PotionOfLiquidFlame: {
    name: 'thuốc lửa lỏng',
    desc: 'Bình này chứa một hợp chất không ổn định và sẽ bốc cháy dữ dội khi tiếp xúc với không khí bên ngoài.',
  },
  PotionOfMight: {
    name: 'thuốc cường lực',
    apply: 'Sức mạnh mới tràn qua cơ thể bạn.',
    desc: 'Chất lỏng mạnh mẽ này chảy khắp cơ bắp, tăng vĩnh viễn sức mạnh của bạn thêm một điểm và máu thêm năm điểm.',
    status: '+1 sức mạnh, +5 máu',
  },
  PotionOfMindVision: {
    name: 'thuốc tâm nhãn',
    desc: 'Sau khi uống thứ này, tâm trí của bạn sẽ trở nên hòa hợp với dấu hiệu tâm linh của những sinh vật ở xa, cho phép bạn cảm nhận được những sự hiện diện sinh học qua các bức tường. Ngoài ra lọ thuốc này sẽ cho phép bạn nhìn xuyên qua các bức tường và cửa ở gần.',
    others: 'Bằng một cách nào đó bạn cảm nhận được tâm trí của các sinh vật khác!',
    alone:
      'Bằng một cách nào đó bạn có thể biết là ngay lúc này bạn đang ở một mình trong tầng này.',
  },
  PotionOfParalyticGas: {
    name: 'thuốc khí gây tê liệt',
    desc: 'Khi tiếp xúc với không khí bên ngoài, chất lỏng trong bình này sẽ hóa thành một đám khói màu vàng gây tê. Bất cứ ai hít phải đám khí sẽ bị tê liệt ngay lập tức, không thể di chuyển trong một khoảng thời gian sau khi đám mây tan đi. Vật này có thể được ném vào kẻ địch ở xa để bắt chúng ở trong hiệu ứng của khí.',
  },
  PotionOfPurity: {
    name: 'thuốc thanh tẩy',
    desc: 'Chất này sẽ nhanh chóng trung hòa tất cả các loại khí độc hại trong khu vực ảnh hưởng. Uống nó sẽ cho bạn một sự miễn dịch tạm thời đối với các loại khí đó.',
    freshness: 'Bạn cảm nhận được sự trong lành kỳ lạ trong không khí.',
    noSmell: 'Bạn đã ngừng cảm nhận được mùi hương nào cả!',
  },
  PotionOfStrength: {
    name: 'thuốc sức mạnh',
    desc: 'Chất lỏng mạnh mẽ này sẽ đi qua các cơ bắp của bạn, vĩnh viễn tăng sức mạnh của bạn lên một điểm.',
    apply: 'Sức mạnh mới mẻ tràn ngập cơ thể bạn.',
    status: '+1 sức mạnh',
  },
  PotionOfToxicGas: {
    name: 'thuốc khí độc',
    desc: 'Tháo nút hoặc làm vỡ lọ thủy tinh nén này sẽ khiến chất chứa bên trong nó phát nổ thành một đám mây khí độc màu xanh lá chết người. Bạn có thể chọn ném lọ thuốc này vào các kẻ địch ở xa thay vì mở nó bằng tay.',
  },
} satisfies Translation<typeof en, 'vi'>;
