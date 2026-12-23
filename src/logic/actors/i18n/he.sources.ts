// 每条עברית出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Char.name': { own: '自译，未经母语者审校' },
  'Char.youMissed': { own: '自译，未经母语者审校' },
  'Char.smbMissed': { own: '自译，未经母语者审校' },
  'Char.outOfParalysis': { own: '自译，未经母语者审校' },
  'Char.hit': { own: '自译，未经母语者审校' },
  'Char.kill': {
    from: ['remixed', 'Char_Kill_1'],
    edits: [['%s הרג אותך...', 'מתת מידי {name}...']],
    reason: '改成不分性别、通顺的说法',
  },
  'Char.defeat': { own: '自译，未经母语者审校' },
  'Char.dodged': {
    from: ['remixed', 'Char_StaDodged_1'],
    edits: [['התחמק', 'התחמקות']],
    reason: '改成不分性别、通顺的说法',
  },
  'Char.poisoned': ['remixed', 'Char_StaPoisoned'],
  'Char.amok': ['remixed', 'AmokBuff_Name'],
  'Char.slowed': ['remixed', 'SlowBuff_Name'],
  'Char.mind': {
    from: ['remixed', 'Char_StaMind'],
    edits: [['שכל', 'תודעה']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Char.vision': {
    from: ['remixed', 'Char_StaVision'],
    edits: [['חזון', 'ראייה']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Char.paralysed': ['remixed', 'Char_StaParalysed'],
  'Char.frightened': ['remixed', 'Char_StaFrightened'],
  'Char.rooted': ['remixed', 'Char_StaRooted'],
  'Char.crippled': {
    from: ['remixed', 'CrippleBuff_Name'],
    edits: [['נכה', 'צליעה']],
    reason: 'נכה 是“残疾人”，冒犯，实际只是减速',
  },
  'Char.bleeding': ['remixed', 'BleedingBuff_Name'],
  'Char.dizzy': { own: '自译，未经母语者审校' },
  'Char.invisible': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
