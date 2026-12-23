// 每条 ko 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Char.name': ['remixed', 'Char_Name'],
  'Char.youMissed': {
    from: ['remixed', 'Char_YouMissed'],
    edits: [['%1$s %2$s 당신의 공격', '당신의 공격: %1$s %2$s']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Char.smbMissed': {
    from: ['remixed', 'Char_SmbMissed'],
    edits: [['%1$s %2$s %3$s의 공격', '%3$s의 공격: %1$s %2$s']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Char.outOfParalysis': {
    from: ['remixed', 'Char_OutParalysis'],
    edits: [['%s를', '%s을(를)']],
    reason: '统一韩语助词写法',
  },
  'Char.hit': {
    from: ['remixed', 'Char_Hit_0'],
    edits: [['%1$s 이/가 %2$s을/를', '%1$s이(가) %2$s을(를)']],
    reason: '统一韩语助词写法',
  },
  'Char.kill': ['shattered', 'actors.char.kill'],
  'Char.defeat': {
    from: ['remixed', 'Char_Defeat_0'],
    edits: [['%2$s를 죽였다.', '%2$s을(를) 죽였습니다.']],
    reason: '统一韩语助词写法；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Char.dodged': ['shattered', 'actors.char.def_verb'],
  'Char.poisoned': ['shattered', 'actors.buffs.poison.name'],
  'Char.amok': ['shattered', 'actors.buffs.amok.name'],
  'Char.slowed': ['shattered', 'actors.buffs.slow.name'],
  'Char.mind': ['remixed', 'Char_StaMind'],
  'Char.vision': ['remixed', 'Char_StaVision'],
  'Char.paralysed': ['remixed', 'Char_StaParalysed'],
  'Char.frightened': ['remixed', 'Char_StaFrightened'],
  'Char.rooted': ['shattered', 'actors.buffs.roots.name'],
  'Char.crippled': ['shattered', 'actors.buffs.cripple.name'],
  'Char.bleeding': ['shattered', 'actors.buffs.bleeding.name'],
  'Char.dizzy': ['remixed', 'Char_StaDizzy'],
  'Char.invisible': ['remixed', 'Char_StaInvisible'],
} satisfies TranslationSources<typeof en>;
