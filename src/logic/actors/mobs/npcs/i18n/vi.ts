// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Bee: {
    name: 'ong vàng',
    desc: 'Tuy nhỏ bé, ong vàng bảo vệ chủ nhân rất dữ dội. Nhưng chúng không sống được lâu.',
  },
  Blacksmith: {
    name: 'Thợ rèn troll',
    gold1:
      'Này, người kia! Muốn làm việc có ích hả? Cầm lấy cái cuốc này và đào cho ta ít _quặng vàng tối_, _15 mảnh_ là đủ. Ý ngươi là sao, ta trả công bằng gì á? Đồ tham lam...\nThôi được, được rồi, ta không có tiền trả, nhưng ta có thể rèn giúp ngươi. Coi như ngươi may, quanh đây chỉ có ta là thợ rèn.',
    blood1:
      'Này, người kia! Muốn làm việc có ích hả? Cầm lấy cái cuốc này và dùng nó _giết một con dơi_, ta cần máu dơi dính trên đầu cuốc. Ý ngươi là sao, ta trả công bằng gì á? Đồ tham lam...\nThôi được, được rồi, ta không có tiền trả, nhưng ta có thể rèn giúp ngươi. Coi như ngươi may, quanh đây chỉ có ta là thợ rèn.',
    noPickaxe: 'Ngươi đùa ta đấy à? Cái cuốc của ta đâu?!',
    gold2: 'Quặng vàng tối. 15 mảnh. Thật đấy, khó đến thế à?',
    blood2: 'Ta đã bảo là ta cần máu dơi trên cái cuốc. Nhanh lên!',
    completed: 'Ồ, ngươi về rồi... Muộn còn hơn không.',
    getLost: 'Ta đang bận. Cút đi!',
    looksBetter: '{item} của bạn giờ trông khá hơn hẳn',
    differentItems: 'Chọn 2 vật phẩm khác nhau, đừng chọn một món hai lần!',
    sameType: 'Chọn 2 vật phẩm cùng loại!',
    identify: 'Ta phải biết mình đang làm với thứ gì, nhận diện chúng trước đã!',
    cursed: 'Ta không làm với đồ bị nguyền!',
    junk: 'Đây chỉ là đồ rác, chất lượng quá kém!',
    cannotReforge: 'Tôi không thể rèn lại các vật phẩm này!',
    desc: 'Thợ rèn troll này trông như mọi troll khác: cao và gầy, da giống đá cả về màu lẫn độ sần. Hắn đang hí hoáy với những dụng cụ nhỏ quá khổ so với người.',
  },
  Ghost: {
    name: 'hồn ma buồn',
    defenseVerb: 'né tránh',
    desc: 'Hồn ma này khá là lu mờ. Nó trông giống một vệt sáng mờ không hình dáng cụ thể với một khuôn mặt chứa đầy nỗi đau buồn.',
    rose1:
      'Chào bạn, nhà thám hiểm... Trước đây tôi cũng như bạn - mạnh mẽ và tự tin... Còn giờ tôi đã chết... Nhưng tôi không thể rời khỏi nơi này... Chừng nào chưa có lại _đóa hồng khô_ của mình... Nó rất quan trọng với tôi... Một con quái vật nào đó đã lấy nó khỏi thi thể tôi...',
    rose2: 'Làm ơn... Giúp tôi... _Tìm đóa hồng_...',
    rose3:
      'Đúng rồi! Đúng rồi!!! Chính là nó! Xin hãy đưa nó cho tôi! Và bạn có thể lấy một trong những món đồ này, biết đâu chúng sẽ hữu ích cho bạn trên hành trình...',
    rat1: 'Chào ngươi, người phiêu lưu... Trước đây ta giống như ngươi - mạnh mẽ và tự tin... Và bây giờ ta đã chết... Nhưng ta không thể rời khỏi nơi này... Chưa cho đến khi ta được trả thù... Hãy giết con _chuột hôi thối_, đã cướp đi cuộc đời ta...',
    rat2: 'Làm ơn... Giúp tôi... _Tiêu diệt con quái vật gớm ghiếc đó_...',
    rat3: 'Vâng! Con quái vật xấu xí đã bị tiêu diệt và cuối cùng tôi có thể yên nghỉ... Xin hãy nhận lấy một trong những vật phẩm này, biết đâu chúng sẽ hữu ích cho bạn trên hành trình...',
    curse1:
      'Chào bạn, nhà thám hiểm... Trước đây tôi cũng như bạn - mạnh mẽ và tự tin... Còn giờ tôi đã chết... Nhưng tôi không thể rời khỏi nơi này, vì tôi bị một lời nguyền khủng khiếp trói buộc... Làm ơn... Giúp tôi... _Phá giải lời nguyền_...',
    curse2:
      'Cảm ơn bạn, {hero}! Lời nguyền đã được phá và cuối cùng tôi có thể yên nghỉ... Xin hãy nhận một trong những món đồ này, biết đâu chúng sẽ có ích trên hành trình của bạn...',
    yes: 'Được, tôi sẽ làm giúp bạn',
    no: 'Không, tôi không giúp được',
    weapon: 'Vũ khí của hồn ma',
    armor: 'Giáp của hồn ma',
    farewell: 'Tạm biệt, nhà thám hiểm!',
  },
  Imp: {
    name: 'tiểu quỷ tham vọng',
    defenseVerb: 'đã né',
    desc: 'Tiểu quỷ là loài quỷ cấp thấp. Chúng không nổi bật về sức mạnh hay tài phép thuật, nhưng khá thông minh và hòa đồng. Nhiều tiểu quỷ thích sống giữa những người không phải quỷ.',
    golems1:
      'Bạn là nhà thám hiểm à? Tôi mê các nhà thám hiểm! Lúc nào cần giết thứ gì đó là cứ trông cậy vào họ được. Đúng không nào? Tất nhiên là có thưởng ;)\nTrường hợp của tôi thì thứ cần giết là _golem_. Chả là tôi sắp mở một việc làm ăn nho nhỏ ở đây, nhưng lũ golem ngu ngốc này phá hỏng việc buôn bán! Thương lượng với mấy tảng đá hoa cương biết đi thì khó lắm, chết tiệt! Vậy nên làm ơn giết... cứ cho là _6 con_ đi, và phần thưởng sẽ là của bạn.',
    monks1:
      'Bạn là nhà thám hiểm à? Tôi mê các nhà thám hiểm! Lúc nào cần giết thứ gì đó là cứ trông cậy vào họ được. Đúng không nào? Tất nhiên là có thưởng ;)\nTrường hợp của tôi thì những kẻ cần giết là _thầy tu_. Chả là tôi sắp mở một việc làm ăn nho nhỏ ở đây, nhưng lũ điên này chẳng mua gì mà còn dọa khách khác chạy mất. Vậy nên làm ơn giết... cứ cho là _8 tên_ đi, và phần thưởng sẽ là của bạn.',
    golems2: 'Chuyến săn golem của bạn thế nào rồi?',
    monks2:
      'Ồ, bạn vẫn còn sống! Tôi biết kung-fu của bạn cao hơn mà ;) Đừng quên nhặt tín vật của mấy thầy tu đó nhé.',
    cya: 'Gặp lại sau nhé, {hero}!',
    hey: 'Suyỵt, {hero}!',
    message:
      'Ồ tuyệt! Bạn là người hùng của tôi!\nVề phần thưởng, giờ tôi không mang theo tiền, nhưng tôi có thứ còn tốt hơn cho bạn. Đây là chiếc nhẫn gia truyền của nhà tôi: ông tôi đã lấy nó từ ngón tay của một hiệp sĩ thánh đã chết.',
    reward: 'Nhận chiếc nhẫn',
  },
  ImpShopkeeper: {
    greetings: 'Xin chào, bạn!',
    name: 'tiểu quỷ tham vọng',
    desc: 'Tiểu quỷ là loài quỷ cấp thấp. Chúng không nổi bật về sức mạnh hay tài phép thuật. Nhưng chúng khá thông minh và hòa đồng, và nhiều tiểu quỷ thích sống và buôn bán giữa những người không phải quỷ.',
  },
  MirrorImage: {
    name: 'ảnh phản chiếu',
    desc: 'Ảo ảnh này mang sự tương đồng rất lớn với bạn, nhưng nó nhợt nhạt hơn và run rẩy một chút.',
  },
  RatKing: {
    name: 'vua chuột',
    notSleeping: 'Ta không có ngủ!',
    nonsense:
      'Có việc gì? Ta không có thời gian cho chuyện vô nghĩa này. Vương quốc của ta sẽ không tự cai trị chính nó!',
    desc: 'Con chuột này hơi lớn hơn chuột túi thông thường và nó đang đội một chiếc vương miện nhỏ trên đầu.',
  },
  Shopkeeper: {
    name: 'chủ cửa hàng',
    desc: 'Gã mập mạp này trông thích hợp cho một khu buôn bán ở một thành phố lớn nào đó hơn là một hầm ngục. Giá bán của hắn là lý do tại sao hắn thích kinh doanh ở đây.',
  },
  Wandmaker: {
    name: 'người làm đũa phép già',
    defenseVerb: 'đã hấp thụ',
    desc: 'Ông lão già mà vẫn tráng kiện này có vẻ hơi bối rối. Ông được một lá chắn phép thuật bảo vệ.',
    message:
      'Ồ, tôi thấy bạn đã thành công! Tôi hy vọng điều đó không gây phiền cho bạn quá nhiều. Như đã hứa, bạn có thể chọn một trong những cây đũa phép chất lượng cao của tôi.',
    battle: 'Đũa phép chiến đấu',
    nonBattle: 'Đũa phép không chiến đấu',
    farewell: 'Chúc may mắn với nhiệm vụ của bạn, {hero}!',
    berry1:
      'Ôi, thật là bất ngờ thú vị khi gặp được một người tử tế ở nơi thế này! Tôi đến đây để tìm một nguyên liệu hiếm - một _hạt Rotberry_. Là người dùng phép, tôi thừa sức tự vệ trước quái vật ở đây, nhưng loáng cái là tôi lạc đường, ngại quá. Có lẽ bạn giúp được tôi chăng? Tôi sẵn lòng trả công cho bạn bằng một trong những cây đũa phép tốt nhất của tôi.',
    berry2: 'Đã tìm được _hạt Rotberry_ chưa, {hero}? Chưa à? Đừng lo, tôi không vội.',
    dust1:
      'Ôi, thật là bất ngờ thú vị khi gặp được một người tử tế ở nơi thế này! Tôi đến đây để tìm một nguyên liệu hiếm - _bụi xác chết_. Có thể gom nó từ hài cốt, mà trong hầm ngục thì hài cốt nhiều lắm. Là người dùng phép, tôi thừa sức tự vệ trước quái vật ở đây, nhưng loáng cái là tôi lạc đường, ngại quá. Có lẽ bạn giúp được tôi chăng? Tôi sẵn lòng trả công cho bạn bằng một trong những cây đũa phép tốt nhất của tôi.',
    dust2: 'Đã tìm được _bụi xác chết_ chưa, {hero}? Các đống xương là chỗ dễ thấy nhất để tìm.',
    fish1:
      'Ôi, thật là bất ngờ thú vị khi gặp được một người tử tế ở nơi thế này! Tôi đến đây để tìm một nguyên liệu hiếm: một con _cá ma_. Có thể bắt nó bằng tay không, nhưng rất khó nhìn thấy nó trong nước. Là người dùng phép, tôi thừa sức tự vệ trước quái vật ở đây, nhưng loáng cái là tôi lạc đường, ngại quá. Có lẽ bạn giúp được tôi chăng? Tôi sẵn lòng trả công cho bạn bằng một trong những cây đũa phép tốt nhất của tôi.',
    fish2: 'Đã tìm được _cá ma_ chưa, {hero}? Bạn thử tìm trong các vũng nước quanh đây xem.',
  },
} satisfies Translation<typeof en, 'vi'>;
