// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    name: 'bạn',
    levelUp: 'Lên cấp!',
    catchFire: 'Bạn đang bị cháy!',
    paralysed: 'Bạn bị tê liệt!',
    poisoned: 'Bạn bị trúng độc!',
    ooze: 'Chất nhầy ăn mòn đang gặm da thịt bạn. Hãy rửa sạch nó!',
    cantMove: 'Bạn không thể di chuyển!',
    weakened: 'Bạn cảm thấy bị suy yếu!',
    blinded: 'Bạn đã bị mù!',
    furious: 'Bạn trở nên cuồng nộ!',
    furiousStatus: 'cuồng nộ',
    charmed: 'Bạn đã bị mê hoặc!',
    crippled: 'Bạn đã bị què!',
    bleeding: 'Bạn đang chảy máu!',
    spinning: 'Mọi thứ đang quay cuồng quanh bạn!',
    leave: 'Đâu phải cứ muốn là rời được Pixel Dungeon.',
    somethingElse: 'Ở đây còn có thứ khác',
    lockedChest: 'Rương này bị khóa và bạn không có chìa khóa phù hợp',
    lockedDoor: 'Bạn không có chìa khóa trùng khớp.',
    noticed: 'Bạn nhận ra có thứ gì đó.',
    search: 'tìm kiếm',
    newLevel:
      'Chào mừng đến cấp độ {level}! Giờ bạn khỏe mạnh và tập trung hơn. Dễ dàng đánh trúng kẻ địch và né tránh đòn tấn công của chúng hơn.',
    youNowHave: 'Bây giờ bạn có {item}',
  },
  WndResurrect: {
    message:
      'Bạn đã chết, nhưng bạn được trao thêm một cơ hội để chinh phục hầm ngục này. Bạn có nhận không?',
    yes: 'Có, tôi sẽ chiến đấu!',
    no: 'Không, tôi bỏ cuộc',
  },
  HeroClass: {
    warrior: 'chiến binh',
    warriorPerk1: 'Chiến binh bắt đầu với 11 điểm Sức mạnh.',
    warriorPerk2:
      'Chiến binh bắt đầu với một thanh kiếm ngắn độc đáo. Thanh kiếm này sau đó có thể được "rèn lại" để nâng cấp một vũ khí cận chiến khác.',
    warriorPerk3: 'Chiến binh kém thành thạo hơn với vũ khí ném.',
    warriorPerk4: 'Ăn bất kỳ món nào cũng hồi lại một ít máu.',
    warriorPerk5: 'Thuốc Sức mạnh được nhận diện ngay từ đầu.',
    mage: 'pháp sư',
    magePerk1:
      'Pháp sư bắt đầu với một Đũa phép Đạn Ma thuật độc nhất. Sau này có thể "giải trừ phép" đũa này để nâng cấp một đũa phép khác.',
    magePerk2: 'Pháp sư nạp lại đũa phép nhanh hơn.',
    magePerk3: 'Ăn bất kỳ món nào cũng hồi 1 lượt dùng cho mọi đũa phép trong túi đồ.',
    magePerk4: 'Pháp sư có thể dùng đũa phép làm vũ khí cận chiến.',
    magePerk5: 'Cuộn Nhận diện được nhận diện ngay từ đầu.',
    rogue: 'kẻ cướp',
    roguePerk1: 'Kẻ cướp bắt đầu với một Nhẫn Bóng tối+1.',
    roguePerk2: 'Kẻ cướp nhận diện được loại nhẫn ngay khi đeo.',
    roguePerk3: 'Kẻ cướp thành thạo giáp nhẹ, né tránh tốt hơn khi mặc.',
    roguePerk4: 'Kẻ cướp giỏi phát hiện cửa ẩn và bẫy.',
    roguePerk5: 'Kẻ cướp nhịn ăn được lâu hơn.',
    roguePerk6: 'Cuộn Bản đồ Ma thuật được nhận diện ngay từ đầu.',
    huntress: 'nữ thợ săn',
    huntressPerk1: 'Nữ thợ săn bắt đầu với 15 điểm Máu.',
    huntressPerk2: 'Nữ thợ săn bắt đầu với một chiếc bumerang độc nhất có thể nâng cấp.',
    huntressPerk3:
      'Nữ thợ săn thành thạo vũ khí ném và được cộng sát thương nhờ Sức mạnh dư thừa khi dùng chúng.',
    huntressPerk4: 'Nữ thợ săn hồi được nhiều máu hơn từ giọt sương.',
    huntressPerk5: 'Nữ thợ săn cảm nhận được quái vật ở gần ngay cả khi chúng nấp sau vật cản.',
  },
  HeroSubClass: {
    gladiator: 'đấu sĩ',
    gladiatorDesc:
      'Đánh trúng bằng vũ khí cận chiến cho phép _Đấu sĩ_ bắt đầu một chuỗi đòn, trong đó mỗi cú đánh trúng tiếp theo gây sát thương cao hơn.',
    berserker: 'kẻ điên cuồng',
    berserkerDesc:
      'Càng nhiều kẻ địch vây quanh _Kẻ điên cuồng_, hắn ra đòn càng nhanh. Khi bị thương nặng, _Kẻ điên cuồng_ rơi vào trạng thái cuồng nộ, tăng đáng kể sát thương gây ra.',
    warlock: 'hắc pháp sư',
    warlockDesc:
      'Sau khi giết một kẻ địch, _Hắc pháp sư_ hấp thụ linh hồn của nó. Việc này chữa lành vết thương và làm hắn hết đói.',
    battlemage: 'chiến sư',
    battlemageDesc:
      'Khi chiến đấu với đũa phép trong tay, _Chiến sư_ gây thêm sát thương tùy theo số lượt dùng hiện có. Mỗi cú đánh trúng hồi 1 lượt cho đũa phép này.',
    assassin: 'sát thủ',
    assassinDesc: 'Khi tấn công bất ngờ, _Sát thủ_ gây thêm sát thương lên mục tiêu.',
    freerunner: 'vận động viên',
    freerunnerDesc:
      '_Vận động viên_ di chuyển nhanh gần gấp đôi hầu hết quái vật. Khi đang chạy, họ khó bị đánh trúng hơn nhiều. Muốn vậy, họ không được mang quá nặng và không bị chết đói.',
    sniper: 'xạ thủ',
    sniperDesc:
      '_Xạ thủ_ có thể phát hiện điểm yếu trên giáp của kẻ địch, gần như bỏ qua giáp khi dùng vũ khí ném.',
    warden: 'hộ vệ',
    wardenDesc:
      'Mối liên kết bền chặt với sức mạnh thiên nhiên cho _Hộ vệ_ khả năng thu thập giọt sương và hạt giống từ cây cỏ. Ngoài ra, giẫm lên cỏ cao còn cho họ một lớp giáp tạm thời.',
  },
  Backpack: {
    name: 'ba lô',
  },
} satisfies Translation<typeof en, 'vi'>;
