// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Scroll: {
    blinded: 'Bạn không thể đọc một cuộn giấy khi bị mù.',
    unknownName: 'cuộn giấy "{rune}"',
    unknownInfo:
      'Tờ giấy da này phủ đầy chữ không thể giải mã, và mang tiêu đề là chữ rune {rune}. Ai biết đọc to lên sẽ xảy ra chuyện gì?',
  },
  InventoryScroll: {
    warning: 'Bạn có chắc muốn hủy việc dùng cuộn giấy này không? Nó vẫn sẽ bị tiêu hao.',
    yes: 'Có, tôi chắc chắn',
    no: 'Không, tôi đổi ý rồi',
    title: 'Chọn một vật phẩm',
  },
  ScrollOfChallenge: {
    name: 'cuộn giấy Khiêu chiến',
    roar: 'Cuộn giấy phát ra tiếng gầm thách thức vang dội khắp hầm ngục!',
    info: 'Khi đọc to, cuộn giấy này sẽ giải phóng một tiếng gầm thách thức đánh thức tất cả quái vật và cảnh báo chúng về vị trí của người đọc.',
  },
  ScrollOfEnchantment: {
    glows: '{item} của bạn phát sáng trong bóng tối',
    name: 'cuộn giấy Phù phép',
    title: 'Chọn một vật phẩm có thể phù phép',
    info: 'Cuộn giấy này có thể truyền vào vũ khí hoặc áo giáp một phù phép ngẫu nhiên, ban cho nó sức mạnh đặc biệt.',
  },
  ScrollOfIdentify: {
    name: 'cuộn giấy Nhận diện',
    title: 'Chọn một vật phẩm để nhận diện',
    itIs: 'Đó là {item}',
    info: 'Vĩnh viễn tiết lộ tất cả bí mật của một vật phẩm duy nhất.',
  },
  ScrollOfLullaby: {
    name: 'cuộn giấy Hát ru',
    melody: 'Cuộn giấy phát ra giai điệu dịu dàng.',
    one: 'Cuộn giấy vang lên giai điệu dịu dàng và {name} đã chìm vào giấc ngủ!',
    many: 'Cuộn giấy phát ra giai điệu êm dịu và quái vật ngủ say!',
    info: 'Một giai điệu êm dịu sẽ đưa tất cả sinh vật trong tầm nhìn của bạn vào giấc ngủ sâu, cho bạn cơ hội trốn thoát hoặc tấn công bất ngờ.',
  },
  ScrollOfMagicMapping: {
    layout: 'Giờ bạn đã biết rõ về bố cục tầng.',
    name: 'cuộn giấy Bản đồ Ma thuật',
    info: 'Khi đọc cuộn giấy này, một hình ảnh rõ như pha lê sẽ khắc vào trí nhớ, cho bạn biết chính xác bố cục của tầng và hé lộ mọi bí mật ẩn giấu. Vị trí của vật phẩm và sinh vật vẫn không biết được.',
  },
  ScrollOfMirrorImage: {
    name: 'cuộn giấy Ảnh phản chiếu',
    info: 'Lời chú trên cuộn này sẽ tạo ra những bản sao ảo của người đọc, chúng sẽ đuổi theo kẻ địch.',
  },
  ScrollOfPsionicBlast: {
    name: 'cuộn giấy Chấn động Tâm linh',
    info: 'Cuộn giấy này chứa năng lượng hủy diệt, có thể dẫn truyền bằng tâm linh để gây sát thương cực lớn lên mọi sinh vật trong tầm nhìn. Một tia sáng đi kèm sẽ tạm thời làm mù tất cả trong vùng ảnh hưởng, kể cả người đọc.',
  },
  ScrollOfRecharging: {
    name: 'cuộn giấy Nạp năng lượng',
    nothing: 'một luồng năng lượng chạy qua túi của bạn, nhưng không có gì xảy ra',
    info: 'Sức mạnh ma thuật thô bị giam trong tờ giấy da này khi được giải phóng sẽ nạp đầy mọi đũa phép của người đọc.',
    charged: {
      one: 'một luồng năng lượng chạy qua túi của bạn, nạp lại đũa phép của bạn',
      other: 'một luồng năng lượng chạy qua túi của bạn, nạp lại các đũa phép của bạn',
    },
  },
  ScrollOfRemoveCurse: {
    cleansed: 'Túi của bạn lóe lên ánh sáng thanh tẩy, và một luồng năng lượng hiểm ác tan đi.',
    notCleansed: 'Túi của bạn lóe lên ánh sáng thanh tẩy, nhưng không có gì xảy ra.',
    name: 'cuộn giấy Giải nguyền',
    info: 'Câu thần chú trên cuộn giấy này sẽ ngay lập tức loại bỏ khỏi vũ khí, giáp, nhẫn và vật phẩm mang theo của người đọc bất kỳ bùa mê ác độc nào có thể ngăn người đeo tháo chúng ra.',
  },
  ScrollOfTeleportation: {
    teleported: 'Trong một cái chớp mắt bạn đã được dịch chuyển đến một địa điểm khác của tầng.',
    noTeleport: 'Sức mạnh ma pháp của nơi này ngăn cản việc dịch chuyển của bạn!',
    name: 'cuộn giấy Dịch chuyển',
    info: 'Phép trên tờ giấy da này lập tức đưa người đọc đến một chỗ ngẫu nhiên trên tầng. Có thể dùng nó để thoát hiểm, nhưng người đọc xui xẻo có khi lại rơi vào chỗ còn nguy hiểm hơn.',
  },
  ScrollOfTerror: {
    name: 'cuộn giấy Khiếp sợ',
    flash: 'Cuộn giấy phát ra một ánh sáng đỏ chớp nhoáng rực rỡ.',
    one: 'Cuộn giấy phát ra một ánh sáng đỏ chớp nhoáng rực rỡ và {name} bỏ chạy!',
    many: 'Cuộn giấy phát ra một ánh sáng đỏ chớp nhoáng rực rỡ và những con quái vật bỏ chạy!',
    info: 'Một nhát chớp ánh sáng đỏ sẽ bao phủ tất cả sinh vật trong tầm nhìn của bạn với nỗi sợ hãi, khiến chúng quay lưng chạy trốn. Tấn công một kẻ địch đang bỏ chạy sẽ xóa bỏ hiệu ứng này.',
  },
  ScrollOfUpgrade: {
    looksBetter: '{item} của bạn giờ trông khá hơn hẳn',
    name: 'cuộn giấy Nâng cấp',
    title: 'Chọn một vật phẩm để nâng cấp',
    info: 'Cuộn giấy này nâng cấp một vật phẩm, làm nó tốt hơn. Đũa phép sẽ mạnh hơn và có thêm lượt dùng; vũ khí sẽ gây nhiều sát thương hơn hoặc đánh trúng thường xuyên hơn; áo giáp sẽ đỡ được thêm đòn; tác dụng của nhẫn lên người đeo sẽ mạnh lên. Vũ khí và giáp cũng cần ít sức mạnh hơn, và mọi lời nguyền trên vật phẩm sẽ được gỡ bỏ.',
  },
  ScrollOfWipeOut: {
    blinded: 'Bạn không thể đọc một cuộn giấy khi bị mù.',
    name: 'cuộn giấy Quét sạch',
    info: 'Đọc cuộn giấy này để giải phóng cơn thịnh nộ của các linh hồn hầm ngục, giết mọi thứ trên tầng hiện tại. À, gần như mọi thứ. Một số sinh vật hùng mạnh hơn có thể không bị ảnh hưởng.',
  },
} satisfies Translation<typeof en, 'vi'>;
