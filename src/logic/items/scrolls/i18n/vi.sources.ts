// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Scroll.blinded': ['shattered', 'items.scrolls.scroll.blinded'],
  'Scroll.unknownName': ['remixed', 'Scroll_Name'],
  'Scroll.unknownInfo': {
    from: ['remixed', 'Scroll_Info'],
    edits: [
      [
        'Cuộn giấy này bị phủ kín bởi những chữ viết không thể giải mã, và mang tiêu đề của chữ runa %s. Ai biết được nó sẽ làm gì khi được đọc to?',
        'Tờ giấy da này phủ đầy chữ không thể giải mã, và mang tiêu đề là chữ rune {rune}. Ai biết đọc to lên sẽ xảy ra chuyện gì?',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'InventoryScroll.warning': {
    from: ['remixed', 'InventoryScroll_Warning'],
    edits: [
      [
        'Bạn có thực sự muốn hủy việc sử dụng cuộn giấy này không? Nó sẽ bị tiêu hao dù sao.',
        'Bạn có chắc muốn hủy việc dùng cuộn giấy này không? Nó vẫn sẽ bị tiêu hao.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'InventoryScroll.yes': ['shattered', 'items.scrolls.inventoryscroll.yes'],
  'InventoryScroll.no': ['shattered', 'items.scrolls.inventoryscroll.no'],
  'InventoryScroll.title': ['shattered', 'items.quest.escapecrystal.prompt'],
  'ScrollOfChallenge.name': {
    from: ['remixed', 'ScrollOfChallenge_Name'],
    edits: [['Cuộn giấy Khiêu chiến', 'cuộn giấy Khiêu chiến']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfChallenge.roar': ['remixed', 'ScrollOfChallenge_Info1'],
  'ScrollOfChallenge.info': {
    from: ['remixed', 'ScrollOfChallenge_Info'],
    edits: [
      [
        'Khi đọc to, cuộn sách này sẽ giải phóng một tiếng gầm thách thức đánh thức tất cả quái vật và cảnh báo chúng về vị trí của người đọc.',
        'Khi đọc to, cuộn giấy này sẽ giải phóng một tiếng gầm thách thức đánh thức tất cả quái vật và cảnh báo chúng về vị trí của người đọc.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfEnchantment.glows': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.name': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.title': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.info': { own: '自译，未经母语者审校' },
  'ScrollOfIdentify.name': {
    from: ['shattered', 'items.scrolls.scrollofidentify.name'],
    edits: [['cuộn giấy thẩm định', 'cuộn giấy Nhận diện']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfIdentify.title': ['remixed', 'ScrollOfIdentify_InvTitle'],
  'ScrollOfIdentify.itIs': ['remixed', 'ScrollOfIdentify_Info1'],
  'ScrollOfIdentify.info': ['remixed', 'ScrollOfIdentify_Info'],
  'ScrollOfLullaby.name': {
    from: ['shattered', 'items.scrolls.scrolloflullaby.name'],
    edits: [['cuộn giấy khúc hát ru', 'cuộn giấy Hát ru']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfLullaby.melody': ['remixed', 'ScrollOfLullaby_Info1'],
  'ScrollOfLullaby.one': ['remixed', 'ScrollOfLullaby_Info2'],
  'ScrollOfLullaby.many': ['remixed', 'ScrollOfLullaby_Info3'],
  'ScrollOfLullaby.info': ['remixed', 'ScrollOfLullaby_Info'],
  'ScrollOfMagicMapping.layout': ['shattered', 'items.scrolls.scrollofmagicmapping.layout'],
  'ScrollOfMagicMapping.name': {
    from: ['shattered', 'items.scrolls.scrollofmagicmapping.name'],
    edits: [['cuộn giấy lập bản đồ phép thuật', 'cuộn giấy Bản đồ Ma thuật']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfMagicMapping.info': {
    from: ['shattered', 'items.scrolls.scrollofmagicmapping.desc'],
    edits: [
      [
        'Khi cuộn giấy này được đọc, một hình ảnh rõ nét sẽ được khắc vào kí ức của bạn, báo cho bạn bố cục chính xác của tầng và hé lộ tất cả bị mật được ẩn. Vị trí của các vật phẩm và sinh vật sẽ vẫn không được biết.',
        'Khi đọc cuộn giấy này, một hình ảnh rõ như pha lê sẽ khắc vào trí nhớ, cho bạn biết chính xác bố cục của tầng và hé lộ mọi bí mật ẩn giấu. Vị trí của vật phẩm và sinh vật vẫn không biết được.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfMirrorImage.name': {
    from: ['shattered', 'items.scrolls.scrollofmirrorimage.name'],
    edits: [['cuộn giấy ảo ảnh', 'cuộn giấy Ảnh phản chiếu']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfMirrorImage.info': {
    from: ['remixed', 'ScrollOfMirrorImage_Info'],
    edits: [
      [
        'Lời chú trên cuộn này sẽ tạo ra những bản sao ảo của người đọc, chúng sẽ đuổi theo kẻ thù.',
        'Lời chú trên cuộn này sẽ tạo ra những bản sao ảo của người đọc, chúng sẽ đuổi theo kẻ địch.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfPsionicBlast.name': { own: '自译，未经母语者审校' },
  'ScrollOfPsionicBlast.info': {
    from: ['remixed', 'ScrollOfPsionicBlast_Info'],
    edits: [
      [
        'Cuộn giấy này chứa năng lượng hủy diệt, có thể được kênh tâm linh để gây sát thương cực lớn cho tất cả sinh vật trong tầm nhìn. Một tia chớp ánh sáng đi kèm sẽ tạm thời làm mù tất cả mọi người trong vùng ảnh hưởng, bao gồm cả người đọc cuộn giấy.',
        'Cuộn giấy này chứa năng lượng hủy diệt, có thể dẫn truyền bằng tâm linh để gây sát thương cực lớn lên mọi sinh vật trong tầm nhìn. Một tia sáng đi kèm sẽ tạm thời làm mù tất cả trong vùng ảnh hưởng, kể cả người đọc.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfRecharging.name': {
    from: ['shattered', 'items.scrolls.scrollofrecharging.name'],
    edits: [['cuộn giấy hồi năng', 'cuộn giấy Nạp năng lượng']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfRecharging.nothing': {
    from: ['remixed', 'ScrollOfRecharging_Info2'],
    edits: [
      [
        'Một luồng năng lượng tràn qua balo của bạn, nhưng không có gì xảy ra',
        'một luồng năng lượng chạy qua túi của bạn, nhưng không có gì xảy ra',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfRecharging.info': {
    from: ['remixed', 'ScrollOfRecharging_Info'],
    edits: [
      [
        'Năng lượng ma thuật nguyên thủy được nhốt trong cuộn giấy này sẽ, khi được giải phóng, sạc lại toàn bộ năng lượng cho tất cả gậy phép của người đọc.',
        'Sức mạnh ma thuật thô bị giam trong tờ giấy da này khi được giải phóng sẽ nạp đầy mọi đũa phép của người đọc.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfRecharging.charged.one': { own: '自译，未经母语者审校' },
  'ScrollOfRecharging.charged.other': { own: '自译，未经母语者审校' },
  'ScrollOfRemoveCurse.cleansed': {
    from: ['remixed', 'ScrollOfRemoveCurse_Proced'],
    edits: [
      [
        'Cái ba lô của bạn phát sáng bằng ánh sáng thanh tẩy, và một năng lượng dữ tợn tan biến.',
        'Túi của bạn lóe lên ánh sáng thanh tẩy, và một luồng năng lượng hiểm ác tan đi.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfRemoveCurse.notCleansed': {
    from: ['remixed', 'ScrollOfRemoveCurse_NoProced'],
    edits: [
      [
        'Balo của bạn phát sáng với ánh sáng thanh tẩy, nhưng không có gì xảy ra.',
        'Túi của bạn lóe lên ánh sáng thanh tẩy, nhưng không có gì xảy ra.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfRemoveCurse.name': {
    from: ['shattered', 'items.scrolls.scrollofremovecurse.name'],
    edits: [['cuộn giấy xóa lời nguyền', 'cuộn giấy Giải nguyền']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfRemoveCurse.info': ['remixed', 'ScrollOfRemoveCurse_Info'],
  'ScrollOfTeleportation.teleported': ['shattered', 'items.scrolls.scrollofteleportation.tele'],
  'ScrollOfTeleportation.noTeleport': ['remixed', 'ScrollOfTeleportation_NoTeleport'],
  'ScrollOfTeleportation.name': {
    from: ['shattered', 'items.scrolls.scrollofteleportation.name'],
    edits: [['cuộn giấy dịch chuyển', 'cuộn giấy Dịch chuyển']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfTeleportation.info': { own: '自译，未经母语者审校' },
  'ScrollOfTerror.name': {
    from: ['shattered', 'items.scrolls.scrollofterror.name'],
    edits: [['cuộn giấy khiếp sợ', 'cuộn giấy Khiếp sợ']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfTerror.flash': ['shattered', 'items.scrolls.scrollofterror.none'],
  'ScrollOfTerror.one': ['shattered', 'items.scrolls.scrollofterror.one'],
  'ScrollOfTerror.many': ['shattered', 'items.scrolls.scrollofterror.many'],
  'ScrollOfTerror.info': {
    from: ['remixed', 'ScrollOfTerror_Info'],
    edits: [
      [
        'Một nhát chớp ánh sáng đỏ sẽ bao phủ tất cả sinh vật trong tầm nhìn của bạn với nỗi sợ hãi, khiến chúng quay lưng chạy trốn. Tấn công một kẻ thù đang bỏ chạy sẽ xóa bỏ hiệu ứng này.',
        'Một nhát chớp ánh sáng đỏ sẽ bao phủ tất cả sinh vật trong tầm nhìn của bạn với nỗi sợ hãi, khiến chúng quay lưng chạy trốn. Tấn công một kẻ địch đang bỏ chạy sẽ xóa bỏ hiệu ứng này.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfUpgrade.looksBetter': {
    from: ['remixed', 'Blacksmith_LooksBetter'],
    edits: [['%s của bạn trông tốt hơn bây giờ', '{item} của bạn giờ trông khá hơn hẳn']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfUpgrade.name': {
    from: ['shattered', 'items.scrolls.scrollofupgrade.name'],
    edits: [['cuộn giấy nâng cấp', 'cuộn giấy Nâng cấp']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfUpgrade.title': ['remixed', 'ScrollOfUpgrade_InvTitle'],
  'ScrollOfUpgrade.info': {
    from: ['remixed', 'ScrollOfUpgrade_Info'],
    edits: [
      [
        'Cuộn giấy này sẽ nâng cấp một vật phẩm duy nhất, cải thiện chất lượng của nó. Một cây đũa phép sẽ tăng sức mạnh và số lượng điện tích; một vũ khí sẽ gây thêm sát thương hoặc tìm điểm yếu thường xuyên hơn; một bộ giáp sẽ đỡ thêm nhiều đòn; hiệu quả của chiếc nhẫn lên người đeo sẽ được tăng cường. Vũ khí và giáp cũng sẽ yêu cầu ít sức mạnh hơn để sử dụng, và mọi lời nguyền trên vật phẩm sẽ được hóa giải.',
        'Cuộn giấy này nâng cấp một vật phẩm, làm nó tốt hơn. Đũa phép sẽ mạnh hơn và có thêm lượt dùng; vũ khí sẽ gây nhiều sát thương hơn hoặc đánh trúng thường xuyên hơn; áo giáp sẽ đỡ được thêm đòn; tác dụng của nhẫn lên người đeo sẽ mạnh lên. Vũ khí và giáp cũng cần ít sức mạnh hơn, và mọi lời nguyền trên vật phẩm sẽ được gỡ bỏ.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfWipeOut.blinded': ['shattered', 'items.scrolls.scroll.blinded'],
  'ScrollOfWipeOut.name': { own: '自译，未经母语者审校' },
  'ScrollOfWipeOut.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
