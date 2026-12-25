import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    'Phù phép nằm trên vũ khí và có thể phát huy khi bạn đánh trúng. Khắc ấn nằm trên áo giáp và có thể phát huy khi bạn bị đánh trúng. Mỗi vật phẩm chỉ mang được một cái cùng lúc.',
  sources:
    'Nguồn: đọc {scroll} đặt một phù phép hoặc khắc ấn lên vũ khí cận chiến, {boomerang} hoặc áo giáp, thay cái đang có bằng một cái khác; việc này cũng giải nguyền và sửa chữa hoàn toàn vật phẩm. Vũ khí cận chiến hoặc áo giáp tìm thấy có thể đã có sẵn (vũ khí: {weapon}, áo giáp: {armor}). Vũ khí mà {statue} cầm luôn có phù phép.',
  price:
    'Vũ khí cận chiến có phù phép, hoặc áo giáp có khắc ấn không phải giáp riêng của lớp, đáng giá hơn {percent}.',
  broken:
    'Khi tính xác suất và tác dụng, cấp âm được tính là cấp không, vật phẩm đã hỏng cũng vậy.',
  blockTitle: 'Áo giáp có khắc ấn hấp thụ nhiều hơn',
  block:
    'Dù là khắc ấn nào, áo giáp có khắc ấn đều hấp thụ được nhiều sát thương hơn. Giáp riêng của lớp giữ khả năng bảo vệ có từ lúc tạo ra: khắc ấn thêm vào sau đó không làm nó tăng.',
  classGold: 'Giáp riêng của lớp tốn {gold} vàng mỗi đòn phải chịu.',
  extraBlock: 'Sát thương hấp thụ thêm (tối đa)',
  weaponList: 'Phù phép vũ khí',
  glyphList: 'Khắc ấn áo giáp',
  glow: 'Ánh sáng',
  share: 'Tỷ lệ khi chọn ngẫu nhiên',
  harmsYou: 'Có cái giá hoặc rủi ro',
  yes: 'Có',
  fast: ' (nhấp nháy nhanh hơn)',
  statuses: 'Hiệu ứng liên quan:',
  immune: 'Không tác dụng với:',
  partly: 'Chỉ tác dụng một phần với:',
  extraDamage: 'Sát thương thêm',
  setOnFire: 'Xác suất làm bốc cháy',
  poisonTotal: 'Tổng sát thương độc',
  healUpTo: 'Hồi máu tối đa (theo sát thương gây ra)',
  hitDamage: 'Sát thương của đòn',
  picked: 'Hoạt động như',
  averageExtra: 'Sát thương thêm trung bình',
  rooted: '{roots} (lượt)',
  shield: 'Sát thương đỡ được',
  attackerCharmed: 'Kẻ tấn công: thời gian hiệu ứng {charm}',
  youCharmed: 'Bạn: thời gian hiệu ứng {charm}',
  attackerFrozen: 'Kẻ tấn công: thời gian hiệu ứng {freeze}',
  youBurn: 'Bạn: thời gian hiệu ứng {burn}',
  upTo: 'tối đa {turns}',
  armorColumn: 'Áo giáp',
  goldPerHit: 'Vàng tốn mỗi đòn phải chịu',
  onAttacker: 'Trên kẻ tấn công',
  onWearer: 'Trên người mặc',
  whenHeroHit: 'Khi {statue} dùng nó đánh bạn',
  fire: 'Gây thêm sát thương lửa và có thể gây hiệu ứng {burn} cho mục tiêu.',
  poison:
    'Gây hiệu ứng {poison} cho mục tiêu. Mục tiêu chịu sát thương mỗi lượt. Gây lại hiệu ứng thì tính lại thời gian từ đầu, không cộng dồn.',
  death:
    'Thử giết mục tiêu ngay lập tức. Kẻ địch có khả năng kháng thì thay vào đó chịu một lượng sát thương ngẫu nhiên, từ không đến bằng máu hiện tại của nó; kẻ địch miễn nhiễm không chịu gì. Khi {statue} dùng nó đánh bạn, nó cũng có thể giết bạn ngay.',
  paralysis:
    'Gây hiệu ứng {paralysis} cho mục tiêu. Chịu sát thương có thể làm hiệu ứng kết thúc sớm.',
  slowness: 'Gây hiệu ứng {slow} cho mục tiêu. Thời gian còn lại càng dài, mục tiêu càng chậm.',
  leech:
    'Mỗi đòn trúng hồi cho bạn một lượng máu ngẫu nhiên, từ không đến tỷ lệ ghi bên dưới. Máu không thể vượt quá mức tối đa.',
  shock:
    'Sét đánh vào mục tiêu gây sát thương thêm, ít hơn một nửa sát thương của đòn đó (ít nhất là một). Sau đó sét nhảy sang các sinh vật ở ô bên cạnh, dù là bạn hay thù. Mỗi lần giật mạnh ít nhất bằng một nửa lần trước nhưng yếu hơn lần trước, nên chuỗi sét tắt dần. Sét không bao giờ nhảy ngược về người tấn công. Sát thương trong nước được nhân đôi.',
  instability:
    'Mỗi đòn trúng hoạt động như một trong các phù phép khác, chọn ngẫu nhiên. Xác suất bên dưới là xác suất phù phép được chọn phát huy tác dụng.',
  horror:
    'Gây hiệu ứng {fear} khiến mục tiêu bỏ chạy; mỗi lần thêm {terror} lượt. Khi thời gian còn lại dưới {terror} lượt, gây sát thương cho mục tiêu luôn làm hiệu ứng kết thúc; còn {terror} lượt trở lên thì hiệu ứng vẫn giữ. Khi {statue} dùng nó đánh bạn, nó gây hiệu ứng {dizzy} thay vào đó, mỗi lần {vertigo} lượt.',
  luck: 'Tính ngẫu nhiên lại sát thương của bạn, số lần nhiều hơn cấp vật phẩm một lần. Mỗi lần tính lại bị trừ đi đúng số thứ tự của nó (lần đầu trừ một, lần hai trừ hai, cứ thế) và lấy kết quả tốt nhất. Các lần tính lại không bị giáp của mục tiêu làm giảm, nên đánh mục tiêu có giáp được lợi hơn, và vũ khí càng tốt được lợi càng nhiều.',
  tempering:
    'Mỗi đòn trúng phục hồi độ bền ({restored} điểm), nên vũ khí còn dùng được không bị hao mòn đến mức hỏng. Nó không sửa được vũ khí đã hỏng.',
  affection:
    'Kẻ tấn công ở ô bên cạnh có thể nhận hiệu ứng {charm}, và bạn cũng nhận hiệu ứng đó từ nó. Khi hiệu ứng còn kéo dài, bạn không thể đánh cận chiến kẻ địch đó; vũ khí ném và đũa phép vẫn dùng như thường. Gây lại hiệu ứng thì cộng thêm vào thời gian còn lại. Xác suất ngừng tăng từ cấp {level}.',
  antiEntropy:
    'Có thể gây hiệu ứng {freeze} cho kẻ tấn công ở ô bên cạnh và hiệu ứng {burn} cho bạn. Gây sát thương cho kẻ tấn công đang bị đóng băng làm nó tan băng.',
  autoRepair:
    'Mỗi đòn bạn phải chịu đều tốn vàng và phục hồi một điểm độ bền; chính đòn đó sau đấy vẫn làm mòn giáp như thường, nên thực chất giáp không còn bị mòn đi. Giáp đã hỏng không sửa được. Bạn vẫn trả vàng khi giáp còn nguyên vẹn, và cả với giáp chưa từng nâng cấp hoặc bị xuống cấp, vốn không hao mòn. Không đủ vàng thì không có gì xảy ra.',
  bounce:
    'Có thể đẩy kẻ tấn công ở ô bên cạnh lùi một ô, nếu ô phía sau nó còn trống. Bẫy và hố sâu cũng tính là trống, nên kẻ tấn công có thể kích hoạt bẫy hoặc rơi xuống hố (quái biết bay không rơi).',
  displacement:
    'Có thể dịch chuyển bạn đến một ô trống ngẫu nhiên trong tầm nhìn. Bạn càng thấy nhiều ô sàn trống thì càng dễ thành công. Không có tác dụng ở tầng trùm.',
  entanglement:
    'Có thể gây hiệu ứng {roots} cho bạn và cho bạn {shield}, đỡ sát thương từ đòn tấn công thường cho đến khi bạn di chuyển. Nó không chặn khí, lửa hay phép thuật, cũng không chặn chính đòn đã kích hoạt nó. Cấp càng cao, bạn bị bám rễ càng ngắn. Khi đang bay, bạn không bị bám rễ.',
  metabolism:
    'Có thể biến thức ăn thành máu: hồi chưa đến {share} máu tối đa và làm bạn đói thêm bằng {turns} lượt. Không có tác dụng khi bạn đang chết đói hoặc đầy máu.',
  multiplicity:
    'Nếu còn chỗ, có thể tạo ra một {image} ở ô bên cạnh bạn, đổi lại bạn mất tối đa {share} máu tối đa. Việc này có thể giết chết bạn.',
  potential:
    'Khi kẻ địch ở ô bên cạnh đánh trúng bạn, sét có thể giáng xuống cả hai. Nó chịu sát thương tối đa bằng sát thương của đòn đó, còn bạn chịu tối đa bằng lượng nó đã chịu.',
  stench:
    'Có thể phun khí độc ngay dưới chân kẻ tấn công ở ô bên cạnh. Khí lan rộng và cũng có thể làm hại bạn.',
  viscosity:
    'Có thể hoãn sát thương của một đòn lại rồi gây cho bạn sau, mỗi lượt {n} điểm. Sát thương bị hoãn được cộng dồn.',
  orange: 'cam',
  indigo: 'tím đậm',
  black: 'đen',
  gold: 'vàng',
  darkRed: 'đỏ sẫm',
  blue: 'xanh dương',
  darkGrey: 'xám đậm',
  brightGreen: 'xanh lá tươi',
  dustyPink: 'hồng đất',
  white: 'trắng',
  pink: 'hồng',
  deepBlue: 'xanh dương đậm',
  beige: 'be',
  skyBlue: 'xanh da trời',
  red: 'đỏ',
  green: 'xanh lá',
  purple: 'tím',
  lightBlue: 'xanh dương nhạt',
  darkGreen: 'xanh lá sẫm',
  rulesTitle: 'Quy tắc chung',
  higher: 'Ở cấp {level}:',
  glyphTrigger:
    'Khắc ấn chỉ phản ứng khi đòn tấn công thường của kẻ địch đánh trúng. Bẫy, khí, lửa và phép thuật như tia phép, tia sáng không kích hoạt khắc ấn.',
  weaponSelf:
    'Phù phép trên vũ khí của chính bạn không trực tiếp làm hại bạn. Nhưng mục tiêu bị đốt cháy trên thứ dễ cháy vẫn có thể gây ra đám cháy làm bạn bị bỏng.',
  instabilityScene:
    'Tính với {sword} khi vừa đủ sức mạnh, mục tiêu không có giáp và bạn chưa đầy máu: sát thương mà đòn của {sword} có thể gây ra quyết định tần suất phát huy của một số phù phép được chọn, và khi bạn đầy máu, phù phép hút máu được chọn không bao giờ phát huy.',
  luckStrength: 'Các bảng này tính khi vừa đủ sức mạnh cho vũ khí.',
  luckBare: '{sword} đánh mục tiêu không có giáp:',
  luckArmored: '{sword} đánh mục tiêu có giáp như {foe} (hấp thụ tối đa {n}):',
  frozenElemental: 'Đóng băng {elemental} còn gây cho nó {damage} sát thương.',
  openCells: '{cells} ô trống',
  transmutation:
    'Giếng chuyển hóa biến một vũ khí cận chiến có phù phép (trừ {sword}) thành một vũ khí khác với phù phép ngẫu nhiên mới.',
  classLevel:
    'Giáp riêng của lớp không giữ cấp của bộ giáp dùng để tạo ra nó và cũng không nâng cấp được, nên khắc ấn trên nó luôn hoạt động như ở cột {level}.',
  glyphShare: 'Khi chọn ngẫu nhiên, mọi khắc ấn có tỷ lệ như nhau: {share}.',
  immuneAttacker: 'Không tác dụng với những kẻ tấn công này (vẫn có thể ảnh hưởng đến bạn):',
  durationTurns: 'Thời gian (lượt)',
  loss: 'Nâng cấp có thể làm mất phù phép hoặc khắc ấn; xem xác suất ở trang {page}.',
  ignoresCharm: 'Những kẻ địch này vẫn tấn công bạn kể cả khi bị mê hoặc:',
  always: 'Xác suất ở mọi cấp đều là {chance}.',
  sameExtra: 'Sát thương thêm trung bình ở mọi cấp: {n}.',
  pumped: '{goo} đang dồn sức cho đòn tấn công cũng không bị hiệu ứng mê hoặc ngăn lại.',
} satisfies WikiTranslation<typeof en>;
