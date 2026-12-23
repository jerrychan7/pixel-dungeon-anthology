// 每条Nederlands出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Char.name': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Char.youMissed': { own: '自译，未经母语者审校' },
  'Char.smbMissed': { own: '原译文不能直接用（原译词形放不进英文的语序）；自译，未经母语者审校' },
  'Char.outOfParalysis': { own: '自译，未经母语者审校' },
  'Char.hit': ['remixed', 'Char_Hit_0'],
  'Char.kill': { own: '按术语对照表统一用词，和上游译法不同；自译，未经母语者审校' },
  'Char.defeat': ['remixed', 'Char_Defeat_2'],
  'Char.dodged': ['shattered', 'actors.char.def_verb'],
  'Char.poisoned': ['shattered', 'actors.buffs.poison.name'],
  'Char.amok': {
    from: ['shattered', 'actors.buffs.amok.name'],
    edits: [['Razend', 'razend']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Char.slowed': ['shattered', 'actors.buffs.slow.name'],
  'Char.mind': ['remixed', 'Char_StaMind'],
  'Char.vision': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Char.paralysed': ['shattered', 'actors.buffs.paralysis.name'],
  'Char.frightened': ['remixed', 'Char_StaFrightened'],
  'Char.rooted': ['shattered', 'actors.buffs.roots.name'],
  'Char.crippled': ['shattered', 'actors.buffs.cripple.name'],
  'Char.bleeding': ['shattered', 'actors.buffs.bleeding.name'],
  'Char.dizzy': ['remixed', 'Char_StaDizzy'],
  'Char.invisible': ['shattered', 'actors.buffs.invisibility.name'],
} satisfies TranslationSources<typeof en>;
