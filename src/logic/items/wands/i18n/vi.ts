// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Wand: {
    wood: 'Cây đũa phép gỗ {wood} mảnh này sờ vào thấy ấm. Ai biết dùng nó sẽ xảy ra chuyện gì?',
    damage:
      'Khi cây đũa này được sử dụng như vũ khí cận chiến, sát thương trung bình là {damage} điểm mỗi lần đánh.',
    weapon: 'Bạn có thể dùng đũa phép này làm vũ khí cận chiến.',
    fizzles: 'đũa phép của bạn chỉ xì ra; chắc là tạm hết lượt dùng',
    selfTarget: 'Bạn không thể nhắm vào chính mình!',
    identify: 'Giờ bạn đã đủ quen với {item}.',
    merged: 'bạn đã hợp nhất hai cây đũa phép thành một: {item}',
    selectToMerge: 'Chọn một cây đũa phép để hợp nhất',
    prompt: 'Chọn hướng để phóng phép',
    broken: '{item} hỏng',
    unknownName: 'đũa phép gỗ {wood}',
    woods: {
      holly: 'nhựa ruồi',
      yew: 'thủy tùng',
      ebony: 'mun',
      cherry: 'anh đào',
      teak: 'tếch',
      rowan: 'thanh lương',
      willow: 'liễu',
      mahogany: 'gõ đỏ',
      bamboo: 'tre',
      purpleheart: 'tím',
      oak: 'sồi',
      birch: 'bạch dương',
    },
  },
  WandOfAmok: {
    name: 'Đũa phép Cuồng loạn',
    nothing: 'không có gì xảy ra',
    info: 'Ánh sáng tím từ đũa phép này khiến mục tiêu nổi điên, tấn công ngẫu nhiên các sinh vật xung quanh.',
  },
  WandOfAvalanche: {
    name: 'Đũa phép Tuyết lở',
    killed: 'Bạn đã tự giết mình bằng chính Đũa phép Tuyết lở của mình...',
    info: 'Khi phép từ đũa này đập vào tường (hoặc bất kỳ vật cản rắn nào khác), nó gây ra một trận đá lở, gây sát thương và làm choáng mọi sinh vật trong khu vực bị ảnh hưởng.',
  },
  WandOfBlink: {
    name: 'Đũa phép Chớp nhoáng',
    info: 'Đũa phép này cho phép bạn dịch chuyển theo hướng đã chọn. Sinh vật và vật cản vô tri sẽ chặn đường dịch chuyển.',
  },
  WandOfDisintegration: {
    name: 'Đũa phép Phân rã',
    info: 'Đũa phép này phát ra một tia năng lượng hủy diệt, xuyên qua mọi sinh vật trên đường đi. Trúng càng nhiều mục tiêu, sát thương gây ra cho mỗi mục tiêu càng cao.',
  },
  WandOfFirebolt: {
    name: 'Đũa phép Tia lửa',
    killed: 'Bạn đã tự giết mình bằng chính Đũa phép Tia lửa của mình...',
    info: 'Cây đũa này phóng ra những đợt lửa ma thuật. Nó sẽ đốt cháy địa hình dễ cháy, và sẽ gây sát thương và đốt cháy sinh vật bị trúng.',
  },
  WandOfFlock: {
    baa1: 'Bee!',
    baa2: 'Bee?',
    baa3: 'Bee.',
    baa4: 'Bee...',
    name: 'Đũa phép Bầy Cừu',
    info: 'Vẩy đũa phép này sẽ triệu hồi một đàn cừu phép thuật, tạo ra chướng ngại tạm thời không thể vượt qua.',
    sheep: 'cừu',
    sheepInfo:
      'Đây là một con cừu phép thuật. Nó kỳ diệu ở chỗ nào? Bạn không giết được nó. Nó sẽ đứng đó, nhai lại với ánh mắt vô hồn, cho đến khi tan biến một cách kỳ diệu.',
  },
  WandOfLightning: {
    name: 'Đũa phép Tia sét',
    killed: 'Bạn đã tự giết mình bằng chính Đũa phép Tia sét của mình...',
    info: 'Đũa phép này gọi ra những tia điện hình cung chết người, gây sát thương cho vài sinh vật đứng gần nhau.',
  },
  WandOfMagicMissile: {
    selectWand: 'Chọn một cây đũa phép để nâng cấp',
    disenchanted:
      'bạn đã giải trừ phép của Đũa phép Đạn Ma thuật và dùng tinh chất của nó để nâng cấp {item}',
    name: 'Đũa phép Đạn Ma thuật',
    killed: 'Bạn đã tự giết mình bằng chính Đũa phép Đạn Ma thuật của mình...',
    info: 'Đũa phép này phóng ra những viên đạn năng lượng ma thuật thuần khiết, gây sát thương vừa phải cho mục tiêu.',
  },
  WandOfPoison: {
    name: 'Đũa phép Độc',
    nothing: 'không có gì xảy ra',
    info: 'Luồng phép độc địa từ khúc gỗ vặn vẹo này sẽ tẩm vào mục tiêu một thứ nọc chết người. Sinh vật bị nhiễm độc sẽ chịu sát thương từng đợt cho đến khi hiệu ứng kết thúc. Thời gian hiệu ứng tăng theo cấp của đũa phép.',
  },
  WandOfReach: {
    transported: 'bạn đã dùng phép đưa {item} vào ba lô',
    name: 'Đũa phép Vươn xa',
    info: 'Đũa phép đa dụng này có thể dùng để lấy đồ từ xa và đổi chỗ với kẻ địch. Những làn sóng phép tỏa ra từ nó tác động lên mọi ô trên đường đi: kích hoạt bẫy, giẫm rạp cỏ cao, mở cửa đang đóng và đóng cửa đang mở.',
  },
  WandOfRegrowth: {
    name: 'Đũa phép Tái sinh',
    nothing: 'không có gì xảy ra',
    info: '"Khi sự sống kết thúc, sự sống mới luôn bắt đầu nảy nở... Vòng tuần hoàn vĩnh cửu còn mãi!"',
  },
  WandOfSlowness: {
    name: 'Đũa phép Làm chậm',
    nothing: 'không có gì xảy ra',
    info: 'Đũa phép này khiến sinh vật di chuyển và tấn công chỉ bằng nửa tốc độ bình thường cho đến khi hiệu ứng kết thúc.',
  },
  WandOfTeleportation: {
    name: 'Đũa phép Dịch chuyển',
    teleported: '{name} đã dịch chuyển {target} đến nơi nào đó',
    nothing: 'không có gì xảy ra',
    info: 'Phép từ đũa này sẽ dịch chuyển một sinh vật, dù nó không muốn, đến một nơi ngẫu nhiên trên tầng hiện tại.',
  },
} satisfies Translation<typeof en, 'vi'>;
