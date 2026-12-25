import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  respawnPointer:
    'Quái bị bạn giết dần được thay bằng quái mới, ban đêm nhanh hơn. Xem trang {page}.',
  introHit:
    'Xác suất đánh trúng được tính với một chiến binh không có trang bị, có cấp bằng số tầng được nêu. Quái chưa phát hiện ra bạn thì không né được.',
  introResist:
    'Nguồn bị kháng chỉ gây một lượng sát thương ngẫu nhiên, từ không cho đến mức đầy đủ. Quái miễn nhiễm không nhận sát thương từ nguồn đó và cũng không nhận hiệu ứng của nó.',
  introLevel:
    'Cấp ghi sau kinh nghiệm là cấp nhân vật cao nhất còn nhận được kinh nghiệm đó. Khi nhân vật cao hơn cấp đó hơn {n} cấp, đồ rơi ra thông thường cũng không còn.',
  monster: 'Quái vật',
  variantTag: 'Biến thể hiếm',
  rangedTag: 'Đánh xa',
  byWeapon: 'Theo vũ khí',
  notSpawned:
    'Không nằm trong số quái thường xuất hiện ở các tầng. Mỗi mục cho biết cách gặp chúng.',
  hitAgainst:
    'Xác suất đánh trúng được tính với một chiến binh không có trang bị, có cấp bằng số tầng mà quái bắt đầu xuất hiện thường xuyên. Mỗi mục ghi rõ tầng đó.',
  meleeDamage: 'Sát thương cận chiến',
  attackTime: 'Số lượt mỗi đòn',
  speed: 'Tốc độ di chuyển',
  speedValue: '{n}× của nhân vật',
  flying: 'Bay',
  yes: 'Có',
  resists: 'Kháng',
  immune: 'Miễn nhiễm với',
  experienceValue: '{n}, đến cấp nhân vật {level}',
  none: 'Không có',
  byDepth: 'Theo tầng',
  weapon: 'Vũ khí',
  accuracy: 'Độ chính xác',
  anyScroll: 'Một cuộn giấy ngẫu nhiên',
  anyPotion: 'Một lọ thuốc ngẫu nhiên',
  anyWeapon: 'Một món vũ khí ngẫu nhiên',
  gold: '{n} vàng',
  variant:
    'Biến thể hiếm của {base}. Nó chỉ có trong số quái đến sau khi bạn đã vào tầng: mỗi {base} sắp đến có xác suất {chance} được thay bằng quái này.',
  hasVariant: 'Biến thể hiếm: {variant}.',
  bleed:
    'Mỗi đòn trúng có xác suất {chance} gây hiệu ứng {effect}, mạnh bằng sát thương của đòn đó.',
  steal:
    'Khi chưa mang theo gì, đòn trúng của nó lấy trộm một món bạn không mặc hay đeo trên người, rồi nó bỏ chạy. Nó lấy cả chồng vật phẩm, hoặc cả một túi cùng mọi thứ bên trong. Giết nó thì đồ bị trộm rơi ra.',
  fleeGold: 'Khi đang bỏ chạy, nó làm rơi {n} vàng mỗi lần trúng đòn vũ khí.',
  blind: 'Khi trộm thành công, nó còn gây hiệu ứng {effect} lên bạn trong {turns} lượt.',
  batHeal: 'Nó hồi lượng máu bằng sát thương nó gây ra, tối đa đến đầy máu.',
  enraged:
    'Khi máu xuống dưới {health}, nó nổi giận và gây {damage} sát thương. Việc nổi giận làm nó mất một lượt.',
  poison:
    'Mỗi đòn trúng có xác suất {chance} gây hiệu ứng {effect} trong {turns} lượt. Sau đó nó rút lui, giăng mạng nhện phía sau, cho đến khi hiệu ứng hết hoặc nó bị dồn vào đường cùng.',
  burn: 'Mỗi đòn trúng có xác suất {chance} gây hiệu ứng {effect} trong tối đa {burn} lượt. Lửa có thể tắt sớm hơn, bạn càng ít máu thì càng dễ tắt, và nước dập được lửa.',
  frost: 'Đóng băng nó gây {damage} sát thương.',
  disarm:
    'Mỗi đòn trúng có xác suất {chance} đánh rơi vũ khí của bạn xuống sàn ngay dưới chân. {knuckles} và vũ khí bị nguyền không bị đánh rơi.',
  paralyse: 'Mỗi đòn trúng có xác suất {chance} gây hiệu ứng {effect} trong {turns} lượt.',
  charm:
    'Mỗi đòn trúng có xác suất {chance} gây hiệu ứng {effect} trong {turns} lượt. Cho đến khi hiệu ứng hết, bạn không đánh cận chiến được quái này; vũ khí ném và đũa phép vẫn dùng như thường.',
  blink:
    'Khi nhìn thấy nơi muốn đến và nơi đó cách hơn {n} ô, nó dịch chuyển tới đó thay vì đi bộ. Việc này không tốn thời gian nên nó tấn công được ngay. Sau đó nó phải đi bộ {steps} bước rồi mới dịch chuyển lại được.',
  keepAway: 'Nó không tấn công được ô bên cạnh: nó bắn từ xa và lùi ra khỏi bạn.',
  cripple: 'Mỗi đòn trúng có xác suất {chance} gây hiệu ứng {effect} trong {turns} lượt.',
  splash:
    'Khi bạn dùng vũ khí đánh trúng nó, axit bắn ngược lại bạn, gây từ không đến bằng toàn bộ sát thương của đòn bạn đánh.',
  gas: 'Mỗi đòn vũ khí trúng nó làm nó tỏa ra khí gây tê liệt.',
  explosion:
    'Khi chết, nó nổ tung, gây {damage} sát thương cho mọi sinh vật ở ô bên cạnh, kể cả bạn. Giáp đỡ được một phần.',
  split:
    'Khi một đòn vũ khí không giết được nó và cũng không làm nó gần chết, nếu có một ô trống bên cạnh, nó tách làm hai và chia đôi lượng máu còn lại. Hiệu ứng {burning} và {poison} được giữ sang con mới.',
  shamanZap:
    'Từ xa, nó phóng sét gây {damage} sát thương ({wet} nếu bạn đứng trong nước), bỏ qua giáp, mỗi lần tốn {time} lượt, xác suất trúng {hit}. Khi ở ô bên cạnh bạn, nó không phóng sét mà chỉ đánh cận chiến.',
  warlockZap:
    'Từ xa, nó bắn tia bóng tối gây {damage} sát thương, bỏ qua giáp, mỗi lần tốn {time} lượt, xác suất trúng {hit}. Khi ở ô bên cạnh bạn, nó chỉ đánh cận chiến.',
  weaken: 'Tia bắn trúng có xác suất {chance} gây hiệu ứng {effect} trong {turns} lượt.',
  gaze: 'Tia tử thần là đòn tấn công duy nhất của nó: {damage} sát thương, bỏ qua giáp, mỗi lần dùng tốn {time} lượt, xác suất trúng {hit}. Tia có thể trúng mọi sinh vật trên đường bắn, kể cả quái khác và nhân vật phụ.',
  curse:
    'Nó hồi {n} máu mỗi lần hành động: mỗi lượt khi đang tấn công hoặc đứng yên, nhưng chỉ mỗi {turns} lượt một lần khi đang đi. Đòn trúng của nó đẩy bạn lùi một ô nếu ô đó trống. Khi nó chết, {ghost} trở lại đúng chỗ đó.',
  mimicGold: 'Mỗi đòn trúng có xác suất {chance} đánh rơi {share} số vàng của bạn xuống sàn.',
  statueHit:
    'Nó đứng yên cho đến khi nhận sát thương, nhận hiệu ứng {terror} hoặc {amok}, hoặc bị {lullaby} làm cho ngủ. Sát thương, tốc độ và độ chính xác của nó tùy theo vũ khí nó cầm, là vũ khí có phù phép.',
  whereStatue: 'Đứng ở {room}.',
  wherePiranha: 'Sống dưới nước ở {room}, và chết nếu ra khỏi nước.',
  whereWraith:
    'Khi bạn mở một ngôi mộ, ở mỗi ô trống phía trên, phía dưới và hai bên bạn hiện lên một con. Hài cốt chứa vật phẩm bị nguyền thả ra một con ngay tại chỗ.',
  whereMimic:
    'Một số rương là quái giả dạng: rương thường từ tầng {from} trở đi, một số rương ở {treasury} (kể cả ở tầng {first}), và một rương ở {ratKing} tại tầng {king}. Nó làm rơi ra thứ đựng trong rương.',
  whereFetid:
    'Sau khi bạn nhận lời {ghost} đi tìm {skull}, quái này xuất hiện vào lần tiếp theo bạn giết {rat}, {gnoll} hoặc {crab} ở tầng đó.',
  whereCurse: 'Xuất hiện thay chỗ {ghost} khi bạn đồng ý giúp giải lời nguyền.',
  ifLevel: 'khi nhân vật ở cấp {level} trở xuống',
  ifSkeletonWeapon: 'khi nhân vật ở cấp {level} trở xuống',
  ifStatueWeapon: 'chính là vũ khí nó đang cầm',
  ifRose:
    'chỉ trong nhiệm vụ đi tìm {rose} cho {ghost}; đây là xác suất ở lần giết đầu tiên, tăng dần cho đến khi chắc chắn',
  ifImp: 'chỉ khi đang làm nhiệm vụ của {imp} nhắm vào loại quái này',
  onHit: 'khi đánh trúng',
  source: {
    Electricity: 'điện (từ {wand}, phù phép {shock}, khắc ấn {potential} và {trap})',
    ToxicGas: 'khí độc',
    Sleep: 'phép gây ngủ',
  },
  aboutFigures: 'Về các số liệu này',
  introDuration:
    'Thời gian hiệu ứng được tính khi không đeo {ring}, vật làm một số hiệu ứng ngắn đi.',
  statueDrop: 'Nó làm rơi ra vũ khí đang cầm (xác suất xem ở bảng trên).',
  ifSkull: 'chỉ trong nhiệm vụ đi tìm {skull} cho {ghost}, là lúc duy nhất nó xuất hiện',
  statueTable:
    'Bảng ghi số liệu của vũ khí chưa nâng cấp; có xác suất {chance} tượng cầm vũ khí đã nâng cấp, khi đó nó gây nhiều sát thương hơn. Số liệu giả định rằng đến lúc đó {potion} đã xuất hiện {count} lần.',
  betweenRows: 'Chỉ liệt kê một số tầng; các tầng khác gần giống những hàng liền kề. ',
  healthStep: 'Mỗi tầng sâu hơn, máu tăng {n}.',
  pieces: 'số lượng {n}',
  enchantEffect: 'tác dụng của phù phép {name}',
  hitRow: 'Xác suất đánh trúng',
  hitValue: 'tầng {depth}: quái đánh trúng bạn {hitsYou}; bạn đánh trúng quái {youHit}',
  floors: 'Tầng xuất hiện',
  sameAsBase: 'Những gì không ghi ở đây thì giống {base}.',
  sameDrops: 'Đồ rơi ra giống {base}.',
  skeletonWeapon:
    'Trong vài lần chọn ngẫu nhiên, nó giữ món có cấp thấp nhất; vũ khí có yêu cầu sức mạnh gần với sức mạnh của bạn xuất hiện thường hơn. Số liệu giả định rằng đến lúc đó {potion} đã xuất hiện {count} lần.',
  splitChance: 'Xác suất rơi ra {potion} từ bầy ruồi đã phân tách {times} lần: {list}.',
} satisfies WikiTranslation<typeof en>;
