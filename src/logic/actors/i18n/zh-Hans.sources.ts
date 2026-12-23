// 每条 zh-Hans 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Char.name': ['remixed', 'Char_Name'],
  'Char.youMissed': ['remixed', 'Char_YouMissed'],
  'Char.smbMissed': ['remixed', 'Char_SmbMissed'],
  'Char.outOfParalysis': ['espd', 'actors.char.np'],
  'Char.hit': ['remixed', 'Char_Hit_0'],
  'Char.kill': {
    from: ['shattered', 'actors.char.kill'],
    edits: [
      ['%s', '{name}'],
      ['....', '……'],
    ],
    reason: '省略号统一成中文写法',
  },
  'Char.defeat': ['espd', 'actors.char.defeat'],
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
  'Char.dizzy': ['remixed', 'Char_StaDizzy'],
  'Char.invisible': ['shattered', 'actors.buffs.invisibility.name'],
} satisfies TranslationSources<typeof en>;
