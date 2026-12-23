// 每条波兰语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Sign.deadEnd': ['remixed', 'Dungeon_DeadEnd'],
  'Sign.tip1': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip2': {
    from: ['remixed', 'Dungeon_Tips_1'],
    edits: [
      ['lochu są widoczne ', 'lochach widać '],
      ['utknąłeś, ', 'nie masz dokąd iść, '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Sign.tip3': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip4': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip5': ['remixed', 'Dungeon_Tips_4'],
  'Sign.tip6': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip7': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip8': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip9': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip10': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip11': {
    from: ['remixed', 'Dungeon_Tips_10'],
    edits: [
      ['Wydaj ', 'Wydawaj '],
      ['dłużej', 'dłużej.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Sign.tip12': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip13': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip14': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip15': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip16': ['remixed', 'Dungeon_Tips_15'],
  'Sign.tip17': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip18': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip19': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip20': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip21': ['remixed', 'Dungeon_Tips_20'],
  'Sign.burn': {
    own: '自译，未经母语者审校',
  },
  'Chasm.title': {
    own: '自译，未经母语者审校',
  },
  'Chasm.yes': {
    own: '自译，未经母语者审校',
  },
  'Chasm.no': {
    own: '自译，未经母语者审校',
  },
  'Chasm.jump': {
    own: '自译，未经母语者审校',
  },
  'Chasm.onDeath': {
    own: '自译，未经母语者审校',
  },
  'AlchemyPot.selectSeed': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
