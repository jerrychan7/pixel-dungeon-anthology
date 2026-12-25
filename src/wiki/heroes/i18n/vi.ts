import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  compare: 'So sánh bốn lớp',
  classColumn: 'Lớp',
  health: 'Máu',
  strength: 'Sức mạnh',
  weapon: 'Vũ khí',
  carried: 'Mang theo thêm',
  quickslot: 'Ô dùng nhanh',
  known: 'Nhận diện sẵn',
  unlock: 'Mở khóa',
  none: 'không có',
  always: 'có sẵn',
  unlockShort: 'sau khi hạ {boss}',
  quantity: '{item} × {n}',
  common:
    'Lớp nào cũng bắt đầu với {armor} (đang mặc), một {food} và một {keyring}. Mọi trang bị ban đầu đều đã được nhận diện.',
  unlockHuntress:
    '{huntress} bị khóa cho đến khi {boss} (tầng {depth}) bị hạ một lần, trong ván bất kỳ với lớp bất kỳ.',
  traits: 'Đặc điểm của lớp',
  quoted: '“{text}”',
  warrior1: 'Sức mạnh là {str}; các lớp khác bắt đầu với {base}.',
  warrior2: '{sword} có thể được rèn lại: xem {upgrading}.',
  warrior3:
    'Khi ném, độ chính xác được tính như thể vũ khí cần thêm {points} điểm sức mạnh. Sát thương và thời gian ném không bị ảnh hưởng.',
  warrior4: 'Ăn bất kỳ món nào cũng hồi thêm tối đa {heal} máu.',
  warrior5: '{potion} được nhận diện ngay từ đầu.',
  mage1: '{wand} có thể được giải phép: xem {upgrading}.',
  mage2:
    'Với pháp sư, chỉ đũa phép đã nâng cấp mới tự nạp lại nhanh hơn: thời gian nạp một lượt dùng bằng {base} lượt chia cho căn bậc hai của (cấp đũa phép cộng một). Đũa phép chưa nâng cấp, kể cả cây đũa ban đầu, nạp lại nhanh đúng bằng khi ở tay lớp khác, dù phần mô tả của trò chơi không nói vậy. Đũa phép đã hỏng được tính như chưa nâng cấp.',
  chargeLevel: 'Cấp đũa phép',
  chargeMage: 'Pháp sư: thời gian nạp một lượt dùng (lượt)',
  chargeOther: 'Lớp khác',
  mage3:
    'Ăn bất kỳ món nào cũng hồi {charge} lượt dùng cho mỗi đũa phép bạn mang theo, dù đang trang bị hay để trong ba lô.',
  mage4:
    'Chỉ pháp sư mới trang bị được đũa phép làm vũ khí. Nó không có yêu cầu sức mạnh; về sát thương cận chiến, xem {wands}.',
  mage5: '{scroll} được nhận diện ngay từ đầu.',
  rogue1: 'Chiếc nhẫn ban đầu là {ring} +{level}, đã đeo sẵn.',
  rogue2: 'Đeo một chiếc nhẫn chưa rõ loại sẽ cho biết loại của nó, không cho biết cấp.',
  rogue3:
    'Mỗi điểm sức mạnh vượt quá yêu cầu của áo giáp đang mặc cộng {bonus} né tránh. Áo giáp nào cũng được tính; giáp nhẹ chỉ để dư nhiều điểm hơn. Phần mô tả của trò chơi chỉ nói đến giáp nhẹ.',
  rogue4:
    'Xác suất phát hiện một ô ẩn khi đang đi cao hơn: {low} ở cấp {first} và {high} từ cấp {last} trở lên, so với {otherLow} và {otherHigh} của các lớp khác. Sau khi tải bản lưu, xác suất được tính như ở cấp {first}; xem {noticing}.',
  rogue5: 'Cơn đói tăng một lần mỗi {rogue} lượt thay vì mỗi {other} lượt. Xem {hunger}.',
  rogue6: '{scroll} được nhận diện ngay từ đầu.',
  huntress1: 'Máu ban đầu là {health} thay vì {base}.',
  huntress2: '{boomerang} quay về sau khi ném và, khác với các vũ khí ném khác, có thể nâng cấp.',
  huntress3:
    'Sức mạnh dư cộng sát thương cho vũ khí ném mà không cộng cho vũ khí cận chiến, ngược với các lớp khác. Khi ném, độ chính xác và tốc độ cũng được tính như thể vũ khí cần ít hơn {points} điểm sức mạnh.',
  huntress4:
    'Một giọt sương hồi thêm {extra} máu: {near} ở các tầng từ {first} đến {every} và {far} từ tầng {from} trở đi, trong khi các lớp khác được {otherNear} và {otherFar}.',
  huntress5: 'Nhìn thấy được quái ở cách đúng {distance} ô, kể cả xuyên tường.',
  throwEquip:
    '{rogue} và {huntress} còn có thể trang bị vũ khí ném vào ô vũ khí; các lớp khác thì không.',
  armorTitle: 'Kỹ năng áo giáp của lớp',
  armorFrom: 'Kỹ năng này nằm trên {armor}.',
  subclassTitle: 'Lớp phụ và Sách Tinh thông',
  tomeWhere:
    'Lớp phụ có được khi đọc {tome}; mỗi lớp có hai lớp phụ để chọn. {tengu}, trùm ở tầng {depth}, làm rơi ra sách này, trừ trường hợp nêu bên dưới.',
  tomeBadge: 'Lần đầu nhặt được sách, lớp đó nhận huy hiệu Tinh thông.',
  choices: 'Lớp phụ: {first}, {second}.',
  gladiator:
    'Chỉ đòn đánh trúng bằng vũ khí cận chiến mới được tính (tay không, đũa phép và vũ khí ném thì không). Từ đòn trúng thứ {from} của một chuỗi, mỗi đòn trúng cộng thêm một phần sát thương của nó sau khi trừ giáp: ban đầu {bonus}, mỗi đòn trúng tiếp theo thêm {step}. Chuỗi bị đứt nếu đòn kế tiếp đến quá muộn. Xem {combo}.',
  berserkerFury:
    'Sau khi mất máu, nếu máu còn lại bằng {share} mức tối đa trở xuống, bạn nhận hiệu ứng {fury}: sát thương × {factor}, với cả vũ khí cận chiến, tay không và vũ khí ném, cho đến khi máu lại trên {share}. Bạn cũng nhận hiệu ứng này nếu chọn lớp phụ này khi máu từ {share} trở xuống, hoặc nếu số máu trả cho cú nhảy anh dũng đưa bạn xuống mức đó.',
  berserkerSpeed:
    'Khi có ít nhất {from} sinh vật ở các ô xung quanh, tính cả phe mình (phần mô tả của trò chơi nói là kẻ địch), đòn cận chiến nhanh hơn: với {from} sinh vật, thời gian ít hơn {two}, thêm mỗi sinh vật lại giảm thêm {each}, khi kín cả tám ô thì giảm {eight}. Ném đồ không bị ảnh hưởng. Xem {speed}.',
  warlock:
    'Kích hoạt mỗi khi bạn nhận kinh nghiệm, kể cả từ {experience}; phần mô tả của trò chơi nói là sau khi giết một kẻ địch, nhưng giết mà không được kinh nghiệm thì không có tác dụng gì. Hồi {min} máu ở các tầng từ {first} đến {every}, sau đó cứ {every} tầng thêm {step}, từ tầng {from} trở đi là {max}, và đẩy lùi cơn đói {hunger} lượt.',
  battlemage:
    'Cần có đũa phép ở ô vũ khí. Đòn đánh trúng có gây sát thương trước hết hồi {charge} lượt dùng cho đũa, rồi cộng số lượt dùng hiện có vào sát thương: từ {empty} khi đũa trống đến số lượt dùng tối đa của đũa ({cap} với cây đũa ban đầu, nhiều nhất là {most} sau khi nâng cấp). Đũa đã đầy không được thêm lượt dùng và, nếu đã nâng cấp, mất một điểm độ bền.',
  battlemageMark: 'Cú ném trúng cũng đánh dấu mục tiêu, giống như {sniper}.',
  assassin:
    'Đòn cận chiến (kể cả tay không) và vũ khí ném gây thêm sát thương lên quái chưa phát hiện ra bạn, và đòn càng mạnh thì phần thêm có thể càng nhiều: ví dụ, đòn lẽ ra gây {damage} được thêm từ {min} đến {max}. Bắn đũa phép không được cộng, và {exempt} không chịu phần sát thương thêm này. Xem {surprise}.',
  freerunnerSpeed:
    'Khi không chết đói và đủ sức mạnh cho áo giáp đang mặc, bạn di chuyển nhanh gấp {speed} lần bình thường.',
  freerunnerEvasion:
    'Với cùng các điều kiện đó, né tránh × {evasion} trong lúc bạn đang trên đường đi đến đâu đó, kể cả khi đi tới để tấn công hay nhặt đồ. Bị đánh trúng sẽ làm bạn dừng bước, và phần cộng mất cho đến khi bạn đi tiếp. Đứng yên hoặc tấn công tại chỗ thì không được cộng.',
  sniper:
    'Vũ khí ném bỏ qua giáp của mục tiêu. Cú ném trúng đánh dấu mục tiêu trong khoảng thời gian bằng {mark} lần thời gian đánh thường của vũ khí đó; nếu cú ném tiếp theo của bạn nhắm vào mục tiêu đã đánh dấu, nó chỉ tốn {half} thời gian thường. Cú ném tiếp theo vào bất kỳ sinh vật nào đều làm mất dấu cũ. Đòn cận chiến, kể cả dao ma, không được lợi gì.',
  wardenBark:
    'Bước vào cỏ cao hoặc lên một cái cây cho hiệu ứng {barkskin} bằng một phần ba máu tối đa (làm tròn xuống); số này cộng vào chỉ số giáp và giảm một mỗi lượt.',
  wardenLoot:
    'Mỗi khi một cái cây được kích hoạt, dù bởi ai hay vật gì, nó có thể để lại hạt giống ({seed}) và giọt sương ({dew}). Cỏ cao không cho thêm gì.',
  allTitle: 'Quy tắc chung cho mọi nhân vật',
  growth:
    'Mỗi cấp tăng máu tối đa, độ chính xác và né tránh, không tăng sức mạnh. Về mức tăng và kinh nghiệm cần cho mỗi cấp, xem {levels}.',
  cap: 'Không có cấp cao nhất. Khi đã trên cấp {limit}, không quái nào cho kinh nghiệm nữa; {experience} vẫn giúp bạn lên cấp.',
  searching:
    'Tìm kiếm kiểm tra các ô cách tối đa {distance} ô và luôn tìm thấy thứ ẩn ở đó. Mất {turns} lượt nếu không thấy gì; khi thấy, có thể mất {long} lượt: xác suất là {low} ở cấp {first} và {high} từ cấp {last} trở lên ({rogueLow} và {rogueHigh} với {rogue}). {ring} làm thay đổi khoảng cách này. Về việc tự phát hiện khi đang đi, xem {noticing}.',
  regeneration: 'Khi không chết đói, bạn hồi {health} máu mỗi {turns} lượt. Xem {regen}.',
  strengthLinks: 'Sức mạnh: {potion} làm tăng; xem {short} và {damage}.',
  lowStrength: 'không đủ sức mạnh',
  spareStrength: 'sát thương của bạn',
  comboLink: 'bảng chuỗi tấn công',
  armorShared: 'Chung cho mọi kỹ năng áo giáp',
  armorKit: 'Giáp riêng của lớp được làm bằng {kit} mà {king} làm rơi ra ở tầng {depth}.',
  upgradingSection: '“Nâng cấp vật phẩm”',
  noticingSection: '“Phát hiện thứ bị ẩn”',
  levelsSection: '“Kinh nghiệm và cấp nhân vật”',
  wandsLink: 'trang đũa phép',
} satisfies WikiTranslation<typeof en>;
