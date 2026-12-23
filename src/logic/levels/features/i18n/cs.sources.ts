// 每条捷克语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Sign.deadEnd': { own: '自译，未经母语者审校' },
  'Sign.tip1': { own: '自译，未经母语者审校' },
  'Sign.tip2': { own: '自译，未经母语者审校' },
  'Sign.tip3': { own: '自译，未经母语者审校' },
  'Sign.tip4': { own: '自译，未经母语者审校' },
  'Sign.tip5': { own: '自译，未经母语者审校' },
  'Sign.tip6': { own: '自译，未经母语者审校' },
  'Sign.tip7': { own: '自译，未经母语者审校' },
  'Sign.tip8': { own: '自译，未经母语者审校' },
  'Sign.tip9': { own: '自译，未经母语者审校' },
  'Sign.tip10': { own: '自译，未经母语者审校' },
  'Sign.tip11': { own: '自译，未经母语者审校' },
  'Sign.tip12': { own: '自译，未经母语者审校' },
  'Sign.tip13': { own: '自译，未经母语者审校' },
  'Sign.tip14': { own: '自译，未经母语者审校' },
  'Sign.tip15': { own: '自译，未经母语者审校' },
  'Sign.tip16': { own: '自译，未经母语者审校' },
  'Sign.tip17': { own: '自译，未经母语者审校' },
  'Sign.tip18': { own: '自译，未经母语者审校' },
  'Sign.tip19': { own: '自译，未经母语者审校' },
  'Sign.tip20': { own: '自译，未经母语者审校' },
  'Sign.tip21': { own: '自译，未经母语者审校' },
  'Sign.burn': { own: '自译，未经母语者审校' },
  'Chasm.title': ['shattered', 'levels.level.chasm_name'],
  'Chasm.yes': {
    from: ['shattered', 'levels.features.chasm.yes'],
    edits: [['Ano, vím co dělám', 'Ano, vím, co dělám']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Chasm.no': ['shattered', 'levels.features.chasm.no'],
  'Chasm.jump': { own: '自译，未经母语者审校' },
  'Chasm.onDeath': ['shattered', 'levels.features.chasm.ondeath'],
  'AlchemyPot.selectSeed': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
