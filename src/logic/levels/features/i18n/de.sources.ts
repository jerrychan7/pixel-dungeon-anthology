// 每条德语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Sign.deadEnd': ['remixed', 'Dungeon_DeadEnd'],
  'Sign.tip1': {
    from: ['remixed', 'Dungeon_Tips_0'],
    edits: [
      [
        'nicht deine Stärke und benutze Waffen und Rüstungen, die du auch beherrschst!',
        'deine Stärke nicht, benutze nur Waffen und Rüstungen, die du auch beherrschst.',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Sign.tip2': {
    from: ['remixed', 'Dungeon_Tips_1'],
    edits: [['n ', 'n im Dungeon ']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Sign.tip3': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip4': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip5': ['remixed', 'Dungeon_Tips_4'],
  'Sign.tip6': ['remixed', 'Dungeon_Tips_5'],
  'Sign.tip7': {
    from: ['remixed', 'Dungeon_Tips_6'],
    edits: [['ue', 'u']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Sign.tip8': {
    from: ['remixed', 'Dungeon_Tips_7'],
    edits: [
      [
        'rig zu sein verletzt dich nicht, außer du bist gerade am verhunger',
        'er zu haben tut nicht weh, zu verhungern scho',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Sign.tip9': {
    from: ['remixed', 'Dungeon_Tips_8'],
    edits: [
      [
        'haben eine höhere Chance zu treffen, zum Beispiel kannst du deinen Gegner hinter einer geschlossenen Tür überraschen, wenn du weißt, dass er auf dem Weg dorthin is',
        'treffen mit höherer Wahrscheinlichkeit. Du kannst zum Beispiel deinem Gegner hinter einer geschlossenen Tür auflauern, wenn du weißt, dass er sich näher',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Sign.tip10': {
    from: ['remixed', 'Dungeon_Tips_9'],
    edits: [['Der Tengu nicht he', 'den Tengu nicht ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Sign.tip11': ['remixed', 'Dungeon_Tips_10'],
  'Sign.tip12': ['remixed', 'Dungeon_Tips_11'],
  'Sign.tip13': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip14': {
    from: ['remixed', 'Dungeon_Tips_13'],
    edits: [["ere Ankh's zu besitzen, da du sie", ' als ein Anch zu besitzen, da du die anderen']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Sign.tip15': {
    from: ['remixed', 'Dungeon_Tips_14'],
    edits: [
      [
        'WARNUNG! Schwere Maschienerie kann Verletzungen, das Verlieren von Gliedmaßen oder den Tod herbeiführen.',
        'GEFAHR! Schwere Maschinen können Verletzungen, den Verlust von Gliedmaßen oder den Tod verursachen!',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Sign.tip16': ['remixed', 'Dungeon_Tips_15'],
  'Sign.tip17': {
    from: ['remixed', 'Dungeon_Tips_16'],
    edits: [['ce', 'ce,']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Sign.tip18': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip19': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip20': ['remixed', 'Dungeon_Tips_19'],
  'Sign.tip21': ['remixed', 'Dungeon_Tips_20'],
  'Sign.burn': {
    own: '自译，未经母语者审校',
  },
  'Chasm.title': ['shattered', 'levels.features.chasm.chasm'],
  'Chasm.yes': {
    from: ['shattered', 'levels.features.chasm.yes'],
    edits: [['ß', 'ß,']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Chasm.no': ['shattered', 'levels.features.chasm.no'],
  'Chasm.jump': {
    from: ['remixed', 'Chasm_Jump'],
    edits: [['stirbst möglicherweise', 'könntest sterben']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Chasm.onDeath': ['shattered', 'levels.features.chasm.ondeath'],
  'AlchemyPot.selectSeed': {
    from: ['remixed', 'AlchemyPot_SelectSeed'],
    edits: [['s', 's,']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
} satisfies TranslationSources<typeof en>;
