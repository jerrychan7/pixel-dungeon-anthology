// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Ring.identify': { own: '自译，未经母语者审校' },
  'Ring.unequipTitle': { own: '自译，未经母语者审校' },
  'Ring.unequipMessage': { own: '自译，未经母语者审校' },
  'Ring.known': {
    from: ['shattered', 'items.rings.ring.known'],
    edits: [['Đây là một chiếc %s', 'Đây là {item}']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ring.tightens': {
    from: ['remixed', 'Ring_Info2'],
    edits: [
      [
        'Chiếc %1$s của bạn siết chặt vào ngón tay đau đớn',
        '{item} của bạn siết chặt ngón tay, đau điếng',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ring.broken': { own: '自译，未经母语者审校' },
  'Ring.unknownName': {
    from: ['remixed', 'Ring_Name'],
    edits: [['%s nhẫn', 'nhẫn {gem}']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ring.unknownInfo': {
    from: ['remixed', 'Ring_Info'],
    edits: [
      [
        'Chiếc nhẫn kim loại này được trang trí bằng một viên đá quý lớn %s lấp lánh trong bóng tối. Ai biết nó sẽ có tác dụng gì khi đeo?',
        'Chiếc vòng kim loại này gắn một viên {gem} lớn lấp lánh trong bóng tối. Ai biết đeo vào sẽ có tác dụng gì?',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ring.onFinger': { own: '自译，未经母语者审校' },
  'Ring.onFingerCursed': { own: '自译，未经母语者审校' },
  'Ring.lurking': ['remixed', 'Ring_Info4'],
  'Ring.gems.diamond': ['remixed', 'Ring_Gems_0'],
  'Ring.gems.opal': { own: '自译，未经母语者审校' },
  'Ring.gems.garnet': { own: '自译，未经母语者审校' },
  'Ring.gems.ruby': ['remixed', 'Ring_Gems_3'],
  'Ring.gems.amethyst': ['remixed', 'Ring_Gems_4'],
  'Ring.gems.topaz': { own: '自译，未经母语者审校' },
  'Ring.gems.onyx': { own: '自译，未经母语者审校' },
  'Ring.gems.tourmaline': {
    from: ['remixed', 'Ring_Gems_7'],
    edits: [['tourmalin', 'tourmaline']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ring.gems.emerald': { own: '自译，未经母语者审校' },
  'Ring.gems.sapphire': {
    from: ['remixed', 'Ring_Gems_9'],
    edits: [['lam ngọc', 'lam bảo ngọc']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ring.gems.quartz': ['remixed', 'Ring_Gems_10'],
  'Ring.gems.agate': ['remixed', 'Ring_Gems_11'],
  'RingOfAccuracy.name': {
    from: ['shattered', 'items.rings.ringofaccuracy.name'],
    edits: [['nhẫn của sự chính xác', 'Nhẫn Chính xác']],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfAccuracy.info': {
    from: ['remixed', 'RingOfAccuracy_Info'],
    edits: [
      [
        'Chiếc nhẫn này tăng khả năng trúng đòn của bạn.',
        'Chiếc nhẫn này tăng khả năng đánh trúng kẻ địch của bạn.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfDetection.name': {
    from: ['remixed', 'RingOfDetection_Name'],
    edits: [['Nhẫn Phát Hiện', 'Nhẫn Phát hiện']],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfDetection.info': {
    from: ['remixed', 'RingOfDetection_Info'],
    edits: [
      [
        'Đeo nhẫn này giúp bạn nhận ra những bí mật ẩn giấu - bẫy và cửa bí mật - mà không cần dành thời gian tìm kiếm. Nhẫn dò tìm xuống cấp sẽ làm tê liệt giác quan của bạn, khiến bạn khó nhận ra bí mật hơn ngay cả khi chủ động tìm kiếm.',
        'Đeo nhẫn này giúp nhận ra những bí mật ẩn giấu - bẫy và cửa bí mật - mà không cần mất thời gian tìm kiếm. Nhẫn Phát hiện xuống cấp sẽ làm cùn giác quan của bạn, khiến bạn khó nhận ra bí mật hơn ngay cả khi chủ động tìm.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfElements.name': {
    from: ['shattered', 'items.rings.ringofelements.name'],
    edits: [['nhẫn nguyên tố', 'Nhẫn Nguyên tố']],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfElements.info': ['remixed', 'RingOfElements_Info'],
  'RingOfEvasion.name': {
    from: ['shattered', 'items.rings.ringofevasion.name'],
    edits: [['nhẫn né tránh', 'Nhẫn Né tránh']],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfEvasion.info': {
    from: ['remixed', 'RingOfEvasion_Info'],
    edits: [
      [
        'Nhẫn này tăng cơ hội né tránh tấn công của kẻ thù.',
        'Nhẫn này tăng cơ hội né tránh tấn công của kẻ địch.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfHaggler.name': {
    from: ['remixed', 'RingOfHaggler_Name'],
    edits: [['Nhẫn của Thương gia', 'Nhẫn Thương gia']],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfHaggler.info': {
    from: ['remixed', 'RingOfHaggler_Info'],
    edits: [
      [
        'Thực ra chiếc nhẫn này không cung cấp bất kỳ hiệu ứng ma thuật nào, nhưng nó cho thấy người đeo là thành viên của Hội Đạo Chích. Thông thường họ sẵn sàng giảm giá để đổi lấy sự miễn trừ tạm thời. Nâng cấp nhẫn này sẽ không mang lại thêm bất kỳ lợi ích nào.',
        'Thực ra chiếc nhẫn này không cung cấp bất kỳ hiệu ứng ma thuật nào, nhưng nó cho các chủ cửa hàng và người bán thấy rằng người đeo là thành viên của Hội Đạo Chích. Thông thường họ sẵn sàng giảm giá để đổi lấy sự miễn trừ tạm thời. Nâng cấp nhẫn này sẽ không mang lại thêm bất kỳ lợi ích nào.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfHaste.name': {
    from: ['shattered', 'items.rings.ringofhaste.name'],
    edits: [['nhẫn nhanh nhẹn', 'Nhẫn Nhanh nhẹn']],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfHaste.info': { own: '自译，未经母语者审校' },
  'RingOfHerbalism.name': { own: '自译，未经母语者审校' },
  'RingOfHerbalism.info': ['remixed', 'RingOfHerbalism_Info'],
  'RingOfMending.name': {
    from: ['remixed', 'RingOfMending_Name'],
    edits: [['Nhẫn Chữa Lành', 'Nhẫn Chữa lành']],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfMending.info': {
    from: ['remixed', 'RingOfMending_Info'],
    edits: [
      [
        'Nhẫn này tăng cường khả năng tái sinh của cơ thể, cho phép hồi phục sức khỏe đã mất ở tốc độ nhanh hơn. Nhẫn bị suy yếu sẽ giảm hoặc thậm chí dừng lại quá trình tái sinh tự nhiên.',
        'Nhẫn này tăng cường khả năng tái sinh của cơ thể, cho phép hồi phục sức khỏe đã mất ở tốc độ nhanh hơn. Nhẫn xuống cấp sẽ giảm hoặc thậm chí dừng lại quá trình tái sinh tự nhiên.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfPower.name': {
    from: ['remixed', 'RingOfPower_Name'],
    edits: [['Nhẫn Quyền Lực', 'Nhẫn Quyền năng']],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfPower.info': {
    from: ['remixed', 'RingOfPower_Info'],
    edits: [
      [
        'Cây gậy phép của bạn sẽ trở nên mạnh mẽ hơn trong trường năng lượng phát ra từ chiếc nhẫn này. Các nhẫn sức mạnh bị suy yếu sẽ làm yếu đi cây gậy phép của bạn.',
        'Đũa phép của bạn sẽ mạnh hơn trong trường năng lượng tỏa ra từ chiếc nhẫn này. Nhẫn Quyền năng xuống cấp thì ngược lại, làm đũa phép yếu đi.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfSatiety.name': {
    from: ['remixed', 'RingOfSatiety_Name'],
    edits: [['Nhẫn No Đủ', 'Nhẫn No đủ']],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfSatiety.info': {
    from: ['remixed', 'RingOfSatiety_Info'],
    edits: [
      [
        'Khi đeo nhẫn này, bạn có thể nhịn ăn lâu hơn. Nhẫn no ngưng suy giảm sẽ gây hiệu ứng ngược lại.',
        'Đeo nhẫn này, bạn có thể nhịn ăn lâu hơn. Nhẫn No đủ xuống cấp sẽ gây tác dụng ngược lại.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfShadows.name': {
    from: ['remixed', 'RingOfShadows_Name'],
    edits: [['Nhẫn Bóng Tối', 'Nhẫn Bóng tối']],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfShadows.info': {
    from: ['remixed', 'RingOfShadows_Info'],
    edits: [
      [
        'Kẻ thù sẽ khó nhận ra bạn hơn khi bạn đeo nhẫn này. Nhẫn Bóng Tối xuống cấp sẽ báo động cho kẻ thù mà lẽ ra chúng không hề để ý đến sự hiện diện của bạn.',
        'Kẻ địch sẽ khó nhận ra bạn hơn khi bạn đeo nhẫn này. Nhẫn Bóng tối xuống cấp sẽ báo động cho kẻ địch mà lẽ ra chúng không hề để ý đến sự hiện diện của bạn.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfThorns.name': { own: '自译，未经母语者审校' },
  'RingOfThorns.info': {
    from: ['remixed', 'RingOfThorns_Info'],
    edits: [
      [
        'Dù chiếc nhẫn này không cung cấp gai thật, kẻ thù tấn công bạn sẽ tự bị thương bởi một phần nhỏ của sát thương nó gây ra. Nâng cấp nhẫn này sẽ không mang lại thêm bất kỳ ưu đãi nào.',
        'Dù chiếc nhẫn này không cung cấp gai thật, kẻ địch tấn công bạn sẽ tự bị thương bởi một phần nhỏ của sát thương nó gây ra. Nâng cấp nhẫn này sẽ không mang lại thêm bất kỳ ưu đãi nào.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
