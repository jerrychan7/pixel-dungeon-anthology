import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  potionLooks: 'Các màu có thể gặp',
  scrollLooks: 'Các chữ rune có thể gặp',
  drinking: 'Khi uống',
  throwing: 'Khi ném',
  reading: 'Khi đọc',
  where: 'Tìm ở đâu',
  potionShare: 'Tỷ lệ trong thuốc ngẫu nhiên',
  scrollShare: 'Tỷ lệ trong cuộn giấy ngẫu nhiên',
  notRandom: 'không bao giờ xuất hiện ngẫu nhiên',
  notSold: 'không bán',
  startKnown: 'Được nhận diện sẵn từ đầu với lớp: {classes}',
  region: 'Tầng',
  count: 'Số lượng',
  average: 'Trung bình',
  quota: 'Số dành riêng cho mỗi khu vực, tính trong cả ván:',
  lost: 'Tầng {depth} không bao giờ đặt đồ dành riêng cho nó, nên phần đó bị mất.',
  inShop: 'Mỗi cửa hàng bán ít nhất {n} món.',
  inRoom: 'Tầng có phòng này còn có thêm một lọ thuốc này: {room}',
  brew: '{pot}: {n} hạt loại này có xác suất {chance} nấu ra thuốc này: {seed}',
  brewOne:
    '{pot}: một hạt này cùng {others} hạt giống khác có xác suất {chance} nấu ra thuốc này: {seed}',
  fromWell: 'Nhận được bằng cách ném vật sau vào {well}: {from}',
  fromAltar: 'Phần thưởng khi hiến tế đủ sinh vật ở phòng này: {room}',
  noHealing: 'Với thử thách “{challenge}”, thuốc này bị thay bằng vàng.',
  potionRandom:
    'Mỗi ván, màu của các loại thuốc được xáo lại. Loại thuốc chưa nhận diện được gọi theo màu.',
  potionUnknownPrice: 'Mọi lọ thuốc chưa nhận diện đều có cùng giá:',
  potionThrowRule:
    'Lọ thuốc bị ném vỡ ở chỗ rơi xuống. Nó không vỡ trong giếng hoặc hố sâu. Ném vào ngay chân mình cũng giống như uống.',
  potionAsk: 'Khi đã nhận diện, trò chơi hỏi lại trước khi bạn uống {harmful}, hoặc ném {helpful}.',
  potionWell:
    'Thuốc ném vào {well} biến thành loại khác. Ngoại lệ: {strength} và {might} đều biến thành {might}.',
  healDrink: 'Hồi đầy máu và xóa các hiệu ứng: {effects}',
  expDrink: 'Bạn tăng {n} cấp.',
  strengthDrink: 'Sức mạnh +{n}, vĩnh viễn.',
  mightDrink: 'Sức mạnh +{str} và máu tối đa +{hp}, vĩnh viễn.',
  buffDrink: 'Bạn nhận hiệu ứng {effect} trong {turns} lượt.',
  invisibilityEnds:
    'Khi có kẻ địch trong tầm nhìn, đánh cận chiến, dùng đũa phép, đọc cuộn giấy hoặc dùng cú nhảy của bộ giáp chiến binh làm mất hiệu ứng. Ném vũ khí thì không.',
  noEffectThrown:
    'Khi ném vào chỗ khác ngoài chân mình, các thuốc sau chỉ vỡ, không tác dụng lên ai và vẫn chưa được nhận diện: {list}',
  breaksInSight: 'Nhìn thấy một trong các thuốc sau bị vỡ là nhận diện được nó: {list}',
  asDrunk: 'Uống một trong các thuốc sau tức là làm vỡ nó ngay dưới chân mình: {list}',
  gasSpread:
    'Tỏa ra một đám khí lan rộng. Ở chỗ trống, nó phủ tối đa {tiles} ô và tan hết sau khoảng {turns} lượt; tường làm thay đổi cả hai con số.',
  toxicHurts:
    'Mỗi lượt, sinh vật trong đám khí, kể cả bạn, chịu sát thương, trừ sinh vật miễn nhiễm. Máu tối đa càng nhiều và tầng càng sâu thì sát thương càng cao:',
  maxHealth: 'Máu tối đa {n}',
  paralyses:
    'Sinh vật trong đám khí, kể cả bạn, nhận hiệu ứng {effect}, trừ sinh vật miễn nhiễm. Hiệu ứng còn kéo dài {turns} lượt sau khi ra khỏi đám khí. Chịu sát thương có thể làm nó kết thúc sớm.',
  gasesCancel:
    'Ở chỗ hai loại khí gặp nhau, khí của {toxic} xóa phần khí của {paralytic} nào loãng hơn nó, còn bản thân không loãng đi.',
  flameBreaks:
    'Đốt cháy ô đó; nếu không có gì để cháy, lửa kéo dài {turns} lượt. Lửa lan sang vật dễ cháy ở ô bên cạnh, chẳng hạn cỏ và cửa.',
  burningDoes:
    'Sinh vật ở trong lửa nhận hiệu ứng {effect}, trừ sinh vật miễn nhiễm: mỗi lượt chịu {damage} sát thương, tối đa {turns} lượt. Nước dập tắt lửa, trừ khi bạn đang bay. Khi bạn đang cháy, cuộn giấy để rời trong ba lô có thể bị cháy mất.',
  frostBreaks:
    'Đóng băng các ô cách chỗ vỡ tối đa {reach} bước, không xuyên qua tường, và dập lửa ở đó.',
  frozenDoes:
    'Sinh vật ở đó, kể cả bạn, nhận hiệu ứng {effect} trong {turns} lượt và không thể hành động, trừ sinh vật miễn nhiễm. Bất kỳ sát thương nào cũng làm hết hiệu ứng. Đóng băng cũng làm tắt lửa đang cháy trên người.',
  purityClears:
    'Xóa khí của {toxic} và {paralytic} cách chỗ vỡ tối đa {reach} bước. Thuốc chỉ được nhận diện nếu có khí để xóa hoặc bạn ở trong phạm vi đó.',
  scrollRandom:
    'Mỗi ván, chữ rune của các loại cuộn giấy được xáo lại. {wipe} thì luôn có hình dạng như nhau.',
  scrollUnknownPrice: 'Mọi cuộn giấy chưa nhận diện đều có cùng giá:',
  scrollRule:
    'Đọc tốn một lượt và nhận diện cuộn giấy (riêng {mirror} chỉ khi có ít nhất một {image} xuất hiện). Không thể đọc khi bị mù.',
  scrollBurns:
    'Cuộn giấy nằm rời trên đất bị cháy trong lửa, trừ {wipe}. Khi bạn bị cháy, cuộn giấy bên trong {holder} được an toàn.',
  scrollChallenge:
    'Với thử thách “{challenge}”, cuộn giấy bị thay bằng vàng, trừ {upgrade} và {wipe}.',
  identifyRead: 'Chọn một vật phẩm để nhận diện.',
  mappingRead: 'Hiện ra toàn bộ tầng, gồm cả cửa ẩn và bẫy.',
  rechargeRead: 'Nạp đầy lượt dùng cho mọi đũa phép bạn mang theo.',
  uncurseRead:
    'Giải nguyền đồ bạn đang trang bị và đồ nằm trực tiếp trong ba lô (không tính đồ trong các túi bên trong), đồng thời làm hết hiệu ứng {effect}.',
  teleportRead: 'Chuyển bạn đến một chỗ ngẫu nhiên trên tầng này.',
  teleportFails: 'Ở các tầng sau bạn không di chuyển mà cuộn giấy vẫn bị mất: {floors}',
  challengeRead:
    'Quái trên tầng biết chỗ của bạn và kéo đến, mọi {mimic} đều lộ nguyên hình. Quái trong tầm nhìn còn nhận hiệu ứng {effect}, số lượt bằng số bước chúng cách bạn.',
  terrorRead:
    'Quái trong tầm nhìn nhận hiệu ứng {effect} và chạy trốn bạn trong {turns} lượt. Sát thương sau lượt đầu tiên làm hết hiệu ứng.',
  lullabyRead: 'Quái trong tầm nhìn ngủ cho đến khi bị đánh thức.',
  psionicRead:
    'Quái trong tầm nhìn chịu sát thương và nhận hiệu ứng {effect} trong {target} lượt. Bạn cũng nhận hiệu ứng đó trong {hero} lượt.',
  psionicDamage: 'Sát thương tùy theo máu tối đa của quái:',
  mirrorRead:
    'Tạo tối đa {images} {image} của bạn ở các ô trống bên cạnh. Chúng lần lượt trượt ra từ người bạn và đánh những quái mà chính chúng nhìn thấy.',
  mirrorImage:
    'Mỗi ảnh có {health} máu và biến mất sau khi tự đánh trúng một đòn. Nó giữ độ chính xác của bạn và một mức sát thương được gieo ngẫu nhiên khi nó xuất hiện. Khí của {toxic} và hiệu ứng {burning} không làm hại nó.',
  upgradeRead:
    'Chọn một vật phẩm: nó tăng {n} cấp và được giải nguyền. Vật phẩm bị hỏng được sửa chữa thay vì tăng cấp.',
  enchantRead:
    'Chọn một vũ khí hoặc áo giáp: nó nhận một phù phép hoặc khắc ấn ngẫu nhiên, được giải nguyền và sửa chữa.',
  wipeRead:
    'Giết các sinh vật trên tầng, trừ trùm. Người giao nhiệm vụ và chủ cửa hàng cũng chết. Kinh nghiệm và đồ rơi ra theo quy tắc thông thường.',
  wipeShop: 'Hàng bày bán trở thành miễn phí, và mọi {mimic} dạng rương trở thành đống đồ thường.',
  wipeBurns:
    'Khi nằm rời trong ba lô lúc bạn đang cháy: nếu lửa bén vào cuộn giấy này, nó có xác suất {chance} bị cháy.',
  wipeBag:
    'Có thể cất nó vào {holder} như các cuộn giấy khác, ở đó lửa cháy trên người bạn không chạm tới được.',
  shopkeeper:
    'Đọc một trong các cuộn sau khi {shopkeeper} ở trong tầm nhìn làm hắn bỏ đi, và hàng hóa biến mất: {list}',
  unaffected: 'Không có tác dụng với: {list}',
  resisted: 'Có thể gây ít sát thương hơn cho: {list}',
  whenDrunk: 'khi uống',
  inFrost: 'trong vùng đóng băng',
  rageCondition: 'quái trong tầm nhìn; số lượt bằng khoảng cách tính theo bước',
  onEnemies: 'quái trong tầm nhìn',
  onYou: 'người đọc',
  shopOnFloors: 'Giá cửa hàng (tầng {floors})',
  immunityBlocks: 'Khi đang miễn nhiễm, khí của {gas} không làm hại bạn, và bạn không nhận: {list}',
  images: '{image} của bạn trong tầm nhìn cũng chịu tác dụng của: {list}',
  deaf: 'Những quái sau không kéo đến: {list}',
  wipeSkeleton: '{skeleton} vẫn nổ tung khi chết và có thể làm bạn bị thương.',
  noneChance: 'Không có cái nào',
  shopRandomPotions: 'Mỗi cửa hàng còn bán thêm {n} lọ thuốc ngẫu nhiên.',
  shopRandomScrolls: 'Số cuộn giấy ngẫu nhiên mà mỗi cửa hàng bán thêm: {n}',
  laboratory: 'Số lọ thuốc nằm ở {room}: {n}. Trong đó có thể có lọ dành riêng cho tầng đó.',
  library: 'Số cuộn giấy nằm ở {room}: {n}. Trong đó có thể có cuộn dành riêng cho tầng đó.',
  brewQuest:
    '{seed} là thứ mà một trong các nhiệm vụ của {wandmaker} yêu cầu: đem nấu thuốc thì không thể hoàn thành nhiệm vụ đó.',
  brewMore:
    'Bỏ một chồng hơn {n} hạt giống vào {pot} cùng lúc thì tất cả bị dùng hết cho một lọ thuốc duy nhất. Xác suất ra thuốc ngẫu nhiên bằng một chia cho số hạt, nên càng nhiều hạt thì càng dễ ra loại thuốc ứng với hạt.',
  foundNone: 'Tầng {depth} không có cái nào.',
  frozenElemental: '{elemental} còn chịu {damage} sát thương ngay lúc bị đóng băng.',
  pickRule:
    'Các cuộn sau yêu cầu chọn một vật phẩm: {list}. Với cuộn chưa nhận diện, nếu bạn bỏ chọn và xác nhận thì cuộn giấy bị mất và tốn một lượt. Cuộn đã nhận diện thì quay lại ba lô và không tốn lượt.',
  mindVisionRule:
    'Khi có hiệu ứng {effect}, mọi quái trên tầng và cả {shopkeeper} (nếu có) được tính là trong tầm nhìn đối với các cuộn sau: {list}',
  rageMeans:
    'Hiệu ứng {effect} không làm chúng mất khả năng nhìn: tác dụng duy nhất là khi di chuyển chúng không còn tránh bẫy và các ô nguy hiểm khác.',
  labFloors: 'Các tầng {floors} thường có {room}.',
  foundSplit:
    'khoảng {lab} ở tầng thường hay có phòng thí nghiệm, khoảng {other} ở các tầng thường khác',
  foundEven: 'tầng thường, khoảng {chance}',
  quotaFloorTitle: 'Xác suất một tầng có một trong các bản dành riêng:',
  upgradeMayStrip:
    'Nâng cấp vật phẩm có phù phép hoặc khắc ấn có thể làm mất phù phép hay khắc ấn đó. Xác suất: xem trang {page}',
  potionRulesTitle: 'Quy tắc chung cho thuốc',
  scrollRulesTitle: 'Quy tắc chung cho cuộn giấy',
  potionRiskTitle: 'Uống thuốc chưa nhận diện',
  scrollRiskTitle: 'Đọc cuộn giấy chưa nhận diện',
  riskWhat: 'Điều xảy ra',
  riskShare: 'Tỷ lệ',
  potionRiskNote:
    'Tỷ lệ tính trên thuốc sinh ra ngẫu nhiên; không tính loại dành riêng như {strength}. Loại bạn đã biết không thể là loại chưa biết, nên các tỷ lệ thay đổi theo.',
  scrollRiskNote:
    'Tỷ lệ tính trên cuộn giấy sinh ra ngẫu nhiên; không tính loại dành riêng như {upgrade}. Các hàng có phần trùng nhau. Loại bạn đã biết không thể là loại chưa biết, nên các tỷ lệ thay đổi theo.',
  riskToxic: 'Khí độc ngay dưới chân: {potion}',
  riskParalytic: 'Khí gây tê liệt ngay dưới chân: {potion}',
  riskFlame: 'Bạn bị đốt cháy: {potion}',
  riskFrost: 'Bạn bị đóng băng: {potion}',
  riskSafe: 'Không có hại',
  riskChallenge: 'Quái trên tầng kéo đến chỗ bạn: {scroll}',
  riskBlind: 'Bạn bị mù (quái trong tầm nhìn chịu sát thương): {scroll}',
  riskTeleport: 'Bạn bị chuyển đến chỗ khác trên tầng: {scroll}',
  riskPick: 'Phải chọn một vật phẩm; bỏ chọn và xác nhận là phí mất cuộn giấy: {scroll}',
  riskShop: 'Chủ cửa hàng trong tầm nhìn bỏ đi và hàng hóa biến mất: {scroll}',
  inGas: 'trong khí của nó',
  inFire: 'trong lửa do nó đốt lên',
  ordinaryFloors: 'Tầng thường là tầng không phải tầng trùm và không có cửa hàng.',
  potionShopkeeper:
    'Làm vỡ một trong các thuốc sau trúng {shopkeeper} làm hắn bỏ đi, và hàng hóa biến mất: {list}',
} satisfies WikiTranslation<typeof en>;
