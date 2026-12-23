// 每条 zh-Hant 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Char.name': ['remixed', 'Char_Name'],
  'Char.youMissed': {
    from: ['remixed', 'Char_YouMissed'],
    edits: [['%1$s %2$s了您的攻擊', '{enemy}{verb}了你的攻擊']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Char.smbMissed': {
    from: ['remixed', 'Char_SmbMissed'],
    edits: [['%1$s%2$s了%3$s 的攻擊', '{enemy}{verb}了{attacker}的攻擊']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Char.outOfParalysis': ['remixed', 'Char_OutParalysis'],
  'Char.hit': ['remixed', 'Char_Hit_0'],
  'Char.kill': ['shattered', 'actors.char.kill'],
  'Char.defeat': ['remixed', 'Char_Defeat_0'],
  'Char.dodged': ['shattered', 'actors.char.def_verb'],
  'Char.poisoned': ['shattered', 'actors.buffs.poison.name'],
  'Char.amok': ['shattered', 'actors.buffs.amok.name'],
  'Char.slowed': ['shattered', 'actors.buffs.slow.name'],
  'Char.mind': {
    from: ['remixed', 'Char_StaMind'],
    edits: [['全視', '心靈']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Char.vision': {
    from: ['remixed', 'Char_StaVision'],
    edits: [['意象', '視覺']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Char.paralysed': {
    from: ['shattered', 'actors.buffs.paralysis.name'],
    edits: [['麻痹', '麻痺']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Char.frightened': ['remixed', 'Char_StaFrightened'],
  'Char.rooted': ['shattered', 'actors.buffs.roots.name'],
  'Char.crippled': ['shattered', 'actors.buffs.cripple.name'],
  'Char.bleeding': ['shattered', 'actors.buffs.bleeding.name'],
  'Char.dizzy': ['remixed', 'Char_StaDizzy'],
  'Char.invisible': ['remixed', 'Char_StaInvisible'],
} satisfies TranslationSources<typeof en>;
