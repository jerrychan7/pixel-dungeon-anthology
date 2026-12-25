import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoiler: 'Trang này tiết lộ cách đánh, chỉ số và đồ rơi ra của từng con trùm.',
  generalRules: 'Quy tắc chung',
  resistNote:
    'Kháng: sát thương từ nguồn đó là một lượng ngẫu nhiên từ không đến mức đầy đủ. Miễn nhiễm: hoàn toàn không có tác dụng.',
  bossHitNote:
    'Xác suất đánh trúng trên trang này được tính với một chiến binh có cấp bằng số tầng và không trang bị gì.',
  wipeNote: 'Cuộn giấy Quét sạch không giết được năm con trùm và hai nắm đấm.',
  resists: 'Kháng',
  immune: 'Miễn nhiễm với',
  toxicGas: 'khí độc',
  sleep: 'phép gây ngủ',
  special: 'Hành vi',
  quest: 'Nhiệm vụ',
  reward: 'Phần thưởng',
  oneOf: 'Một trong số',
  army: 'Số người lùn xác sống',
  fistsAlive: 'Nắm đấm còn sống',
  damageTaken: 'Sát thương nó phải nhận',
  lifeDamage: 'Tầng đập vỡ hũ',
  onHit: 'khi đòn của nó đánh trúng',
  rockCondition: 'mỗi lần nó di chuyển, nếu bạn đứng ở ô bên cạnh',
  tomeCondition:
    'Không rơi ra nếu lớp này đã có huy hiệu Tinh thông và bạn chưa chọn lớp phụ: khi đó bạn có sẵn quyển sách này từ đầu ván.',
  thornsCondition: 'luôn là +{level}',
  ghostWeaponCondition: 'nếu bạn chọn vũ khí',
  ghostArmorCondition: 'nếu bạn chọn áo giáp',
  wandCondition: 'một trong hai cây đũa phép được đưa ra; bạn lấy một cây',
  pickaxeCondition: 'cho mượn để làm nhiệm vụ rồi lấy lại',
  gooArena: 'Khi nó đã di chuyển, cầu thang lên bị ngập cho đến khi nó chết.',
  gooWater: 'Khi đứng trong nước, nó hồi {healing} máu mỗi lượt.',
  gooOoze: 'Mỗi đòn trúng của nó có xác suất {chance} gây hiệu ứng {effect} lên bạn.',
  gooPump: 'Khi có thể tấn công, nó có xác suất {chance} không đánh mà dồn sức trong {turns} lượt.',
  gooBlow:
    'Đòn dồn sức gây {damage} sát thương. Khi bạn ở ô bên cạnh, xác suất trúng là {adjacent}; khi bạn cách thêm một ô, nó nhảy tới đánh, xác suất trúng là {leap}.',
  gooCancel: 'Nếu bạn ra khỏi tầm với của nó, đòn dồn sức bị hủy.',
  tenguArena: 'Nó xuất hiện khi bạn bước vào phòng của nó; cửa bị khóa cho đến khi nó chết.',
  tenguRange: 'Nó ném được từ mọi khoảng cách nếu đường thẳng không bị chắn.',
  tenguJump:
    'Khi nhìn thấy mục tiêu nhưng không tấn công được, nó dịch chuyển thay vì đi bộ. Từ lần tấn công thứ {n} trở đi, nếu bạn ở ô bên cạnh, nó dịch chuyển ra xa thay vì tấn công, rồi đếm lại từ đầu.',
  tenguTraps:
    'Mỗi lần dịch chuyển có thể biến vài bẫy đã kích hoạt thành bẫy phi tiêu độc nhìn thấy được. Vòng bẫy dọc theo tường không bao giờ thay đổi.',
  dmArena:
    'Nó xuất hiện khi bạn rời phòng xuất phát, và đường quay lại bị chặn cho đến khi nó chết.',
  dmGas: 'Nó tỏa khí độc ở chỗ nó đứng, và miễn nhiễm với khí này.',
  dmRocks:
    'Mỗi bước đi, nó làm đá rơi xuống một trong các ô xung quanh. Một ô cụ thể có xác suất {chance} bị trúng đá; sinh vật ở đó bị tê liệt trong {turns} lượt.',
  dmStay: 'Khi đang ở ô bên cạnh bạn, nó không đi.',
  dmRepair:
    'Khi bước lên một bẫy đã kích hoạt, nó tự sửa chữa, hồi một lượng máu ngẫu nhiên, ít hơn lượng máu đang thiếu.',
  kingArena: 'Ông xuất hiện khi bạn rời phòng xuất phát; cửa bị khóa cho đến khi ông chết.',
  kingSummon:
    'Khi số người lùn xác sống ít hơn mức cho phép, ông đi đến một cái bệ và triệu hồi thay vì tấn công. Ông dùng luân phiên hai cái bệ.',
  kingBlock:
    'Ông không triệu hồi được khi có sinh vật khác đứng trên cái bệ ông muốn đến. Nhưng nếu ông tấn công đối thủ đang đứng trên bệ đó, ông chuyển sang bệ kia, và triệu hồi được ở đó nếu bệ còn trống.',
  kingArmy: 'Máu của ông càng thấp, ông duy trì càng nhiều người lùn xác sống:',
  kingAfter: 'Người lùn xác sống do ông triệu hồi vẫn còn lại sau khi ông chết.',
  undeadStun: 'Mỗi đòn trúng của nó có xác suất {chance} làm bạn tê liệt trong {turns} lượt.',
  yogArena:
    'Nó xuất hiện cùng hai nắm đấm khi bạn rời khỏi cầu thang; cầu thang lên biến mất cho đến khi nó chết.',
  yogStill:
    'Nó không di chuyển hay tấn công. Khi nó bị sát thương, các nắm đấm tìm đến chỗ nó. Giết nó thì các nắm đấm cũng chết.',
  yogShare: 'Các nắm đấm bảo vệ nó:',
  yogReload:
    'Một lỗi được giữ nguyên từ bản gốc: số nắm đấm không được xóa khi tải bản lưu. Nếu thoát ra menu chính giữa trận rồi tải lại mà không khởi động lại trò chơi, Yog-Dzewa nhận {reloaded} sát thương; sau khi cả hai nắm đấm đã chết, nó vẫn chỉ nhận {after}, cho đến khi trò chơi được khởi động lại.',
  yogAssassin:
    'Sát thương cộng thêm khi đánh bất ngờ của {assassin} có tác dụng lên nó (xem trang {page}).',
  yogLarva:
    'Mỗi đòn cận chiến hoặc đòn ném trúng nó sinh ra một {larva} ở ô bên cạnh, nếu còn chỗ.',
  fistWater: 'Khi đứng trong nước, nó hồi {healing} máu mỗi lượt, kể cả vượt quá máu tối đa.',
  fistFire: 'Nó giữ cho các ô xung quanh luôn cháy.',
  fistRanged:
    'Nó còn tấn công từ xa nếu đường thẳng không bị chắn, với xác suất trúng {chance}. Đòn này tốn thời gian gấp đôi.',
  larvaBorn: 'Sinh ra từ {yog} khi nó trúng đòn cận chiến hoặc đòn ném.',
  noArmorReduce: 'Giáp không làm giảm sát thương của đòn đánh xa.',
  floorsOnce: 'Tối đa một lần mỗi ván, ở một trong các tầng sau (mỗi tầng {chance}): ',
  ghostKinds: 'Một trong ba yêu cầu, mỗi loại {chance}. Chỉ tính những lần giết ở tầng của hồn ma.',
  ghostRose:
    '{item}: giết chuột, gnoll hoặc cua cho đến khi có con làm rơi ra. Lần giết đầu tiên có xác suất {chance}, và nhiều nhất chỉ cần giết {max} con.',
  ghostRat:
    '{item}: sau khi bạn nhận lời, lần tiếp theo bạn giết một con thuộc các loại đó, {rat} mang vật này xuất hiện.',
  ghostCurse:
    'Hoặc hồn ma xin được giải thoát: nếu bạn đồng ý, nó biến thành {curse}. Hãy đánh bại quái đó rồi nói chuyện với hồn ma.',
  ghostReward:
    'Chọn một món vũ khí hoặc một bộ áo giáp. Cả hai được định sẵn khi hồn ma xuất hiện, và khi nhận thì đã nhận diện.',
  ghostEnchant:
    'Vũ khí có phù phép với xác suất khoảng {weapon}, áo giáp có khắc ấn với xác suất {armor}.',
  ghostNoArmor:
    'Khi bật Thử thách “{challenge}”, áo giáp được đưa ra là một bộ áo giáp vải đã xuống cấp.',
  ghostLevels: 'Cấp vật phẩm, xác suất như nhau cho vũ khí và áo giáp:',
  ghostOdds:
    'Nhận được món nào tùy vào số {potion} mà trò chơi đã tạo ra đến lúc đó: số này càng lớn thì càng dễ ra trang bị cần nhiều sức mạnh hơn. Tỷ lệ thống kê từ {runs} ván được tạo ra:',
  wmKinds: 'Một trong ba yêu cầu. Trước hết mỗi yêu cầu được chọn với xác suất {chance}:',
  wmBerry: '{item}: cây này mọc ở đâu đó trên tầng đó.',
  wmDust: '{item}: nằm trong một đống xương trên tầng đó.',
  wmFish:
    '{item}: ẩn trong nước. Nếu tầng đó có hơn {limit} ô nước, yêu cầu này được thay bằng một trong hai yêu cầu kia.',
  wmShares: 'Tính trên cả ván, tỷ lệ các yêu cầu là:',
  wmReward:
    'Mang vật về và chọn một trong hai cây đũa phép: đũa tấn công hoặc đũa hỗ trợ. Trước khi chọn, bạn không biết đó là cây nào. Đũa phép đã được nhận diện.',
  wandLevels: 'Cấp đũa phép:',
  wmBattle: 'Đũa phép tấn công, một trong số',
  wmOther: 'Đũa phép hỗ trợ, một trong số',
  bsKinds: 'Một trong hai việc, mỗi việc {chance}. Hắn cho bạn mượn {pickaxe} và lấy lại sau đó.',
  bsGold:
    'Mang về {n} {item}, đào bằng cuốc chim từ các mạch quặng ở những tầng hang động. Hắn lấy hết số bạn mang theo.',
  bsMine:
    'Đào một mạch quặng tốn {turns} lượt (gồm cả việc nhặt lên) và tăng độ đói thêm {hunger}, trừ khi bạn đang chết đói (xem trang {page}).',
  bsBlood: 'Hoặc làm cuốc chim dính máu: trang bị nó và ra đòn kết liễu {bat}.',
  bsReward:
    'Sau khi xong việc, được một lần: rèn lại hai vật phẩm cùng loại, tốn {turns} lượt. Món có cấp cao hơn (món thứ nhất nếu bằng nhau) được thêm một cấp, món còn lại bị hủy. Cả hai phải đã nhận diện, không bị nguyền, không bị xuống cấp và nâng cấp được.',
  impKinds: 'Một trong hai việc, mỗi việc {chance}. Thẻ chỉ rơi ra sau khi bạn nhận lời.',
  impGolems: 'Đánh golem: mang về {n} {item}. Mỗi golem làm rơi một cái.',
  impMonks: 'Đánh thầy tu: mang về {n} {item}. Mỗi thầy tu làm rơi một cái.',
  impTake: 'Nó chỉ lấy {n} thẻ. Số còn lại ở trong túi của bạn và bán được {price} vàng mỗi cái.',
  impReward: 'Một chiếc nhẫn bị nguyền, đã nhận diện. Một trong các loại sau, mỗi loại {chance}:',
  ringLevels: 'Cấp của nhẫn:',
  impShop: 'Hàng của nó được liệt kê ở {shop}.',
  shopLink: 'trang tầng đó',
  shopFloors: 'Hàng bày bán và giá được liệt kê ở trang của từng tầng. Cửa hàng có ở các tầng: ',
  shopBuy:
    'Một số giá tùy vào việc bạn đã biết loại thuốc hay cuộn giấy đó chưa. Đeo {ring} thì giá mua ở cửa hàng giảm một nửa.',
  shopChallenge:
    'Khi bật một số Thử thách, những món hàng sau bị biến thành một đống vàng trên kệ. Giá của nó là {price}, nên bạn cứ việc lấy:',
  shopSell:
    'Bạn bán đồ cho chủ cửa hàng nào cũng được. Giá thu mua không đổi theo độ sâu. Đồ không có giá trị thì không bán được.',
  shopFlee:
    'Tấn công hắn hoặc gây bất kỳ hiệu ứng nào lên hắn làm hắn bỏ đi, và mọi hàng bày bán biến mất.',
  shopWipe: '{scroll} làm hắn biến mất và để lại hàng cho bạn lấy miễn phí.',
  ratWhere:
    'Ngủ trong một phòng ẩn ở tầng {floor}, cạnh phòng có lối ra. Nó có mặt ở {chance} trong số {runs} ván được tạo ra.',
  ratTalk: 'Nói chuyện thì nó thức dậy. Không thể làm nó bị thương.',
  ratChests:
    'Trong phòng có các rương: mỗi rương có xác suất {gold} chứa vàng (từ {min} đến {max}), {weapon} chứa vũ khí, {armor} chứa áo giáp. Một trong các rương là {mimic}.',
  beeFrom: 'Chui ra từ {pot} bị vỡ.',
  beeAct:
    'Nó tấn công những quái mà chính nó nhìn thấy (tầm nhìn của nó là {view} ô, bất kể bạn thấy gì), và quái bị nó đánh trúng quay sang đánh nó. Mỗi lần hành động, nó mất {n} máu.',
  swap: 'Đi vào ô của nó thì bạn và nó đổi chỗ.',
  beeStats:
    'Sức mạnh của nó tùy vào tầng nơi hũ bị vỡ: mỗi tầng sâu hơn thêm {step} máu, và sát thương tăng theo máu.',
  mirrorFrom: 'Được tạo ra bởi {scroll} (tối đa {n}, nếu còn chỗ) hoặc khắc ấn {glyph}.',
  mirrorCopy:
    'Độ chính xác và sát thương của nó được sao từ bạn vào lúc nó xuất hiện; đòn nào cũng gây đúng mức sát thương đó.',
  mirrorFrail:
    'Nó có {health} máu, đòn nào đánh vào nó cũng trúng, và nó biến mất sau khi đánh trúng một đòn.',
  bsRoom:
    'Thợ rèn cần một phòng thường đủ lớn; ở tầng không có phòng như vậy, hắn vẫn có thể xuất hiện ở một tầng sau đó trong danh sách này.',
  beeImmune: 'Miễn nhiễm với {poison}.',
  mirrorImmune: 'Miễn nhiễm với khí độc và {burning}.',
  charactersWipe: '{scroll} làm mọi nhân vật phụ kể trên đang ở tầng của bạn biến mất.',
} satisfies WikiTranslation<typeof en>;
