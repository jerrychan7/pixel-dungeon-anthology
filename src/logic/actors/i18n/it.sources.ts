// 每条Italiano出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Char.name': { own: '自译，未经母语者审校' },
  'Char.youMissed': { own: '原译文不能直接用（原译句式放不进过去分词）；自译，未经母语者审校' },
  'Char.smbMissed': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Char.outOfParalysis': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Char.hit': ['remixed', 'Char_Hit_0'],
  'Char.kill': ['shattered', 'actors.char.kill'],
  'Char.defeat': ['remixed', 'Char_Defeat_0'],
  'Char.dodged': ['shattered', 'actors.char.def_verb'],
  'Char.poisoned': ['shattered', 'actors.buffs.poison.name'],
  'Char.amok': ['shattered', 'actors.buffs.amok.name'],
  'Char.slowed': ['shattered', 'actors.buffs.slow.name'],
  'Char.mind': ['remixed', 'Char_StaMind'],
  'Char.vision': ['remixed', 'Char_StaVision'],
  'Char.paralysed': ['shattered', 'actors.buffs.paralysis.name'],
  'Char.frightened': ['remixed', 'Char_StaFrightened'],
  'Char.rooted': ['shattered', 'actors.buffs.roots.name'],
  'Char.crippled': ['shattered', 'actors.buffs.cripple.name'],
  'Char.bleeding': ['shattered', 'actors.buffs.bleeding.name'],
  'Char.dizzy': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Char.invisible': ['shattered', 'actors.buffs.invisibility.name'],
} satisfies TranslationSources<typeof en>;
