// 每条俄语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Sign.deadEnd': ['remixed', 'Dungeon_DeadEnd'],
  'Sign.tip1': {
    from: ['remixed', 'Dungeon_Tips_0'],
    edits: [['Не будь самоуверенным', 'Не переоценивай свою силу']],
    reason: '按术语表统一用词',
  },
  'Sign.tip2': ['remixed', 'Dungeon_Tips_1'],
  'Sign.tip3': ['remixed', 'Dungeon_Tips_2'],
  'Sign.tip4': { own: '自译，未经母语者审校' },
  'Sign.tip5': {
    from: ['remixed', 'Dungeon_Tips_4'],
    edits: [['Жижи', 'Слизня']],
    reason: '按术语表统一用词',
  },
  'Sign.tip6': ['remixed', 'Dungeon_Tips_5'],
  'Sign.tip7': {
    from: ['remixed', 'Dungeon_Tips_6'],
    edits: [['понадобится.', 'понадобиться.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Sign.tip8': ['remixed', 'Dungeon_Tips_7'],
  'Sign.tip9': {
    from: ['remixed', 'Dungeon_Tips_8'],
    edits: [['будучи уверенным,', 'если знаешь,']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Sign.tip10': ['remixed', 'Dungeon_Tips_9'],
  'Sign.tip11': ['remixed', 'Dungeon_Tips_10'],
  'Sign.tip12': ['remixed', 'Dungeon_Tips_11'],
  'Sign.tip13': ['remixed', 'Dungeon_Tips_12'],
  'Sign.tip14': ['remixed', 'Dungeon_Tips_13'],
  'Sign.tip15': ['remixed', 'Dungeon_Tips_14'],
  'Sign.tip16': ['remixed', 'Dungeon_Tips_15'],
  'Sign.tip17': ['remixed', 'Dungeon_Tips_16'],
  'Sign.tip18': { own: '自译，未经母语者审校' },
  'Sign.tip19': { own: '自译，未经母语者审校' },
  'Sign.tip20': {
    from: ['remixed', 'Dungeon_Tips_19'],
    edits: [['его', 'Его']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Sign.tip21': ['remixed', 'Dungeon_Tips_20'],
  'Sign.burn': { own: '自译，未经母语者审校' },
  'Chasm.title': ['shattered', 'levels.features.chasm.chasm'],
  'Chasm.yes': ['shattered', 'levels.features.chasm.yes'],
  'Chasm.no': {
    from: ['shattered', 'levels.features.chasm.no'],
    edits: [['я передумал', 'не стоит']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Chasm.jump': {
    from: ['remixed', 'Chasm_Jump'],
    edits: [
      ['Ты уверен, что', 'Точно'],
      ['вниз, ты', 'вниз? Ты'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Chasm.onDeath': {
    from: ['shattered', 'levels.features.chasm.ondeath'],
    edits: [['Вы разбились', 'Ты разбиваешься']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'AlchemyPot.selectSeed': ['remixed', 'AlchemyPot_SelectSeed'],
} satisfies TranslationSources<typeof en>;
