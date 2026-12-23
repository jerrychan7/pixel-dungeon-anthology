// 每条巴西葡萄牙语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Sign.deadEnd': ['remixed', 'Dungeon_DeadEnd'],
  'Sign.tip1': {
    from: ['remixed', 'Dungeon_Tips_0'],
    edits: [['pode manipular.', 'consiga manejar.']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Sign.tip2': {
    from: ['remixed', 'Dungeon_Tips_1'],
    edits: [['você estiver preso,', 'não achar a saída,']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Sign.tip3': {
    from: ['remixed', 'Dungeon_Tips_2'],
    edits: [
      ['Pergaminhos de Atualização', 'Pergaminhos do Aprimoramento'],
      [
        'que aumentar a sua força não é a única maneira de usar equipamentos melhores, você pode conseguir de outra forma, reduzindo o requerimento',
        'de que aumentar a sua força não é a única maneira de usar equipamentos melhores, você pode conseguir de outra forma, reduzindo o requisito',
      ],
    ],
    reason: '按术语表、上下文和原版意思改过；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Sign.tip4': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip5': ['remixed', 'Dungeon_Tips_4'],
  'Sign.tip6': ['remixed', 'Dungeon_Tips_5'],
  'Sign.tip7': ['remixed', 'Dungeon_Tips_6'],
  'Sign.tip8': {
    from: ['remixed', 'Dungeon_Tips_7'],
    edits: [
      ['Passar fome não machuca, mas estar faminto', 'Ter fome não machuca, mas morrer de fome'],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Sign.tip9': ['remixed', 'Dungeon_Tips_8'],
  'Sign.tip10': ['remixed', 'Dungeon_Tips_9'],
  'Sign.tip11': ['remixed', 'Dungeon_Tips_10'],
  'Sign.tip12': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Sign.tip13': ['remixed', 'Dungeon_Tips_12'],
  'Sign.tip14': {
    from: ['remixed', 'Dungeon_Tips_13'],
    edits: [
      [
        'em ter mais de um Ankh ao mesmo tempo, já que você irá perde-los',
        'ter mais de um Ankh ao mesmo tempo, porque você os perderá',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Sign.tip15': ['remixed', 'Dungeon_Tips_14'],
  'Sign.tip16': ['remixed', 'Dungeon_Tips_15'],
  'Sign.tip17': {
    from: ['remixed', 'Dungeon_Tips_16'],
    edits: [['destruido.', 'destruído.']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Sign.tip18': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip19': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip20': {
    from: ['remixed', 'Dungeon_Tips_19'],
    edits: [['Vossa', 'Sua']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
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
    edits: [['Provavelmente, você vai', 'Você pode']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Chasm.onDeath': ['shattered', 'levels.features.chasm.ondeath'],
  'AlchemyPot.selectSeed': ['remixed', 'AlchemyPot_SelectSeed'],
} satisfies TranslationSources<typeof en>;
