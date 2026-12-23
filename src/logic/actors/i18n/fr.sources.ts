// 每条 fr 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Char.name': ['remixed', 'Char_Name'],
  'Char.youMissed': {
    from: ['remixed', 'Char_YouMissed'],
    edits: [['%1$s %2$s', '{enemy} a {verb}']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Char.smbMissed': {
    from: ['remixed', 'Char_SmbMissed'],
    edits: [["%1$s %2$s l'attaque de %3$s", "{enemy} a {verb} l'attaque ({attacker})"]],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Char.outOfParalysis': {
    from: ['remixed', 'Char_OutParalysis'],
    edits: [['La douleur libère %s d', '{name} : la douleur dissip']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Char.hit': {
    from: ['remixed', 'Char_Hit_0'],
    edits: [['%1$s frappe %2$s', '{attacker} touche {defender}']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Char.kill': ['shattered', 'actors.char.kill'],
  'Char.defeat': {
    from: ['remixed', 'Char_Defeat_0'],
    edits: [['%1$s avez vaincu %2$s', '{attacker} a vaincu {defender}']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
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
  'Char.crippled': {
    from: ['shattered', 'actors.buffs.cripple.name'],
    edits: [['ralenti', 'estropié']],
    reason: '两样东西在这种语言里同名，改开',
  },
  'Char.bleeding': ['shattered', 'actors.buffs.bleeding.name'],
  'Char.dizzy': ['remixed', 'Char_StaDizzy'],
  'Char.invisible': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
