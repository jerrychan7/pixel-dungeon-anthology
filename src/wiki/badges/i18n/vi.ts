import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoilerBadges: 'Trang này cho biết cách nhận từng huy hiệu.',
  spoilerChallenges: 'Trang này cho biết mỗi thử thách thay đổi gì và điểm số được tính thế nào.',
  intro:
    'Huy hiệu đã nhận được giữ lại cho mọi ván sau. Bộ đếm của đa số huy hiệu bắt đầu lại từ không trong mỗi ván mới.',
  listTitle: 'Danh sách huy hiệu ẩn bớt huy hiệu thế nào',
  listRule:
    'Danh sách trong trò chơi chỉ hiện cái tốt nhất của mỗi nhóm: cấp cao nhất của huy hiệu nhiều cấp; huy hiệu trùm mới nhất; huy hiệu cho cả bốn nguyên nhân chết thay cho từng cái riêng; huy hiệu cho mọi vật phẩm thay cho bốn huy hiệu nhận diện; một huy hiệu khác ở mục Chiến thắng thay cho huy hiệu Bùa đầu tiên; huy hiệu cho mọi lớp phụ thay cho huy hiệu cho mọi lớp. Huy hiệu bị ẩn vẫn được tính là đã nhận.',
  unlocks: 'Huy hiệu mở khóa những gì',
  unlockNeeds: '{what}: cần {badge}',
  colon: ': ',
  unlockHuntress: 'lớp {name}',
  unlockTome:
    'Khi một lớp đã từng nhặt {tome} trên sàn (túi đầy vẫn tính), các ván sau của lớp đó bắt đầu với một cuốn. Nếu lúc đó bạn gặp {boss} mà chưa chọn lớp phụ, nó không làm rơi ra cuốn thứ hai.',
  run: 'trong một ván',
  across: 'cộng qua các ván',
  groupGrowth: 'Cấp, sức mạnh, vật phẩm',
  groupKills: 'Chiến đấu',
  groupBosses: 'Trùm',
  groupCollect: 'Thu thập và nhận diện',
  groupDeaths: 'Cái chết',
  groupVictory: 'Chiến thắng',
  groupGames: 'Số ván',
  level: 'Nhân vật đạt đến cấp dưới đây.',
  strength:
    'Sức mạnh gốc đạt giá trị dưới đây sau khi uống {a} hoặc {b}. Suy yếu không làm giảm nó khi xét các huy hiệu này.',
  itemLevel:
    'Có một vật phẩm mà bạn đã biết cấp và cấp đó đạt mức dưới đây. Được xét khi bạn nhặt, nhận diện hoặc nâng cấp nó.',
  monsters:
    'Ngần này quái thù địch chết trong một ván. Quái chết vì bẫy hoặc nguyên nhân khác cũng được tính khi bạn còn sống.',
  piranhas: 'Số lần giết trong một ván: {n} × {piranha}.',
  night:
    '{n} lần giết quái ban đêm liên tiếp. Một tầng được tính là ban đêm nếu bạn vào tầng đó trước {hour} giờ (giờ địa phương); mở lại bản lưu thì xét lại theo giờ lúc đó. Giết quái ở tầng không tính là ban đêm làm bộ đếm về không.',
  noKill:
    'Từ lúc lần đầu đến một tầng cho đến lúc lần đầu đến tầng sâu hơn kế tiếp, không quái thù địch nào chết ở bất cứ đâu trong hầm ngục; bạn nhận huy hiệu khi đi cầu thang xuống. Đến nơi bằng cách rơi xuống, hoặc đi từ tầng {shop} sang tầng kế tiếp, thì không được nhận ngay, nhưng chừng nào chưa đến một tầng mới sâu hơn, bạn leo lên rồi đi cầu thang xuống lại vẫn được nhận. Tầng trùm không tính. Đóng trò chơi rồi mở lại sẽ hủy cả cơ hội đã đạt được lẫn chặng đang thực hiện.',
  combo:
    'Khi là {gladiator}, đạt chuỗi {n} đòn trúng bằng vũ khí cận chiến. Tay không và vũ khí ném không tính.',
  grim: 'Đánh trúng bằng vũ khí có phù phép {death} và giết mục tiêu bằng hiệu ứng chết ngay của nó.',
  rare: 'Giết mỗi loại quái hiếm sau ít nhất một lần, trong các ván bất kỳ. Con rơi xuống hố sâu được tính vào tổng số quái nhưng không được tính ở đây. Gồm:',
  boss: 'Hạ {boss} ở {floor}.',
  bossClasses: 'Hạ {boss} một lần bằng mỗi lớp trong bốn lớp.',
  bossSubclasses:
    'Hạ {boss} một lần bằng mỗi lớp phụ trong tám lớp phụ. Nhân vật không có lớp phụ không được tính.',
  gold: 'Nhặt tổng cộng ngần này vàng trong một ván. Tiền bán đồ cũng tính, và tiêu vàng không làm giảm tổng số.',
  food: 'Ăn ngần này lần trong một ván. Loại thức ăn nào cũng tính.',
  cooked: 'Nấu hạt giống thành thuốc trong nồi giả kim ngần này lần trong một ván.',
  identified:
    'Trong một ván, biết {n} trong số {total} loại; loại cuối cùng sẽ tự được nhận diện. Các loại biết sẵn từ đầu cũng được tính.',
  identifiedRings:
    'Trong một ván, biết {n} loại bất kỳ trong số {total} loại, dù phần mô tả ghi là tất cả. Các loại biết sẵn từ đầu cũng được tính.',
  allItems:
    'Đã nhận đủ cả bốn huy hiệu nhận diện ở trên, trong các ván bất kỳ. Huy hiệu này được trao trong ván mà bạn nhận một trong bốn cái khi đã có ba cái kia.',
  bags: 'Có đủ các túi sau trong cùng một ván:',
  soldOn: 'bán ở cửa hàng tầng {floors}',
  haggler:
    'Nhặt {ring}. Nhẫn này không nằm trong số nhẫn rơi ra ngẫu nhiên. Hài cốt của một nhân vật trước đó cũng có thể chứa nó.',
  thorns:
    'Nhặt {ring}. Nhẫn này không nằm trong số nhẫn rơi ra ngẫu nhiên. Hài cốt của một nhân vật trước đó cũng có thể chứa nó.',
  droppedBy: 'Rơi ra từ',
  deathNote:
    'Cái chết chỉ được tính khi ván thật sự kết thúc: được {ankh} hồi sinh thì không tính, trừ cái chết do khắc ấn.',
  fire: 'Chết vì sát thương của hiệu ứng {what}.',
  poison: 'Chết vì sát thương của hiệu ứng {what}.',
  gas: 'Chết trong khí độc. Các loại khí khác không tính.',
  hunger: 'Chết đói.',
  glyph: 'Chết vì sát thương do khắc ấn trên áo giáp của chính bạn: {list}.',
  fall: 'Chết vì sát thương khi rơi xuống hố sâu.',
  yasd: 'Đã từng chết vì lửa, độc, khí độc và đói, trong các ván bất kỳ.',
  victory: 'Nhặt {amulet}. Không cần sống sót ra ngoài.',
  victoryClasses: 'Nhặt {amulet} bằng mỗi lớp trong bốn lớp.',
  happyEnd: 'Mang {amulet} lên trên và rời khỏi tầng đầu tiên.',
  champion:
    'Thắng khi đang bật ít nhất một thử thách, bằng cách rời khỏi hầm ngục hoặc kết thúc ván ở chỗ lấy Bùa.',
  games:
    'Kết thúc tổng cộng ngần này ván: mỗi lần chết hoặc thắng được ghi vào bảng xếp hạng đều tính. Ván bỏ dở không tính.',
  hidden: 'Ghi nhận ẩn',
  hiddenText:
    'Một số điều kiện được ghi lại mà không có huy hiệu riêng: những lớp nào đã hạ trùm đầu tiên, những lớp phụ nào đã hạ trùm thứ ba, những lớp nào đã nhặt Sách Tinh thông (“huy hiệu Tinh thông” mà các trang khác nhắc đến) hoặc Bùa, những quái hiếm nào đã bị giết, và bạn đã có những túi nào trong ván này.',
  threshold: 'Mức cần',
  comboTable: 'bảng chuỗi tấn công',
  unobtainable: 'Huy hiệu không thể nhận được',
  unobtainableText:
    'Huy hiệu này có trong dữ liệu trò chơi nhưng không có gì trao nó (tính năng quyên góp gắn với nó không có trong trò chơi này):',
  challengesIntro:
    'Thử thách được mở khóa khi bạn đã có huy hiệu {badge}. Chọn trước khi bắt đầu ván mới, kết hợp tùy ý. Không thể thay đổi trong suốt ván đó.',
  effectsOnRecords:
    'Công thức điểm số và thứ tự xếp hạng không xét đến thử thách, nhưng vàng thay cho vật phẩm bị cấm vẫn được tính vào điểm số và các huy hiệu vàng. Huy hiệu vẫn nhận được như thường, trừ những cái liệt kê dưới từng thử thách; thắng còn được huy hiệu {badge}.',
  goldTitle: '“Bị thay bằng vàng” nghĩa là gì',
  goldRule:
    'Mỗi khi một vật phẩm bị cấm sắp được đặt xuống sàn (đồ có sẵn trong tầng, hàng bày bán, đồ quái làm rơi ra, sản phẩm giả kim, hoặc thứ bạn thả xuống hay ném ra khi chạm đất), nó biến thành số vàng bằng giá bán của nó (vật phẩm chưa nhận diện tính theo giá khi chưa nhận diện). Ở cửa hàng, số vàng đó được lấy miễn phí. Vật phẩm vào thẳng ba lô thì không bị đổi.',
  replaced: 'Bị thay bằng vàng',
  blocks: 'Khiến không thể nhận các huy hiệu này',
  noFood: 'Thức ăn mang theo lúc bắt đầu vẫn còn.',
  noArmor:
    'Bạn vẫn giữ {cloth} ban đầu. Phần thưởng áo giáp của {ghost} luôn là {cloth} cấp {level}; nếu ba lô đầy, nó rơi xuống sàn và biến thành vàng. Vẫn làm được giáp riêng của lớp, nhưng giá bán của nó bằng không: một khi bị đặt xuống sàn (thả, ném, hoặc cởi ra khi ba lô đầy) là mất.',
  noHealing:
    '{well} vẫn có thể biến một loại thuốc khác thành thuốc hồi phục. Các cách hồi máu khác không bị ảnh hưởng. Vẫn nhận được huy hiệu {badge}: khi đã biết hết các loại còn lại, thuốc hồi phục được tự động nhận diện.',
  noHerbalism:
    'Giẫm lên cỏ cao không cho hạt giống và giọt sương. Hạt giống từ nguồn khác vẫn còn. {warden} vẫn nhận hiệu ứng Da vỏ cây từ cỏ.',
  swarm:
    'Khi một con quái đang ngủ phát hiện mục tiêu của nó (thường là bạn, có khi là một ảnh phản chiếu), mọi quái khác trong tầng được gọi đến chỗ mục tiêu đang đứng lúc đó. {statue}, {yog}, chủ cửa hàng và các sinh vật không thù địch khác không nghe theo tiếng gọi.',
  darkness:
    'Tầm nhìn ngắn hơn ở các tầng dưới đây; các tầng khác không đổi, tầm nhìn của quái cũng không đổi. Khi có ánh sáng từ {torch}, bạn vẫn thấy được {n} ô.',
  floorsHead: 'Tầng',
  normalHead: 'Bình thường',
  darkHead: 'Bóng tối',
  noScrolls:
    '{upgrade} vẫn tìm được, và {wipe} không bị ảnh hưởng. {well} biến {upgrade} thành {enchant}. Những cuộn giấy bạn biết sẵn từ đầu vẫn được nhận diện.',
  rankings: 'Xếp hạng và điểm số',
  scoreRule:
    'Điểm số = (vàng nhặt được trong ván + cấp nhân vật × tầng sâu nhất đã đến × {k}), nhân với {win} nếu thắng. Tiền bán đồ được tính là vàng nhặt được, và tiêu vàng không làm giảm điểm.',
  rankingKept:
    'Bảng xếp hạng giữ {n} ván, sắp theo điểm số. Ván gần nhất luôn được giữ, dù điểm thấp.',
  identifiedWands:
    'Trong một ván, biết {n} trong số {total} loại; loại cuối cùng sẽ tự được nhận diện. Các loại biết sẵn từ đầu cũng được tính. {wand} luôn được biết sẵn và không nằm trong số {total} loại đó.',
} satisfies WikiTranslation<typeof en>;
