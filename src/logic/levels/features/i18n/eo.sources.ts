// 每条Esperanto出自哪个仓库的哪一条，测试按它逐条核对。新写的。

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
  'Chasm.yes': ['shattered', 'levels.features.chasm.yes'],
  'Chasm.no': {
    from: ['shattered', 'levels.features.chasm.no'],
    edits: [['vol', 'opini']],
    reason: '对照英文复查后修改：术语、语法或正字法',
  },
  'Chasm.jump': { own: '自译，未经母语者审校' },
  'Chasm.onDeath': { own: '自译，未经母语者审校；旧译文不用：术语或语法' },
  'AlchemyPot.selectSeed': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
