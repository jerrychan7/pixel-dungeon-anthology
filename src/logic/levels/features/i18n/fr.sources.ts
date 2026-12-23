// 每条法语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Sign.deadEnd': ['remixed', 'Dungeon_DeadEnd'],
  'Sign.tip1': ['remixed', 'Dungeon_Tips_0'],
  'Sign.tip2': ['remixed', 'Dungeon_Tips_1'],
  'Sign.tip3': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip4': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip5': ['remixed', 'Dungeon_Tips_4'],
  'Sign.tip6': ['remixed', 'Dungeon_Tips_5'],
  'Sign.tip7': ['remixed', 'Dungeon_Tips_6'],
  'Sign.tip8': ['remixed', 'Dungeon_Tips_7'],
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
  'Sign.tip10': ['remixed', 'Dungeon_Tips_9'],
  'Sign.tip11': ['remixed', 'Dungeon_Tips_10'],
  'Sign.tip12': ['remixed', 'Dungeon_Tips_11'],
  'Sign.tip13': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip14': ['remixed', 'Dungeon_Tips_13'],
  'Sign.tip15': ['remixed', 'Dungeon_Tips_14'],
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
  'Sign.tip20': ['remixed', 'Dungeon_Tips_19'],
  'Sign.tip21': ['remixed', 'Dungeon_Tips_20'],
  'Sign.burn': {
    own: '自译，未经母语者审校',
  },
  'Chasm.title': ['shattered', 'levels.features.chasm.chasm'],
  'Chasm.yes': ['shattered', 'levels.features.chasm.yes'],
  'Chasm.no': ['shattered', 'levels.features.chasm.no'],
  'Chasm.jump': ['remixed', 'Chasm_Jump'],
  'Chasm.onDeath': ['shattered', 'levels.features.chasm.ondeath'],
  'AlchemyPot.selectSeed': ['remixed', 'AlchemyPot_SelectSeed'],
} satisfies TranslationSources<typeof en>;
