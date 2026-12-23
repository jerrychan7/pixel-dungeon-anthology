// 每条 ru 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Char.name': ['remixed', 'Char_Name'],
  'Char.youMissed': {
    from: ['remixed', 'Char_YouMissed'],
    edits: [['%1$s %2$s от твоей атаки', 'Ты → %1$s: мимо (%2$s)']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Char.smbMissed': {
    from: ['remixed', 'Char_SmbMissed'],
    edits: [['%1$s %2$s от атаки монстра %3$s', '%3$s → %1$s: мимо (%2$s)']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Char.outOfParalysis': {
    from: ['remixed', 'Char_OutParalysis'],
    edits: [['Боль избавляет %s от паралича', '%s: боль снимает паралич']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Char.hit': { own: '自译，未经母语者审校' },
  'Char.kill': {
    from: ['shattered', 'actors.char.kill'],
    edits: [['вас...', 'тебя...']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Char.defeat': { own: '自译，未经母语者审校' },
  'Char.dodged': {
    from: ['shattered', 'actors.char.def_verb'],
    edits: [['уклоняется', 'уклонение']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Char.poisoned': ['shattered', 'actors.buffs.poison.name'],
  'Char.amok': ['shattered', 'actors.buffs.amok.name'],
  'Char.slowed': ['shattered', 'actors.buffs.slow.name'],
  'Char.mind': ['remixed', 'Char_StaMind'],
  'Char.vision': ['remixed', 'Char_StaVision'],
  'Char.paralysed': ['remixed', 'Char_StaParalysed'],
  'Char.frightened': ['remixed', 'Char_StaFrightened'],
  'Char.rooted': {
    from: ['shattered', 'actors.buffs.roots.name'],
    edits: [['укоренен', 'укоренён']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Char.crippled': ['shattered', 'actors.buffs.cripple.name'],
  'Char.bleeding': ['shattered', 'actors.buffs.bleeding.name'],
  'Char.dizzy': ['remixed', 'Char_StaDizzy'],
  'Char.invisible': ['shattered', 'actors.buffs.invisibility.name'],
} satisfies TranslationSources<typeof en>;
