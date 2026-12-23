// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Char.name': ['remixed', 'Char_Name'],
  'Char.youMissed': { own: '自译，未经母语者审校' },
  'Char.smbMissed': { own: '自译，未经母语者审校' },
  'Char.outOfParalysis': {
    from: ['remixed', 'Char_OutParalysis'],
    edits: [['Nỗi đau khiến %s thoát khỏi tê liệt', 'Cơn đau khiến {name} thoát khỏi tê liệt']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Char.hit': { own: '自译，未经母语者审校' },
  'Char.kill': ['shattered', 'actors.char.kill'],
  'Char.defeat': { own: '自译，未经母语者审校' },
  'Char.dodged': ['shattered', 'actors.char.def_verb'],
  'Char.poisoned': ['shattered', 'actors.buffs.poison.name'],
  'Char.amok': ['shattered', 'actors.buffs.amok.name'],
  'Char.slowed': ['shattered', 'actors.buffs.slow.name'],
  'Char.mind': {
    from: ['remixed', 'Char_StaMind'],
    edits: [['tâm trí', 'tâm']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Char.vision': {
    from: ['remixed', 'Char_StaVision'],
    edits: [['tầm nhìn', 'nhãn']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Char.paralysed': ['shattered', 'actors.buffs.paralysis.name'],
  'Char.frightened': ['remixed', 'Char_StaFrightened'],
  'Char.rooted': ['shattered', 'actors.buffs.roots.name'],
  'Char.crippled': ['shattered', 'actors.buffs.cripple.name'],
  'Char.bleeding': ['shattered', 'actors.buffs.bleeding.name'],
  'Char.dizzy': ['remixed', 'Char_StaDizzy'],
  'Char.invisible': ['shattered', 'actors.buffs.invisibility.name'],
} satisfies TranslationSources<typeof en>;
