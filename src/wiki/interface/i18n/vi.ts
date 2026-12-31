import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  screen: {
    intro: 'Mỗi thứ trên màn hình là gì và chạm vào thì có tác dụng gì.',
    alt: 'Màn hình hầm ngục với các phần được đánh số. Danh sách bên dưới giải thích từng số.',
  },
  head: {
    parts: 'Các phần của màn hình',
    more: 'Chỉ thỉnh thoảng mới hiện',
    icons: 'Tìm theo biểu tượng',
    marks: 'Dấu hiệu trên bản đồ',
    numbers: 'Màu của chữ nổi',
    messageColors: 'Màu của thông báo',
    tap: 'Chạm vào bản đồ',
    gestures: 'Cảm ứng',
    mouse: 'Chuột',
    keyboard: 'Bàn phím',
    aiming: 'Ném đồ và bắn đũa phép từ ô dùng nhanh',
    stopping: 'Dừng, nghỉ và đi tiếp',
    camera: 'Di chuyển và thu phóng khung nhìn',
    notAvailable: 'Trò chơi này không có',
    bag: 'Ba lô',
    itemSlot: 'Số và màu trên vật phẩm',
    item: 'Cửa sổ vật phẩm',
    wikiLink: 'Nút Wiki trong các cửa sổ',
    gameMenu: 'Menu trò chơi',
    settings: 'Cài đặt',
    title: 'Menu chính',
    chooseHero: 'Chọn nhân vật',
    rankings: 'Xếp hạng',
    badges: 'Huy hiệu',
  },
  next: {
    controls: 'Trang tiếp theo: {page}',
  },
  name: {
    hero: 'Chân dung',
    compass: 'La bàn',
    level: 'Cấp',
    experience: 'Thanh kinh nghiệm',
    statusIcons: 'Biểu tượng hiệu ứng',
    depth: 'Số tầng',
    keys: 'Chìa khóa',
    menu: 'Menu',
    enemies: 'Kẻ địch trong tầm nhìn',
    pickup: 'Nhặt lên',
    resume: 'Tiếp tục',
    attack: 'Tấn công',
    messages: 'Thông báo',
    wait: 'Chờ',
    search: 'Tìm kiếm',
    examine: 'Xem xét',
    backpack: 'Ba lô',
    secondQuickslot: 'Ô dùng nhanh thứ hai',
    quickslot: 'Ô dùng nhanh',
    busy: 'Đang bận',
    prompt: 'Thanh nhắc',
    cancel: 'Hủy',
    gold: 'Vàng',
    banners: 'Dòng chữ lớn và lời nhắc',
    crosshair: 'Tâm ngắm',
    asleep: 'Đang ngủ',
    alert: 'Đã phát hiện ra bạn',
    targetHealth: 'Thanh máu trên đầu',
    searched: 'Ô vừa tìm',
    fog: 'Ô đen và ô tối',
    'tab-backpack': 'Thẻ ba lô',
    'tab-seeds': 'Thẻ túi hạt giống',
    'tab-scrolls': 'Thẻ ống đựng cuộn giấy',
    'tab-wands': 'Thẻ bao đựng đũa phép',
    'tab-keys': 'Thẻ vòng chìa khóa',
    'journal-depth': 'Tầng trong sổ tay',
    'title-settings': 'Cài đặt ở menu chính',
    exit: 'Quay lại hoặc rời đi',
    'challenges-off': 'Thử thách, chưa bật',
    'challenges-on': 'Thử thách, đang bật',
    starving: 'Chết đói',
  },
  part: {
    hero: 'Hình dáng hiện tại của nhân vật, thay đổi theo áo giáp. Khi máu rất thấp, hình chuyển đỏ và rỏ máu. Chạm vào để mở cửa sổ nhân vật.',
    compass:
      'Chỉ từ giữa khung nhìn về phía cầu thang xuống. La bàn hiện ra khi bạn đã nhìn thấy cầu thang đó hoặc cuộn giấy Bản đồ Ma thuật đã làm lộ nó.',
    level: 'Cấp của nhân vật.',
    experience: 'Vạch mảnh chạy dọc mép trên. Khi vạch đầy, bạn lên cấp.',
    health: 'Máu của bạn. Ở đây không ghi số, số nằm trong cửa sổ nhân vật.',
    statusIcons:
      'Những hiệu ứng đang tác động lên nhân vật. Không cho biết còn lại bao lâu. Tên của chúng nằm ở thẻ “{tab}” trong cửa sổ nhân vật.',
    depth: 'Tầng bạn đang đứng.',
    keys: 'Số chìa khóa sắt của tầng này mà bạn đang mang. Các chìa khóa khác không được tính ở đây, hãy xem trong ba lô.',
    menu: 'Mở menu trò chơi.',
    enemies:
      'Số kẻ địch bạn nhìn thấy, kể cả kẻ đang ngủ. Mỗi lần chạm, khung nhìn chuyển sang kẻ tiếp theo và hiện thanh máu trên đầu nó. Nếu kẻ đó đã có sẵn thanh máu thì lần chạm này bỏ thanh máu đi.',
    pickup: 'Có thứ gì đó dưới chân bạn. Chạm để nhặt lên hoặc mở.',
    resume:
      'Hiện ra khi trò chơi làm nhân vật dừng lại, chẳng hạn vì có kẻ địch mới trong tầm nhìn. Chạm để tiếp tục. Nếu chính bạn chạm để dừng thì nút này không hiện.',
    attack:
      'Tấn công con quái đang hiện trên nút, nó ở ô bên cạnh nhân vật. Khi có vài con ở cạnh, một con được chọn ngẫu nhiên và giữ nguyên cho đến khi nó rời khỏi cạnh bạn hoặc bạn đánh trúng con khác.',
    messages:
      'Những gì vừa xảy ra. Dòng mới đẩy dòng cũ đi và không thể cuộn lại để xem. Trong hình không có thông báo nào.',
    wait: 'Chạm để trôi qua một lượt. Giữ để nghỉ cho đến khi đầy máu, chết đói, bị thương hoặc có kẻ địch mới trong tầm nhìn.',
    search:
      'Tìm quanh nhân vật để phát hiện cửa ẩn, bẫy và đồ vật. Thứ nằm trong phạm vi tìm và trong tầm nhìn luôn được tìm ra. Tốn ít nhất {n} lượt.',
    examine: 'Chạm nút này rồi chạm một ô để đọc xem ở đó có gì. Không tốn lượt.',
    backpack: 'Chạm để mở ba lô. Giữ để mở danh mục thuốc và cuộn giấy.',
    secondQuickslot:
      'Bật trong phần cài đặt ở trong trò chơi. Nếu ô này vẫn để trống thì nó lại tắt sau khi bạn rời trò chơi rồi chơi tiếp.',
    quickslot:
      'Dùng vật phẩm đặt trong ô. Khi ô trống hoặc đã dùng hết, chạm để chọn một món. Giữ để đổi món khác.',
    busy: 'Các chấm xoay dưới chân dung cho biết nhân vật đang bận. Thanh công cụ bị mờ và không phản hồi.',
    prompt: 'Hiện ra khi bạn cần chọn một ô và ghi rõ chọn để làm gì. Chạm dấu chéo để hủy.',
    gold: 'Khi số vàng thay đổi, con số hiện trên nút ba lô trong chốc lát. Đồ bạn nhặt bay vào nút này.',
    banners:
      'Dòng chữ lớn báo đã hạ trùm và trò chơi kết thúc, khi kết thúc còn có nút bên dưới để chơi lại. Cũng có dòng chữ lớn khi bạn nhận huy hiệu. Nếu lưu không thành công, lời báo hiện bên dưới thanh trạng thái.',
  },
  mark: {
    asleep: 'Trên đầu quái: nó đang ngủ. Trên đầu nhân vật: đang nghỉ.',
    alert:
      'Quái vừa nhận ra có gì đó: nó nhìn thấy nhân vật hoặc bị tiếng động thu hút. Dấu này mất khi quái hành động trong lượt của nó.',
    targetHealth:
      'Phần xanh lá là máu còn lại. Thanh này hiện trên con quái mà bạn đánh trúng ở cự ly gần, ném đồ hoặc bắn đũa phép vào, hoặc chọn bằng nút kẻ địch. Mỗi lúc chỉ một con quái có thanh này.',
    crosshair: 'Ô dùng nhanh đang ngắm vào con quái này.',
    searched: 'Những ô bạn vừa tìm kiếm chớp màu xanh dương.',
    fog: 'Đen: chưa đến và chưa biết có gì. Tối đi: đã đến nhưng hiện ngoài tầm nhìn, quái ở đó không hiện. Tối và ngả xanh dương: chưa đến nhưng đã được cuộn giấy Bản đồ Ma thuật làm lộ ra.',
    noLost:
      'Không có dấu nào cho con quái đã mất dấu bạn. Dùng nút “{button}” để xem nó đang làm gì.',
  },
  numbers: {
    intro: 'Chữ bay lên trên đầu:',
  },
  floating: {
    default: 'Trắng: chờ và tìm kiếm.',
    positive: 'Xanh lá: hồi máu, kinh nghiệm, lên cấp và hiệu ứng có lợi.',
    neutral: 'Vàng: đòn bị né hoặc bị chặn, và vàng nhặt được.',
    warning:
      'Cam: sát thương mà sau đó còn hơn một nửa máu. Màu cho biết còn lại bao nhiêu, không phải đòn mạnh đến đâu.',
    negative: 'Đỏ: sát thương mà sau đó còn một nửa máu trở xuống, và hiệu ứng bất lợi.',
  },
  log: {
    info: 'Trắng: sự việc bình thường.',
    positive: 'Xanh lá: điều tốt.',
    warning: 'Cam: cảnh báo.',
    negative: 'Đỏ: điều xấu.',
    highlight: 'Vàng: điều cần chú ý.',
  },
  controls: {
    intro: 'Cách thao tác bằng cảm ứng, chuột và bàn phím.',
  },
  tap: {
    intro: 'Chạm hoặc nhấp vào một ô. Dòng đầu tiên khớp dưới đây quyết định nhân vật làm gì:',
    pot: 'Nồi giả kim: chọn hạt giống để nấu ngay khi bạn nhìn thấy nồi, nếu chưa thấy thì đi về phía nó trước.',
    char: 'Sinh vật bạn nhìn thấy: tấn công quái, hoặc đi tới nói chuyện với người giao nhiệm vụ hay chủ cửa hàng.',
    heap: 'Vật phẩm bạn nhìn thấy: đi tới đó để nhặt, mua hoặc mở, kể cả khi nó ở ngay dưới chân.',
    door: 'Cửa khóa: đi tới và mở khóa.',
    stairs:
      'Cầu thang: đi tới rồi lên hoặc xuống, không hỏi lại. Ở tầng đầu tiên, lối lên chỉ cho ra ngoài khi bạn mang theo bùa.',
    else: 'Chỗ khác: đi tới đó. Không thể đi đến ô đen chưa biết. Nếu là hố sâu ở ô bên cạnh thì trò chơi hỏi trước bạn có muốn nhảy không.',
    busy: 'Khi nhân vật đang làm việc gì, chạm vào đâu cũng chỉ làm nhân vật dừng lại.',
  },
  col: {
    want: 'Để',
    how: 'Thao tác',
  },
  want: {
    walk: 'Đi, tấn công, nhặt, mở',
    pan: 'Di chuyển khung nhìn',
    zoom: 'Thu phóng bản đồ',
    hold: 'Nhấn giữ một nút',
    stop: 'Dừng việc nhân vật đang làm',
    close: 'Đóng cửa sổ',
    menu: 'Mở menu',
    bag: 'Mở ba lô',
    focus: 'Chuyển giữa các nút',
  },
  how: {
    tapCell: 'Chạm vào ô',
    clickCell: 'Nhấp vào ô',
    noKeys: 'Không được, chỉ dùng được thanh công cụ và các nút ở cạnh màn hình',
    dragFinger: 'Kéo bằng một ngón tay',
    dragMouse: 'Giữ nút chuột và kéo',
    pinch: 'Chụm hoặc mở hai ngón tay',
    zoomButtons: 'Dùng các nút thu phóng trong cài đặt',
    holdFinger: 'Giữ {n} giây',
    holdMouse: 'Giữ {n} giây, hoặc nhấp chuột phải',
    shiftEnter: 'Khi nút đang được chọn, nhấn Shift và Enter',
    tapAnywhere: 'Chạm vào chỗ bất kỳ trên bản đồ',
    clickAnywhere: 'Nhấp vào chỗ bất kỳ trên bản đồ',
    esc: 'Nhấn Esc',
    tapOutside: 'Chạm ra ngoài cửa sổ',
    clickOutside: 'Nhấp ra ngoài cửa sổ',
    menuButton: 'Chạm nút menu',
    clickMenuButton: 'Nhấp nút menu',
    escMenu: 'Nhấn Esc khi không có gì để hủy',
    bagButton: 'Chạm nút ba lô',
    clickBagButton: 'Nhấp nút ba lô',
    menuKey: 'Nhấn phím menu ngữ cảnh để mở chiếc túi bạn xem gần nhất, nhấn lần nữa để đóng',
    tab: 'Tab và Shift cùng Tab để chuyển, Enter hoặc phím cách để bấm. Trong các thẻ, dùng phím mũi tên, Home và End',
  },
  android:
    'Cử chỉ hoặc nút quay lại của Android có tác dụng như Esc nếu trình duyệt hỗ trợ. Trên iPhone, vuốt để quay lại sẽ rời khỏi trang.',
  closableWhere:
    'Một số câu hỏi bắt buộc phải trả lời: chạm ra ngoài hay nhấn Esc không đóng được.',
  longPressWhere:
    'Chỉ nút chờ, nút ba lô, ô dùng nhanh và vật phẩm trong ba lô có thao tác nhấn giữ.',
  aiming: {
    first:
      'Khi ô dùng nhanh có vũ khí ném hoặc đũa phép, chạm ô một lần để ngắm. Nếu có kẻ địch trong tầm nhìn mà đánh tới được, tâm ngắm hiện trên ô và trên kẻ địch đó.',
    second:
      'Chạm ô lần nữa để ném hoặc bắn vào kẻ đó, hoặc tự chạm một ô trên bản đồ. Nếu không có tâm ngắm thì bạn phải tự chọn ô.',
    which:
      'Mục tiêu lần trước được giữ khi còn đánh tới được, nếu không thì là kẻ địch đầu tiên đánh tới được, không phải lúc nào cũng là kẻ gần nhất.',
    cancel: 'Chạm dấu chéo trên thanh nhắc, hoặc nhấn Esc, để thôi.',
  },
  stopping: {
    text: 'Nhân vật tự dừng khi có kẻ địch mới trong tầm nhìn, sau đó nút “{button}” cho đi tiếp. Chạm hoặc nhấn Esc cũng làm nhân vật dừng.',
    rest: 'Giữ nút “{button}” để nghỉ. Trong lúc đó có chữ “Zz” trên đầu nhân vật.',
    windows:
      'Trò chơi không tạm dừng khi có cửa sổ đang mở. Nhân vật đang đi đường xa vẫn đi tiếp, thậm chí xuống cả cầu thang, còn cửa sổ hiển thị mọi thứ như lúc vừa mở.',
  },
  camera: {
    text: 'Sau khi bạn kéo, hoặc thu phóng bằng hai ngón tay, khung nhìn không còn đi theo nhân vật. Đi một bước thì khung nhìn lại đi theo. Có thể thu phóng bản đồ bằng hai ngón tay hoặc bằng các nút trong cài đặt.',
  },
  no: {
    bossBar: 'Trùm không có thanh máu riêng, thanh máu của chúng nằm trên đầu như mọi con quái.',
    turns: 'Hiệu ứng không cho biết còn lại bao nhiêu lượt.',
    minimap: 'Không có bản đồ thu nhỏ, hãy kéo khung nhìn để quan sát xung quanh.',
    keys: 'Bàn phím không điều khiển được nhân vật đi, và không có phím chữ nào gán cho tìm kiếm hay chờ. Con lăn chuột không thu phóng. Không hỗ trợ tay cầm chơi game.',
    tooltips: 'Rê chuột lên nút không hiện chú thích.',
    scrollback: 'Không thể cuộn lại để xem thông báo cũ.',
  },
  windows: {
    intro: 'Các con số trong ba lô có nghĩa gì, và mỗi cửa sổ, menu có những gì.',
  },
  bag: {
    text: 'Bốn ô đầu là vũ khí, giáp và hai chiếc nhẫn, ô trống thì vẽ hình của loại đó. Ô cuối cùng là vàng của bạn. Mỗi túi hạt giống, ống đựng cuộn giấy, bao đựng đũa phép hay vòng chìa khóa mà bạn có thêm một thẻ.',
    hold: 'Giữ một vật phẩm đặt được vào ô dùng nhanh để đưa nó vào ô thứ nhất, ba lô đóng lại.',
  },
  slot: {
    alt: 'Một vật phẩm có con số ở bốn vị trí.',
    quantity:
      'Số lượng; số lượt dùng còn lại và tối đa của đũa phép (dấu chấm hỏi khi chưa biết); lọ sương đầy đến đâu; chìa khóa thuộc tầng nào.',
    strength:
      'Yêu cầu sức mạnh của vũ khí hoặc giáp. Số sau dấu hai chấm là chính xác và có màu đỏ khi bạn không đủ sức; số màu cam kèm dấu chấm hỏi chỉ là mức thường gặp của loại đó.',
    level:
      'Cấp vật phẩm: xanh lá khi lớn hơn không, đỏ khi nhỏ hơn không, cam khi hỏng. Bằng không thì không ghi gì, trừ khi đã biết vật phẩm bị nguyền.',
    durability:
      'Ba ô vuông nhỏ chỉ độ bền: càng ít ô xanh lá thì càng hao mòn. Không vẽ khi chưa biết cấp.',
    equipped: 'Nền sáng hơn: bạn đang trang bị nó.',
    unidentified: 'Tím: chưa nhận diện.',
    cursed: 'Đỏ: đã biết là bị nguyền.',
    faded: 'Hình và số bị mờ: lúc này không chọn được.',
  },
  item: {
    text: 'Tên có màu theo cấp vật phẩm và thanh bên dưới tên là độ bền. Các nút là những việc bạn làm được, nút màu vàng là việc mà ô dùng nhanh thực hiện với vật phẩm.',
  },
  hero: {
    text: 'Sức mạnh, máu, kinh nghiệm, tổng vàng đã nhặt và tầng sâu nhất; trang thứ hai liệt kê các hiệu ứng trên nhân vật. Từ đây bạn mở được “{catalogue}” và “{journal}”.',
  },
  catalogue: {
    text: 'Tất cả thuốc và cuộn giấy. Loại đã biết hiện hình dạng và chạm vào thì mở; loại bạn đang mang có ghi số lượng và dùng được ngay từ đây. Loại chưa biết hiện dấu chấm hỏi kèm tên và không mở được.',
    busy: 'Khi nhân vật đang bận, các nút hành động mở từ đây không có tác dụng.',
  },
  journal: {
    text: 'Các giếng, nồi giả kim, vườn, bức tượng, lửa hiến tế và người giao nhiệm vụ bạn đã tìm thấy nằm ở tầng nào, tầng hiện tại được tô nổi. Một mục biến mất khi đã dùng hết hoặc làm xong. Cửa hàng không được ghi.',
  },
  examine: {
    text: 'Với quái, cửa sổ hiện mô tả, máu, hiệu ứng và việc nó đang làm. Chọn chính nhân vật thì mở cửa sổ nhân vật. Ở chỗ khác, bạn đọc về vật phẩm, cây hoặc địa hình. Ngoài tầm nhìn chỉ cho biết địa hình, còn nơi chưa đến thì báo là không rõ.',
  },
  wikiLink: {
    text: 'Cửa sổ về vật phẩm, quái, cây hoặc một số loại địa hình, kể cả cửa sổ mở từ danh mục, có một nút Wiki nhỏ màu xám ở đầu bên phải của dòng tiêu đề khi Wiki có viết về thứ đó. Nút này mở mục tương ứng trong thẻ mới, trò chơi của bạn vẫn giữ nguyên.',
    unknown:
      'Với thuốc, cuộn giấy, đũa phép hoặc nhẫn chưa nhận diện, nút chỉ mở trang về loại đồ đó. Rương, mộ, hài cốt, cùng bẫy và cửa bạn chưa tìm ra không có nút. Cửa sổ mua và bán của cửa hàng cũng không có, còn xem xét hàng bày bán thì có.',
  },
  menu: {
    settings: 'Mở cài đặt.',
    challenges: 'Hiện các thử thách của ván này, chỉ có khi đang bật thử thách.',
    wiki: 'Mở Wiki này trong thẻ mới.',
    start: 'Bắt đầu ván mới, chỉ có sau khi nhân vật đã chết.',
    rankings: 'Mở bảng xếp hạng, chỉ có sau khi nhân vật đã chết.',
    mainMenu: 'Về menu chính. Trò chơi được lưu lại.',
    return: 'Đóng menu.',
  },
  settings: {
    inGame: 'Trong trò chơi:',
    title: 'Ở menu chính:',
  },
  set: {
    zoomOut: 'Làm bản đồ nhỏ lại.',
    defaultZoom: 'Trở về cỡ thường.',
    zoomIn: 'Làm bản đồ lớn lên.',
    scaleUp: 'Vẽ giao diện lớn hơn một cỡ.',
    immersive: 'Toàn màn hình. Không có mục này khi trình duyệt không hỗ trợ.',
    music: 'Bật hoặc tắt nhạc.',
    sound: 'Bật hoặc tắt hiệu ứng âm thanh.',
    brightness: 'Làm hầm ngục sáng hơn.',
    quickslot: 'Hiện ô dùng nhanh thứ hai.',
    language: 'Đổi ngôn ngữ của trò chơi.',
    agent:
      'AI trong trình duyệt của bạn có được xem và chơi trò chơi hay không. Bật cho đến khi bạn tắt.',
  },
  title: {
    text: 'Bốn mục: {play}, {rankings}, {badges} và {about}. Nút {settings}, nút ngôn ngữ và nút {wiki} (mở Wiki này trong thẻ mới) nằm chung ở một góc trên, còn mũi tên ở góc kia đưa về trang chủ của trang web.',
  },
  choose: {
    text: 'Chạm một lớp nhân vật để chọn, chạm lần nữa để đọc về lớp đó. Mỗi lớp có bản lưu riêng, bắt đầu ván mới sẽ xóa bản lưu của lớp đó. Nút thử thách dùng được sau khi bạn đã thắng một ván. Một số lớp phải mở khóa trước. Lần đầu bạn bắt đầu ván mới, một đoạn truyện hiện trên nền đen; đóng nó để vào hầm ngục.',
  },
  rankings: {
    text: 'Những ván tốt nhất theo điểm số, mỗi ván một dòng, ván mới nhất có vầng sáng phía sau. Chạm một dòng để xem số liệu, trang bị và huy hiệu nhận được trong ván đó.',
  },
  badges: {
    text: 'Huy hiệu bạn đã có xếp trước, chạm một cái để đọc cách đã nhận được nó. Các huy hiệu còn lại bị xám và không mở được.',
  },
  pages: {
    back: 'Ở các trang này, mũi tên ở góc dùng để quay lại, Esc cũng vậy. Ở menu chính, Esc chỉ đóng cửa sổ.',
  },
  button: {
    symbol: '{symbol} ({name})',
  },
  see: 'Xem thêm: trang {page}',
} satisfies WikiTranslation<typeof en>;
