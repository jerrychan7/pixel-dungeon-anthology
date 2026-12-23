// 每条 ru 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Char.name': ['remixed', 'Char_Name'],
  'Char.youMissed': {
    own: '自译，未经母语者审校',
  },
  'Char.smbMissed': {
    own: '自译，未经母语者审校',
  },
  'Char.outOfParalysis': {
    own: '自译，未经母语者审校',
  },
  'Char.hit': {
    own: '自译，未经母语者审校',
  },
  'Char.kill': {
    own: '自译，未经母语者审校',
  },
  'Char.defeat': {
    own: '自译，未经母语者审校',
  },
  'Char.dodged': ['shattered', 'actors.char.def_verb'],
  'Char.poisoned': ['shattered', 'actors.buffs.poison.name'],
  'Char.amok': ['shattered', 'actors.buffs.amok.name'],
  'Char.slowed': ['shattered', 'actors.buffs.slow.name'],
  'Char.mind': ['remixed', 'Char_StaMind'],
  'Char.vision': ['remixed', 'Char_StaVision'],
  'Char.paralysed': ['shattered', 'actors.buffs.paralysis.name'],
  'Char.frightened': {
    own: '自译，未经母语者审校',
  },
  'Char.rooted': ['shattered', 'actors.buffs.roots.name'],
  'Char.crippled': ['shattered', 'actors.buffs.cripple.name'],
  'Char.bleeding': ['shattered', 'actors.buffs.bleeding.name'],
  'Char.dizzy': {
    own: '自译，未经母语者审校',
  },
  'Char.invisible': ['shattered', 'actors.buffs.invisibility.name'],
} satisfies TranslationSources<typeof en>;
