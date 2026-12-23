// 每条 es 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Char.name': ['remixed', 'Char_Name'],
  'Char.youMissed': ['remixed', 'Char_YouMissed'],
  'Char.smbMissed': ['remixed', 'Char_SmbMissed'],
  'Char.outOfParalysis': {
    from: ['remixed', 'Char_OutParalysis'],
    edits: [['El dolor sacó a %s de', '{name}: el dolor rompe']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Char.hit': ['remixed', 'Char_Hit_0'],
  'Char.kill': ['shattered', 'actors.char.kill'],
  'Char.defeat': ['remixed', 'Char_Defeat_0'],
  'Char.dodged': {
    from: ['shattered', 'actors.char.def_verb'],
    edits: [['esquivado', 'esquivó']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
  'Char.invisible': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
