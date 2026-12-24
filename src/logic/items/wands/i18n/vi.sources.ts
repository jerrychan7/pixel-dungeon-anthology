// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Wand.wood': {
    from: ['remixed', 'Wand_Wood'],
    edits: [
      [
        'Cây gậy %s mỏng này ấm khi chạm. Ai biết nó sẽ làm gì khi được dùng?',
        'Cây đũa phép gỗ {wood} mảnh này sờ vào thấy ấm. Ai biết dùng nó sẽ xảy ra chuyện gì?',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wand.damage': ['remixed', 'Wand_Damage'],
  'Wand.weapon': {
    from: ['remixed', 'Wand_Weapon'],
    edits: [
      [
        'Bạn có thể sử dụng cây gậy phép này như một vũ khí cận chiến.',
        'Bạn có thể dùng đũa phép này làm vũ khí cận chiến.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wand.fizzles': { own: '自译，未经母语者审校' },
  'Wand.selfTarget': ['shattered', 'items.wands.wand.self_target'],
  'Wand.identify': { own: '自译，未经母语者审校' },
  'Wand.merged': { own: '自译，未经母语者审校' },
  'Wand.selectToMerge': { own: '自译，未经母语者审校' },
  'Wand.prompt': ['remixed', 'Wand_Prompt'],
  'Wand.broken': { own: '自译，未经母语者审校' },
  'Wand.unknownName': {
    from: ['remixed', 'Wand_Name'],
    edits: [['%s phép thuật', 'đũa phép gỗ {wood}']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wand.woods.holly': { own: '自译，未经母语者审校' },
  'Wand.woods.yew': {
    from: ['remixed', 'Wand_Wood_Types_1'],
    edits: [['tần bì', 'thủy tùng']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wand.woods.ebony': {
    from: ['remixed', 'Wand_Wood_Types_2'],
    edits: [['gỗ mun', 'mun']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wand.woods.cherry': ['remixed', 'Wand_Wood_Types_3'],
  'Wand.woods.teak': {
    from: ['remixed', 'Wand_Wood_Types_4'],
    edits: [['gỗ tếch', 'tếch']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wand.woods.rowan': {
    from: ['remixed', 'Wand_Wood_Types_5'],
    edits: [['thanh tùng', 'thanh lương']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wand.woods.willow': ['remixed', 'Wand_Wood_Types_6'],
  'Wand.woods.mahogany': ['remixed', 'Wand_Wood_Types_7'],
  'Wand.woods.bamboo': { own: '自译，未经母语者审校' },
  'Wand.woods.purpleheart': {
    from: ['remixed', 'Wand_Wood_Types_9'],
    edits: [['gỗ tím', 'tím']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wand.woods.oak': ['remixed', 'Wand_Wood_Types_10'],
  'Wand.woods.birch': ['remixed', 'Wand_Wood_Types_11'],
  'WandOfAmok.name': {
    from: ['remixed', 'WandOfAmok_Name'],
    edits: [['Trượng Amok', 'Đũa phép Cuồng loạn']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfAmok.nothing': { own: '自译，未经母语者审校' },
  'WandOfAmok.info': { own: '自译，未经母语者审校' },
  'WandOfAvalanche.name': ['remixed', 'WandOfAvalanche_Name'],
  'WandOfAvalanche.killed': { own: '自译，未经母语者审校' },
  'WandOfAvalanche.info': {
    from: ['remixed', 'WandOfAvalanche_Info'],
    edits: [
      [
        'Khi một xung điện của que này trúng vào tường (hoặc bất kỳ chướng ngại vật rắn nào khác), nó gây ra một trận băng tuyết đá, gây sát thương và choáng tất cả sinh vật trong khu vực bị ảnh hưởng.',
        'Khi phép từ đũa này đập vào tường (hoặc bất kỳ vật cản rắn nào khác), nó gây ra một trận đá lở, gây sát thương và làm choáng mọi sinh vật trong khu vực bị ảnh hưởng.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfBlink.name': {
    from: ['remixed', 'WandOfBlink_Name'],
    edits: [['Gậy phép thuật nháy mắt', 'Đũa phép Chớp nhoáng']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfBlink.info': {
    from: ['remixed', 'WandOfBlink_Info'],
    edits: [
      [
        'Cây gậy này cho phép bạn dịch chuyển theo hướng đã chọn. Sinh vật và các vật cản vô tri sẽ chặn đường dịch chuyển.',
        'Đũa phép này cho phép bạn dịch chuyển theo hướng đã chọn. Sinh vật và vật cản vô tri sẽ chặn đường dịch chuyển.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfDisintegration.name': {
    from: ['shattered', 'items.wands.wandofdisintegration.name'],
    edits: [['đũa phép phân rã', 'Đũa phép Phân rã']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfDisintegration.info': {
    from: ['remixed', 'WandOfDisintegration_Info'],
    edits: [
      [
        'Cây gậy này phát ra một tia năng lượng hủy diệt, xuyên thủng tất cả sinh vật trên đường đi. Càng nhiều mục tiêu bị trúng, càng nhiều sát thương nó gây ra cho mỗi mục tiêu.',
        'Đũa phép này phát ra một tia năng lượng hủy diệt, xuyên qua mọi sinh vật trên đường đi. Trúng càng nhiều mục tiêu, sát thương gây ra cho mỗi mục tiêu càng cao.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfFirebolt.name': {
    from: ['remixed', 'WandOfFirebolt_Name'],
    edits: [['Gậy Bắn Lửa', 'Đũa phép Tia lửa']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfFirebolt.killed': { own: '自译，未经母语者审校' },
  'WandOfFirebolt.info': ['remixed', 'WandOfFirebolt_Info'],
  'WandOfFlock.baa1': ['shattered', 'actors.mobs.npcs.sheep.baa!'],
  'WandOfFlock.baa2': ['shattered', 'actors.mobs.npcs.sheep.baa?'],
  'WandOfFlock.baa3': ['shattered', 'actors.mobs.npcs.sheep.baa.'],
  'WandOfFlock.baa4': {
    from: ['shattered', 'actors.mobs.npcs.sheep.baa...'],
    edits: [['Bee..', 'Bee...']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfFlock.name': ['remixed', 'WandOfFlock_Name'],
  'WandOfFlock.info': { own: '自译，未经母语者审校' },
  'WandOfFlock.sheep': ['shattered', 'actors.mobs.npcs.sheep.name'],
  'WandOfFlock.sheepInfo': { own: '自译，未经母语者审校' },
  'WandOfLightning.name': {
    from: ['shattered', 'items.wands.wandoflightning.name'],
    edits: [['đũa phép tia sét', 'Đũa phép Tia sét']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfLightning.killed': {
    from: ['shattered', 'items.wands.wandoflightning.ondeath'],
    edits: [
      [
        'Bạn đã giết chính bạn bằng cây Đũa phép tia sét của bạn...',
        'Bạn đã tự giết mình bằng chính Đũa phép Tia sét của mình...',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfLightning.info': { own: '自译，未经母语者审校' },
  'WandOfMagicMissile.selectWand': ['remixed', 'WandOfMagicMissile_SelectWand'],
  'WandOfMagicMissile.disenchanted': {
    from: ['remixed', 'WandOfMagicMissile_Desinchanted'],
    edits: [
      [
        'bạn đã phá vỡ phép thuật của Gậy Phép Thuật Ten Lửa và dùng bản chất của nó để nâng cấp %s của bạn',
        'bạn đã giải trừ phép của Đũa phép Đạn Ma thuật và dùng tinh chất của nó để nâng cấp {item}',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfMagicMissile.name': {
    from: ['shattered', 'items.wands.wandofmagicmissile.name'],
    edits: [['đũa phép đạn phép thuật', 'Đũa phép Đạn Ma thuật']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfMagicMissile.killed': { own: '自译，未经母语者审校' },
  'WandOfMagicMissile.info': { own: '自译，未经母语者审校' },
  'WandOfPoison.name': {
    from: ['remixed', 'WandOfPoison_Name'],
    edits: [['Gậy phép độc', 'Đũa phép Độc']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfPoison.nothing': ['remixed', 'WandOfPoison_Info1'],
  'WandOfPoison.info': { own: '自译，未经母语者审校' },
  'WandOfReach.transported': {
    from: ['remixed', 'WandOfTelekinesis_YouNowHave'],
    edits: [
      [
        'Bạn đã dùng phép thuật chuyển dịch %s vào balô của mình',
        'bạn đã dùng phép đưa {item} vào ba lô',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfReach.name': { own: '自译，未经母语者审校' },
  'WandOfReach.info': { own: '自译，未经母语者审校' },
  'WandOfRegrowth.name': {
    from: ['shattered', 'items.wands.wandofregrowth.name'],
    edits: [['đũa phép tái sinh trưởng', 'Đũa phép Tái sinh']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfRegrowth.nothing': ['remixed', 'WandOfRegrowth_Info1'],
  'WandOfRegrowth.info': {
    from: ['remixed', 'WandOfRegrowth_Info'],
    edits: [
      [
        'Khi sự sống kết thúc, sự sống mới luôn bắt đầu phát triển... Chu kỳ vĩnh cửu luôn tồn tại!',
        '"Khi sự sống kết thúc, sự sống mới luôn bắt đầu nảy nở... Vòng tuần hoàn vĩnh cửu còn mãi!"',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfSlowness.name': {
    from: ['remixed', 'WandOfSlowness_Name'],
    edits: [['Gậy Làm Chậm', 'Đũa phép Làm chậm']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfSlowness.nothing': {
    from: ['remixed', 'WandOfSlowness_Info1'],
    edits: [['Không có gì xảy ra.', 'không có gì xảy ra']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfSlowness.info': {
    from: ['remixed', 'WandOfSlowness_Info'],
    edits: [
      [
        'Cây gậy này khiến sinh vật bị trúng di chuyển và tấn công chậm hơn một nửa cho đến khi hiệu ứng kết thúc.',
        'Đũa phép này khiến sinh vật di chuyển và tấn công chỉ bằng nửa tốc độ bình thường cho đến khi hiệu ứng kết thúc.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfTeleportation.name': ['remixed', 'WandOfTeleportation_Name'],
  'WandOfTeleportation.teleported': {
    from: ['remixed', 'WandOfTeleportation_Info1'],
    edits: [
      ['%1$s đã truyền tống %2$s đến nơi nào đó', '{name} đã dịch chuyển {target} đến nơi nào đó'],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfTeleportation.nothing': ['remixed', 'WandOfTeleportation_Info2'],
  'WandOfTeleportation.info': {
    from: ['remixed', 'WandOfTeleportation_Info'],
    edits: [
      [
        'Một bắn từ cây gậy phép này sẽ dịch chuyển một sinh vật ngẫu ý đến một nơi ngẫu nhiên trên tầng hiện tại.',
        'Phép từ đũa này sẽ dịch chuyển một sinh vật, dù nó không muốn, đến một nơi ngẫu nhiên trên tầng hiện tại.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
