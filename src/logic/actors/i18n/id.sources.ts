// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Char.name': ['remixed', 'Char_Name'],
  'Char.youMissed': {
    from: ['remixed', 'Char_YouMissed'],
    edits: [['%1$s %2$s serangan Anda', '{enemy} {verb}, seranganmu gagal']],
    reason: '称呼统一成 kamu、aku',
  },
  'Char.smbMissed': {
    from: ['remixed', 'Char_SmbMissed'],
    edits: [['%1$s %2$s serangan %3$s', '{enemy} {verb}, serangan {attacker} gagal']],
    reason: '原语序填进去读不通；被挡住和吸收用 gagal',
  },
  'Char.outOfParalysis': {
    from: ['remixed', 'Char_OutParalysis'],
    edits: [['mengeluarkan %s', 'menyentakkan {name}']],
    reason: '占位符语序和动词订正',
  },
  'Char.hit': ['remixed', 'Char_Hit_0'],
  'Char.kill': ['shattered', 'actors.char.kill'],
  'Char.defeat': ['remixed', 'Char_Defeat_0'],
  'Char.dodged': ['shattered', 'actors.char.def_verb'],
  'Char.poisoned': ['shattered', 'actors.buffs.poison.name'],
  'Char.amok': ['shattered', 'actors.buffs.amok.name'],
  'Char.slowed': ['shattered', 'actors.buffs.slow.name'],
  'Char.mind': {
    from: ['remixed', 'Char_StaMind'],
    edits: [['pikiran', 'penglihatan']],
    reason: '两段浮字按印尼语语序是 penglihatan pikiran',
  },
  'Char.vision': {
    from: ['remixed', 'Char_StaVision'],
    edits: [['penglihatan', 'pikiran']],
    reason: '两段浮字按印尼语语序是 penglihatan pikiran',
  },
  'Char.paralysed': ['shattered', 'actors.buffs.paralysis.name'],
  'Char.frightened': {
    from: ['remixed', 'Char_StaFrightened'],
    edits: [['takut', 'ketakutan']],
    reason: '浮字用名词',
  },
  'Char.rooted': {
    from: ['remixed', 'Char_StaRooted'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Char.crippled': ['shattered', 'actors.buffs.cripple.name'],
  'Char.bleeding': ['shattered', 'actors.buffs.bleeding.name'],
  'Char.dizzy': ['remixed', 'Char_StaDizzy'],
  'Char.invisible': {
    from: ['remixed', 'Char_StaInvisible'],
    edits: [['tidak', 'tak']],
    reason: '和状态名 Tak terlihat 统一',
  },
} satisfies TranslationSources<typeof en>;
