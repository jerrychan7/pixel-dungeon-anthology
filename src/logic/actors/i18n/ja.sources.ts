// 每条 ja 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Char.name': ['remixed', 'Char_Name'],
  'Char.youMissed': {
    from: ['remixed', 'Char_YouMissed'],
    edits: [['%1$s %2$sあなたの攻撃', '{enemy}はあなたの攻撃を{verb}']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Char.smbMissed': {
    from: ['remixed', 'Char_SmbMissed'],
    edits: [['%1$s %2$s %3$s の攻撃', '{enemy}は{attacker}の攻撃を{verb}']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Char.outOfParalysis': ['remixed', 'Char_OutParalysis'],
  'Char.hit': {
    from: ['remixed', 'Char_Hit_0'],
    edits: [['%1$s は %2$s を攻撃した', '{attacker}は{defender}を攻撃した']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Char.kill': ['shattered', 'actors.char.kill'],
  'Char.defeat': {
    from: ['remixed', 'Char_Defeat_0'],
    edits: [['%1$s は %2$s を倒した', '{attacker}は{defender}を倒した']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Char.dodged': ['shattered', 'actors.char.def_verb'],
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
  'Char.poisoned': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
