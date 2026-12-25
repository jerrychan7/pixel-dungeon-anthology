import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  weapon: 'Vũ khí',
  meleeTitle: 'Vũ khí cận chiến',
  strengthTitle: 'Yêu cầu sức mạnh',
  upgradeTitle: 'Nâng cấp',
  wearTitle: 'Độ bền',
  foundTitle: 'Đồ tìm thấy ngẫu nhiên',
  changeTitle: 'Thay đổi vũ khí',
  thrownTitle: 'Vũ khí ném',
  classTitle: 'Giáp riêng của lớp',
  missing: 'Thiếu sức mạnh',
  accuracy: 'Độ chính xác',
  attackTime: 'Số lượt mỗi đòn',
  timeFactor: 'Thời gian đánh',
  dodge: 'Né tránh',
  moveSpeed: 'Tốc độ di chuyển',
  spare: 'Sức mạnh dư',
  extraDamage: 'Sát thương thêm mỗi đòn',
  upTo: 'tối đa {n}',
  strengthNeed: 'Yêu cầu sức mạnh',
  hits: 'Số đòn đến khi hỏng',
  blocks: 'Sát thương hấp thụ mỗi đòn',
  blocksGlyph: 'Khi có khắc ấn',
  quantity: 'Số cái mỗi bó',
  each: 'Giá bán mỗi cái',
  throwTime: 'Số lượt mỗi lần ném',
  onHit: 'Khi đánh trúng',
  getTitle: 'Tìm ở đâu',
  sold: 'Cửa hàng ở tầng {depth}: {price} vàng',
  randomFind: 'Có thể xuất hiện trong hầm ngục dưới dạng vũ khí ngẫu nhiên.',
  randomArmor: 'Có thể xuất hiện trong hầm ngục dưới dạng áo giáp ngẫu nhiên.',
  rooms: 'Phòng',
  source: 'Giáp gốc',
  madeCell: 'cần {str}, hấp thụ {blocks}',
  weaponShort:
    'Khi bạn không đủ sức mạnh cho một vũ khí, nó khó đánh trúng hơn và tấn công chậm hơn.',
  weaponSpare:
    'Sức mạnh dư cộng thêm sát thương ngẫu nhiên cho đòn cận chiến trúng đích. Nữ thợ săn được cộng vào đòn ném thay vì đòn cận chiến.',
  thrownNeed:
    'Khi ném, chiến binh cần nhiều hơn {warrior} điểm sức mạnh so với con số ghi ra mới đạt đủ độ chính xác. Nữ thợ săn cần ít hơn {huntress} điểm cho độ chính xác và ít hơn {speed} điểm cho tốc độ.',
  adjacent: 'Ném vào kẻ địch ở ô bên cạnh chỉ có {factor} độ chính xác thường lệ.',
  thrownLoss:
    'Vũ khí ném đánh trúng thì mất. Ném trượt thì nó rơi xuống sàn và có thể nhặt lại. Bumerang bay về trong cả hai trường hợp.',
  upgradeWeapon:
    'Mỗi lần nâng cấp vũ khí cận chiến làm yêu cầu sức mạnh giảm một điểm và sát thương tăng lên. Vũ khí bị xuống cấp cần nhiều sức mạnh hơn và gây ít sát thương hơn.',
  upgradeArmorText:
    'Mỗi lần nâng cấp áo giáp làm yêu cầu sức mạnh giảm một điểm và giáp hấp thụ được nhiều hơn.',
  wear: 'Chỉ trang bị đã nâng cấp mới hao mòn. Vật phẩm cấp không trở xuống không bao giờ hỏng. Mỗi đòn bạn đánh trúng bằng vũ khí đã nâng cấp và mỗi đòn bạn phải chịu khi mặc giáp đã nâng cấp tính là một lần dùng. Khi đã biết cấp của vật phẩm, bạn được cảnh báo lúc nó sắp hỏng và lúc nó hỏng. Vật phẩm chưa biết cấp không cảnh báo gì cả.',
  brokenEffect:
    'Vật phẩm đã hỏng chiến đấu như vật phẩm cấp không. Yêu cầu sức mạnh giữ nguyên và giá bán còn một nửa.',
  identifyWeapon: 'Cấp của vũ khí chưa nhận diện được biết sau {hits} đòn đánh trúng.',
  identifyArmor:
    'Cấp của áo giáp chưa nhận diện được biết sau khi bạn mặc nó và bị đánh trúng {hits} lần.',
  cursed:
    'Vật phẩm bị nguyền không tháo ra được, và bán được một nửa giá khi bạn đã biết nó bị nguyền.',
  enchantedPrice: 'Vũ khí có phù phép hoặc áo giáp có khắc ấn có giá bán bằng {factor} giá ghi ra.',
  shopRule: 'Giá bán tính cho vật phẩm không bị nguyền. Cửa hàng càng sâu thì giá càng đắt.',
  stone:
    '{stone} cân chỉnh vũ khí theo một trong hai hướng. Thiên về tốc độ: mỗi đòn chỉ tốn {time} thời gian thường lệ. Thiên về chính xác: độ chính xác bằng {accuracy}.',
  rogueSpare: 'Với kẻ cướp, mỗi điểm sức mạnh dư giúp né tránh tương đương {levels} lần lên cấp.',
  armorShort: 'Khi bạn không đủ sức mạnh cho một bộ giáp, bạn né kém hơn và di chuyển chậm hơn.',
  classMade:
    'Giáp riêng của lớp được tạo ra khi dùng {kit} (do {king} làm rơi ra) lên một bộ giáp bất kỳ. Nó giữ nguyên yêu cầu sức mạnh, lượng sát thương hấp thụ và khắc ấn của bộ giáp đó tại thời điểm ấy.',
  classFixed:
    'Sau đó nó không thể nâng cấp, không bao giờ hao mòn và không có giá bán. Chỉ lớp nhân vật tương ứng mới mặc được.',
  incendiaryFire: 'Gây cháy nếu ô đó có thể cháy.',
  bleedingFromDamage: 'Độ mạnh bằng sát thương của đòn đánh trúng.',
  thrownHeld:
    'Chỉ nữ thợ săn và kẻ cướp mới cầm được vũ khí ném làm vũ khí trang bị. Khi dùng để đánh cận chiến, mỗi đòn trúng mất một cái, trừ bumerang.',
  foundWeapon:
    'Vũ khí cận chiến tạo ngẫu nhiên có thể đã được nâng cấp hoặc bị xuống cấp; cái bị xuống cấp thì bị nguyền. Khoảng {special} có phù phép. Trò chơi tạo ra hai ứng viên ngẫu nhiên và giữ lại cái có yêu cầu sức mạnh sát hơn với mức bạn nên có vào lúc đó.',
  foundArmor:
    'Áo giáp tạo ngẫu nhiên có thể đã được nâng cấp hoặc bị xuống cấp; bộ bị xuống cấp thì bị nguyền. {special} có khắc ấn. Trò chơi tạo ra hai ứng viên ngẫu nhiên và giữ lại bộ có yêu cầu sức mạnh sát hơn với mức bạn nên có vào lúc đó.',
  ratKing:
    'Ngoại lệ: rương của {king} làm vũ khí và áo giáp xuống cấp thêm mà không thêm lời nguyền. Chúng có thể xuống đến cấp {lowest} và không nhất thiết bị nguyền. Vũ khí ném ở đó mỗi lần chỉ có một cái.',
  statueWeapon:
    'Vũ khí do {statue} làm rơi ra luôn có phù phép, không bao giờ bị nguyền và không bao giờ bị xuống cấp.',
  equipSpeed:
    'Khi tốc độ di chuyển của bạn bị giảm, chẳng hạn vì giáp quá nặng, việc thay giáp cũng lâu hơn.',
  equipTime:
    'Số lượt để trang bị một món: {one}. Số lượt để đổi món đang dùng lấy món khác: {swap}.',
  beforePick:
    'Xác suất của từng cấp đối với một ứng viên ngẫu nhiên. Vì chỉ giữ một trong hai, tỷ lệ thực tế lệch đi một chút.',
  repair:
    'Mọi lần nâng cấp đều phục hồi toàn bộ độ bền. Với vật phẩm đã hỏng, {upgrade} chỉ sửa chữa chứ không thêm cấp.',
  repairEnchant:
    '{enchant} cũng sửa chữa được, nhưng thay phù phép hoặc khắc ấn bằng một loại khác.',
  repairStone:
    '{stone} cũng sửa được vũ khí, nhưng bạn phải chọn kiểu cân chỉnh mà vũ khí chưa có.',
  repairTempering: 'Phù phép {tempering} phục hồi một lần dùng sau mỗi đòn trúng.',
  repairAuto:
    'Khắc ấn {autoRepair} phục hồi một lần dùng mỗi khi bạn bị đánh trúng, tốn {gold} vàng, giáp càng nặng càng tốn. Không đủ vàng thì không sửa gì.',
  beyondHits:
    'Trên cấp {top}, mỗi cấp bớt thêm {step} lần dùng, cho đến khi còn {floor} từ cấp {level} trở lên.',
  reforge:
    '{sword} từ cấp một trở lên có thể được rèn lại: nó mất đi và một vũ khí cận chiến khác được thêm một cấp, vẫn giữ phù phép.',
  smith:
    'Sau khi bạn hoàn thành nhiệm vụ của {smith}, hắn hợp nhất hai vật phẩm cùng loại, chỉ một lần. Cả hai phải đã nhận diện, không bị nguyền và không bị xuống cấp. Món cấp cao hơn được thêm một cấp, món kia biến mất. Như mọi lần nâng cấp, phù phép hoặc khắc ấn của nó có thể bị mất.',
  classWorn:
    'Kỹ năng chỉ dùng được khi đang mặc giáp. Lượng sát thương giáp hấp thụ đã cố định từ lúc tạo ra.',
  classNpc:
    'Kỹ năng cũng đánh trúng cả sinh vật không phải kẻ địch. Nếu {shopkeeper} bị trúng, hắn bỏ chạy và toàn bộ hàng bày bán biến mất.',
  healthCost: 'Dùng kỹ năng tốn một phần ba máu hiện tại và cần có ít nhất {minimum} máu.',
  warriorArmor:
    'Cú nhảy anh dũng: nhảy đến một ô đã chọn. Mọi sinh vật ở ô bên cạnh chỗ đáp xuống nhận hiệu ứng {paralysis} trong {turns} lượt. {berserker} chỉ còn {share}% máu trở xuống thì nhận hiệu ứng {fury}.',
  mageArmor:
    'Đất nóng chảy: mọi sinh vật trong tầm nhìn nhận hiệu ứng {burning}, và hiệu ứng {roots} trong {turns} lượt.',
  rogueArmor:
    'Bom khói: nhảy đến một ô trống trong tầm nhìn. Mọi sinh vật bạn đã nhìn thấy nhận hiệu ứng {blindness} trong {turns} lượt, và kẻ địch mất dấu bạn.',
  huntressArmor:
    'Dao ma: tấn công mọi sinh vật trong tầm nhìn bằng vũ khí đang cầm, chỉ tốn thời gian của một đòn.',
  onEmptyCell: 'Khi ném vào ô trống',
  lasts: '{status}: {turns} lượt',
  bleeds: '{status}, bắt đầu bằng sát thương đã gây ra',
  furyCondition: 'Chỉ kẻ điên cuồng, khi cú nhảy để lại lượng máu đủ thấp.',
  starts: 'Đồ khởi đầu của',
  labelled: '{label}: {value}',
  rulesTitle: 'Quy tắc chung',
  seeNotes: '{line} (xem Quy tắc chung)',
  soldSometimes: 'Cửa hàng ở tầng {depth}: {price} vàng, có bày bán với xác suất {chance}',
  beyondTable:
    'Các bảng chỉ đến cấp {top}. Mỗi cấp cao hơn thay đổi đúng bằng chênh lệch giữa hai hàng cuối.',
  losesEnchantment:
    'Nâng cấp vũ khí có phù phép có thể làm mất phù phép; cấp càng cao càng dễ mất. Xem xác suất ở trang {page}.',
  losesGlyph:
    'Nâng cấp áo giáp có khắc ấn có thể làm mất khắc ấn; cấp càng cao càng dễ mất. Xem xác suất ở trang {page}.',
} satisfies WikiTranslation<typeof en>;
