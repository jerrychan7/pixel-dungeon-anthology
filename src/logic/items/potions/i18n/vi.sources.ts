// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Potion.harmfulTitle': ['shattered', 'items.potions.potion.harmful'],
  'Potion.beneficialTitle': ['shattered', 'items.potions.potion.beneficial'],
  'Potion.yes': ['shattered', 'items.potions.potion.yes'],
  'Potion.no': ['shattered', 'items.potions.potion.no'],
  'Potion.sureDrink': {
    from: ['shattered', 'items.potions.potion.sure_drink'],
    edits: [
      [
        'Bạn có chắc bạn muốn uống nó không? Trong đa số trường hợp bạn nên ném các lọ thuốc như thế này vào kẻ thù.',
        'Bạn có chắc bạn muốn uống nó không? Trong đa số trường hợp bạn nên ném các lọ thuốc như thế này vào kẻ địch.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Potion.sureThrow': ['shattered', 'items.potions.potion.sure_throw'],
  'Potion.shatter': {
    from: ['remixed', 'Potion_Shatter'],
    edits: [
      [
        'Lọ thủy tinh vỡ nát và %s chất lỏng văng ra vô hại',
        'Lọ vỡ tan, chất lỏng màu {color} văng ra vô hại',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Potion.unknownName': {
    from: ['remixed', 'Potion_Name'],
    edits: [['%s thuốc', 'thuốc màu {color}']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Potion.unknownInfo': ['remixed', 'Potion_Info'],
  'Potion.colors.turquoise': ['remixed', 'Potion_Colors_0'],
  'Potion.colors.crimson': {
    from: ['remixed', 'Potion_Colors_1'],
    edits: [['đỏ tươi', 'đỏ thẫm']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Potion.colors.azure': {
    from: ['remixed', 'Potion_Colors_2'],
    edits: [['xanh ngọc bích', 'xanh da trời']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Potion.colors.jade': ['remixed', 'Potion_Colors_3'],
  'Potion.colors.golden': ['remixed', 'Potion_Colors_4'],
  'Potion.colors.magenta': ['remixed', 'Potion_Colors_5'],
  'Potion.colors.charcoal': ['remixed', 'Potion_Colors_6'],
  'Potion.colors.ivory': ['remixed', 'Potion_Colors_7'],
  'Potion.colors.amber': ['remixed', 'Potion_Colors_8'],
  'Potion.colors.bistre': ['remixed', 'Potion_Colors_9'],
  'Potion.colors.indigo': ['remixed', 'Potion_Colors_10'],
  'Potion.colors.silver': ['remixed', 'WndPremiumSettings_silver'],
  'PotionOfExperience.name': ['shattered', 'items.potions.potionofexperience.name'],
  'PotionOfExperience.desc': ['shattered', 'items.potions.potionofexperience.desc'],
  'PotionOfFrost.name': ['shattered', 'items.potions.potionoffrost.name'],
  'PotionOfFrost.desc': {
    from: ['remixed', 'PotionOfFrost_Info'],
    edits: [
      [
        'Khi tiếp xúc với không khí cởi trời, hóa chất này sẽ bay hơi thành một đám mây đóng băng, khiến bất kỳ sinh vật nào chạm vào nó bị đóng băng ngay tại chỗ, không thể hành động hay di chuyển.',
        'Khi tiếp xúc với không khí, hóa chất này sẽ bay hơi thành một đám mây băng giá, khiến mọi sinh vật chạm vào bị đóng băng tại chỗ, không thể hành động hay di chuyển.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'PotionOfHealing.name': ['shattered', 'items.potions.potionofhealing.name'],
  'PotionOfHealing.desc': { own: '自译，未经母语者审校' },
  'PotionOfHealing.apply': ['remixed', 'PotionOfHealing_Apply'],
  'PotionOfInvisibility.name': ['shattered', 'items.potions.potionofinvisibility.name'],
  'PotionOfInvisibility.desc': { own: '自译，未经母语者审校' },
  'PotionOfInvisibility.apply': ['shattered', 'items.potions.potionofinvisibility.invisible'],
  'PotionOfLevitation.name': ['shattered', 'items.potions.potionoflevitation.name'],
  'PotionOfLevitation.desc': ['remixed', 'PotionOfLevitation_Info'],
  'PotionOfLevitation.apply': ['shattered', 'items.potions.potionoflevitation.float'],
  'PotionOfLiquidFlame.name': ['shattered', 'items.potions.potionofliquidflame.name'],
  'PotionOfLiquidFlame.desc': ['shattered', 'items.potions.potionofliquidflame.desc'],
  'PotionOfMight.name': {
    from: ['remixed', 'PotionOfMight_Name'],
    edits: [['Bình Thuốc Mạnh Mẽ', 'thuốc cường lực']],
    reason: '对照英文改正，未经母语者审校',
  },
  'PotionOfMight.apply': ['remixed', 'PotionOfMight_Apply'],
  'PotionOfMight.desc': { own: '自译，未经母语者审校' },
  'PotionOfMight.status': {
    from: ['remixed', 'PotionOfMight_StaApply'],
    edits: [['+1 lực, +5 máu', '+1 sức mạnh, +5 máu']],
    reason: '对照英文改正，未经母语者审校',
  },
  'PotionOfMindVision.name': ['shattered', 'items.potions.potionofmindvision.name'],
  'PotionOfMindVision.desc': ['shattered', 'items.potions.potionofmindvision.desc'],
  'PotionOfMindVision.others': ['shattered', 'items.potions.potionofmindvision.see_mobs'],
  'PotionOfMindVision.alone': ['shattered', 'items.potions.potionofmindvision.see_none'],
  'PotionOfParalyticGas.name': ['shattered', 'items.potions.potionofparalyticgas.name'],
  'PotionOfParalyticGas.desc': {
    from: ['shattered', 'items.potions.potionofparalyticgas.desc'],
    edits: [
      [
        'Khi tiếp xúc với không khí bên ngoài, chất lỏng trong bình này sẽ hóa thành một đám khói màu vàng gây tê. Bất cứ ai hít phải đám khí sẽ bị tê liệt ngay lập tức, không thể di chuyển trong một khoảng thời gian sau khi đám mây tan đi. Vật này có thể được ném vào kẻ thù ở xa để bắt chúng ở trong hiệu ứng của khí.',
        'Khi tiếp xúc với không khí bên ngoài, chất lỏng trong bình này sẽ hóa thành một đám khói màu vàng gây tê. Bất cứ ai hít phải đám khí sẽ bị tê liệt ngay lập tức, không thể di chuyển trong một khoảng thời gian sau khi đám mây tan đi. Vật này có thể được ném vào kẻ địch ở xa để bắt chúng ở trong hiệu ứng của khí.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'PotionOfPurity.name': { own: '自译，未经母语者审校' },
  'PotionOfPurity.desc': ['remixed', 'PotionOfPurity_Info'],
  'PotionOfPurity.freshness': {
    from: ['shattered', 'items.potions.potionofpurity.freshness'],
    edits: [
      [
        'Bạn cảm nhận được sự trong lành kì lạ trong không khí.',
        'Bạn cảm nhận được sự trong lành kỳ lạ trong không khí.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'PotionOfPurity.noSmell': ['remixed', 'PotionOfPurity_NoSmell'],
  'PotionOfStrength.name': ['shattered', 'items.potions.potionofstrength.name'],
  'PotionOfStrength.desc': ['shattered', 'items.potions.potionofstrength.desc'],
  'PotionOfStrength.apply': ['remixed', 'PotionOfStrength_Apply'],
  'PotionOfStrength.status': ['remixed', 'PotionOfStrength_StaApply'],
  'PotionOfToxicGas.name': ['shattered', 'items.potions.potionoftoxicgas.name'],
  'PotionOfToxicGas.desc': ['shattered', 'items.potions.potionoftoxicgas.desc'],
} satisfies TranslationSources<typeof en>;
