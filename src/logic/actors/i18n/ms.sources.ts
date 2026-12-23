// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Char.name': {
    from: ['remixed', 'Char_Name'],
    edits: [['monster', 'raksasa']],
    reason: '怪物全书叫 raksasa',
  },
  'Char.youMissed': ['remixed', 'Char_YouMissed'],
  'Char.smbMissed': {
    from: ['remixed', 'Char_SmbMissed'],
    edits: [['serangan %3$s %2$s %1$s', '{enemy} {verb} serangan {attacker}']],
    reason: '原语序填进去后读不通，改成主语、动词、宾语',
  },
  'Char.outOfParalysis': {
    from: ['remixed', 'Char_OutParalysis'],
    edits: [['%s terputus dari', 'menyentak {name} daripada']],
    reason: 'terputus 的主语错成疼痛',
  },
  'Char.hit': {
    from: ['remixed', 'Char_Hit_0'],
    edits: [['%1$s pukul %2$s', '{attacker} memukul {defender}']],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'Char.kill': ['remixed', 'DeferedDamage_Killed_Txt'],
  'Char.defeat': ['remixed', 'Char_Defeat_0'],
  'Char.dodged': ['remixed', 'Char_StaDodged_0'],
  'Char.poisoned': ['remixed', 'Char_StaPoisoned'],
  'Char.amok': ['remixed', 'AmokBuff_Name'],
  'Char.slowed': ['remixed', 'Char_StaSlowed'],
  'Char.mind': ['remixed', 'Char_StaMind'],
  'Char.vision': ['remixed', 'Char_StaVision'],
  'Char.paralysed': ['remixed', 'Char_StaParalysed'],
  'Char.frightened': ['remixed', 'Char_StaFrightened'],
  'Char.rooted': ['remixed', 'Char_StaRooted'],
  'Char.crippled': {
    from: ['remixed', 'Char_StaCrippled'],
    edits: [['dilumpuhkan', 'tempang']],
    reason: 'dilumpuhkan 和 Paralysed 的 lumpuh 同类重名',
  },
  'Char.bleeding': ['remixed', 'Char_StaBleeding'],
  'Char.dizzy': ['remixed', 'Char_StaDizzy'],
  'Char.invisible': {
    from: ['remixed', 'Char_StaInvisible'],
    edits: [['halumunan', 'halimunan']],
    reason: 'halumunan 拼错',
  },
} satisfies TranslationSources<typeof en>;
