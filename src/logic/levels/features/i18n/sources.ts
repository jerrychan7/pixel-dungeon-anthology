// 每个英文词条出自原版哪里，测试按它逐条核对。新写的。

import type { JavaSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'Sign.deadEnd': ['levels/features/Sign', 'TXT_DEAD_END'],
  'Sign.tip1': ['levels/features/Sign', 'TIPS'],
  'Sign.tip2': ['levels/features/Sign', 'TIPS', 1],
  'Sign.tip3': ['levels/features/Sign', 'TIPS', 2],
  'Sign.tip4': ['levels/features/Sign', 'TIPS', 3],
  'Sign.tip5': ['levels/features/Sign', 'TIPS', 4],
  'Sign.tip6': ['levels/features/Sign', 'TIPS', 5],
  'Sign.tip7': ['levels/features/Sign', 'TIPS', 6],
  'Sign.tip8': ['levels/features/Sign', 'TIPS', 7],
  'Sign.tip9': ['levels/features/Sign', 'TIPS', 8],
  'Sign.tip10': ['levels/features/Sign', 'TIPS', 9],
  'Sign.tip11': ['levels/features/Sign', 'TIPS', 10],
  'Sign.tip12': ['levels/features/Sign', 'TIPS', 11],
  'Sign.tip13': ['levels/features/Sign', 'TIPS', 12],
  'Sign.tip14': ['levels/features/Sign', 'TIPS', 13],
  'Sign.tip15': ['levels/features/Sign', 'TIPS', 14],
  'Sign.tip16': ['levels/features/Sign', 'TIPS', 15],
  'Sign.tip17': ['levels/features/Sign', 'TIPS', 16],
  'Sign.tip18': ['levels/features/Sign', 'TIPS', 17],
  'Sign.tip19': ['levels/features/Sign', 'TIPS', 18],
  'Sign.tip20': ['levels/features/Sign', 'TIPS', 19],
  'Sign.tip21': ['levels/features/Sign', 'TIPS', 20],
  'Sign.burn': ['levels/features/Sign', 'TXT_BURN'],
  'Chasm.title': ['levels/features/Chasm', 'TXT_CHASM'],
  'Chasm.yes': ['levels/features/Chasm', 'TXT_YES'],
  'Chasm.no': ['levels/features/Chasm', 'TXT_NO'],
  'Chasm.jump': ['levels/features/Chasm', 'TXT_JUMP'],
  'Chasm.onDeath': ['levels/features/Chasm', 'onDeath()'],
  'AlchemyPot.selectSeed': ['levels/features/AlchemyPot', 'TXT_SELECT_SEED'],
} satisfies JavaSources<typeof en>;
