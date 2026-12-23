// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Sign.deadEnd': ['remixed', 'Dungeon_DeadEnd'],
  'Sign.tip1': { own: '自译，未经母语者审校' },
  'Sign.tip2': ['remixed', 'Dungeon_Tips_1'],
  'Sign.tip3': { own: '自译，未经母语者审校' },
  'Sign.tip4': { own: '自译，未经母语者审校' },
  'Sign.tip5': ['remixed', 'Dungeon_Tips_4'],
  'Sign.tip6': { own: '自译，未经母语者审校' },
  'Sign.tip7': {
    from: ['remixed', 'Dungeon_Tips_6'],
    edits: [
      [
        'Xác định thuốc và cuộn giấy càng sớm càng tốt. Đừng để đến lúc bạn thực sự cần chúng mới làm.',
        'Hãy nhận diện thuốc và cuộn giấy càng sớm càng tốt. Đừng để đến lúc thật sự cần dùng mới làm.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Sign.tip8': ['remixed', 'Dungeon_Tips_7'],
  'Sign.tip9': { own: '自译，未经母语者审校' },
  'Sign.tip10': ['remixed', 'Dungeon_Tips_9'],
  'Sign.tip11': ['remixed', 'Dungeon_Tips_10'],
  'Sign.tip12': ['remixed', 'Dungeon_Tips_11'],
  'Sign.tip13': { own: '自译，未经母语者审校' },
  'Sign.tip14': { own: '自译，未经母语者审校' },
  'Sign.tip15': ['remixed', 'Dungeon_Tips_14'],
  'Sign.tip16': {
    from: ['remixed', 'Dungeon_Tips_15'],
    edits: [
      [
        'Pixel-Mart. Cuộc sống an toàn hơn trong ngục tối.',
        'Pixel-Mart. Cuộc sống an toàn hơn trong hầm ngục.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Sign.tip17': {
    from: ['remixed', 'Dungeon_Tips_16'],
    edits: [
      [
        'Khi bạn nâng cấp vũ khí được tặng phép, có khả năng phá hủy phép tặng đó.',
        'Khi nâng cấp vũ khí đã phù phép, phù phép đó có thể bị phá hủy.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Sign.tip18': { own: '自译，未经母语者审校' },
  'Sign.tip19': { own: '自译，未经母语者审校' },
  'Sign.tip20': ['remixed', 'Dungeon_Tips_19'],
  'Sign.tip21': ['remixed', 'Dungeon_Tips_20'],
  'Sign.burn': { own: '自译，未经母语者审校' },
  'Chasm.title': ['shattered', 'levels.level.chasm_name'],
  'Chasm.yes': ['shattered', 'levels.features.chasm.yes'],
  'Chasm.no': ['shattered', 'levels.features.chasm.no'],
  'Chasm.jump': {
    from: ['remixed', 'Chasm_Jump'],
    edits: [
      [
        'Bạn có thực sự muốn nhảy vào hầm sâu? Bạn có thể sẽ chết.',
        'Bạn có thật sự muốn nhảy xuống hố sâu không? Rất có thể bạn sẽ chết.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Chasm.onDeath': ['shattered', 'levels.features.chasm.ondeath'],
  'AlchemyPot.selectSeed': ['remixed', 'AlchemyPot_SelectSeed'],
} satisfies TranslationSources<typeof en>;
