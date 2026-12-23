// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Char.name': { own: '自译，未经母语者审校' },
  'Char.youMissed': { own: '自译，未经母语者审校' },
  'Char.smbMissed': { own: '自译，未经母语者审校' },
  'Char.outOfParalysis': {
    from: ['remixed', 'Char_OutParalysis'],
    edits: [['%s terputus dari', 'menyentak {name} daripada']],
    reason: '对照英文订正并统一术语',
  },
  'Char.hit': { own: '自译，未经母语者审校' },
  'Char.kill': {
    from: ['remixed', 'Char_Kill_0'],
    edits: [['%s bunuh', '{name} telah membunuh']],
    reason: '对照英文订正并统一术语',
  },
  'Char.defeat': ['remixed', 'Char_Defeat_0'],
  'Char.dodged': ['remixed', 'Char_StaDodged_0'],
  'Char.poisoned': {
    from: ['remixed', 'Char_StaPoisoned'],
    edits: [['diracun', 'keracunan']],
    reason: '对照英文订正并统一术语',
  },
  'Char.amok': { own: '自译，未经母语者审校' },
  'Char.slowed': { own: '自译，未经母语者审校' },
  'Char.mind': { own: '自译，未经母语者审校' },
  'Char.vision': ['remixed', 'Char_StaVision'],
  'Char.paralysed': ['remixed', 'Char_StaParalysed'],
  'Char.frightened': ['remixed', 'Char_StaFrightened'],
  'Char.rooted': { own: '自译，未经母语者审校' },
  'Char.crippled': { own: '自译，未经母语者审校' },
  'Char.bleeding': ['remixed', 'Char_StaBleeding'],
  'Char.dizzy': ['remixed', 'Char_StaDizzy'],
  'Char.invisible': {
    from: ['remixed', 'Char_StaInvisible'],
    edits: [['halumunan', 'halimunan']],
    reason: '对照英文订正并统一术语',
  },
} satisfies TranslationSources<typeof en>;
