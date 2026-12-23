// 每条 de 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Char.name': ['remixed', 'Char_Name'],
  'Char.youMissed': {
    from: ['remixed', 'Char_YouMissed'],
    edits: [['%1$s %2$s deinen Angriff', 'Dein Angriff ging ins Leere. {enemy}: {verb}']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Char.smbMissed': {
    from: ['remixed', 'Char_SmbMissed'],
    edits: [["%1$s %2$s %3$s's Angriff", '{attacker}: Angriff verfehlt. {enemy}: {verb}']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Char.outOfParalysis': {
    from: ['remixed', 'Char_OutParalysis'],
    edits: [['Der Schmerz riss %s aus der Lähmung', '{name}: Der Schmerz hat die Lähmung gelöst']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Char.hit': {
    from: ['remixed', 'Char_Hit_0'],
    edits: [['%1$s trifft %2$s', '{attacker} gegen {defender}: Treffer!']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Char.kill': ['shattered', 'actors.char.kill'],
  'Char.defeat': {
    from: ['remixed', 'Char_Defeat_0'],
    edits: [['%1$s vernichtete %2$s', 'Sieg: {attacker} gegen {defender}']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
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
