// 每条Nederlands出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Sign.deadEnd': ['remixed', 'Dungeon_DeadEnd'],
  'Sign.tip1': ['remixed', 'Dungeon_Tips_0'],
  'Sign.tip2': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Sign.tip3': { own: '自译，未经母语者审校' },
  'Sign.tip4': { own: '自译，未经母语者审校' },
  'Sign.tip5': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Sign.tip6': ['remixed', 'Dungeon_Tips_5'],
  'Sign.tip7': {
    from: ['remixed', 'Dungeon_Tips_6'],
    edits: [['drankjes', 'je toverdranken']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Sign.tip8': ['remixed', 'Dungeon_Tips_7'],
  'Sign.tip9': { own: '自译，未经母语者审校' },
  'Sign.tip10': ['remixed', 'Dungeon_Tips_9'],
  'Sign.tip11': { own: '自译，未经母语者审校' },
  'Sign.tip12': {
    from: ['remixed', 'Dungeon_Tips_11'],
    edits: [['dan', 'je dan']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Sign.tip13': { own: '自译，未经母语者审校' },
  'Sign.tip14': ['remixed', 'Dungeon_Tips_13'],
  'Sign.tip15': ['remixed', 'Dungeon_Tips_14'],
  'Sign.tip16': { own: '自译，未经母语者审校' },
  'Sign.tip17': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Sign.tip18': { own: '自译，未经母语者审校' },
  'Sign.tip19': { own: '自译，未经母语者审校' },
  'Sign.tip20': ['remixed', 'Dungeon_Tips_19'],
  'Sign.tip21': ['remixed', 'Dungeon_Tips_20'],
  'Sign.burn': { own: '自译，未经母语者审校' },
  'Chasm.title': ['shattered', 'levels.level.chasm_name'],
  'Chasm.yes': ['shattered', 'levels.features.chasm.yes'],
  'Chasm.no': ['shattered', 'levels.features.chasm.no'],
  'Chasm.jump': { own: '自译，未经母语者审校' },
  'Chasm.onDeath': ['shattered', 'levels.features.chasm.ondeath'],
  'AlchemyPot.selectSeed': { own: '原译文不能直接用；自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
