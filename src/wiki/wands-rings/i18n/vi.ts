import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  allRings: 'Mọi loại nhẫn',
  looks: 'Hình dạng trước khi nhận diện (xáo lại mỗi ván)',
  charges: 'Số lượt dùng tối đa',
  recharge: 'Thời gian nạp một lượt dùng (lượt)',
  mageRecharge: 'Thời gian nạp một lượt dùng, pháp sư (lượt)',
  uses: 'Số lần dùng trước khi hỏng',
  wornTurns: 'Số lượt đeo trước khi hỏng',
  never: 'Không bao giờ',
  melee: 'Sát thương cận chiến',
  notSold: 'Cửa hàng không bán đũa phép và nhẫn.',
  share: 'Tỷ lệ trong đũa phép ngẫu nhiên',
  onTarget: 'Sát thương',
  jump: 'Sát thương sau khi sét nhảy',
  water: 'Sát thương khi ở trong nước',
  range: 'Tầm bắn (ô)',
  oneTarget: 'Một mục tiêu',
  twoTargets: 'Hai mục tiêu',
  threeTargets: 'Ba mục tiêu',
  burning: 'Cháy (lượt)',
  radius: 'Bán kính (ô)',
  centerDamage: 'Sát thương ở tâm',
  edgeDamage: 'Sát thương ở rìa',
  paralysisChance: 'Xác suất tê liệt ở tâm',
  poisonTotal: 'Tổng sát thương',
  effectTurns: 'Số lượt',
  actionTime: 'Lúc đầu, hành động một lượt tốn',
  sheep: 'Số cừu',
  sheepTurns: 'Cừu tồn tại (lượt)',
  blinkDistance: 'Khoảng cách (ô)',
  reachDistance: 'Tầm với (ô)',
  accuracy: 'Chính xác',
  evasion: 'Né tránh',
  actionCost: 'Thời gian mỗi hành động',
  regenTurns: 'Số lượt hồi một máu',
  hungerRate: 'Tốc độ đói',
  wake: 'Kẻ địch đang ngủ thức dậy (mỗi lượt)',
  spot: 'Kẻ địch đi lang thang phát hiện bạn (mỗi lượt)',
  noRingOf: '{label}, khi không đeo nhẫn: {value}',
  noRing: 'Khi không đeo nhẫn: {value}',
  powerBonus: 'Thay đổi cấp đũa phép',
  resist: 'Xác suất kháng',
  debuffTime: 'Thời gian hiệu ứng bất lợi',
  seed: 'Hạt giống',
  dew: 'Giọt sương',
  recharging:
    'Đũa phép trong ba lô cũng được nạp lại. Với pháp sư, cấp đũa phép càng cao thì nạp càng nhanh.',
  generatedWand: 'Đũa phép tạo ngẫu nhiên có cấp +{a} ({zero}), +{b} ({one}) hoặc +{c} ({two}).',
  meleeRule: 'Chỉ pháp sư mới trang bị được đũa phép làm vũ khí cận chiến.',
  mergeExample: 'Chẳng hạn +{a} và +{b} thành +{result}.',
  slowness:
    'Số lượt còn lại càng nhiều thì mục tiêu càng chậm. Nó nhanh dần lại khi hiệu ứng yếu đi, nên “một nửa tốc độ” trong mô tả của trò chơi là không chính xác. Bắn thêm lần nữa sẽ cộng vào thời gian còn lại.',
  amok: 'Bắn thêm lần nữa sẽ cộng vào thời gian còn lại.',
  flock:
    'Cừu không thể bị giết, chắn tầm nhìn và kích hoạt bẫy ở dưới chúng. Ở chỗ chật hẹp, số cừu có thể ít hơn.',
  ringBreak: 'Nhẫn từ +{from} trở lên bị hao mòn khi đeo. Nhẫn hỏng có tác dụng như +{broken}.',
  stackAdd: 'Hai chiếc nhẫn loại này được cộng cấp với nhau. Hai chiếc +{one} cho {value}.',
  stackSatiety: 'Hai chiếc nhẫn loại này được cộng cấp với nhau. Hai chiếc +{one} cho {value}.',
  stackMending: 'Hai chiếc nhẫn loại này được cộng cấp với nhau. Hai chiếc +{one} cho {value}.',
  haste: 'Nó không làm đũa phép nạp lại nhanh hơn hay cơn đói tăng nhanh hơn tính theo mỗi lượt.',
  shadows:
    'Bảng tính cho một kẻ địch cách {distance} ô, nhìn thấy được bạn và không biết bay. Kẻ địch ở gần hơn dễ phát hiện bạn hơn.',
  elementsSources: 'Các nguồn kháng được:',
  fromAvalanche: 'ở tâm; càng ra xa càng thấp',
  missileCharges: 'Số lượt dùng tối đa ({wand})',
  missileAt: 'Sát thương {wand} +{base}',
  battlemage: '{name}: sát thương thêm',
  disenchant:
    'Giải phép (chỉ khi đã nâng cấp): {wand} bị phá hủy và một cây đũa phép khác được tăng một cấp. Việc này tốn {turns}.',
  lightning:
    'Tia sét nhảy sang một sinh vật ngẫu nhiên ở ô bên cạnh sinh vật vừa trúng, và nhảy tiếp chừng nào còn sinh vật chưa trúng và còn sát thương, mỗi lần gây ít hơn. Bạn cũng có thể bị trúng. Sinh vật đứng trong nước chịu sát thương gấp đôi, trừ khi biết bay. {ring} có thể kháng được nó.',
  disintegration:
    'Tia phép xuyên qua mọi sinh vật trên đường đi trong tầm bắn, và mỗi sinh vật thêm vào làm nó mạnh hơn với tất cả. Nó phá hủy cửa và biển hiệu, làm rạp cỏ cao. {ring} không làm thay đổi tầm bắn của nó.',
  firebolt:
    'Nó còn đốt cháy ô nó chạm tới và các ô dễ cháy trên đường đi. Hiệu ứng {burning} kéo dài tối đa {turns}; lửa có thể tắt sớm, và nước dập được lửa.',
  power:
    'Nó làm thay đổi sát thương, thời gian hiệu ứng và phạm vi của đũa phép (không đổi số lượt dùng hay tốc độ nạp, không đổi sát thương cận chiến, và không đổi tầm bắn của {wand}). Tác dụng của đũa phép không bao giờ thấp hơn mức +{base}.',
  detection:
    'Lúc đeo vào, nó tìm kiếm một lần. Đeo hai chiếc nhẫn này thì chỉ tính cấp dương cao hơn, còn các cấp âm được cộng lại.',
  haggler:
    'Giá mua ở cửa hàng được nhân với {factor}; số vàng nhận khi bán không đổi. Không nâng cấp được và không bao giờ hỏng.',
  elements:
    'Kháng không phải là miễn nhiễm: khi kháng được, đòn {amount} sát thương chỉ còn gây {damage}. Cột thời gian chỉ áp dụng cho những nguồn có tính đến chiếc nhẫn này, trong đó có các hiệu ứng {list}. Thời gian cố định, như tê liệt do {avalanche}, vẫn giữ nguyên.',
  allWands: 'Mọi loại đũa phép',
  selfCondition: 'khi phép trúng chính bạn',
  searchRadius: 'Bán kính tìm (ô), khi tìm kiếm và khi đi',
  noticeChance: 'Xác suất phát hiện từng ô ẩn khi đi, so với không đeo nhẫn',
  herbalism:
    'Xác suất mỗi lần giẫm lên cỏ cao. Nhẫn có cấp âm làm cả hai thứ không còn rơi ra, dù bị nguyền hay không; nhẫn bị nguyền có cấp dương vẫn làm tăng xác suất. Một số Thử thách khiến hai thứ này hoàn toàn không rơi ra.',
  grassWall: 'Số ô cỏ cao: bắn vào bức tường dài',
  grassTarget: 'Số ô cỏ cao: trúng sinh vật ở chỗ trống',
  selfZap:
    'Nhắm vào bức tường hay thứ gì khác không bước vào được ở ngay cạnh bạn (không tính cửa đóng) thì tia phép dừng lại trên chính bạn. Mỗi đũa phép ghi rõ khi đó có gì xảy ra.',
  selfHit: 'Nhắm vào tường sát bên: bạn bị trúng.',
  selfLightning: 'Nhắm vào tường sát bên: tia sét đánh trúng bạn và có thể từ bạn nhảy tiếp.',
  selfAvalanche: 'Nhắm vào tường sát bên: đá rơi quanh bạn và trúng cả bạn.',
  selfRegrowth:
    'Nhắm vào tường sát bên: nếu bạn đứng trên sàn hoặc cỏ, cỏ cao mọc lên dưới chân và làm bạn bám rễ.',
  selfTeleport: 'Nhắm vào tường sát bên: bạn bị dịch chuyển đến một chỗ ngẫu nhiên.',
  selfAmok:
    'Nhắm vào tường sát bên: bạn nhận hiệu ứng {vertigo} (không phải Điên cuồng) trong {turns}.',
  selfFlock: 'Nhắm vào tường sát bên: cừu xuất hiện quanh bạn.',
  selfBlink: 'Nhắm vào tường sát bên: bạn vẫn đứng yên tại chỗ.',
  selfNothing: 'Nhắm vào tường sát bên: không có gì xảy ra, nhưng vẫn mất một lượt dùng.',
  teleport: 'Nâng cấp không làm thay đổi tác dụng dịch chuyển.',
  wandBreak:
    'Chỉ đũa phép đã nâng cấp mới bị hao mòn. Đũa phép hỏng vẫn giữ số lượt dùng tối đa, nhưng tác dụng, sát thương cận chiến và tốc độ nạp của pháp sư tụt về mức +{base}; tầm bắn của {wand} giữ nguyên.',
  zapTime:
    'Bắn đũa phép tốn {turns}, kể cả khi đã hết lượt dùng (lúc đó không có gì xảy ra). Khi nhắm vào ô trống, tia phép vẫn bay tiếp cho đến khi đụng tường hoặc thứ chắn tầm nhìn, như cửa đóng hay cỏ cao. Sinh vật trên đường đi sẽ chặn tia phép, trừ tia của {through}.',
  merge:
    'Hợp nhất: khi có hai cây đũa phép cùng loại, cây bạn chọn lệnh hợp nhất bị dùng mất, còn cây bạn chọn để nhận sẽ có cấp bằng cấp cao hơn trong hai cây cộng một. Lượt dùng còn lại trong cây bị dùng mất cũng mất. Việc này tốn {turns}.',
  battlemageRule:
    'Khi {name} đánh bằng đũa phép, trước hết đũa được hồi một lượt dùng (nếu đòn gây sát thương và đũa chưa đầy), sau đó đòn được cộng thêm sát thương bằng số lượt dùng hiện có, nên nếu giáp chặn hết đòn và không còn lượt dùng thì không được cộng gì. Khi đũa đầy, sát thương cộng thêm vẫn có và đũa bị hao mòn một chút. Sát thương cộng thêm nhiều nhất bằng số lượt dùng tối đa, nên với {wand} thì cao hơn.',
  regrowth:
    'Sàn trống dọc đường đi biến thành cỏ. Cỏ cao lan ra từ chỗ tia phép dừng lại nếu ô đó là sàn hoặc cỏ, và sinh vật đứng trong đó nhận hiệu ứng {roots}. Cỏ mọc nhiều hay ít tùy vào tường xung quanh.',
  avalanche:
    'Đá rơi ở chỗ tia phép dừng lại và làm bị thương các sinh vật trong vùng, kể cả bạn. Sinh vật sống sót có thể bị tê liệt trong {turns}; chịu thêm sát thương có thể làm hết tê liệt sớm. Càng xa tâm, sát thương và xác suất tê liệt càng thấp. Mọi bẫy trong vùng bị kích hoạt và cỏ cao bị giẫm rạp.',
  blink:
    'Bạn đi xa đến chỗ tia phép tới, tối đa bằng khoảng cách ở bảng dưới. Nếu có sinh vật chắn đường, bạn dừng ngay cạnh nó. Lúc đáp xuống có thể kích hoạt bẫy hoặc rơi xuống hố sâu.',
  reach:
    'Các ô trên đường đi bị kích hoạt bẫy và giẫm rạp cỏ cao, cửa đang mở thì đóng lại. Sinh vật đầu tiên gặp phải đổi chỗ với bạn. Đống đồ đầu tiên chặn tia phép lại: đồ để rời được đưa đến tay bạn; rương, mộ và hài cốt được mở từ xa; hàng bày bán, rương bị khóa và rương pha lê thì không bị gì.',
  satiety:
    'Ở +{stop}, cơn đói ngừng tăng; nếu tổng cấp cao hơn mức đó, cơn đói giảm ngược lại. Khi bạn đã chết đói thì nhẫn không có tác dụng gì.',
  gasElectric: 'khí độc, bẫy sét',
  ringShare:
    '{haggler} và {thorns} không bao giờ xuất hiện ngẫu nhiên. Trong số nhẫn ngẫu nhiên, {count} loại còn lại mỗi loại chiếm {share}.',
  ringLevels:
    'Nhẫn tìm được ngẫu nhiên có cấp {goodLevels} ({good}), hoặc bị nguyền với cấp {badLevels} ({bad}). {haggler} và {thorns} luôn là +{fixed}. Phần thưởng nhiệm vụ của {imp} có cấp cao hơn nhưng bị nguyền. Nhẫn bị nguyền không tháo ra được cho đến khi được giải nguyền, chẳng hạn bằng {scroll}. Đeo nhẫn vào tốn {turns}.',
  wandmakerWand: 'Đũa phép do {wandmaker} tặng cao hơn đũa phép ngẫu nhiên một cấp.',
  cursedPrice:
    'Giá ở cấp âm là giá của nhẫn bị nguyền; khi đã giải nguyền, chúng bán được lần lượt {list}.',
  accuracyNote:
    'Con số này nhân vào độ chính xác của bạn, không phải xác suất đánh trúng: xem trang {page}.',
  evasionNote:
    'Con số này nhân vào chỉ số né tránh của bạn, không phải xác suất né: xem trang {page}.',
  thorns:
    'Chỉ đòn tấn công thường bị phản lại: một phần ngẫu nhiên của sát thương còn lại sau khi giáp của bạn hấp thụ, {damage} với đòn {amount} sát thương. Tia sét tầm xa của {shaman}, tia phép của {warlock}, cái nhìn của {eye} và đòn tầm xa của {fist} không bị phản lại. Không nâng cấp được và không bao giờ hỏng.',
  shopkeeper:
    '{shopkeeper} bỏ đi ngay khi dính sát thương hoặc hiệu ứng, vì vậy hãy cẩn thận với những đũa phép đánh trúng nhiều sinh vật.',
  effectNote: '{ring} làm thay đổi độ mạnh của tác dụng đũa phép, trừ dịch chuyển.',
  poison: 'Độc gây sát thương mỗi lượt, càng gần hết thì càng ít.',
  higher: 'Ở cấp +{level}:',
  tableTop: 'Bảng chỉ liệt kê đến +{shown}; các cấp cao hơn vẫn theo cùng quy tắc.',
  onlyFirst:
    'Hai chiếc {power}, {elements} hoặc {herbalism} không cộng dồn: chỉ một chiếc có tác dụng, thường là chiếc đeo trước. Nếu chiếc đó được nâng cấp hoặc bị hỏng, chiếc kia thay thế.',
  teleportFails: 'Không dịch chuyển được gì ở {floors} hoặc tầng cuối cùng.',
  startsWith: 'Khi bắt đầu, {hero} có sẵn một chiếc.',
  startsOnly:
    'Khi bắt đầu, {hero} có sẵn một cây; đũa phép này không bao giờ xuất hiện ngẫu nhiên.',
  foundRange: 'khoảng {min}–{max}%, trong đó khoảng {vault}% ở {room}',
  foundSame: 'khoảng {max}%, trong đó khoảng {vault}% ở {room}',
  meatOnly: 'chỉ khi do {meat} gây ra',
} satisfies WikiTranslation<typeof en>;
