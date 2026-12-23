// 每条法语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Sign.deadEnd': {
    from: ['remixed', 'Dungeon_DeadEnd'],
    edits: [[' vous ici ', '-vous ici ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Sign.tip1': ['remixed', 'Dungeon_Tips_0'],
  'Sign.tip2': {
    from: ['remixed', 'Dungeon_Tips_1'],
    edits: [["d'oeil. Si vous êtes coincé,", "d'œil. Si vous ne trouvez plus d'issue,"]],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Sign.tip3': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip4': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip5': {
    from: ['remixed', 'Dungeon_Tips_4'],
    edits: [['o ', 'o ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Sign.tip6': {
    from: ['remixed', 'Dungeon_Tips_5'],
    edits: [
      [
        'Aventurier ! Trouve tout pour ta quête chez Pixel-Market ',
        "Pixel-Market - tout ce qu'il faut pour réussir votre aventure ",
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Sign.tip7': ['remixed', 'Dungeon_Tips_6'],
  'Sign.tip8': {
    from: ['remixed', 'Dungeon_Tips_7'],
    edits: [
      [
        "un petit creux n'est pas mortel, la famine n'achève que les mal-portants",
        'faim ne fait pas de mal, mais être affamé, si',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Sign.tip9': {
    from: ['remixed', 'Dungeon_Tips_8'],
    edits: [
      [
        'Les attaques-surprises ont plus de chance de succès. Par exemple, vous pouvez tendre une embuscade à votre ennemi derrière une porte fermée lorsque vous savez que celui-ci',
        "Une attaque surprise a plus de chances de toucher. Vous pouvez par exemple tendre une embuscade à votre ennemi derrière une porte fermée quand vous savez qu'il",
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Sign.tip10': {
    from: ['remixed', 'Dungeon_Tips_9'],
    edits: [['r ', 'r ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Sign.tip11': ['remixed', 'Dungeon_Tips_10'],
  'Sign.tip12': {
    from: ['remixed', 'Dungeon_Tips_11'],
    edits: [['vous êtes attaqué par beaucoup de monstres', 'de nombreux monstres vous attaquent']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Sign.tip13': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip14': {
    from: ['remixed', 'Dungeon_Tips_13'],
    edits: [
      [
        "n'y a aucun intérêt d'avoir plus d’une Ankh à la fois, car vous perdrez les autres lorsque vous ressusciterez",
        "est inutile d'avoir plus d'un ankh à la fois, car vous les perdrez en ressuscitant",
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Sign.tip15': {
    from: ['remixed', 'Dungeon_Tips_14'],
    edits: [
      [
        ' ! Une énorme machine peut causer des blessures, des amputations ou la mort ',
        ' ! Une énorme machine peut causer des blessures, des amputations ou la mort ',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Sign.tip16': {
    from: ['remixed', 'Dungeon_Tips_15'],
    edits: [['tout pour la vie', 'quoi vivre en sécurité dans le donjon']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Sign.tip17': ['remixed', 'Dungeon_Tips_16'],
  'Sign.tip18': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip19': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip20': {
    from: ['remixed', 'Dungeon_Tips_19'],
    edits: [['é ', 'é ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Sign.tip21': ['remixed', 'Dungeon_Tips_20'],
  'Sign.burn': {
    own: '自译，未经母语者审校',
  },
  'Chasm.title': ['shattered', 'levels.features.chasm.chasm'],
  'Chasm.yes': ['shattered', 'levels.features.chasm.yes'],
  'Chasm.no': ['shattered', 'levels.features.chasm.no'],
  'Chasm.jump': {
    from: ['remixed', 'Chasm_Jump'],
    edits: [[' vous vraiment plonger dans le gouffre ', '-vous vraiment plonger dans le gouffre ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Chasm.onDeath': { own: '原译文不能直接用；自译，未经母语者审校' },
  'AlchemyPot.selectSeed': ['remixed', 'AlchemyPot_SelectSeed'],
} satisfies TranslationSources<typeof en>;
