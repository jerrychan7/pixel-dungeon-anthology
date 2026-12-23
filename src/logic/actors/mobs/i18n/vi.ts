// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Mob: {
    died: 'Bạn nghe thấy thứ gì đó đã chết ở phía xa',
    description: 'Mô tả thật sẽ sớm có!',
    yell: '{name}: "{line}" ',
    exp: '{exp} KN',
  },
  Sleeping: {
    status: 'Hiện tại {name} đang ngủ',
  },
  Wandering: {
    status: 'Hiện tại {name} đang lang thang',
  },
  Hunting: {
    status: 'Hiện tại {name} đang săn mồi',
  },
  Fleeing: {
    status: 'Hiện tại {name} đang bỏ chạy',
  },
  Passive: {
    status: 'Hiện tại {name} không tấn công',
  },
  Acidic: {
    name: 'bọ cạp có tính axit',
  },
  Albino: {
    name: 'chuột bạch tạng',
  },
  Bandit: {
    name: 'tên cướp điên',
  },
  Bat: {
    name: 'dơi hút máu',
    defenseVerb: 'né tránh',
    desc: 'Những cư dân nhanh nhẹn và bền bỉ của các vòm hang này có thể đánh bại đối thủ lớn hơn nhiều bằng cách hồi phục sức khỏe sau mỗi đòn tấn công thành công.',
  },
  Brute: {
    name: 'gnoll chiến binh',
    desc: 'Gnoll chiến binh là những kẻ to, khỏe và lì đòn nhất trong loài gnoll. Khi bị thương nặng, chúng phát cuồng và gây sát thương còn cao hơn cho kẻ địch.',
    enraged: '{name} nổi cơn thịnh nộ!',
    enragedStatus: 'nổi giận',
  },
  Crab: {
    name: 'cua cống',
    defenseVerb: 'đã đỡ',
    desc: 'Những con cua khổng lồ này đứng đầu chuỗi thức ăn trong cống. Chúng cực kỳ nhanh và bộ giáp ngoài dày có thể chịu được những cú đánh mạnh.',
  },
  CursePersonification: {
    name: 'hiện thân lời nguyền',
    desc: 'Sinh vật này giống hồn ma buồn, nhưng bóng tối cuộn xoáy quanh nó. Khuôn mặt nó lộ vẻ tuyệt vọng.',
  },
  DM300: {
    name: 'DM-300',
    desc: 'Cỗ máy này được người Lùn tạo ra từ nhiều thế kỷ trước. Sau đó, người Lùn bắt đầu thay thế máy móc bằng golem, nguyên tố và thậm chí là quỷ. Cuối cùng điều đó đã dẫn đến sự suy tàn của nền văn minh của họ. DM-300 và những cỗ máy tương tự thường được sử dụng cho xây dựng và khai mỏ, và trong một số trường hợp, cho phòng thủ thành phố.',
    otherName: 'DM-350',
    repairs: 'DM-300 tự sửa chữa!',
    missionFailed: 'Nhiệm vụ thất bại. Đang tắt máy.',
    unauthorised: 'Phát hiện người không có thẩm quyền.',
  },
  Elemental: {
    name: 'nguyên tố lửa',
    desc: 'Các nguyên tố lửa lang thang là sản phẩm phụ của việc triệu hồi những thực thể vĩ đại hơn. Bản chất của chúng quá hỗn loạn nên ngay cả nhà quỷ học hùng mạnh nhất cũng không điều khiển được.',
  },
  Eye: {
    name: 'mắt quỷ',
    desc: 'Một trong những cái tên khác của quỷ này là "cầu bóng căm thù", vì khi thấy kẻ địch, nó sử dụng tia tử thần một cách liều lĩnh, thường bỏ qua đồng minh và làm bị thương họ.',
    deathgaze: 'Tia tử thần của {name} đã giết bạn...',
  },
  FetidRat: {
    name: 'chuột thối',
    defenseVerb: 'né tránh',
    desc: 'Loài chuột có túi này lớn hơn nhiều so với chuột thường. Nó bị bao quanh bởi một đám mây hôi thối.',
  },
  Gnoll: {
    name: 'gnoll trinh sát',
    desc: 'Gnoll là các sinh vật hình người giống linh cẩu. Chúng trú ngụ trong các cống rãnh và hầm ngục, đôi khi đi lên trên mặt đất để tấn công. Các gnoll trinh sát là những thành viên thông thường trong nhóm của chúng, chúng không mạnh như các chiến binh và không thông minh như các thầy tế.',
  },
  Golem: {
    name: 'golem',
    defenseVerb: 'chặn',
    desc: 'Người lùn đã cố gắng kết hợp kiến thức cơ khí của họ với sức mạnh mới tìm thấy được của việc ràng buộc nguyên tố. Họ sử dụng linh hồn của đất làm "linh hồn" cho thân thể cơ khí của golem, được cho là dễ kiểm soát nhất trong tất cả. Mặc dù vậy, sai sót nhỏ nhất trong nghi thức cũng có thể khiến golem mất kiểm soát.',
  },
  Goo: {
    name: 'Goo',
    desc: 'Người ta biết rất ít về Goo. Rất có thể nó thậm chí không phải một sinh vật, mà là một khối chất từ cống rãnh đã có được mầm mống ý chí tự do.',
    spawnName: 'con của Goo',
    pumping: 'Goo đang tự bơm chính nó lên!',
    glurp: 'ực... ực...',
    glurpGlurp: 'ỰC-ỰC!',
  },
  King: {
    name: 'Vua Người lùn',
    defenseVerb: 'chặn',
    desc: 'Vị vua cuối cùng của người lùn nổi tiếng vì hiểu biết sâu sắc về quá trình sống và chết. Ông đã thuyết phục các thành viên triều đình tham gia một nghi lễ được cho là sẽ ban cho họ tuổi trẻ vĩnh hằng. Cuối cùng chỉ mình ông có được nó - kèm thêm một đạo quân xác sống.',
    otherName: 'Vua Người lùn xác sống',
    cannotKill: 'Ngươi không giết được ta đâu, {hero}... Ta... bất tử...',
    arise: 'Dậy đi, lũ nô lệ!',
    howDare: 'Sao ngươi dám!',
  },
  Undead: {
    name: 'người lùn xác sống',
    defenseVerb: 'chặn',
    desc: 'Những người lùn xác sống này, được hồi sinh bởi ý chí của Vua Người lùn, từng là thành viên triều đình của ông. Họ trông như những bộ xương với lượng râu đáng kinh ngạc.',
  },
  Mimic: {
    name: 'quái giả dạng',
    desc: 'Quái giả dạng là sinh vật ma thuật có thể biến thành bất kỳ hình dạng nào chúng muốn. Trong hầm ngục, chúng hầu như luôn chọn hình rương kho báu, vì chúng biết cách dụ nhà thám hiểm.',
  },
  Monk: {
    name: 'thầy tu người lùn',
    defenseVerb: 'chặn',
    desc: 'Những thầy tu này là những người cuồng tín, đã dấn thân bảo vệ bí mật của thành phố khỏi mọi người ngoài. Họ không sử dụng giáp trụ hay vũ khí nào, chỉ dựa vào nghệ thuật chiến đấu tay không.',
    disarm: '{name} đã đánh văng {weapon} khỏi tay bạn!',
  },
  Piranha: {
    name: 'piranha khổng lồ',
    desc: 'Những loài cá ăn thịt này không phải là cư dân tự nhiên của các hồ dưới lòng đất. Chúng được lai tạo đặc biệt để bảo vệ các kho báu bị ngập.',
  },
  Rat: {
    name: 'chuột có túi',
    desc: 'Chuột có túi hung hăng nhưng khá yếu, sống trong cống rãnh. Chúng chỉ nguy hiểm khi đi thành đàn lớn.',
  },
  Scorpio: {
    name: 'bọ cạp',
    desc: 'Những sinh vật ác quỷ khổng lồ giống nhện này né tránh chiến đấu cận chiến bằng mọi giá, bắn ra những gai răng cưa gây què từ khoảng cách xa.',
  },
  Senior: {
    name: 'tu sĩ già',
  },
  Shaman: {
    name: 'thầy tế gnoll',
    desc: 'Những gnoll thông minh nhất có thể làm chủ phép thuật của thầy tế. Các thầy tế gnoll ưa thích các phép chiến đấu để bù đắp cho sự thiếu sức mạnh, không ngần ngại sử dụng chúng với những kẻ nghi ngờ vị trí của họ trong bộ tộc.',
    lightning: 'Tia sét của {name} đã giết bạn...',
  },
  Shielded: {
    name: 'gnoll chiến binh mang khiên',
    defenseVerb: 'chặn',
  },
  Skeleton: {
    name: 'bộ xương',
    defenseVerb: 'chặn',
    desc: 'Bộ xương được tạo thành từ xương của những nhà thám hiểm và cư dân không may của hầm ngục, được hồi sinh bởi luồng ma thuật ác từ sâu bên dưới. Khi bị tổn thương đủ nhiều, chúng sẽ tan rã thành một vụ nổ xương.',
    explosion: 'Bạn đã bị giết bởi vụ nổ xương...',
  },
  Spinner: {
    name: 'nhện hang',
    desc: 'Những con nhện hang lông xù màu lục này cố tránh giao chiến trực diện, thích đứng đợi từ xa trong khi nạn nhân, vướng vào mạng do nhện nhả ra, chết dần vì vết cắn có độc.',
  },
  Statue: {
    name: 'tượng sống',
    desc: 'Bạn sẽ nghĩ đây chỉ là thêm một bức tượng xấu xí trong hầm ngục, nhưng đôi mắt đỏ rực đã tố cáo nó. Tuy bức tượng làm bằng đá, _{weapon}_ trên tay nó trông như đồ thật.',
  },
  Succubus: {
    name: 'yêu nữ',
    desc: 'Yêu nữ là loài quỷ có hình dáng những cô gái quyến rũ (theo phong cách hơi gothic). Bằng ma thuật, yêu nữ có thể mê hoặc anh hùng, khiến người đó không thể tấn công gì cho đến khi bùa mê tan.',
  },
  Swarm: {
    name: 'bầy ruồi',
    defenseVerb: 'né tránh',
    desc: 'Bầy ruồi nguy hiểm này kêu dữ dội. Mọi đòn tấn công phi phép thuật sẽ chia nó thành 2 bầy nhỏ hơn nhưng nguy hiểm tương đương.',
  },
  Tengu: {
    name: 'Tengu',
    desc: 'Tengu là thành viên của một hội sát thủ cổ xưa, hội này cũng được gọi là Tengu. Các sát thủ này nổi tiếng vì dùng nhiều phi tiêu shuriken và bẫy.',
    otherName: 'ký ức về Tengu',
    freeAtLast: 'Cuối cùng cũng tự do...',
    gotcha: 'Bắt được ngươi rồi, {hero}!',
  },
  Thief: {
    name: 'tên trộm điên',
    desc: 'Những tầng sâu của hầm ngục luôn là chỗ ẩn náu của đủ loại tội phạm. Không phải ai cũng giữ được đầu óc tỉnh táo sau thời gian dài xa ánh sáng mặt trời như thế. Từ lâu, lũ trộm cướp điên loạn này đã quên mất mình là ai và vì sao mình đi ăn trộm.',
    stole: '{name} đã lấy trộm {item} của bạn!',
    carries: '\n\n{name} đang mang theo _{item}_. Rõ ràng là đồ ăn cắp.',
  },
  Warlock: {
    name: 'thầy phù thủy người lùn',
    desc: 'Khi mối quan tâm của người lùn chuyển từ kỹ thuật sang huyền thuật, các thầy phù thủy lên nắm quyền trong thành phố. Họ bắt đầu với ma thuật nguyên tố, nhưng chẳng bao lâu chuyển sang quỷ thuật và chiêu hồn.',
    shadowBolt: 'Tia bóng tối của {name} đã giết bạn...',
  },
  Wraith: {
    name: 'bóng ma',
    defenseVerb: 'né tránh',
    desc: 'Một bóng ma là một linh hồn thù hận của một kẻ có tội, người mà ngôi mộ hoặc lăng mộ của họ đã bị xâm phạm. Là một thực thể tâm linh, rất khó để đánh nó bằng vũ khí thông thường.',
  },
  Yog: {
    name: 'Yog-Dzewa',
    otherName: 'tiếng vọng của Yog-Dzewa',
    desc: 'Yog-Dzewa là một Cổ Thần, một thực thể hùng mạnh từ cõi hỗn mang. Một thế kỷ trước, người lùn cổ đại suýt soát mới thắng cuộc chiến chống đạo quân quỷ của nó, nhưng không giết được chính vị thần. Thay vào đó, họ giam nó trong các đại điện bên dưới thành phố, tin rằng nó đã quá yếu để có thể trỗi dậy lần nữa.',
    hope: 'Hy vọng chỉ là ảo tưởng...',
  },
  RottingFist: {
    name: 'nắm đấm thối rữa',
  },
  BurningFist: {
    name: 'nắm đấm cháy',
  },
  Larva: {
    name: 'ấu trùng của thần',
  },
} satisfies Translation<typeof en, 'vi'>;
