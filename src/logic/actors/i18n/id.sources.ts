// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Char.name': ['remixed', 'Char_Name'],
  'Char.youMissed': { own: '自译，未经母语者审校' },
  'Char.smbMissed': { own: '自译，未经母语者审校' },
  'Char.outOfParalysis': {
    from: ['remixed', 'Char_OutParalysis'],
    edits: [['mengeluarkan %s', 'menyentakkan {name}']],
    reason: '对照英文订正并统一术语',
  },
  'Char.hit': ['remixed', 'Char_Hit_0'],
  'Char.kill': ['shattered', 'actors.char.kill'],
  'Char.defeat': ['remixed', 'Char_Defeat_0'],
  'Char.dodged': ['shattered', 'actors.char.def_verb'],
  'Char.poisoned': ['shattered', 'actors.buffs.poison.name'],
  'Char.amok': ['shattered', 'actors.buffs.amok.name'],
  'Char.slowed': ['shattered', 'actors.buffs.slow.name'],
  'Char.mind': { own: '自译，未经母语者审校' },
  'Char.vision': ['remixed', 'Char_StaVision'],
  'Char.paralysed': ['shattered', 'actors.buffs.paralysis.name'],
  'Char.frightened': {
    from: ['remixed', 'Char_StaFrightened'],
    edits: [['takut', 'ketakutan']],
    reason: '对照英文订正并统一术语',
  },
  'Char.rooted': { own: '自译，未经母语者审校' },
  'Char.crippled': ['shattered', 'actors.buffs.cripple.name'],
  'Char.bleeding': ['shattered', 'actors.buffs.bleeding.name'],
  'Char.dizzy': ['remixed', 'Char_StaDizzy'],
  'Char.invisible': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
