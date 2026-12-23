// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Bee.name': ['shattered', 'actors.mobs.bee.name'],
  'Bee.desc': { own: '自译，未经母语者审校' },
  'Blacksmith.name': ['shattered', 'actors.mobs.npcs.blacksmith.name'],
  'Blacksmith.gold1': {
    from: ['remixed', 'Blacksmith_Gold1'],
    edits: [
      [
        'Này người! Muốn làm việc hữu ích chứ? Lên cái cuốc này và đào cho ta ít _khoáng vàng đen_, _15 miếng_ là đủ rồi. Cái gì? Như thế nào mà ta trả tiền? Ngươi tham lam... Ừ, ừ, ta không có tiền trả, nhưng ta có thể làm đồ sắt cho ngươi. Coi ngươi may mắn, ta là thợ rèn duy nhất ở đây.',
        'Này, người kia! Muốn làm việc có ích hả? Cầm lấy cái cuốc này và đào cho ta ít _quặng vàng tối_, _15 mảnh_ là đủ. Ý ngươi là sao, ta trả công bằng gì á? Đồ tham lam...\nThôi được, được rồi, ta không có tiền trả, nhưng ta có thể rèn giúp ngươi. Coi như ngươi may, quanh đây chỉ có ta là thợ rèn.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Blacksmith.blood1': {
    from: ['remixed', 'Blacksmith_Blood1'],
    edits: [
      [
        'Này, con người! Muốn giúp đỡ à? Cầm lấy cái cuốc này và _giết một con dơi_ bằng nó, ta cần máu nó trên đầu. Ý ngươi là sao, ta sẽ trả thế nào? Đồ tham lam... Được rồi, được rồi, ta không có tiền, nhưng ta có thể rèn cho ngươi. Hãy coi mình may mắn, ta là thợ rèn duy nhất quanh đây.',
        'Này, người kia! Muốn làm việc có ích hả? Cầm lấy cái cuốc này và dùng nó _giết một con dơi_, ta cần máu dơi dính trên đầu cuốc. Ý ngươi là sao, ta trả công bằng gì á? Đồ tham lam...\nThôi được, được rồi, ta không có tiền trả, nhưng ta có thể rèn giúp ngươi. Coi như ngươi may, quanh đây chỉ có ta là thợ rèn.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Blacksmith.noPickaxe': ['shattered', 'actors.mobs.npcs.blacksmith.lost_pick'],
  'Blacksmith.gold2': {
    from: ['remixed', 'Blacksmith_Txt3'],
    edits: [
      [
        'Kháng kim. 15 mảnh. Thật sự, có khó lắm sao?',
        'Quặng vàng tối. 15 mảnh. Thật đấy, khó đến thế à?',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Blacksmith.blood2': {
    from: ['remixed', 'Blacksmith_Txt4'],
    edits: [
      [
        'Tôi đã nói tôi cần máu dơi trên cái rào. Nhanh lên nào!',
        'Ta đã bảo là ta cần máu dơi trên cái cuốc. Nhanh lên!',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Blacksmith.completed': { own: '自译，未经母语者审校' },
  'Blacksmith.getLost': ['shattered', 'actors.mobs.npcs.blacksmith.get_lost'],
  'Blacksmith.looksBetter': {
    from: ['remixed', 'Blacksmith_LooksBetter'],
    edits: [['%s của bạn trông tốt hơn bây giờ', '{item} của bạn giờ trông khá hơn hẳn']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Blacksmith.differentItems': {
    from: ['remixed', 'Blacksmith_Verify1'],
    edits: [
      [
        'Hãy chọn 2 vật phẩm khác nhau, không được chọn cùng một vật phẩm hai lần!',
        'Chọn 2 vật phẩm khác nhau, đừng chọn một món hai lần!',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Blacksmith.sameType': ['remixed', 'Blacksmith_Verify2'],
  'Blacksmith.identify': {
    from: ['remixed', 'Blacksmith_Verify3'],
    edits: [
      [
        'Tôi cần biết tôi đang làm việc với thứ gì, hãy nhận diện chúng trước!',
        'Ta phải biết mình đang làm với thứ gì, nhận diện chúng trước đã!',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Blacksmith.cursed': {
    from: ['remixed', 'Blacksmith_Verify4'],
    edits: [['Tôi không làm việc với vật phẩm bị nguyền rủa!', 'Ta không làm với đồ bị nguyền!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Blacksmith.junk': ['remixed', 'Blacksmith_Verify5'],
  'Blacksmith.cannotReforge': {
    from: ['remixed', 'Blacksmith_Verify6'],
    edits: [['Tôi không thể rèn lại các vật phẩm này!', 'Ta không thể rèn lại các vật phẩm này!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Blacksmith.desc': { own: '自译，未经母语者审校' },
  'Ghost.name': ['shattered', 'actors.mobs.npcs.ghost.name'],
  'Ghost.defenseVerb': ['remixed', 'Ghost_Defense'],
  'Ghost.desc': ['shattered', 'actors.mobs.npcs.ghost.desc'],
  'Ghost.rose1': {
    from: ['remixed', 'Ghost_Rose1'],
    edits: [
      [
        'Chào bạn phiêu lưu gia... Một thời tôi giống như bạn - mạnh mẽ và tự tin... Và bây giờ tôi đã chết... Nhưng tôi không thể rời khỏi nơi này... Cho đến khi tôi tìm được _bông hồng khô_ của tôi... Nó rất quan trọng với tôi... Một vài quái vật đã cướp nó từ thi thể của tôi...',
        'Chào bạn, nhà thám hiểm... Trước đây tôi cũng như bạn - mạnh mẽ và tự tin... Còn giờ tôi đã chết... Nhưng tôi không thể rời khỏi nơi này... Chừng nào chưa có lại _đóa hồng khô_ của mình... Nó rất quan trọng với tôi... Một con quái vật nào đó đã lấy nó khỏi thi thể tôi...',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ghost.rose2': { own: '自译，未经母语者审校' },
  'Ghost.rose3': ['remixed', 'WndSadGhost_Rose'],
  'Ghost.rat1': {
    from: ['remixed', 'Ghost_Rat1'],
    edits: [
      [
        'Chào ngươi, người phiêu lưu... Trước đây ta giống như ngươi - mạnh mẽ và tự tin... Và bây giờ ta đã chết... Nhưng ta không thể rời khỏi nơi này... Chưa cho đến khi ta được trả thù... Hãy giết con _chuột hôi thối_, đã cướp đi cuộc đời ta...',
        'Chào bạn, nhà thám hiểm... Trước đây tôi cũng như bạn - mạnh mẽ và tự tin... Còn giờ tôi đã chết... Nhưng tôi không thể rời khỏi nơi này... Chừng nào chưa trả được thù... Hãy giết con _chuột thối_ đã cướp đi mạng sống của tôi...',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ghost.rat2': { own: '自译，未经母语者审校' },
  'Ghost.rat3': {
    from: ['remixed', 'WndSadGhost_Rat'],
    edits: [
      [
        'Vâng! Con quái vật xấu xí đã bị tiêu diệt và cuối cùng tôi có thể yên nghỉ... Xin hãy nhận lấy một trong những vật phẩm này, biết đâu chúng sẽ hữu ích cho bạn trên hành trình...',
        'Đúng rồi! Con quái vật xấu xí đã bị tiêu diệt và cuối cùng tôi có thể yên nghỉ... Xin hãy nhận lấy một trong những vật phẩm này, biết đâu chúng sẽ hữu ích cho bạn trên hành trình...',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ghost.curse1': { own: '自译，未经母语者审校' },
  'Ghost.curse2': { own: '自译，未经母语者审校' },
  'Ghost.yes': { own: '自译，未经母语者审校' },
  'Ghost.no': { own: '自译，未经母语者审校' },
  'Ghost.weapon': {
    from: ['remixed', 'WndSadGhost_Wepon'],
    edits: [['Vũ khí ma', 'Vũ khí của hồn ma']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ghost.armor': {
    from: ['remixed', 'WndSadGhost_Armor'],
    edits: [['Giáp của ma', 'Giáp của hồn ma']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ghost.farewell': ['shattered', 'windows.wndsadghost.farewell'],
  'Imp.name': {
    from: ['shattered', 'actors.mobs.npcs.imp.name'],
    edits: [['imp tham vọng', 'tiểu quỷ tham vọng']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Imp.defenseVerb': ['remixed', 'Imp_Defense'],
  'Imp.desc': {
    from: ['remixed', 'Imp_Desc'],
    edits: [
      [
        'Imp là những con quỷ cấp thấp. Chúng không nổi bật về sức mạnh hay tài năng phép thuật, nhưng lại khá thông minh và dễ gần. Nhiều imp thích sống giữa những người không phải quỷ.',
        'Tiểu quỷ là loài quỷ cấp thấp. Chúng không nổi bật về sức mạnh hay tài phép thuật, nhưng khá thông minh và hòa đồng. Nhiều tiểu quỷ thích sống giữa những người không phải quỷ.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Imp.golems1': { own: '自译，未经母语者审校' },
  'Imp.monks1': {
    from: ['remixed', 'Imp_Monks1'],
    edits: [
      [
        'Bạn có phải là phiêu lưu gia? Tôi yêu thích những phiêu lưu gia! Bạn luôn có thể dựa vào họ khi cần giết cái gì đó. Đúng không? Dĩ nhiên là phải trả tiền ;) Trong trường hợp của tôi là _mönk_ cần bị tiêu diệt. Các bạn thấy, tôi định mở một chút kinh doanh ở đây, nhưng những kẻ điên khùng này không mua gì cả và sẽ làm hoảng sợ khách khác. Vậy hãy giúp tôi tiêu diệt... nói là _8 người_ và phần thưởng sẽ thuộc về bạn.',
        'Bạn là nhà thám hiểm à? Tôi mê các nhà thám hiểm! Lúc nào cần giết thứ gì đó là cứ trông cậy vào họ được. Đúng không nào? Tất nhiên là có thưởng ;)\nTrường hợp của tôi thì những kẻ cần giết là _thầy tu_. Chả là tôi sắp mở một việc làm ăn nho nhỏ ở đây, nhưng lũ điên này chẳng mua gì mà còn dọa khách khác chạy mất. Vậy nên làm ơn giết... cứ cho là _8 tên_ đi, và phần thưởng sẽ là của bạn.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Imp.golems2': {
    from: ['remixed', 'Imp_Golems2'],
    edits: [['Chuyến săn bắn golem của bạn thế nào rồi?', 'Chuyến săn golem của bạn thế nào rồi?']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Imp.monks2': {
    from: ['remixed', 'Imp_Monks2'],
    edits: [
      [
        'Ôi, bạn vẫn còn sống! Tôi biết rằng kung-fu của bạn mạnh hơn ;) Chỉ đừng quên nhặt những tín chỉ của các nhà sư này.',
        'Ồ, bạn vẫn còn sống! Tôi biết kung-fu của bạn cao hơn mà ;) Đừng quên nhặt thẻ của mấy thầy tu đó nhé.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Imp.cya': ['shattered', 'actors.mobs.npcs.imp.cya'],
  'Imp.hey': ['shattered', 'actors.mobs.npcs.imp.hey'],
  'Imp.message': {
    from: ['shattered', 'windows.wndimpold.message'],
    edits: [
      [
        'Ôi tuyệt! Ngươi là người hùng của ta! Về phần thưởng của ngươi, giờ ta không mang theo tiền, nhưng ta có thứ tốt hơn cho ngươi. Đây là chiếc nhẫn gia truyền của gia đình ta: ông ta đã lấy nó ra từ ngón tay của một thánh hiệp sĩ đã chết.',
        'Ồ tuyệt! Bạn là người hùng của tôi!\nVề phần thưởng, giờ tôi không mang theo tiền, nhưng tôi có thứ còn tốt hơn cho bạn. Đây là chiếc nhẫn gia truyền của nhà tôi: ông tôi đã lấy nó từ ngón tay của một hiệp sĩ thánh đã chết.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Imp.reward': ['shattered', 'windows.wndimpold.reward'],
  'ImpShopkeeper.greetings': ['remixed', 'ImpShopkeeper_Greetings'],
  'ImpShopkeeper.name': {
    from: ['shattered', 'actors.mobs.npcs.impshopkeeper.name'],
    edits: [['imp tham vọng', 'tiểu quỷ tham vọng']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ImpShopkeeper.desc': {
    from: ['remixed', 'ImpShopkeeper_Desc'],
    edits: [
      [
        'Quỷ nhỏ là những loài quỷ thấp kém. Chúng không nổi bật về sức mạnh hay tài năng phép thuật. Nhưng chúng khá thông minh và hòa đồng, và nhiều quỷ nhỏ thích sống và kinh doanh cùng những người không phải quỷ.',
        'Tiểu quỷ là loài quỷ cấp thấp. Chúng không nổi bật về sức mạnh hay tài phép thuật. Nhưng chúng khá thông minh và hòa đồng, và nhiều tiểu quỷ thích sống và buôn bán giữa những người không phải quỷ.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'MirrorImage.name': ['shattered', 'actors.mobs.npcs.mirrorimage.name'],
  'MirrorImage.desc': ['remixed', 'MirrorImage_Desc'],
  'RatKing.name': ['shattered', 'actors.mobs.npcs.ratking.name'],
  'RatKing.notSleeping': ['shattered', 'actors.mobs.npcs.ratking.not_sleeping'],
  'RatKing.nonsense': ['shattered', 'actors.mobs.npcs.ratking.what_is_it'],
  'RatKing.desc': {
    from: ['remixed', 'RatKing_Desc'],
    edits: [
      [
        'Con chuột này hơi lớn hơn chuột túi thông thường và nó đang đội một chiếc vương miện nhỏ trên đầu.',
        'Con chuột này hơi lớn hơn chuột có túi thông thường và nó đang đội một chiếc vương miện nhỏ trên đầu.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Shopkeeper.name': ['shattered', 'actors.mobs.npcs.shopkeeper.name'],
  'Shopkeeper.desc': ['shattered', 'actors.mobs.npcs.shopkeeper.desc'],
  'Wandmaker.name': ['shattered', 'actors.mobs.npcs.wandmaker.name'],
  'Wandmaker.defenseVerb': ['remixed', 'WandMaker_Defense'],
  'Wandmaker.desc': {
    from: ['remixed', 'WandMaker_Desc'],
    edits: [
      [
        'Người đàn ông già nua nhưng vẫn khỏe mạnh này mang vẻ bối rối nhẹ. Anh ta được bảo vệ bởi một khiên phép thuật.',
        'Ông lão già mà vẫn tráng kiện này có vẻ hơi bối rối. Ông được một lá chắn phép thuật bảo vệ.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wandmaker.message': ['remixed', 'WndWandmaker_Message'],
  'Wandmaker.battle': {
    from: ['remixed', 'WndWandmaker_Battle'],
    edits: [['Gậy chiến đấu', 'Đũa phép chiến đấu']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wandmaker.nonBattle': { own: '自译，未经母语者审校' },
  'Wandmaker.farewell': ['shattered', 'windows.wndwandmaker.farewell'],
  'Wandmaker.berry1': { own: '自译，未经母语者审校' },
  'Wandmaker.berry2': { own: '自译，未经母语者审校' },
  'Wandmaker.dust1': {
    from: ['remixed', 'WandMaker_Dust1'],
    edits: [
      [
        'Ôi, thật bất ngờ dễ chịu khi gặp được một người đàng hoàng ở nơi này! Tôi đến đây để tìm một nguyên liệu hiếm - _bụi xác chết_. Nó có thể thu thập từ những bộ xương, và trong dungeon có rất nhiều. Là một pháp sư, tôi hoàn toàn có thể tự vệ trước quái vật nơi đây, nhưng tôi lạc mất chỉ trong chốc lát — thật xấu hổ. Có lẽ bạn có thể giúp tôi? Tôi sẽ vui lòng trả công cho bạn bằng một trong những cây đũa phép tốt nhất của mình.',
        'Ôi, thật là bất ngờ thú vị khi gặp được một người tử tế ở nơi thế này! Tôi đến đây để tìm một nguyên liệu hiếm - _bụi xác chết_. Có thể gom nó từ hài cốt, mà trong hầm ngục thì hài cốt nhiều lắm. Là người dùng phép, tôi thừa sức tự vệ trước quái vật ở đây, nhưng loáng cái là tôi lạc đường, ngại quá. Có lẽ bạn giúp được tôi chăng? Tôi sẵn lòng trả công cho bạn bằng một trong những cây đũa phép tốt nhất của tôi.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wandmaker.dust2': { own: '自译，未经母语者审校' },
  'Wandmaker.fish1': { own: '自译，未经母语者审校' },
  'Wandmaker.fish2': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
