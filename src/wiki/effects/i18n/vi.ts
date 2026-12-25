import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  about: {
    Amok: 'Quái tấn công những con quái khác mà nó nhìn thấy; khi không thấy con nào, nó vẫn đuổi đánh bạn.',
    Barkskin: 'Lớp giáp thêm, mòn dần.',
    Bleeding: 'Mỗi lượt bạn mất máu, lượng mất ít dần.',
    Blindness: 'Bạn chỉ thấy các ô ngay bên cạnh và không đọc được cuộn giấy.',
    Burning: 'Bạn chịu sát thương lửa.',
    Charm:
      'Bạn không thể đánh cận chiến sinh vật đã mê hoặc mình; vũ khí ném và đũa phép vẫn dùng được như thường.',
    Combo: 'Những đòn trúng liên tiếp nhanh của đấu sĩ gây thêm sát thương.',
    Cripple: 'Di chuyển bị chậm lại.',
    Disguise: 'Bạn trông như một lớp khác. Chỉ vẻ ngoài thay đổi.',
    Frost: 'Bị đóng băng cứng: bạn không thể hành động.',
    Hunger: 'Bạn cần ăn.',
    Invisibility: 'Quái không nhìn thấy bạn.',
    Levitation: 'Bạn lơ lửng bên trên bẫy, hố sâu và nước.',
    Light: 'Bạn nhìn được xa hơn ở nơi tối.',
    MindVision: 'Bạn cảm nhận được mọi con quái trên tầng.',
    Ooze: 'Chất nhầy ăn mòn gặm nhấm bạn cho đến khi bạn rửa sạch nó.',
    Paralysis: 'Bạn không thể hành động.',
    Poison: 'Mỗi lượt bạn mất máu; thời gian còn lại càng nhiều thì mất càng nhiều.',
    Rage: 'Quái lao về phía tiếng động và đi cả qua những ô nó thường tránh, như bẫy.',
    Roots: 'Bạn không thể di chuyển, nhưng vẫn tấn công được.',
    Shadows: 'Quái không nhìn thấy bạn, và bạn chỉ thấy được các ô ngay sát mình.',
    Terror: 'Quái chạy trốn khỏi sinh vật đã làm nó sợ.',
    Vertigo: 'Mỗi bước đi theo một hướng ngẫu nhiên; nếu hướng đó bị chặn thì bạn đứng yên.',
    Slow: 'Mọi việc bạn làm đều tốn nhiều thời gian hơn.',
    Health: 'Thảo dược từ từ hồi máu cho bạn khi bạn đứng yên.',
    HerbalArmor: 'Rễ cây quanh người hấp thụ sát thương khi bạn đứng yên.',
    Marked: 'Đã bị đánh dấu cho lửa hiến tế.',
    DeferedDamage: 'Sát thương bị một khắc ấn hoãn lại, phải chịu dần từng chút.',
  },
  does: {
    barkskin:
      'Mỗi lượt, cường độ giảm một. Chẳng hạn ở cường độ {level}, mức sát thương hấp thụ tối đa tăng thêm {armor} và hiệu ứng kéo dài {turns} lượt.',
    barkskinFrom:
      'Hộ vệ bước vào cỏ cao hoặc bước lên một cây sẽ nhận cường độ bằng một phần ba máu tối đa (làm tròn xuống); ăn {carpaccio} đôi khi cho cường độ bằng một phần tư (làm tròn xuống). Nhận lại chỉ nâng lên giá trị mới nếu giá trị đó cao hơn, không cộng dồn.',
    bleeding:
      'Mỗi lượt, cường độ giảm xuống một giá trị ngẫu nhiên từ một nửa đến ngay dưới giá trị hiện tại, và bạn mất chừng đó máu.',
    burning:
      'Lửa có thể thiêu hủy một cuộn giấy trong ba lô (không phải đồ đang trang bị) hoặc làm chín thịt bí ẩn, và đốt cháy nền dễ cháy. Bạn mất càng nhiều máu thì lửa càng dễ tắt sớm; khi đầy máu thì lửa không bao giờ tắt sớm.',
    charm:
      'Quái bị mê hoặc thường không tấn công được bên đã mê hoặc nó, nhưng một số loài vẫn tấn công được. Danh sách ở mục {glyph}.',
    combo: 'Chuỗi bị đứt nếu đòn tiếp theo đến quá muộn. Xem bảng ở trang {page}',
    cripple: 'Tấn công không bị ảnh hưởng.',
    disguise:
      'Uống từ {well} lần nữa cộng thêm {again} lượt và đổi sang một bộ cải trang khác, không bao giờ là lớp của chính bạn.',
    fury: 'Chỉ kẻ điên cuồng nhận được hiệu ứng này, khi máu từ {health} trở xuống.',
    gases:
      'Khí độc không gây sát thương, và bạn không bị hiệu ứng nào sau đây: {list}. Những hiệu ứng đang có sẵn thì vẫn còn.',
    hunger:
      'Cơn đói được tính một lần lúc bắt đầu, sau đó theo khoảng cách ghi bên dưới. Khi đang chết đói, bạn không còn tự hồi máu và mỗi lần tính có xác suất {chance} gây {damage} sát thương. Khoảng cách này dài hơn khi bạn có hiệu ứng {shadows}.',
    paralysis:
      'Khi bị tê liệt hoặc đóng băng, chỉ số né tránh của bạn còn {evasion} so với bình thường; quái bị tê liệt thì hoàn toàn không né được. Sát thương có thể làm hết tê liệt: sát thương càng lớn so với máu của bạn thì khả năng đó càng cao.',
    shadows:
      'Có được khi đứng trong ánh sáng ở {garden} mà không có kẻ địch trong tầm nhìn, và tan sau khi rời đi {turns} lượt. Khi đang ẩn, cơn đói tiến chậm đi {slower} lần.',
    slowness:
      'Số lượt còn lại càng nhiều thì bạn càng chậm; khi gần hết hiệu ứng, tốc độ trở lại gần bình thường.',
    sniper:
      'Đòn đánh tiếp theo bằng vũ khí ném vào kẻ địch đã bị ngắm chỉ tốn {time} thời gian bình thường.',
    terror: 'Sát thương làm hết hiệu ứng, trừ khi còn lại từ {turns} lượt trở lên.',
    weakness: 'Khi hiệu ứng bắt đầu, mọi đũa phép bị rút hết lượt dùng.',
    marked:
      'Chết khi đang bị đánh dấu được tính là một lần hiến tế cho lửa hiến tế trên tầng. Quái chỉ được tính nếu nó vẫn còn cho bạn kinh nghiệm. Nhân vật bị đánh dấu sẽ truyền dấu cho bất cứ sinh vật nào mình đánh trúng bằng đòn cận chiến hoặc vũ khí ném, nhưng bắn đũa phép thì không truyền.',
    herbalArmor:
      'Lớp giáp có từ cây này hấp thụ được lượng sát thương bằng {share} máu tối đa của bạn. Nó không có tác dụng với quái.',
    deferred:
      'Hiệu ứng tiếp diễn cho đến khi chịu hết sát thương bị hoãn. Sát thương hoãn mới được cộng thêm vào.',
    amok: 'Giống quái có hiệu ứng {rage}, nó đi cả qua những ô thường tránh, như bẫy.',
    blindness: 'Quái bị mù cũng chỉ thấy các ô ngay bên cạnh.',
    frost: 'Thịt bí ẩn trong ba lô có thể biến thành thịt đông lạnh.',
    levitation:
      'Khi hiệu ứng kết thúc, bạn đáp xuống và kích hoạt thứ ở dưới chân: bẫy được kích hoạt, còn nếu là hố sâu thì bạn rơi xuống.',
  },
  value: {
    upTo: 'tối đa {turns}',
    ofNormal: '{speed} so với bình thường',
    atLeast: 'ít nhất {distance} ô',
    ofMaximum: '{share} máu tối đa',
  },
  ends: {
    reload: 'Mất khi tải bản lưu.',
    burningWater: 'Bước xuống nước, trừ khi đang lơ lửng.',
    burningFrost: 'Bị đóng băng.',
    anyDamage: 'Chịu bất kỳ sát thương nào.',
    fury: 'Máu tăng lên trên ngưỡng.',
    invisibility:
      'Khi có kẻ địch trong tầm nhìn: đánh cận chiến, dùng đũa phép, đọc cuộn giấy hoặc dùng cú nhảy của bộ giáp chiến binh. Ném đồ không làm mất hiệu ứng.',
    ooze: 'Bước xuống nước.',
    roots: 'Lơ lửng. Sinh vật vốn đang lơ lửng thì không thể bị bám rễ.',
    shadows: 'Có kẻ địch lọt vào tầm nhìn.',
    sniper: 'Ném vũ khí vào kẻ địch bất kỳ sẽ làm mất hiệu ứng.',
    herbalHealing: 'Di chuyển, hoặc máu đã đầy.',
    herbalArmor: 'Di chuyển, hoặc đã hấp thụ hết mức có thể.',
  },
  ring: 'Nhẫn rút ngắn một số hiệu ứng bất lợi (các nguồn có dấu ◆) và có thể giảm sát thương của lửa, độc, khí độc, sét và đòn phép của một số quái xuống một mức ngẫu nhiên thấp hơn.',
  ringCursed: 'Nhẫn có cấp âm không rút ngắn thời gian nào.',
  stack: {
    adds: 'thời gian được cộng dồn',
    replaces: 'thay bằng giá trị mới',
    larger: 'giữ giá trị lớn hơn',
  },
  from: {
    always: 'Nhân vật luôn có sẵn',
    berserker: 'Kẻ điên cuồng còn từ {percent}% máu trở xuống',
    gladiator: 'Đòn cận chiến trúng của đấu sĩ',
    sniper: 'Xạ thủ hoặc chiến sư đánh trúng bằng vũ khí ném',
    markedHero: 'Bị nhân vật đang bị đánh dấu đánh trúng',
    warlock: 'Hắc pháp sư nhận kinh nghiệm',
  },
  condition: {
    heroOnly: 'chỉ nhân vật',
    sniperTime: 'kéo dài bằng {factor} lần thời gian ra đòn thường của vũ khí',
  },
  strength: 'cường độ',
  damageOf: '{damage} sát thương khi còn {health} máu',
  hero: {
    rogue: 'Kẻ cướp',
    others: 'Các lớp khác',
  },
  head: {
    ringDuration: 'Thời gian hiệu ứng',
    ringResist: 'Xác suất kháng sát thương',
    ends: 'Kết thúc sớm',
    immune: 'Miễn nhiễm',
    level: 'Cường độ ban đầu',
    total: 'Tổng sát thương',
    average: 'Trung bình',
    healthLeft: 'Máu còn lại',
    goesOut: 'Xác suất tắt mỗi lượt',
    hero: 'Nhân vật',
    hungry: 'Đói sau',
    starving: 'Chết đói sau',
    damageTaken: 'Sát thương phải chịu',
    breaks: 'Xác suất hết hiệu ứng',
    left: 'Số lượt còn lại',
    now: 'Sát thương lượt này',
    actionTime: 'Thời gian mỗi hành động',
    every: 'Tính mỗi',
    food: 'Thức ăn',
    restores: 'Hoãn đói thêm',
  },
  rules: {
    title: 'Khi nhận lại hiệu ứng, và {ring}',
    repeat: 'Trừ khi nguồn gây ra ghi khác, việc nhận một hiệu ứng đang có được tính như sau:',
  },
  food: {
    all: 'toàn bộ',
  },
  hunger: {
    more: 'Xem thêm ở trang {page}',
  },
  fact: {
    damagePerTurn: 'Sát thương mỗi lượt',
    damageDealt: 'Sát thương gây ra',
    speed: 'Tốc độ di chuyển',
    view: 'Tầm nhìn',
    strength: 'Sức mạnh',
    restores: 'Máu hồi mỗi lần',
    restoresEvery: 'Hồi mỗi',
  },
} satisfies WikiTranslation<typeof en>;
