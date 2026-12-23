// 每条Беларуская出自哪个仓库的哪一条，测试按它逐条核对。新写的。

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
    edits: [['яецца', 'енне']],
    reason: '对照英文复查后修改：术语、语法或正字法',
  },
  'Char.poisoned': ['shattered', 'actors.buffs.poison.name'],
  'Char.amok': ['shattered', 'actors.buffs.amok.name'],
  'Char.slowed': ['shattered', 'actors.buffs.slow.name'],
  'Char.mind': { own: '自译，未经母语者审校' },
  'Char.vision': { own: '自译，未经母语者审校' },
  'Char.paralysed': ['shattered', 'actors.buffs.paralysis.name'],
  'Char.frightened': { own: '自译，未经母语者审校' },
  'Char.rooted': {
    from: ['shattered', 'actors.buffs.roots.name'],
    edits: [['ён', 'ёны']],
    reason: '对照英文复查后修改：术语、语法或正字法',
  },
  'Char.crippled': ['shattered', 'actors.buffs.cripple.name'],
  'Char.bleeding': ['shattered', 'actors.buffs.bleeding.name'],
  'Char.dizzy': { own: '自译，未经母语者审校' },
  'Char.invisible': ['shattered', 'actors.buffs.invisibility.name'],
} satisfies TranslationSources<typeof en>;
