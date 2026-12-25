import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  hunger:
    'Cơn đói được xét khi bắt đầu ván, rồi cứ {interval} lượt một lần ({rogue}: {rogueInterval}), mỗi lần tăng {step} điểm đói. Bạn đói khi độ đói đạt {hungry} và chết đói khi độ đói đạt {starving}. Khi đang chết đói, mỗi lần xét có xác suất {chance} làm mất {damage} máu.',
  eating: 'Ăn bất kỳ thức ăn nào cũng mất {eat} lượt.',
  seeds: {
    title: 'Hạt giống và cây',
    use: 'Ném hạt đi, hoặc trồng ngay dưới chân (mất {turns} lượt), để mọc cây. Cây mới mọc chưa tác dụng ngay, kể cả khi nằm dưới một sinh vật hay dưới chân bạn: sau đó phải có sinh vật giẫm lên hoặc vật phẩm rơi vào ô đó. Cây tác dụng một lần, khi một sinh vật đi trên mặt đất hoặc một vật phẩm chạm vào, rồi héo. Sinh vật lơ lửng và sinh vật bay đi qua phía trên mà không chạm vào cây.',
    alchemy:
      'Bỏ ít nhất ba hạt vào {pot} để được một lọ thuốc. Xác suất ra thuốc ngẫu nhiên bằng một chia cho số hạt (ba hạt là {random}); nếu không, loại thuốc được chọn theo tỷ lệ số hạt mỗi loại bạn bỏ vào.',
    grass:
      'Khi không đeo {ring}, giẫm lên {grass} có xác suất {chance} làm rơi ra một hạt ngẫu nhiên. Nhẫn đã nâng cấp làm tăng xác suất này; khi đeo nhẫn bị xuống cấp, cả hạt lẫn sương đều không rơi ra. Trong thử thách “{noHerbalism}” không có gì rơi ra.',
    warden:
      'Khi giẫm lên cây, {warden} nhận hiệu ứng {barkskin} mạnh bằng một phần ba máu tối đa (làm tròn xuống), và cây khi héo có thể để lại hạt ({seed}) hoặc giọt sương ({dew}). Giẫm lên {grass} cũng cho hiệu ứng {barkskin} mạnh như vậy.',
    common:
      'Mỗi hạt bán được {price} vàng. Một hạt ngẫu nhiên thuộc về từng loại với xác suất {chance} (không bao giờ là {rotberry}), và ở mỗi tầng thường, xác suất tìm được một loại cụ thể là khoảng {found}.',
    shop: '{shopkeeper} bỏ đi nếu dính lửa, hơi lạnh hoặc khí của cây, và hàng bày bán biến mất.',
  },
  restores: 'Giảm đói',
  points: '{points} điểm',
  warriorMage:
    'Ăn bất kỳ thức ăn nào liệt kê ở đây còn giúp {warrior} hồi {heal} máu và giúp mỗi đũa phép của {mage} hồi một lượt dùng.',
  perFloor:
    'Mỗi tầng thường đặt một phần thức ăn, và xác suất phần đó thuộc loại này là {chance}. Xác suất tìm thấy ở trên được đếm từ rất nhiều ván tạo thử nên có thể hơi khác con số này. Trong thử thách “{noFood}”, thức ăn biến thành vàng.',
  alchemy: 'Ba hạt này trong {pot} cho ra {potion} với xác suất {chance}.',
  alchemyRotberry:
    'Một hạt này cùng hai hạt khác trong {pot} cho ra {potion} với xác suất {chance}. Đây là vật phẩm nhiệm vụ: đem nấu thì không thể hoàn thành nhiệm vụ nữa.',
  startsWith: 'Mọi nhân vật đều có sẵn một cái khi bắt đầu.',
  unsellable: 'Không bán được: {list}.',
  kept: 'Vẫn giữ được khi {ankh} hồi sinh bạn: {list}.',
  poisonByDepth: 'Sát thương do độc, theo tầng:',
  poisonByHealth: 'Sát thương do độc, theo máu tối đa của bạn:',
  head: {
    effect: 'Điều xảy ra',
    maxHealth: 'Máu tối đa',
    pile: 'Vàng trong một đống',
    healed: 'Máu hồi',
    drops: 'Số giọt trong lọ',
    healedShare: 'Máu hồi (theo máu tối đa)',
    class: 'Lớp',
    ways: 'Chọn một trong',
  },
  effect: {
    turns: '{buff} {turns}',
    nothing: 'Không có gì khác',
    upTo: '{buff}, tối đa {turns}',
    heal: 'Hồi {percent} máu tối đa',
    cure: 'Xóa hiệu ứng {list}',
    barkskin: '{buff} (cường độ bằng {percent} máu tối đa, giảm dần mỗi lượt)',
  },
  rules: 'Quy tắc chung',
  found: {
    normal: 'tầng thường',
    depth: 'tầng {list}',
    depths: 'các tầng {list}',
    others: 'các tầng còn lại',
    about: '{where}: khoảng {chance}',
    sure: '{where}: luôn có',
  },
  bagSlot: 'Bản thân túi chiếm một ô trong ba lô.',
  slots: 'Số ô',
  holds: 'Chứa được: {list}.',
  byHealthPoison: 'máu tối đa càng nhiều thì càng lâu',
  byHealthBarkskin: 'cường độ tùy theo máu tối đa',
  byDepth: 'tầng càng sâu thì càng lâu',
  bombSurvivor: 'nếu sống sót sau vụ nổ',
  tomeFury: 'khi chọn kẻ điên cuồng lúc bị thương nặng',
  untilMoved: 'khi còn đứng yên',
  wardenAnyPlant: 'hộ vệ giẫm lên bất kỳ cây nào',
  ChargrilledMeat: {
    '1': 'Làm từ {meat} bị đốt: nằm trong lửa thì thịt chắc chắn chín. Khi bạn có hiệu ứng {burning}, mỗi lượt một món trong ba lô (không tính đồ trong túi) được chọn ngẫu nhiên, và thịt chỉ chín nếu được chọn.',
  },
  OverpricedRation: {
    '1': 'Trong thử thách “{noFood}”, cửa hàng bày bán vàng thay cho nó.',
  },
  FrozenCarpaccio: {
    '1': 'Làm từ {meat} bị đông lạnh: nằm trong hơi lạnh đóng băng thì thịt chắc chắn đông. Khi bạn nhận hiệu ứng {frost}, một món trong ba lô (không tính đồ trong túi) được chọn ngẫu nhiên, và thịt chỉ đông nếu được chọn.',
  },
  MysteryMeat: {
    '1': 'Ăn sống có thể gây hại. Đốt thì thành {grilled}, làm đông thì thành {carpaccio}; cả hai món này đều vô hại.',
  },
  Firebloom: {
    Seed: {
      '1': 'Đốt cháy ô của nó, khiến sinh vật ở đó nhận hiệu ứng {burning} tối đa {burnTurns} lượt. Lửa lan sang những thứ cháy được.',
    },
  },
  Icecap: {
    Seed: {
      '1': 'Đóng băng ô của nó và các ô xung quanh không chắn tầm nhìn (tối đa {cells} ô): sinh vật ở đó nhận hiệu ứng {frost} trong {frostTurns} lượt, hoặc cho đến khi bị sát thương. Cây cũng dập lửa và biến {meat} trên mặt đất thành {carpaccio}.',
    },
  },
  Sorrowmoss: {
    Seed: {
      '1': 'Sinh vật giẫm lên nó nhận hiệu ứng {poisoned}. Vật phẩm chạm vào chỉ làm nó héo.',
    },
  },
  Dreamweed: {
    Seed: {
      '1': 'Khi một sinh vật giẫm lên, cây phun ra đám khí lan rộng; ai ở trong đó nhận hiệu ứng {vertigo} trong {vertigoTurns} lượt. Vật phẩm chạm vào không làm cây phun khí.',
    },
  },
  Sungrass: {
    Seed: {
      '1': 'Sinh vật giẫm lên nó nhận hiệu ứng {herbal}: cứ {every} lượt hồi {healPercent} máu tối đa, cho đến khi di chuyển hoặc đầy máu.',
    },
  },
  Earthroot: {
    Seed: {
      '1': 'Sinh vật giẫm lên nó nhận hiệu ứng {herbalArmor}, kéo dài chừng nào chưa di chuyển. Với nhân vật, hiệu ứng này hấp thụ sát thương từ đòn tấn công, tổng cộng tối đa bằng {blockPercent} máu tối đa; nó không chặn độc hay lửa, và không có tác dụng gì với quái.',
    },
  },
  Fadeleaf: {
    Seed: {
      '1': 'Dịch chuyển sinh vật giẫm lên nó tới một chỗ ngẫu nhiên trên cùng tầng. Với quái cũng có tác dụng.',
      '2': 'Không dịch chuyển được gì ở {floor5}, {floor10}, {floor15}, {floor20}, {floor21}, {floor25} hoặc tầng cuối cùng.',
    },
  },
  Rotberry: {
    Seed: {
      '1': 'Vật phẩm nhiệm vụ của {wandmaker}: mang hạt về để đổi lấy một cây đũa phép. Khi bạn nhặt nó lên, mọi quái ở tầng đó kéo về phía bạn.',
      '2': 'Cây mọc lên phun khí độc, làm rơi ra hạt của nó lần nữa, và sinh vật chạm vào cây nhận hiệu ứng {roots} trong {rootsTurns} lượt.',
    },
  },
  IronKey: {
    '1': 'Mở một cửa khóa ở tầng tìm thấy nó. Chìa khóa này nằm cùng tầng với cửa của {vault}, {library}, {laboratory}, {crypt}, {treasury}, {statue} hoặc {armory}; chìa khóa ở {pit} nằm trong hài cốt và giúp bạn ra ngoài.',
    '2': 'Cửa vào đấu trường của trùm ở {floor10} cũng bị khóa; chìa khóa của nó nằm trong rương ở phòng trước đấu trường.',
  },
  GoldenKey: {
    '1': 'Mở một rương bị khóa hoặc rương pha lê ở cùng tầng. Chìa khóa này chỉ có khi {vault} chứa rương bị khóa hoặc rương pha lê; có khi {vault} chỉ đặt phần thưởng trên bệ. Khi có hai rương pha lê vẫn chỉ có một chìa khóa, nên bạn chỉ lấy được một trong hai.',
  },
  SkeletonKey: {
    '1': 'Do trùm rơi ra; mở lối xuống bị khóa ở tầng trùm.',
  },
  Keyring: {
    '1': 'Chìa khóa tự vào trong vòng.',
    '2': 'Khi {ankh} hồi sinh bạn, vòng chìa khóa và mọi chìa khóa trong đó bị mất.',
  },
  ScrollHolder: {
    '1': 'Cuộn giấy để bên trong không bị cháy khi bạn bắt lửa.',
    '2': 'Trong thử thách “{noScrolls}”, cửa hàng bày bán vàng thay cho nó.',
  },
  SeedPouch: {
    '1': 'Khi mua, hạt giống bạn đang mang được chuyển vào túi, và hạt mới nhặt tự vào đó.',
    '2': 'Trong thử thách “{noHerbalism}”, cửa hàng bày bán vàng thay cho nó.',
  },
  WandHolster: {
    '1': 'Đũa phép để bên trong vẫn tự nạp lại.',
  },
  CorpseDust: {
    '1': 'Thứ {wandmaker} cần; mang về được chọn một trong hai cây đũa phép. Nó nằm trong hài cốt ở tầng đó.',
    '2': 'Nó bị nguyền: mở hài cốt chứa nó làm {wraith} xuất hiện. Nếu không còn chỗ cho quái xuất hiện, bạn mất {curseDamage} máu hiện có.',
  },
  PhantomFish: {
    '1': 'Thứ {wandmaker} cần; mang về được chọn một trong hai cây đũa phép. Nó ẩn trong nước ở tầng đó.',
    '2': 'Bạn cũng có thể ăn nó để nhận hiệu ứng {invisibility} trong {invisibilityTurns} lượt, nhưng khi đó vật phẩm nhiệm vụ mất luôn.',
  },
  DriedRose: {
    '1': 'Thứ {ghost} cần; mang về được đổi một vũ khí hoặc một bộ giáp. Sau khi bạn nhận nhiệm vụ, hoa rơi ra từ một trong những lần giết {rat}, {gnoll} hoặc {crab} ở tầng đó, muộn nhất là lần giết thứ {maxKills}.',
  },
  RatSkull: {
    '1': 'Thứ {ghost} cần; mang về được đổi một vũ khí hoặc một bộ giáp. Sau khi bạn nhận nhiệm vụ, giết {rat}, {gnoll} hoặc {crab} ở tầng đó làm {fetidRat} xuất hiện, và quái này làm rơi ra hộp sọ.',
  },
  Pickaxe: {
    '1': '{blacksmith} cho mượn cuốc để làm nhiệm vụ rồi lấy lại. Cuốc dùng để đào quặng vàng tối từ các mạch trên vách hang động; mỗi lần đào mất {mineTurns} lượt (tính cả nhặt lên) và tăng {mineHunger} điểm đói.',
    '2': 'Khi trang bị làm vũ khí, nó gây {damage} sát thương và cần {strength} điểm sức mạnh. Phiên bản còn lại của nhiệm vụ yêu cầu bạn giết {bat} bằng cuốc để nó dính máu.',
  },
  DarkGold: {
    '1': 'Khi {blacksmith} yêu cầu quặng vàng tối, bạn cần mang đến {wanted} quặng và {pickaxe}. Toàn bộ quặng bị lấy đi, kể cả phần dư. Đổi lại, {blacksmith} rèn lại một lần: bạn chọn hai món cùng loại, món có cấp cao hơn được nâng cấp, món kia biến mất. Cả hai phải đã nhận diện, không bị nguyền và không bị xuống cấp.',
  },
  DwarfToken: {
    '1': 'Sau khi bạn nhận nhiệm vụ của {imp}, {golem} hoặc {monk} (tùy nhiệm vụ được giao) làm rơi ra thẻ. Nhiệm vụ săn {golem} cần {golems} thẻ, nhiệm vụ săn {monk} cần {monks} thẻ.',
    '2': 'Phần thưởng là một chiếc nhẫn +{rewardLow} hoặc +{rewardHigh} nhưng bị nguyền. Chỉ một thẻ bị lấy đi; số còn lại bạn vẫn giữ.',
  },
  Amulet: {
    '1': 'Bùa nằm ở {lastFloor}. Sau khi nhặt, bạn có thể dùng nó để kết thúc trò chơi ngay, hoặc leo ngược lên và rời đi bằng cầu thang ở tầng đầu tiên.',
  },
  Ankh: {
    '1': 'Khi bạn sắp chết, {vial} đầy được uống trước; nếu không, bạn được hỏi có dùng {ankh} không. Bạn sống lại với đầy máu và độ đói trở về không, giữ được đồ đang trang bị, vật phẩm nhiệm vụ và các vật phẩm đặc biệt khác (trừ {rotberry}). Mọi thứ khác đều mất: toàn bộ vàng, kinh nghiệm đang tích cho cấp tiếp theo, các túi và mọi thứ trong đó, nên chìa khóa trong {keyring} cũng mất. Đồ đang trang bị được giải nguyền.',
    '2': 'Ở tầng thường, bạn trở lại lối vào của tầng và quái được đặt lại. Chìa khóa mất cùng {keyring} không xuất hiện lại, nên cửa và rương của tầng này cần đến chúng sẽ không mở được nữa. Ở tầng trùm, cả tầng được tạo mới và bạn bắt đầu ở lối vào.',
  },
  ArmorKit: {
    '1': 'Do {king} rơi ra. Dùng mất {useTurns} lượt. Giáp riêng của lớp mới giữ nguyên yêu cầu sức mạnh, chỉ số giáp và khắc ấn của áo giáp cũ, và dùng được kỹ năng áo giáp.',
    '2': 'Chỉ số giáp được sao chép đúng như lúc dùng: dùng lên áo giáp hỏng thì giáp riêng của lớp giữ chỉ số đã giảm mãi mãi. Nên sửa chữa áo giáp trước.',
  },
  Bomb: {
    '1': 'Nổ tại chỗ rơi, làm bị thương sinh vật ở ô đó và các ô xung quanh, kể cả bạn, và phá hủy đồ cháy được. Sinh vật bị thương mà không chết nhận hiệu ứng {paralysis} trong {paralysisTurns} lượt. Áo giáp giảm sát thương, và nếu chặn được toàn bộ thì cũng không bị hiệu ứng {paralysis}. Nếu {shopkeeper} dính vụ nổ, hắn bỏ đi và hàng bày bán biến mất.',
    '2': 'Mỗi lần tìm thấy {quantity} quả.',
    '3': 'Tìm được ở {armory}, và cũng có trong số đồ ngẫu nhiên ở tầng thường (trên mặt đất hoặc trong rương). Sát thương dưới đây tính với sinh vật không mặc giáp.',
  },
  Dewdrop: {
    '1': 'Đi lên là nhặt và dùng ngay: giọt sương hồi máu cho bạn. Nếu bạn đang đầy máu và mang {vial} còn chỗ, giọt sương vào lọ.',
  },
  DewVial: {
    '1': 'Mỗi ván xuất hiện đúng một cái, nằm trên mặt đất ở một tầng trong khoảng từ {firstFloor} đến {vialFloor}. Lọ chứa được {size} giọt; uống mất {useTurns} lượt và làm cạn lọ, càng tích nhiều giọt thì mỗi giọt hồi càng nhiều. Khi lọ đầy, nó tự được uống lúc bạn sắp chết.',
    '2': 'Lượng máu hồi được làm tròn lên.',
  },
  Gold: {
    '1': 'Khi nhặt, vàng được cộng ngay vào số tiền của bạn. Tiêu ở cửa hàng.',
  },
  Honeypot: {
    '1': 'Ném hoặc đập vỡ để thả {bee} ra đánh quái giúp bạn. Nó mất một máu mỗi lần hành động nên không sống lâu.',
    '2': '{garden} có xác suất {inGarden} chứa một hũ. Hũ cũng có trong số đồ ngẫu nhiên ở tầng thường (trên mặt đất hoặc trong rương).',
  },
  LloydsBeacon: {
    '1': 'Trước tiên đặt đèn để đánh dấu chỗ đang đứng, mất {useTurns} lượt; sau đó có thể quay về chỗ ấy, kể cả từ tầng khác. Quay về sẽ xóa dấu, và đèn đặt lại được.',
    '2': 'Không dùng được ở tầng trùm, hoặc khi có sinh vật ở ô bên cạnh.',
  },
  TomeOfMastery: {
    '1': 'Đọc sách cho nhân vật một lớp phụ và mất {turns} lượt; không đọc được khi bị mù. Cuốn thứ hai cho đổi sang lớp phụ còn lại.',
    '2': 'Nhân vật đã có huy hiệu Tinh thông của lớp mình bắt đầu ván với một cuốn. {tengu} cũng làm rơi ra một cuốn, trừ khi bạn có huy hiệu mà chưa chọn lớp phụ.',
    '3': 'Nếu chọn {berserker} khi máu còn {furyBelow} trở xuống, bạn nổi cuồng nộ ngay.',
  },
  Torch: {
    '1': 'Đốt đuốc mất {useTurns} lượt và cho hiệu ứng {light} trong {lightTurns} lượt: bạn nhìn thấy ít nhất {viewDistance} ô. Đuốc có ích ở Điện Quỷ, nơi càng xuống sâu tầm nhìn càng ngắn. Mỗi tầng ở đó có một cây, trừ tầng cửa hàng và tầng trùm.',
  },
  Weightstone: {
    '1': 'Dùng lên vũ khí cận chiến hoặc bumerang, mất {useTurns} lượt, rồi chọn một: tăng {accuracy} độ chính xác, hoặc mỗi đòn tấn công tốn ít thời gian hơn {delay}. Đá cũng khôi phục độ bền của vũ khí, và lựa chọn mới thay cho lựa chọn cũ.',
  },
  grassDew:
    'Khi không đeo {ring}, giẫm lên {grass} có xác suất {chance} làm rơi ra một giọt sương. Nhẫn đã nâng cấp làm tăng xác suất này; khi đeo nhẫn bị xuống cấp thì không có giọt nào rơi ra. Trong thử thách “{noHerbalism}” cũng không có gì rơi ra.',
} satisfies WikiTranslation<typeof en>;
