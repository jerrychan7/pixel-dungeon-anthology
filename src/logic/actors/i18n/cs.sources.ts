// 每条捷克语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Char.name': { own: '自译，未经母语者审校' },
  'Char.youMissed': { own: '自译，未经母语者审校' },
  'Char.smbMissed': { own: '自译，未经母语者审校' },
  'Char.outOfParalysis': { own: '自译，未经母语者审校' },
  'Char.hit': { own: '自译，未经母语者审校' },
  'Char.kill': ['shattered', 'actors.char.kill'],
  'Char.defeat': { own: '自译，未经母语者审校' },
  'Char.dodged': {
    from: ['shattered', 'actors.char.def_verb'],
    edits: [['vyhnuto', 'úhyb']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Char.poisoned': {
    from: ['shattered', 'actors.buffs.poison.name'],
    edits: [['Otrava', 'otrava']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Char.amok': {
    from: ['shattered', 'actors.buffs.amok.name'],
    edits: [['Amok', 'amok']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Char.slowed': {
    from: ['shattered', 'actors.buffs.slow.name'],
    edits: [['Zpomalení', 'zpomalení']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Char.mind': { own: '自译，未经母语者审校' },
  'Char.vision': { own: '自译，未经母语者审校' },
  'Char.paralysed': {
    from: ['shattered', 'actors.buffs.paralysis.name'],
    edits: [['Omráčení', 'paralýza']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Char.frightened': { own: '自译，未经母语者审校' },
  'Char.rooted': {
    from: ['shattered', 'actors.buffs.roots.name'],
    edits: [['Uvěznění', 'uvěznění']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Char.crippled': {
    from: ['shattered', 'actors.buffs.cripple.name'],
    edits: [['Zmrzačení', 'zmrzačení']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Char.bleeding': {
    from: ['shattered', 'actors.buffs.bleeding.name'],
    edits: [['Krvácení', 'krvácení']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Char.dizzy': { own: '自译，未经母语者审校' },
  'Char.invisible': {
    from: ['shattered', 'actors.buffs.invisibility.name'],
    edits: [['Neviditelnost', 'neviditelnost']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
} satisfies TranslationSources<typeof en>;
