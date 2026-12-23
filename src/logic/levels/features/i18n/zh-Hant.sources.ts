// 每条繁体中文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Sign.deadEnd': ['remixed', 'Dungeon_DeadEnd'],
  'Sign.tip1': {
    from: ['remixed', 'Dungeon_Tips_0'],
    edits: [['對於使用武器、防具要量力而為。', '別高估自己的力量，使用你駕馭得了的武器和護甲。']],
    reason: '按术语表统一称呼和写法',
  },
  'Sign.tip2': ['remixed', 'Dungeon_Tips_1'],
  'Sign.tip5': ['remixed', 'Dungeon_Tips_4'],
  'Sign.tip6': ['remixed', 'Dungeon_Tips_5'],
  'Sign.tip7': {
    from: ['remixed', 'Dungeon_Tips_6'],
    edits: [['鑒', '鑑']],
    reason: '按术语表统一称呼和写法',
  },
  'Sign.tip8': ['remixed', 'Dungeon_Tips_7'],
  'Sign.tip10': ['remixed', 'Dungeon_Tips_9'],
  'Sign.tip11': ['remixed', 'Dungeon_Tips_10'],
  'Sign.tip12': ['remixed', 'Dungeon_Tips_11'],
  'Sign.tip14': {
    from: ['remixed', 'Dungeon_Tips_13'],
    edits: [['復活十字架', '重生十字架']],
    reason: '按术语表统一称呼和写法',
  },
  'Sign.tip15': ['remixed', 'Dungeon_Tips_14'],
  'Sign.tip16': ['remixed', 'Dungeon_Tips_15'],
  'Sign.tip17': {
    from: ['remixed', 'Dungeon_Tips_16'],
    edits: [['升級附魔過的裝備會有損壞附魔的可能。', '升級附魔過的武器時，有可能毀掉上面的附魔。']],
    reason: '按术语表统一称呼和写法',
  },
  'Sign.tip20': {
    from: ['remixed', 'Dungeon_Tips_19'],
    edits: [['上朝覲見嚴禁刀具!', '陛下面前，禁止攜帶武器！']],
    reason: '按术语表统一称呼和写法',
  },
  'Sign.tip21': ['remixed', 'Dungeon_Tips_20'],
  'Chasm.title': ['shattered', 'levels.features.chasm.chasm'],
  'Chasm.yes': ['shattered', 'levels.features.chasm.yes'],
  'Chasm.no': ['shattered', 'levels.features.chasm.no'],
  'Chasm.jump': ['remixed', 'Chasm_Jump'],
  'Chasm.onDeath': ['shattered', 'levels.features.chasm.ondeath'],
  'AlchemyPot.selectSeed': ['remixed', 'AlchemyPot_SelectSeed'],
  'Sign.tip3': { own: '自译，未经母语者审校' },
  'Sign.tip4': { own: '自译，未经母语者审校' },
  'Sign.tip9': { own: '自译，未经母语者审校' },
  'Sign.tip13': { own: '自译，未经母语者审校' },
  'Sign.tip18': { own: '自译，未经母语者审校' },
  'Sign.tip19': { own: '自译，未经母语者审校' },
  'Sign.burn': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
