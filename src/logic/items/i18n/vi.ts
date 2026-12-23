// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Item: {
    packFull: 'Túi của bạn quá đầy, không nhét được {item}',
    throwPrompt: 'Chọn hướng ném',
    broken: 'Do dùng nhiều, {item} của bạn đã hỏng.',
    goingToBreak: 'Do dùng nhiều, {item} của bạn sắp hỏng.',
  },
  Amulet: {
    name: 'Bùa Yendor',
    info: 'Bùa Yendor là cổ vật mạnh nhất từng được biết đến, không rõ nguồn gốc. Người ta nói lá bùa có thể thực hiện mọi điều ước, nếu ý chí của chủ nhân đủ mạnh để "thuyết phục" nó làm vậy.',
  },
  Ankh: {
    name: 'Ankh',
    info: 'Biểu tượng bất tử cổ xưa này ban khả năng sống lại sau khi chết. Khi hồi sinh, mọi vật phẩm không đang trang bị sẽ mất.',
  },
  ArmorKit: {
    selectArmor: 'Chọn áo giáp để nâng cấp',
    upgraded: 'bạn đã dùng bộ đồ nghề làm giáp để nâng cấp {item}',
    name: 'bộ đồ nghề làm giáp',
    info: 'Với bộ dụng cụ và vật liệu nhỏ này, ai cũng có thể biến bất kỳ áo giáp nào thành "giáp sử thi": nó giữ nguyên mọi đặc tính của giáp cũ, đồng thời ban cho người mặc một khả năng đặc biệt tùy theo lớp nhân vật. Không cần tay nghề may vá, thuộc da hay rèn đúc.',
  },
  Bomb: {
    name: 'bom',
    killed: 'Bạn đã tự giết mình bằng bom...',
    info: 'Đây là một quả bom khá nhỏ, nhồi thuốc súng đen. Tiện lợi là ngòi nổ tự cháy khi ném bom đi.',
  },
  DewVial: {
    autoDrink: 'Lọ sương đã được dùng hết để chữa lành vết thương của bạn.',
    collected: 'Bạn đã nhặt một giọt sương vào lọ sương.',
    full: 'Lọ sương của bạn đã đầy!',
    empty: 'Lọ sương của bạn trống rỗng!',
    name: 'lọ sương',
    info: 'Bạn có thể trữ sương dư trong cái bình nhỏ xíu này để uống sau. Nếu lọ đầy, trong lúc nguy cấp chết người, sương sẽ tự động được dùng.',
  },
  Dewdrop: {
    name: 'giọt sương',
    info: 'Một giọt sương trong vắt.',
  },
  EquipableItem: {
    unequipCursed: 'Bạn không thể tháo bỏ {item} bị nguyền rủa!',
  },
  Gold: {
    name: 'vàng',
    collect: 'Thu thập đồng xu vàng để chi tiêu sau đó tại cửa hàng.',
    pile: 'Một đống {amount} đồng vàng. {hint}',
    one: 'Một đồng vàng. {hint}',
  },
  Heap: {
    mimic: 'Đây là quái giả dạng!',
  },
  Honeypot: {
    name: 'hũ mật ong',
    info: 'Cái hũ nhỏ này không có nhiều mật, nhưng trong đó có một con ong vàng không chịu rời đi.',
  },
  KindOfWeapon: {
    equipCursed: 'bạn nhăn mặt khi tay tự siết chặt lấy {item}',
  },
  LloydsBeacon: {
    preventing: 'Luồng phép mạnh mẽ của nơi này ngăn bạn dùng đèn hiệu Lloyd!',
    creatures:
      'Hào quang tâm linh của các sinh vật quanh đây không cho phép bạn dùng đèn hiệu Lloyd lúc này.',
    set: 'Đã đặt đèn hiệu Lloyd tại vị trí hiện tại, giờ bạn có thể quay lại đây bất cứ lúc nào.',
    info: 'Đèn hiệu Lloyd là một thiết bị phép thuật tinh vi, cho phép bạn quay lại nơi mình từng đến.',
    setAt: '\n\nĐèn hiệu này được đặt ở đâu đó trên tầng {depth} của Pixel Dungeon.',
    name: 'đèn hiệu Lloyd',
  },
  TomeOfMastery: {
    blinded: 'Bạn không thể đọc khi bị mù.',
    mastery: 'Bạn sẽ đi theo con đường nào?',
    decideLater: 'Tôi sẽ quyết định sau',
    remastery: 'Bạn có muốn chuyển sang con đường {way} không?',
    ok: 'Có, tôi muốn chuyển',
    maybeLater: 'Để sau',
    remasteryName: 'Sách Tái tinh thông',
    name: 'Sách Tinh thông',
    info: 'Cuốn sách da cũ này không quá dày, nhưng bạn cảm thấy có thể học được rất nhiều điều từ nó. Hãy nhớ rằng việc đọc bộ sách này có thể mất một chút thời gian.',
    chosen: 'Bạn đã chọn con đường của {way}!',
  },
  Torch: {
    name: 'đuốc',
    info: 'Vật không thể thiếu ở Điện Quỷ, nơi nổi tiếng vì ánh sáng tù mù.',
  },
  Weightstone: {
    selectWeapon: 'Chọn một vũ khí để cân bằng',
    fast: 'bạn đã cân bằng {item} để làm nó nhanh hơn',
    accurate: 'bạn đã cân bằng {item} để nó chính xác hơn',
    choice: 'Bạn muốn cân chỉnh {item} thế nào?',
    forSpeed: 'Tốc độ',
    forAccuracy: 'Độ chính xác',
    cancel: 'Thôi bỏ đi',
    name: 'đá cân',
    info: 'Sử dụng đá cân, bạn có thể cân bằng vũ khí cận chiến của mình để tăng tốc độ hoặc độ chính xác.',
  },
  Trade: {
    sale: 'BÁN: {item} - {price} vàng',
    buy: 'Mua với giá {price} vàng',
    sell: 'Bán với giá {price} vàng',
    sellOne: 'Bán 1 cái: {price} vàng',
    sellAll: 'Bán hết: {price} vàng',
    cancel: 'Thôi bỏ đi',
    sold: 'Bạn đã bán {item} với giá {price} vàng',
    bought: 'Bạn đã mua {item} với giá {price} vàng',
    selectItem: 'Chọn vật phẩm để bán',
  },
} satisfies Translation<typeof en, 'vi'>;
