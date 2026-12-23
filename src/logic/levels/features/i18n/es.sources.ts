// 每条西班牙语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Sign.deadEnd': ['remixed', 'Dungeon_DeadEnd'],
  'Sign.tip1': ['remixed', 'Dungeon_Tips_0'],
  'Sign.tip2': {
    from: ['remixed', 'Dungeon_Tips_1'],
    edits: [
      [
        'el calabozo son visibles a primera vista. Si estas atascado,',
        'la mazmorra son visibles a primera vista. Si no puedes avanzar,',
      ],
    ],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Sign.tip3': ['remixed', 'Dungeon_Tips_2'],
  'Sign.tip4': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip5': {
    from: ['remixed', 'Dungeon_Tips_4'],
    edits: [['Atento con la Viscosidad!', '¡Cuidado con Gú!']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Sign.tip6': {
    from: ['remixed', 'Dungeon_Tips_5'],
    edits: [['todo', '¡todo']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Sign.tip7': {
    from: ['remixed', 'Dungeon_Tips_6'],
    edits: [['los uses en el momento que en serio', 'lo dejes para cuando de verdad']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Sign.tip8': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Sign.tip9': {
    from: ['remixed', 'Dungeon_Tips_8'],
    edits: [['mejor chance de acertar', 'más probabilidades de acertar']],
    reason: '按术语表、上下文和原版意思改过',
  },
  'Sign.tip10': {
    from: ['remixed', 'Dungeon_Tips_9'],
    edits: [['a el', 'al']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Sign.tip11': {
    from: ['remixed', 'Dungeon_Tips_10'],
    edits: [['por más.', 'más.']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Sign.tip12': ['remixed', 'Dungeon_Tips_11'],
  'Sign.tip13': {
    from: ['remixed', 'Dungeon_Tips_12'],
    edits: [['Si está ardiendo', 'Si estás ardiendo']],
    reason: '按术语表、上下文和原版意思改过',
  },
  'Sign.tip14': {
    from: ['remixed', 'Dungeon_Tips_13'],
    edits: [['perderá', 'perderás']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Sign.tip15': ['remixed', 'Dungeon_Tips_14'],
  'Sign.tip16': {
    from: ['remixed', 'Dungeon_Tips_15'],
    edits: [['el calabozo', 'la mazmorra']],
    reason: '按术语对照表统一叫法',
  },
  'Sign.tip17': {
    from: ['remixed', 'Dungeon_Tips_16'],
    edits: [['actualizas', 'mejoras']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Sign.tip18': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip19': {
    own: '自译，未经母语者审校',
  },
  'Sign.tip20': ['remixed', 'Dungeon_Tips_19'],
  'Sign.tip21': {
    from: ['remixed', 'Dungeon_Tips_20'],
    edits: [['Precios', '¡Precios']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Sign.burn': {
    own: '自译，未经母语者审校',
  },
  'Chasm.title': ['shattered', 'levels.features.chasm.chasm'],
  'Chasm.yes': {
    from: ['shattered', 'levels.features.chasm.yes'],
    edits: [['Si,', 'Sí,']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Chasm.no': ['shattered', 'levels.features.chasm.no'],
  'Chasm.jump': {
    from: ['remixed', 'Chasm_Jump'],
    edits: [['Probablemente morirás.', 'Podrías morir.']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Chasm.onDeath': ['shattered', 'levels.features.chasm.ondeath'],
  'AlchemyPot.selectSeed': ['remixed', 'AlchemyPot_SelectSeed'],
} satisfies TranslationSources<typeof en>;
