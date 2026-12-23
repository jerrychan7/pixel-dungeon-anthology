// 每条Türkçe出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Char.name': ['remixed', 'Char_Name'],
  'Char.youMissed': {
    from: ['remixed', 'Char_YouMissed'],
    edits: [['%1$s %2$s saldırın', '{enemy} saldırını boşa çıkardı ({verb})']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Char.smbMissed': {
    from: ['remixed', 'Char_SmbMissed'],
    edits: [["%1$s %2$s %3$s'nın saldırısı", '{attacker} saldırısı boşa gitti ({enemy}: {verb})']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Char.outOfParalysis': {
    from: ['remixed', 'Char_OutParalysis'],
    edits: [["ğrı %s'yı felçten uyandırdı", 'cı felci çözdü ({name})']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Char.hit': {
    from: ['remixed', 'Char_Hit_0'],
    edits: [['%1$s vurdu %2$s', 'İsabet! Saldıran: {attacker}, hedef: {defender}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Char.kill': ['shattered', 'actors.char.kill'],
  'Char.defeat': {
    from: ['remixed', 'Char_Defeat_0'],
    edits: [['%1$s yendi %2$s', 'Yenen: {attacker}, yenilen: {defender}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Char.dodged': {
    from: ['shattered', 'actors.char.def_verb'],
    edits: [['dı', 'ma']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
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
