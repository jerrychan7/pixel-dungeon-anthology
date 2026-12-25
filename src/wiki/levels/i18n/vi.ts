import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  statsNote:
    'Số liệu về phòng và cả ván lấy từ {runs} ván được tạo ra; xác suất ở một tầng là xác suất có ít nhất một. Số liệu tính vật phẩm trong phòng, trên sàn và trong cửa hàng, không tính đồ rơi ra từ quái, đồ tìm được trong cỏ cao hay vũ khí mà tượng sống đang cầm.',
  region: {
    '5': 'Cống ngầm',
    '10': 'Nhà tù',
    '15': 'Hang động',
    '20': 'Đô thị Người lùn',
    '26': 'Điện Quỷ',
  },
  bossFloor: 'Tầng trùm: {boss}',
  shopFloor: 'Tầng này có cửa hàng.',
  lastFloor: 'Tầng cuối cùng. Không có quái.',
  monsters: 'Quái vật',
  startCount: 'Số quái',
  variant: 'Quái mới thay thế có xác suất {chance} trở thành biến thể hiếm của nó.',
  always: 'Tầng này luôn có:',
  maybe: 'Được phân bổ theo quy tắc tạo tầng. Không tính đồ rơi ngẫu nhiên và cửa hàng.',
  food: 'Mỗi tầng thường đều được tạo một khẩu phần thức ăn hoặc một bánh pasty (trong Thử thách “Ăn kiêng” thì thay bằng vàng); tầng trùm thì không.',
  people: 'Nhân vật phụ:',
  feeling: {
    CHASM: 'tầng có hố sâu',
    WATER: 'tầng ngập nước',
    GRASS: 'tầng cỏ mọc um tùm',
  },
  feelings:
    'Trừ tầng đầu tiên và các tầng trùm, mỗi tầng có xác suất {chance} cho từng kiểu địa hình đặc biệt (tầng ngay trước trùm không bao giờ là kiểu hố sâu; ở tầng {depth} chỉ kiểu hố sâu có tác dụng):',
  view: 'Tầm nhìn',
  viewCells: '{n} ô',
  sale: 'Hàng bày bán',
  item: 'Vật phẩm',
  saleRandom:
    'Ngoài ra còn có thuốc ngẫu nhiên ×{potions} và cuộn giấy ngẫu nhiên ×{scrolls}. Khi chưa nhận diện: thuốc {potion}, cuộn giấy {scroll}. Khi đã nhận diện, giá tùy theo loại: thuốc {potionKnown}, cuộn giấy {scrollKnown}.',
  traps: 'Bẫy và địa hình',
  trapsIntro:
    'Phần lớn bẫy lúc đầu bị ẩn. Mỗi bẫy chỉ hoạt động một lần. Sinh vật đang lơ lửng không kích hoạt bẫy, còn quái không kích hoạt bẫy ẩn. Vật phẩm ném lên bẫy kích hoạt bẫy đó.',
  trap: {
    ToxicTrap:
      'Phun ra khí độc lan rộng. Mỗi lượt, khí gây sát thương cho mọi sinh vật ở trong đó, trừ sinh vật miễn nhiễm. Máu tối đa càng nhiều và tầng càng sâu thì sát thương càng cao. Cửa đóng chặn được khí.',
    FireTrap: 'Gây ra đám cháy. Sinh vật ở trong lửa bị cháy tối đa {turns} lượt.',
    ParalyticTrap:
      'Phun ra khí gây tê liệt. Sinh vật ở trong khí bị tê liệt, trừ sinh vật miễn nhiễm; mỗi lượt còn ở trong khí, thời gian được tính lại thành {turns} lượt.',
    PoisonTrap: 'Làm sinh vật bước lên bị trúng độc.',
    AlarmTrap: 'Đánh thức quái trên tầng và kéo chúng đến chỗ bẫy. Tượng sống đứng yên.',
    LightningTrap:
      'Lấy đi {share} máu hiện tại của bạn. Mỗi đũa phép chưa đầy của bạn được hồi một lượt dùng.',
    GrippingTrap: 'Gây chảy máu và làm què trong {turns} lượt. Giáp làm giảm mức chảy máu.',
    SummoningTrap: 'Triệu hồi quái xung quanh bẫy: {counts}. Không có tác dụng ở tầng trùm.',
  },
  gasNote:
    'Theo tầng: sát thương khí độc mỗi lượt (với chiến binh có cấp bằng số tầng), số lượt trúng độc và mức chảy máu khi không mặc giáp.',
  chasm:
    'Nhân vật rơi xuống đáp ở tầng dưới, mất {share} máu tối đa và bị què. Quái rơi xuống thì biến mất luôn.',
  highGrass:
    'Trở thành cỏ thường khi có sinh vật giẫm lên hoặc vật phẩm rơi vào. Xác suất ra hạt giống: {seed}; ra giọt sương: {dew}. {ring} làm tăng cả hai; nếu nhẫn có cấp âm thì không ra gì, Thử thách “Vùng đất cằn cỗi” cũng vậy. Ở đây hộ vệ còn nhận hiệu ứng Da vỏ cây.',
  roomsNote:
    'Đây là các phòng đặc biệt. Một tầng có thể có vài phòng; mỗi loại xuất hiện nhiều nhất một lần trên một tầng.',
  room: {
    SHOP: 'Chủ cửa hàng bày hàng trên sàn để bán và mua vật phẩm của bạn.',
    BLACKSMITH: 'Lò rèn của thợ rèn, có bẫy lửa vây quanh, vũ khí hoặc áo giáp nằm rải rác.',
    TREASURY:
      'Vàng quanh một bức tượng. Ở {chest} số kho vàng, vàng nằm trong rương, và khi đó luôn có một rương là quái giả dạng.',
    ARMORY: 'Vũ khí, áo giáp hoặc bom.',
    LIBRARY: 'Giá sách, tượng và cuộn giấy.',
    LABORATORY: 'Một nồi giả kim và các lọ thuốc.',
    VAULT:
      'Một đũa phép hoặc một chiếc nhẫn. Đặt trên bệ, trong rương bị khóa, hoặc được chọn một trong hai rương pha lê: mỗi kiểu {each}.',
    TRAPS:
      'Chắn giữa bạn và phần thưởng là bẫy khí độc ({toxic}), bẫy khí gây tê liệt ({paralytic}) hoặc hố sâu ({chasm}); ở tầng ngay trước trùm, bẫy triệu hồi thay cho hố sâu. Phần thưởng có xác suất {chest} nằm trong rương.',
    STORAGE: 'Đủ loại đồ dự trữ.',
    MAGIC_WELL: 'Một giếng chứa một trong ba loại nước ma thuật. Giếng chỉ dùng được một lần.',
    GARDEN: 'Cỏ cao. {jar} số vườn có {honeypot}, số còn lại trồng {sungrass}.',
    CRYPT: 'Một ngôi mộ chứa áo giáp. Khi mở mộ, một hoặc nhiều {wraith} chui ra.',
    STATUE: 'Một hàng tượng và một tượng sống canh giữ vũ khí của nó. Giết nó để lấy vũ khí.',
    POOL: 'Căn phòng ngập nước có piranha, phía bên kia có phần thưởng đặt trên bệ, với xác suất {chest} nằm trong rương.',
    RAT_KING: 'Kho rương tích trữ của Vua chuột. Một rương trong số đó là quái giả dạng.',
    WEAK_FLOOR:
      'Khoảng một nửa là hố sâu. Khi nhảy hoặc rơi xuống từ đây, bạn thường rơi vào phòng đáy hố ở tầng dưới.',
    PIT: 'Nơi bạn đáp xuống sau khi rơi qua sàn dễ sập. Hài cốt giữ chìa khóa và một ít đồ; nếu trong số đó có món bị nguyền, một bóng ma chui ra.',
    ALTAR:
      'Lửa hiến tế trên một bục có hố sâu bao quanh (cỏ cao ở tầng ngay trước trùm). Sinh vật bước vào lửa bị đánh dấu; chết khi còn dấu là một lần hiến tế. Hiến tế đủ thì nhận phần thưởng.',
  },
  door: {
    LOCKED: 'Cửa khóa.',
    BARRICADE: 'Cửa bị rào chắn hoặc giá sách chặn lại.',
    HIDDEN: 'Cửa ẩn, phải tìm kiếm mới thấy.',
    PLAIN: 'Cửa thường, có thể là cửa ẩn.',
    OPEN: 'Cửa thường, không bao giờ là cửa ẩn.',
    ALTAR: 'Chỉ có cửa khi bên cạnh là một phòng thường ({chance}); cửa có thể là cửa ẩn.',
    PIT: 'Khóa từ bên ngoài. {key} nằm trong hài cốt bên trong, để người rơi xuống có thể đi ra.',
  },
  provided: 'Tầng này còn có {item}.',
  vaultKey: 'Để mở rương còn cần {key}, tìm được ở tầng này.',
  floorsSeen: 'Tầng {floors}, mỗi tầng {chance}; xuất hiện ít nhất một lần trong ván: {game}.',
  contents: 'Đồ bên trong',
  kindColumn: 'Loại',
  inRoom: 'Xác suất có trong phòng',
  kind: {
    weapons: 'Vũ khí',
    armor: 'Áo giáp',
    potions: 'Thuốc',
    scrolls: 'Cuộn giấy',
    wands: 'Đũa phép',
    rings: 'Nhẫn',
    food: 'Thức ăn',
  },
  piles: 'Số đống đồ: {count}.',
  creatures: 'Sinh vật bên trong:',
  count: 'Số lượng: {count}.',
  containers: 'Đồ chứa:',
  heap: {
    CHEST: 'Rương',
    MIMIC: 'Quái giả dạng',
    TOMB: 'Mộ',
    SKELETON: 'Hài cốt',
    LOCKED_CHEST: 'Rương bị khóa',
    CRYSTAL_CHEST: 'Rương pha lê',
  },
  water: {
    health:
      'Uống: hồi đầy máu, hết trúng độc, què, suy yếu và chảy máu, đồ đang trang bị được giải nguyền và hết đói. Khi thả {vial} vào, lọ được đổ đầy.',
    awareness:
      'Uống: vũ khí, áo giáp và nhẫn đang trang bị được nhận diện, bạn biết món nào mang theo bị nguyền, các bí mật trên tầng lộ ra và bạn cảm nhận được vật phẩm trong {turns} lượt. Vật phẩm thả vào được nhận diện.',
    transmutation:
      'Uống: nhân vật được cải trang trong {turns} lượt. Vật phẩm thả vào biến thành món khác cùng loại: vũ khí, cuộn giấy, thuốc, nhẫn, đũa phép hoặc hạt giống. Số cấp đã nâng cấp được giữ nguyên (đũa phép không giữ cấp âm).',
  },
  swapColumn: 'Thả vào',
  resultColumn: 'Nhận lại',
  swapNote:
    '{sword} và vũ khí ném không thay đổi. {upgrade} và {enchant} biến đổi qua lại; {strength} biến thành {might}.',
  altarNeed: 'Kinh nghiệm cần hiến tế',
  altarWorth:
    'Mỗi quái bị hiến tế được tính gấp {times} lần kinh nghiệm của nó. Khi cấp của bạn cao đến mức quái đó không còn cho bạn kinh nghiệm, nó không được tính gì. Dấu hiến tế kéo dài {turns} lượt và được tính lại thời gian khi còn ở trong lửa; khi có sinh vật đứng trong lửa, các quái khác kéo đến. Nhân vật chết khi còn dấu cũng được tính.',
  altarReward: 'Phần thưởng: {item}.',
  altarMark:
    'Khi đứng trong lửa, bạn bị đánh dấu. Nhân vật mang dấu truyền dấu cho sinh vật bị mình đánh trúng bằng đòn cận chiến (kể cả tay không) hoặc vũ khí ném, nhưng bắn đũa phép thì không. Xem hiệu ứng {mark}.',
  altarAfter:
    'Sau khi trao phần thưởng, lửa tắt và không đánh dấu thêm. Dấu còn hạn vẫn có tác dụng: mỗi khi một quái mang dấu chết và còn cho bạn kinh nghiệm, bạn nhận thêm {item}. Nếu bạn tải bản lưu hoặc rời tầng sau khi nhận phần thưởng, cuộn giấy nhận về sau không còn rơi ở đây, và thường không lấy được.',
  respawnTitle: 'Quái mới và ban đêm',
  respawn:
    'Cứ mỗi {day} lượt, hầm ngục kiểm tra tầng: nếu số quái ít hơn giới hạn, thêm một quái xuất hiện trong một phòng thường, ngoài tầm nhìn của bạn, rồi đi lang thang. Giới hạn được chọn lại ở mỗi lần kiểm tra, trong cùng khoảng với số quái của tầng. Quái trong phòng đặc biệt và nhân vật phụ cũng được tính vào giới hạn.',
  respawnNone: 'Không có quái mới ở tầng {floors}.',
  night:
    'Có phải ban đêm hay không được quyết định mỗi lần bạn vào một tầng, kể cả khi chơi tiếp bản lưu: là ban đêm khi đồng hồ thiết bị chưa đến {hour} giờ sáng, và giữ nguyên khi bạn còn ở tầng đó. Ban đêm, việc kiểm tra diễn ra mỗi {night} lượt, bạn được cảnh báo khi vào tầng không có trùm, việc giết quái còn được tính cho một huy hiệu, và mặt đất nơi bạn trở về hiện cảnh ban đêm.',
  respawnAmulet:
    'Khi bạn đã cầm {amulet}, khoảng cách ban đêm được áp dụng vào mọi giờ, và quái mới tiến về chỗ bạn đang đứng.',
  torch: 'Đuốc đang cháy nâng tầm nhìn lên ít nhất {cells} ô.',
  usualView:
    'Khi không bật Thử thách “{challenge}”, tầm nhìn ở phần lớn các tầng là {cells} ô; tầng nào có tầm nhìn ngắn hơn thì có ghi rõ.',
  questSure: '{npc} xuất hiện ở một trong các tầng {floors}, một lần mỗi ván.',
  questMostly: '{npc} xuất hiện ở nhiều nhất một trong các tầng {floors}; {chance} số ván có.',
  noSpawn:
    'Tầng này không đặt thức ăn và các vật phẩm khác mà một tầng thường được chia. Món nào đến lượt xuất hiện ở đây thì bị mất.',
  floorsMostly: 'Thường gặp hơn nhiều ở tầng {floors}: {chance}.',
  goods: 'Hàng hóa và giá được ghi ở từng tầng có cửa hàng: {floors}.',
  dewVial: '{item}: đúng một lọ mỗi ván, ở một trong các tầng {floors}.',
  bossExit: 'Lối ra bị khóa; trùm rơi ra {key} để mở.',
  priceHead: 'Giá (chưa / đã nhận diện)',
  mustHave:
    'Kho chứa, phòng đáy hố, phòng bẫy và hồ nước có thể chứa những thứ tầng bắt buộc phải có (chìa khóa, thức ăn, thuốc sức mạnh, cuộn giấy nâng cấp, v.v.); thư viện chỉ chứa cuộn giấy trong số đó, phòng thí nghiệm chỉ chứa thuốc.',
  shopPeople: 'Bên trong: {keeper}; ở tầng {depth} là {imp}.',
  gardenShadows:
    'Khi không có kẻ địch trong tầm nhìn, đứng trong ánh sáng thì nhận hiệu ứng {shadows}.',
  rulesTitle: 'Quy tắc chung',
  floorsColumn: 'Tầng',
  regionColumn: 'Khu vực',
  totalsNote:
    'Số cuộn giấy Phù phép trung bình được tạo ra ở mỗi khu vực, tính từ các ván lấy mẫu.',
  startNote:
    'Số quái là số có sẵn khi bạn đến, không tính quái trong phòng đặc biệt. Quái bị giết được thay dần bằng quái mới.',
  variantNames: 'Biến thể hiếm: {names}',
  trapFloors: 'Tầng: {floors}.',
  summonOne: '{count} con ({chance})',
  rule: {
    locked: 'Cửa khóa được mở bằng {key} tìm thấy ở cùng tầng.',
    door: 'Xác suất cửa ẩn: tầng {first} không có, tầng {rising} tăng từ {early} đến {last}, từ tầng {fixed} trở đi là {later}. Cửa hàng ở tầng {depth} không bao giờ có cửa ẩn.',
    barricade: 'Rào chắn và giá sách có thể đốt cháy: {item} được đặt ở cùng tầng.',
  },
  usualFloors: 'Trừ khi phòng có ghi khác, phòng có thể xuất hiện ở tầng {floors}.',
  floorsUsual: 'Xác suất mỗi tầng {chance}; xuất hiện ít nhất một lần trong ván: {game}.',
  quantity: 'Số lượng',
  from: {
    fireTrap: 'Bẫy lửa',
    paralyticTrap: 'Bẫy khí gây tê liệt',
    fire: 'Lửa',
    paralyticGas: 'Khí gây tê liệt',
    confusionGas: 'Khí gây choáng váng',
    freezing: 'Đóng băng',
    web: 'Mạng nhện',
    regrowth: 'Cây cỏ mọc lại',
    foliage: 'Ánh sáng trong vườn',
    sacrificialFire: 'Lửa hiến tế',
    poisonTrap: 'Bẫy phi tiêu độc',
    grippingTrap: 'Bẫy bám',
    chasm: 'Rơi xuống hố sâu',
    highGrass: 'Giẫm lên cỏ cao',
    wardenOnly: 'Chỉ hộ vệ',
    transmutationWell: 'Giếng chuyển hóa',
  },
} satisfies WikiTranslation<typeof en>;
